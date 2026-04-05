import express from "express";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { randomUUID } from "crypto";
import nodemailer from "nodemailer";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // --- Transporter de E-mail ---
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_PORT === "465",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  });

  // --- Kiwify Webhook ---
  app.post("/api/webhooks/kiwify", async (req, res) => {
    const signature = req.headers["x-kiwify-signature"];
    const secret = process.env.KIWIFY_SECRET;

    if (secret && signature) {
      const crypto = await import("crypto");
      const hmac = crypto.createHmac("sha1", secret);
      const digest = hmac.update(JSON.stringify(req.body)).digest("hex");

      if (signature !== digest) {
        console.error("❌ Assinatura do Webhook inválida!");
        return res.status(401).send("Assinatura inválida");
      }
    }

    const { order_status, customer, product_name } = req.body;
    
    console.log(`📦 Webhook Kiwify: Pedido ${order_status} para ${customer?.email}`);

    if (order_status === "paid" || order_status === "approved") {
      try {
        const supabaseUrl = process.env.VITE_SUPABASE_URL;
        const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

        if (!supabaseUrl || !serviceKey) {
          console.error("❌ Erro: VITE_SUPABASE_URL ou SUPABASE_SERVICE_ROLE_KEY não configurados.");
          return res.status(500).send("Erro de configuração.");
        }

        const { createClient } = await import("@supabase/supabase-js");
        const supabaseAdmin = createClient(supabaseUrl, serviceKey);

        const { data: usersData, error: searchError } = await supabaseAdmin.auth.admin.listUsers();
        const user = usersData?.users.find(u => u.email?.toLowerCase() === customer.email?.toLowerCase());

        if (user) {
          const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(user.id, {
            user_metadata: { 
              ...user.user_metadata, 
              subscription_status: "premium", 
              plan: product_name,
              updated_at: new Date().toISOString()
            }
          });

          if (updateError) throw updateError;
          console.log(`✅ Usuário ${customer.email} promovido a PREMIUM!`);
        }
      } catch (err) {
        console.error("❌ Erro ao processar upgrade via webhook:", err);
      }
    }

    res.status(200).send("OK");
  });

  // --- Inicialização de Trial ---
  app.post("/api/auth/init-trial", async (req, res) => {
    const { userId } = req.body;
    if (!userId) return res.status(400).send("ID de usuário ausente");

    try {
      const supabaseUrl = process.env.VITE_SUPABASE_URL;
      const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
      if (!supabaseUrl || !serviceKey) return res.status(500).send("Erro de configuração");

      const { createClient } = await import("@supabase/supabase-js");
      const supabaseAdmin = createClient(supabaseUrl, serviceKey);

      const { data: { user }, error: fetchError } = await supabaseAdmin.auth.admin.getUserById(userId);
      if (fetchError || !user) return res.status(404).send("User not found");

      // Se já tem trial ou é premium, não faz nada
      if (user.user_metadata?.trial_ends_at || user.user_metadata?.subscription_status === "premium") {
        return res.json({ status: "already_set", metadata: user.user_metadata });
      }

      // Define 7 dias de trial
      const trialEndsAt = new Date();
      trialEndsAt.setDate(trialEndsAt.getDate() + 7);

      const { error: updateError } = await supabaseAdmin.auth.admin.updateUserById(userId, {
        user_metadata: {
          ...user.user_metadata,
          trial_ends_at: trialEndsAt.toISOString(),
          subscription_status: "trialing"
        }
      });

      if (updateError) throw updateError;

      res.json({ status: "trial_started", trial_ends_at: trialEndsAt.toISOString() });
    } catch (err) {
      console.error("Error initializing trial:", err);
      res.status(500).send("Internal error");
    }
  });

  // --- Cron Job Simulado: Lembretes de Trial ---
  app.get("/api/cron/trial-reminders", async (req, res) => {
    // Proteção simples por token (opcional)
    // if (req.query.token !== process.env.CRON_TOKEN) return res.status(401).send("Unauthorized");

    try {
      const supabaseUrl = process.env.VITE_SUPABASE_URL;
      const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
      const { createClient } = await import("@supabase/supabase-js");
      const supabaseAdmin = createClient(supabaseUrl!, serviceKey!);

      const { data: { users }, error } = await supabaseAdmin.auth.admin.listUsers();
      if (error) throw error;

      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const tomorrowStr = tomorrow.toISOString().split('T')[0];

      let sentCount = 0;

      for (const user of users) {
        const trialEndsAt = user.user_metadata?.trial_ends_at;
        const status = user.user_metadata?.subscription_status;

        if (status === "trialing" && trialEndsAt) {
          const trialDateStr = new Date(trialEndsAt).toISOString().split('T')[0];
          
          if (trialDateStr === tomorrowStr) {
            // Envia e-mail
            await transporter.sendMail({
              from: process.env.SMTP_FROM || '"AuthorApp" <noreply@authorapp.com>',
              to: user.email,
              subject: "Seu período de teste termina amanhã! ✍️",
              text: `Olá! Seu período de teste no AuthorApp termina amanhã. Para continuar acessando suas notas e ferramentas de IA, escolha um plano premium.`,
              html: `
                <div style="font-family: sans-serif; padding: 20px; color: #111;">
                  <h2>Seu período de teste termina amanhã!</h2>
                  <p>Olá! Esperamos que esteja gostando da experiência no <strong>AuthorApp</strong>.</p>
                  <p>Seu acesso gratuito expira em 24 horas. Para não perder o acesso às suas notas e às ferramentas de IA, ative sua assinatura premium agora.</p>
                  <a href="${process.env.APP_URL || '#'}" style="display: inline-block; padding: 12px 24px; background: #111; color: #fff; text-decoration: none; border-radius: 8px; font-weight: bold;">Ver Planos Premium</a>
                  <p style="margin-top: 20px; font-size: 12px; color: #666;">Se você já realizou o pagamento, desconsidere este e-mail.</p>
                </div>
              `
            });
            sentCount++;
          }
        }
      }

      res.json({ status: "ok", emails_sent: sentCount });
    } catch (err) {
      console.error("Error in trial reminders cron:", err);
      res.status(500).send("Internal error");
    }
  });

  // --- AI Proxy (OpenAI & Claude) ---
  app.post("/api/ai/generate", async (req, res) => {
    const { prompt, provider, model } = req.body;

    if (!prompt) return res.status(400).send("Missing prompt");

    try {
      if (provider === "openai") {
        const { OpenAI } = await import("openai");
        const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
        const response = await openai.chat.completions.create({
          model: model || "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
        });
        return res.json({ text: response.choices[0].message.content });
      } 
      
      if (provider === "anthropic") {
        const { Anthropic } = await import("@anthropic-ai/sdk");
        const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });
        const response = await anthropic.messages.create({
          model: model || "claude-3-5-sonnet-20240620",
          max_tokens: 4096,
          messages: [{ role: "user", content: prompt }],
        });
        // @ts-ignore
        return res.json({ text: response.content[0].text });
      }

      res.status(400).send("Invalid provider");
    } catch (err: any) {
      console.error(`❌ AI Proxy Error (${provider}):`, err);
      res.status(500).json({ error: err.message || "AI generation failed" });
    }
  });

  // --- API Routes ---
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // --- Vite Middleware ---
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 AuthorApp Server rodando na porta ${PORT}`);
    console.log(`🌍 Ambiente: ${process.env.NODE_ENV || 'development'}`);
    console.log(`🔗 URL do App: ${process.env.APP_URL || 'Não configurada'}`);
  });
}

startServer();

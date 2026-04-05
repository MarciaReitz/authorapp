import React from 'react';
import { motion } from 'motion/react';
import { 
  Mic, Sparkles, Clock, ShieldCheck, Download, 
  CheckCircle2, ArrowRight, BookOpen, Music, 
  MessageSquare, Zap, Star
} from 'lucide-react';
import { KIWIFY_LINKS, PRICING, SUPPORT_EMAIL } from './constants';

interface LandingPageProps {
  onStart: () => void;
  onTerms: () => void;
  onPrivacy: () => void;
}

export default function LandingPage({ onStart, onTerms, onPrivacy }: LandingPageProps) {
  return (
    <div className="min-h-screen bg-[#fdfdfb] text-[#111111] font-sans selection:bg-[#111111] selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-[#fdfdfb]/80 backdrop-blur-md border-b border-[#e9e9e7]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#111] rounded-lg flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight">AuthorApp</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-[#6f6f6a]">
            <a href="#features" className="hover:text-[#111] transition-colors">Funcionalidades</a>
            <a href="#pricing" className="hover:text-[#111] transition-colors">Preços</a>
            <a href="#security" className="hover:text-[#111] transition-colors">Segurança</a>
            <button onClick={onStart} className="text-emerald-600 font-bold hover:text-emerald-700">Teste Agora</button>
          </div>
          <button 
            onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
            className="bg-[#111] text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-[#333] transition-all"
          >
            Começar Agora
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold tracking-wider uppercase mb-6">
              O Santuário Digital do Escritor Moderno
            </span>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.1] mb-8">
              Transforme seus sussurros em <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#111] to-[#666]">capítulos memoráveis.</span>
            </h1>
            <p className="text-xl text-[#6f6f6a] max-w-2xl mx-auto mb-10 leading-relaxed">
              O AuthorApp organiza o caos criativo. Use o poder da voz, o foco do Pomodoro e a inteligência da IA para escrever seu livro sem distrações.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button 
                onClick={onStart}
                className="w-full sm:w-auto bg-[#111] text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-[#333] transition-all flex items-center justify-center gap-2 group"
              >
                Teste Agora por 7 dias <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })}
                className="w-full sm:w-auto bg-white border-2 border-[#111] text-[#111] px-10 py-4 rounded-full text-lg font-bold hover:bg-[#fafafa] transition-all"
              >
                Ver Planos
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="mt-20 relative max-w-5xl mx-auto"
          >
            <div className="absolute -inset-4 bg-gradient-to-r from-amber-100/20 via-transparent to-blue-100/20 blur-3xl -z-10" />
            <div className="rounded-[40px] overflow-hidden border border-[#e9e9e7] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)] bg-white p-3 md:p-6">
              <div className="relative group cursor-pointer">
                <img 
                  src="https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1200&auto=format&fit=crop" 
                  alt="AuthorApp - Sua mesa de escrita digital" 
                  className="rounded-[28px] w-full object-cover h-[300px] md:h-[550px] transition-transform duration-700 group-hover:scale-[1.02] bg-[#f5f5f0]"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors rounded-[28px]" />
              </div>
            </div>

            {/* Floating App Elements Mockup */}
            <div className="hidden lg:block">
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -left-20 top-20 p-4 bg-white rounded-2xl shadow-xl border border-[#e9e9e7] w-48"
              >
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[#6f6f6a]">Gravando Voz</span>
                </div>
                <div className="space-y-1">
                  <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-2/3 bg-red-500" />
                  </div>
                  <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full w-1/2 bg-red-500" />
                  </div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -right-16 bottom-20 p-4 bg-[#111] text-white rounded-2xl shadow-xl w-56"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Relatório de IA</span>
                </div>
                <p className="text-[11px] leading-relaxed text-white/90 italic">
                  "Análise: Suas notas sugerem um conflito crescente entre os protagonistas no Capítulo 4..."
                </p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* App Showcase Sequence */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-8 leading-tight">
                Uma sequência fluida para o seu <span className="italic serif">processo criativo.</span>
              </h2>
              
              <div className="space-y-12">
                {[
                  {
                    step: "01",
                    title: "Capture a Inspiração",
                    desc: "Use o gravador de voz para ditar ideias enquanto elas estão frescas. Nossa IA transcreve e organiza tudo instantaneamente.",
                    icon: <Mic className="w-6 h-6" />
                  },
                  {
                    step: "02",
                    title: "Foco Profundo",
                    desc: "Ative o modo Pomodoro com trilhas sonoras barrocas ou relaxantes. O ambiente perfeito para o estado de fluxo.",
                    icon: <Clock className="w-6 h-6" />
                  },
                  {
                    step: "03",
                    title: "Relatórios de Inteligência",
                    desc: "Transforme suas notas esparsas em relatórios estruturados. Nossa IA analisa seu caos criativo e gera insights, resumos e sugestões de continuidade — tudo pronto para ser salvo em PDF.",
                    icon: <Sparkles className="w-6 h-6" />
                  }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[#f5f5f0] flex items-center justify-center font-bold text-[#111] group-hover:bg-[#111] group-hover:text-white transition-all duration-300">
                      {item.step}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                        {item.icon} {item.title}
                      </h3>
                      <p className="text-[#6f6f6a] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-10 bg-amber-100/30 blur-[100px] rounded-full -z-10" />
              <div className="space-y-6">
                <motion.div 
                  whileHover={{ x: 20 }}
                  className="bg-white p-6 rounded-3xl border border-[#e9e9e7] shadow-xl ml-0 md:ml-12"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                      <Mic className="w-5 h-5 text-red-500" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#6f6f6a]">Transcrição em tempo real</p>
                      <p className="text-sm font-bold">"O protagonista entra na sala..."</p>
                    </div>
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: -20 }}
                  className="bg-[#111] p-6 rounded-3xl border border-white/10 shadow-2xl mr-0 md:mr-12"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-amber-400" />
                      <span className="text-white font-bold">25:00</span>
                    </div>
                    <div className="px-3 py-1 bg-white/10 rounded-full text-[10px] text-white/60 uppercase font-bold">Modo Foco</div>
                  </div>
                  <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-3/4 bg-amber-400" />
                  </div>
                </motion.div>

                <motion.div 
                  whileHover={{ x: 20 }}
                  className="bg-white p-6 rounded-3xl border border-[#e9e9e7] shadow-xl ml-0 md:ml-12"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase text-[#6f6f6a]">Relatório Gerado</p>
                      <p className="text-sm font-medium text-[#4a4a4a]">"Com base em suas 15 notas recentes, identifiquei um padrão no comportamento do vilão..."</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 hover:underline">Ver relatório completo</button>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-[#fafafa]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Tudo o que você precisa para <br />finalizar seu manuscrito.</h2>
            <p className="text-[#6f6f6a]">Ferramentas pensadas por escritores, para escritores.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: <Mic className="w-6 h-6" />,
                title: "Ditado por Voz",
                desc: "Capture ideias enquanto caminha ou cozinha. A transcrição em tempo real não deixa nada escapar."
              },
              {
                icon: <Sparkles className="w-6 h-6" />,
                title: "Relatórios com IA",
                desc: "Transforme notas esparsas em resumos estruturados ou rascunhos de capítulos com um clique."
              },
              {
                icon: <Clock className="w-6 h-6" />,
                title: "Foco Absoluto",
                desc: "Timer Pomodoro integrado e trilhas sonoras Lo-Fi para manter você na 'Zona' por mais tempo."
              },
              {
                icon: <Download className="w-6 h-6" />,
                title: "Exportação PDF",
                desc: "Leve seu trabalho para onde quiser com relatórios formatados e prontos para revisão."
              },
              {
                icon: <Music className="w-6 h-6" />,
                title: "Ambiente Imersivo",
                desc: "Músicas barrocas e relaxantes selecionadas para estimular a concentração profunda."
              },
              {
                icon: <ShieldCheck className="w-6 h-6" />,
                title: "Privacidade Total",
                desc: "Suas notas são criptografadas e protegidas. Sua propriedade intelectual é sagrada."
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="p-8 bg-white rounded-3xl border border-[#e9e9e7] hover:shadow-xl transition-all"
              >
                <div className="w-12 h-12 bg-[#fafafa] rounded-2xl flex items-center justify-center mb-6 text-[#111]">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-[#6f6f6a] leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 border-y border-[#e9e9e7]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-1 mb-6">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
          </div>
          <blockquote className="text-2xl font-serif italic text-[#111] mb-8">
            "O AuthorApp mudou a forma como encaro meus bloqueios criativos. O ditado por voz me permitiu escrever 2.000 palavras por dia sem tocar no teclado."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-slate-200" />
            <div className="text-left">
              <p className="font-bold text-sm">Mariana Silva</p>
              <p className="text-xs text-[#6f6f6a]">Autora de Best-sellers</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold tracking-tight mb-4">Escolha o plano para sua carreira</h2>
            <p className="text-[#6f6f6a]">Preços especiais de lançamento. Cancele quando quiser.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Monthly */}
            <div className="p-10 bg-white rounded-[40px] border border-[#e9e9e7] flex flex-col">
              <h3 className="text-xl font-bold mb-2">Plano Mensal</h3>
              <p className="text-sm text-[#6f6f6a] mb-6">Ideal para testar o fluxo.</p>
              <div className="mb-8">
                <span className="text-sm text-[#6f6f6a] line-through">R$ {PRICING.monthly.original}</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">R$ {PRICING.monthly.current}</span>
                  <span className="text-[#6f6f6a]">/mês</span>
                </div>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Acesso total às ferramentas', 'IA Ilimitada', 'Exportação PDF', 'Suporte Prioritário'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" /> {item}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => window.open(KIWIFY_LINKS.monthly, '_blank')}
                className="w-full py-4 rounded-full border-2 border-[#111] font-bold hover:bg-[#fafafa] transition-all"
              >
                Assinar Mensal
              </button>
            </div>

            {/* Annual */}
            <div className="p-10 bg-[#111] text-white rounded-[40px] relative overflow-hidden flex flex-col shadow-2xl scale-105">
              <div className="absolute top-6 right-6 bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Melhor Valor
              </div>
              <h3 className="text-xl font-bold mb-2">Plano Anual</h3>
              <p className="text-sm text-white/60 mb-6">Para escritores comprometidos.</p>
              <div className="mb-8">
                <span className="text-sm text-white/40 line-through">R$ {PRICING.annual.original}</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold">R$ {PRICING.annual.current}</span>
                  <span className="text-white/60">/ano</span>
                </div>
                <p className="text-xs text-emerald-400 mt-2 font-bold">Economize R$ {PRICING.annual.savings}</p>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Tudo do plano mensal', 'Acesso antecipado a novos recursos', 'Badge de Membro Fundador', 'Backup vitalício'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> {item}
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => window.open(KIWIFY_LINKS.annual, '_blank')}
                className="w-full py-4 rounded-full bg-white text-[#111] font-bold hover:bg-white/90 transition-all shadow-lg"
              >
                Assinar Anual
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-24 bg-[#111] text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8">
              <ShieldCheck className="w-8 h-8 text-emerald-400" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Sua criatividade é <br />sua propriedade.</h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed">
              Diferente de outras plataformas, nós não treinamos modelos de IA com seus textos. Seus rascunhos são criptografados e acessíveis apenas por você. 
            </p>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <h4 className="font-bold mb-2">Criptografia Ponta-a-Ponta</h4>
                <p className="text-sm text-white/40">Seus dados viajam seguros e ficam guardados sob chave.</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Zero Treinamento de IA</h4>
                <p className="text-sm text-white/40">Seus segredos literários nunca serão usados por terceiros.</p>
              </div>
            </div>
          </div>
          <div className="flex-1 relative">
            <div className="absolute inset-0 bg-emerald-500/20 blur-[120px] rounded-full" />
            <div className="relative z-10 p-8 bg-white/5 border border-white/10 rounded-[40px] backdrop-blur-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="space-y-4">
                <div className="h-4 w-3/4 bg-white/10 rounded" />
                <div className="h-4 w-1/2 bg-white/10 rounded" />
                <div className="h-4 w-5/6 bg-white/10 rounded" />
                <div className="h-20 w-full bg-white/5 rounded-xl border border-white/10 p-4">
                  <p className="text-[10px] text-emerald-400 font-mono">PROTECTED_CONTENT_ENCRYPTED_AES256...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Guide */}
      <section className="py-24 bg-white border-y border-[#e9e9e7]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">Use como um Aplicativo</h2>
            <p className="text-[#6f6f6a]">O AuthorApp funciona perfeitamente no seu celular. Adicione à sua tela de início para acesso rápido.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#111] text-white flex items-center justify-center shrink-0 font-bold">1</div>
                <div>
                  <h4 className="font-bold mb-2">No iPhone (Safari)</h4>
                  <p className="text-sm text-[#6f6f6a] leading-relaxed">
                    Toque no ícone de <strong>Compartilhar</strong> (o quadrado com uma seta para cima) na barra inferior do navegador.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#111] text-white flex items-center justify-center shrink-0 font-bold">2</div>
                <div>
                  <h4 className="font-bold mb-2">Adicionar à Tela de Início</h4>
                  <p className="text-sm text-[#6f6f6a] leading-relaxed">
                    Role as opções para baixo e toque em <strong>"Adicionar à Tela de Início"</strong>.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#111] text-white flex items-center justify-center shrink-0 font-bold">1</div>
                <div>
                  <h4 className="font-bold mb-2">No Android (Chrome)</h4>
                  <p className="text-sm text-[#6f6f6a] leading-relaxed">
                    Toque nos <strong>três pontinhos</strong> no canto superior direito do navegador.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-[#111] text-white flex items-center justify-center shrink-0 font-bold">2</div>
                <div>
                  <h4 className="font-bold mb-2">Instalar Aplicativo</h4>
                  <p className="text-sm text-[#6f6f6a] leading-relaxed">
                    Toque em <strong>"Instalar aplicativo"</strong> ou <strong>"Adicionar à tela inicial"</strong>.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-16 p-6 bg-[#fafafa] rounded-3xl border border-[#e9e9e7] flex flex-col md:flex-row items-center gap-6">
            <div className="w-16 h-16 bg-white rounded-2xl border border-[#e9e9e7] flex items-center justify-center shrink-0 shadow-sm">
              <Zap className="w-8 h-8 text-yellow-500" />
            </div>
            <div className="text-center md:text-left">
              <h4 className="font-bold mb-1">Experiência Nativa</h4>
              <p className="text-sm text-[#6f6f6a]">Ao adicionar à tela de início, o AuthorApp abrirá em tela cheia, sem as barras do navegador, como um aplicativo real.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">Pronto para escrever seu <br />próximo capítulo?</h2>
          <p className="text-xl text-[#6f6f6a] mb-12">Junte-se a centenas de autores que já estão transformando suas ideias em realidade.</p>
          <button 
            onClick={onStart}
            className="bg-[#111] text-white px-12 py-5 rounded-full text-xl font-bold hover:bg-[#333] transition-all shadow-2xl hover:shadow-none"
          >
            Começar Agora (Teste)
          </button>
          <p className="mt-6 text-sm text-[#6f6f6a]">Nenhum cartão de crédito necessário.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-[#e9e9e7]">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            <span className="font-bold tracking-tight">AuthorApp</span>
          </div>
          <p className="text-sm text-[#6f6f6a]">© 2026 AuthorApp. Criado para quem nasceu para escrever.</p>
          <div className="flex gap-6 text-sm font-medium text-[#6f6f6a]">
            <button onClick={onTerms} className="hover:text-[#111] transition-colors">Termos</button>
            <button onClick={onPrivacy} className="hover:text-[#111] transition-colors">Privacidade</button>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-[#111]">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

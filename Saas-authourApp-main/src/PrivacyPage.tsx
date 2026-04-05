import React from 'react';
import { BookOpen, ArrowLeft } from 'lucide-react';

interface PrivacyPageProps {
  onBack: () => void;
}

export default function PrivacyPage({ onBack }: PrivacyPageProps) {
  return (
    <div className="min-h-screen bg-[#fdfdfb] text-[#111111] font-sans">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#fdfdfb]/80 backdrop-blur-md border-b border-[#e9e9e7]">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center gap-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-sm font-medium text-[#6f6f6a] hover:text-[#111] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Voltar
          </button>
          <div className="flex items-center gap-2 ml-auto">
            <div className="w-7 h-7 bg-[#111] rounded-lg flex items-center justify-center">
              <BookOpen className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold tracking-tight">AuthorApp</span>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-24">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Política de Privacidade</h1>
        <p className="text-sm text-[#6f6f6a] mb-12">Última atualização: abril de 2026</p>

        <div className="prose prose-neutral max-w-none space-y-10 text-[#3a3a3a] leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">1. Introdução</h2>
            <p>
              O <strong>AuthorApp</strong> tem o compromisso de proteger sua privacidade. Esta Política descreve como coletamos, usamos e protegemos suas informações pessoais ao utilizar nossa plataforma.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">2. Dados que Coletamos</h2>
            <p>Coletamos apenas os dados necessários para o funcionamento do Serviço:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-sm">
              <li><strong>Dados de conta:</strong> endereço de e-mail e senha (armazenada com hash seguro);</li>
              <li><strong>Conteúdo criativo:</strong> notas, textos e gravações de voz que você salva voluntariamente;</li>
              <li><strong>Dados de uso:</strong> data de criação e categorização de notas;</li>
              <li><strong>Dados de assinatura:</strong> status do plano (trial, mensal, anual), gerenciados pela Kiwify.</li>
            </ul>
            <p className="mt-3">
              <strong>Não coletamos</strong> dados de localização, não rastreamos seu comportamento de navegação em outros sites e não vendemos dados a terceiros.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">3. Como Usamos seus Dados</h2>
            <p>Seus dados são utilizados exclusivamente para:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-sm">
              <li>Autenticar e manter sua sessão ativa;</li>
              <li>Armazenar e exibir suas notas e relatórios;</li>
              <li>Gerenciar o período de teste e verificar o status da sua assinatura;</li>
              <li>Enviar comunicações essenciais do Serviço (como lembretes de trial por e-mail).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">4. Seu Conteúdo Criativo</h2>
            <p>
              Suas notas e textos são de sua propriedade exclusiva. <strong>Não utilizamos seu conteúdo criativo para treinar modelos de inteligência artificial</strong>, nem compartilhamos com terceiros. Os dados de IA (prompts enviados para modelos como Gemini, OpenAI ou Claude) são processados diretamente pelas APIs desses provedores e sujeitos às políticas de privacidade deles.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">5. Segurança dos Dados</h2>
            <p>
              Utilizamos o Supabase como infraestrutura de banco de dados, que oferece criptografia em repouso (AES-256) e em trânsito (TLS). O acesso ao banco de dados é protegido por chaves de API e políticas de segurança a nível de linha (RLS — Row Level Security), garantindo que cada usuário acesse apenas seus próprios dados.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">6. Compartilhamento com Terceiros</h2>
            <p>Compartilhamos dados mínimos com os seguintes parceiros de infraestrutura:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-sm">
              <li><strong>Supabase</strong> — banco de dados e autenticação;</li>
              <li><strong>Kiwify</strong> — processamento de pagamentos (não temos acesso a dados de cartão);</li>
              <li><strong>Google, OpenAI, Anthropic</strong> — processamento de IA (apenas os prompts enviados).</li>
            </ul>
            <p className="mt-3">Nenhum dado é vendido ou compartilhado com fins publicitários.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">7. Seus Direitos (LGPD)</h2>
            <p>Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você tem direito a:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-sm">
              <li>Acessar os dados que temos sobre você;</li>
              <li>Corrigir dados incorretos ou incompletos;</li>
              <li>Solicitar a exclusão de seus dados e conta;</li>
              <li>Revogar o consentimento para o uso dos seus dados;</li>
              <li>Portabilidade dos seus dados em formato legível.</li>
            </ul>
            <p className="mt-3">
              Para exercer qualquer um desses direitos, entre em contato: <a href="mailto:suporte@authorapp.com.br" className="text-[#111] font-medium underline underline-offset-2">suporte@authorapp.com.br</a>
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">8. Retenção de Dados</h2>
            <p>
              Mantemos seus dados enquanto sua conta estiver ativa. Ao solicitar a exclusão da conta, todos os seus dados pessoais e notas armazenadas serão removidos em até 30 dias.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">9. Cookies</h2>
            <p>
              Utilizamos apenas cookies essenciais para manter sua sessão de login ativa. Não utilizamos cookies de rastreamento ou publicidade.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">10. Contato</h2>
            <p>
              Para dúvidas sobre esta Política de Privacidade, entre em contato: <a href="mailto:suporte@authorapp.com.br" className="text-[#111] font-medium underline underline-offset-2">suporte@authorapp.com.br</a>
            </p>
          </section>

        </div>
      </div>

      {/* Footer */}
      <footer className="py-8 border-t border-[#e9e9e7] text-center">
        <p className="text-sm text-[#6f6f6a]">© 2026 AuthorApp. Criado para quem nasceu para escrever.</p>
      </footer>
    </div>
  );
}

import React from 'react';
import { BookOpen, ArrowLeft } from 'lucide-react';

interface TermsPageProps {
  onBack: () => void;
}

export default function TermsPage({ onBack }: TermsPageProps) {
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
        <h1 className="text-4xl font-bold tracking-tight mb-2">Termos de Uso</h1>
        <p className="text-sm text-[#6f6f6a] mb-12">Última atualização: abril de 2026</p>

        <div className="prose prose-neutral max-w-none space-y-10 text-[#3a3a3a] leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">1. Aceitação dos Termos</h2>
            <p>
              Ao acessar ou utilizar o <strong>AuthorApp</strong> ("Serviço"), você concorda em ficar vinculado a estes Termos de Uso. Se não concordar com qualquer parte destes termos, não utilize o Serviço.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">2. Descrição do Serviço</h2>
            <p>
              O AuthorApp é uma plataforma digital para escritores que oferece ferramentas de organização criativa, ditado por voz, timer Pomodoro, geração de relatórios com inteligência artificial e exportação de conteúdo em PDF.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">3. Cadastro e Conta</h2>
            <p>
              Para utilizar o Serviço, você deve criar uma conta com e-mail e senha válidos. Você é responsável por manter a confidencialidade de suas credenciais e por todas as atividades realizadas em sua conta. O AuthorApp reserva-se o direito de encerrar contas que violem estes Termos.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">4. Planos e Pagamentos</h2>
            <p>
              O AuthorApp oferece um período de teste gratuito de 7 dias. Após esse período, o acesso ao Serviço requer a aquisição de um plano mensal ou anual, processado pela plataforma Kiwify. Os preços estão sujeitos a alteração mediante aviso prévio de 30 dias.
            </p>
            <p className="mt-3">
              Cancelamentos podem ser realizados a qualquer momento. Não são oferecidos reembolsos proporcionais por períodos não utilizados, salvo quando exigido por lei.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">5. Propriedade Intelectual do Usuário</h2>
            <p>
              Todo o conteúdo que você criar, incluindo notas, textos e relatórios, permanece de sua exclusiva propriedade. O AuthorApp não reivindica nenhum direito sobre o seu trabalho criativo e não utilizará seus textos para treinar modelos de inteligência artificial.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">6. Uso Aceitável</h2>
            <p>Você concorda em não utilizar o Serviço para:</p>
            <ul className="list-disc list-inside mt-3 space-y-2 text-sm">
              <li>Publicar ou distribuir conteúdo ilegal, difamatório ou que viole direitos de terceiros;</li>
              <li>Tentar acessar sistemas ou dados de outros usuários;</li>
              <li>Fazer engenharia reversa ou tentar extrair o código-fonte da plataforma;</li>
              <li>Usar a plataforma de forma que prejudique sua disponibilidade para outros usuários.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">7. Disponibilidade do Serviço</h2>
            <p>
              Nos esforçamos para manter o Serviço disponível 24 horas por dia, 7 dias por semana, mas não garantimos disponibilidade ininterrupta. Manutenções programadas serão informadas com antecedência sempre que possível.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">8. Limitação de Responsabilidade</h2>
            <p>
              O AuthorApp não se responsabiliza por perdas de dados decorrentes de falhas técnicas, ataques cibernéticos ou uso inadequado do Serviço. Recomendamos que você mantenha cópias locais de seus textos mais importantes.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">9. Alterações nos Termos</h2>
            <p>
              Podemos atualizar estes Termos periodicamente. Notificaremos os usuários ativos por e-mail sobre mudanças significativas. O uso continuado do Serviço após as alterações constitui aceitação dos novos Termos.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-[#111] mb-3">10. Contato</h2>
            <p>
              Dúvidas sobre estes Termos? Entre em contato: <a href="mailto:suporte@authorapp.com.br" className="text-[#111] font-medium underline underline-offset-2">suporte@authorapp.com.br</a>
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

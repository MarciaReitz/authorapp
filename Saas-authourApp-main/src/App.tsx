import { useState, useEffect, useRef } from 'react';
import { 
  BookOpen, Clock, Mic, Save, Trash2, FileText, 
  Settings, LogIn, LogOut, Play, Pause, RotateCcw,
  Music, Sparkles, Mail, Lock, UserPlus, LayoutDashboard, ShieldCheck, Download, Zap, User,
  HelpCircle, X
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { motion, AnimatePresence } from "motion/react";
import { supabase } from './supabase';
import { GoogleGenAI } from "@google/genai";
import { jsPDF } from "jspdf";
import { generateAIContent } from './services/aiService';
import LandingPage from './LandingPage';
import TermsPage from './TermsPage';
import PrivacyPage from './PrivacyPage';
import { KIWIFY_LINKS, SUPPORT_EMAIL } from './constants';

// --- Tipos ---
interface Usuario {
  id: string;
  email: string;
}

interface Nota {
  id: string;
  user_id: string;
  text: string;
  source: string;
  created_at: string;
}

// --- Constantes ---
const BASE_DE_CONHECIMENTO_INTERNA = [
  { id: '1', title: 'A Jornada do Herói', category: 'Estrutura', type: 'technique', content: 'Estrutura clássica de 12 etapas para narrativas épicas, focando no arco de transformação do protagonista.' },
  { id: '2', title: 'Sobre a Escrita (Stephen King)', category: 'Técnica', type: 'book', content: 'Foco em "escrever com a porta fechada, revisar com a porta aberta". Valoriza a telepatia entre autor e leitor.' },
  { id: '3', title: 'Save the Cat', category: 'Estrutura', type: 'book', content: 'Método de beat sheet para garantir que o ritmo da história mantenha o interesse do público.' },
  { id: '4', title: 'Show, Don\'t Tell', category: 'Técnica', type: 'technique', content: 'Técnica de permitir que o leitor experimente a história através de ações, palavras e subtexto, em vez de exposição direta.' },
  { id: '5', title: 'O Método Snowflake', category: 'Estrutura', type: 'technique', content: 'Processo de design de romance que começa com uma frase simples e se expande organicamente.' }
];

const LINKS_DE_MUSICA = {
  baroque: "https://www.youtube.com/embed/jgpJVI3tDbY",
  classical: "https://www.youtube.com/embed/GRxofEmo3HA",
  relax: "https://www.youtube.com/embed/lFcSrYw-ARY"
};

const DICAS_DIARIAS = [
  "Escreva antes de julgar a qualidade do texto.",
  "Uma ideia anotada hoje pode virar capítulo amanhã.",
  "Constância vence inspiração esporádica.",
  "Rascunhos imperfeitos constroem livros reais.",
  "Escrever um pouco todos os dias muda o manuscrito."
];

function TelaDeAutenticacao({ onLogin, isConfigured, setSettingsStatus, settingsStatus }: { onLogin: (user: Usuario) => void, isConfigured: boolean, setSettingsStatus: any, settingsStatus: any }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isConfigured) {
      setError('Supabase não configurado. Verifique os Secrets.');
      return;
    }
    setLoading(true);
    setError('');

    // Set the preference in localStorage for our custom storage in supabase.ts
    localStorage.setItem('supabase.auth.rememberMe', rememberMe.toString());

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.user) {
          setSettingsStatus({ message: 'Cadastro realizado! Verifique seu e-mail ou faça login.', type: 'success' });
          setTimeout(() => setSettingsStatus(null), 5000);
          setIsSignUp(false);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data.user) {
          onLogin({ id: data.user.id, email: data.user.email || '' });
        }
      }
    } catch (err: any) {
      setError(err.message || 'Ocorreu um erro na autenticação.');
      setSettingsStatus({ message: err.message || 'Ocorreu um erro na autenticação.', type: 'error' });
      setTimeout(() => setSettingsStatus(null), 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ffffff] p-6 content">
      <div className="card max-w-md w-full p-6 sm:p-10">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-[#111] p-3 rounded-2xl mb-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#111]">AuthorApp</h1>
          <p className="text-[#6f6f6a] mt-2">Sua jornada literária começa aqui</p>
          <div className="mt-4 px-4 py-1.5 bg-emerald-50 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-wider border border-emerald-100">
            7 Dias de Teste Grátis Inclusos
          </div>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-[#111] mb-2">E-mail</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6f6f6a]" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-[#e9e9e7] rounded-xl bg-[#fafafa] outline-none focus:border-[#111] transition-all"
                placeholder="seu@email.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#111] mb-2">Senha</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#6f6f6a]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-[#e9e9e7] rounded-xl bg-[#fafafa] outline-none focus:border-[#111] transition-all"
                placeholder="••••••••"
              />
            </div>
          </div>

          {!isSignUp && (
            <div className="flex items-center gap-2 py-1">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-[#111] rounded border-[#e9e9e7] focus:ring-[#111]"
              />
              <label htmlFor="rememberMe" className="text-sm font-medium text-[#6f6f6a] cursor-pointer select-none">
                Manter logado
              </label>
            </div>
          )}

          {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
          
          {settingsStatus && (
            <div className={`p-3 rounded-xl text-sm font-medium animate-in fade-in slide-in-from-top-2 ${
              settingsStatus.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
            }`}>
              {settingsStatus.message}
            </div>
          )}

          {!isConfigured && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 text-xs">
              <strong>Atenção:</strong> Supabase não configurado. O login não funcionará.
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#111] hover:bg-[#333] text-white py-3.5 rounded-xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <span className="animate-pulse">Processando...</span>
            ) : isSignUp ? (
              <><UserPlus className="w-5 h-5" /> Cadastrar</>
            ) : (
              <><LogIn className="w-5 h-5" /> Entrar</>
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-[#e9e9e7] text-center">
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            className="text-sm font-bold text-[#111] hover:underline"
          >
            {isSignUp ? 'Já tem uma conta? Entre agora' : 'Não tem uma conta? Cadastre-se'}
          </button>
        </div>

        <div className="mt-8 p-4 bg-blue-50 rounded-2xl border border-blue-100">
          <h4 className="text-xs font-bold text-blue-700 uppercase tracking-widest mb-2 flex items-center gap-2">
            <Zap className="w-3 h-3" /> Dica: Use como App
          </h4>
          <p className="text-[11px] text-blue-600 leading-relaxed">
            Para uma melhor experiência no celular, toque em <strong>Compartilhar</strong> (iOS) ou nos <strong>três pontinhos</strong> (Android) e selecione <strong>"Adicionar à Tela de Início"</strong>.
          </p>
        </div>

        <p className="mt-8 text-center text-xs text-[#6f6f6a]">
          Dúvidas? <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#111] font-medium hover:underline">{SUPPORT_EMAIL}</a>
        </p>
      </div>
    </div>
  );
}

// --- Components ---
function HelpTooltip({ text }: { text: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative inline-block ml-2">
      <button 
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        className="text-[#6f6f6a] hover:text-[#111] transition-colors focus:outline-none"
        aria-label="Ajuda"
      >
        <HelpCircle className="w-4 h-4" />
      </button>
      
      <AnimatePresence>
        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-40" 
              onClick={() => setIsOpen(false)}
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 5 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 5 }}
              className="absolute left-0 bottom-full mb-2 w-48 p-3 bg-[#111] text-white text-[11px] leading-relaxed rounded-xl shadow-xl z-50 font-medium"
            >
              <div className="flex justify-between items-start mb-1">
                <span className="text-amber-400 font-bold uppercase tracking-widest text-[9px]">Dica</span>
                <button onClick={() => setIsOpen(false)}>
                  <X className="w-3 h-3 opacity-50 hover:opacity-100" />
                </button>
              </div>
              {text}
              <div className="absolute left-4 top-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#111]" />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  // --- Estado ---
  const [secaoAtiva, setSecaoAtiva] = useState('dashboard');
  const [usuarioAtual, setUsuarioAtual] = useState<Usuario | null>(null);
  const [isPremium, setIsPremium] = useState(false);
  const [trialEndsAt, setTrialEndsAt] = useState<string | null>(null);
  const [isTrialExpired, setIsTrialExpired] = useState(false);
  const [showLanding, setShowLanding] = useState(true);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [sessionLoading, setSessionLoading] = useState(true);
  const [notas, setNotas] = useState<Nota[]>([]);
  
  // Estado do Timer
  const [tempoRestante, setTempoRestante] = useState(0);
  const [tempoAtivo, setTempoAtivo] = useState(false);
  const [tempoPausado, setTempoPausado] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Estado de Notas & Ditado
  const [inputNota, setInputNota] = useState('');
  const [ouvindo, setOuvindo] = useState(false);
  const recognitionRef = useRef<any>(null);

  // Estado do Relatório
  const [idsNotasSelecionadas, setIdsNotasSelecionadas] = useState<Set<string>>(new Set());
  const [saidaRelatorio, setSaidaRelatorio] = useState('');
  const [gerando, setGerando] = useState(false);
  const [categoriaRelatorio, setCategoriaRelatorio] = useState('ficcao');
  const limitePalavrasRelatorio = 150;

  // Estado de Configurações & Música
  const [categoriaMusica, setCategoriaMusica] = useState<keyof typeof LINKS_DE_MUSICA>('baroque');
  const [urlMusicaAtiva, setUrlMusicaAtiva] = useState('');
  const [statusConfiguracoes, setStatusConfiguracoes] = useState<{ message: string, type: 'success' | 'error' } | null>(null);
  const [inspiracaoDiaria, setInspiracaoDiaria] = useState(DICAS_DIARIAS[new Date().getDate() % DICAS_DIARIAS.length]);

  const isSupabaseConfigured = 
    import.meta.env.VITE_SUPABASE_URL && 
    import.meta.env.VITE_SUPABASE_URL !== 'MY_SUPABASE_URL' &&
    import.meta.env.VITE_SUPABASE_ANON_KEY &&
    import.meta.env.VITE_SUPABASE_ANON_KEY !== 'MY_SUPABASE_ANON_KEY';

  // --- Efeitos ---
  useEffect(() => {
    const checkUser = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setUsuarioAtual({ id: session.user.id, email: session.user.email || '' });
          const metadata = session.user.user_metadata;
          setIsPremium(metadata?.subscription_status === 'premium');
          if (metadata?.trial_ends_at) {
            setTrialEndsAt(metadata.trial_ends_at);
            setIsTrialExpired(new Date() > new Date(metadata.trial_ends_at));
          }
          setShowLanding(false);
        }
      } finally {
        setSessionLoading(false);
      }
    };
    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUsuarioAtual({ id: session.user.id, email: session.user.email || '' });
        const metadata = session.user.user_metadata;
        setIsPremium(metadata?.subscription_status === 'premium');
        if (metadata?.trial_ends_at) {
          setTrialEndsAt(metadata.trial_ends_at);
          setIsTrialExpired(new Date() > new Date(metadata.trial_ends_at));
        }
        setShowLanding(false);
      } else {
        setUsuarioAtual(null);
        setIsPremium(false);
        setTrialEndsAt(null);
        setIsTrialExpired(false);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (usuarioAtual && !isPremium && !trialEndsAt) {
      const initTrial = async () => {
        try {
          const response = await fetch('/api/auth/init-trial', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId: usuarioAtual.id })
          });
          const data = await response.json();
          if (data.trial_ends_at) {
            setTrialEndsAt(data.trial_ends_at);
            setIsTrialExpired(new Date() > new Date(data.trial_ends_at));
          } else if (data.metadata?.trial_ends_at) {
            setTrialEndsAt(data.metadata.trial_ends_at);
            setIsTrialExpired(new Date() > new Date(data.metadata.trial_ends_at));
          }
        } catch (err) {
          console.error("Erro ao inicializar trial:", err);
        }
      };
      initTrial();
    }
  }, [usuarioAtual, isPremium, trialEndsAt]);

  useEffect(() => {
    const fetchDailyInspiration = async () => {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: "Gere uma frase curta (máximo 15 palavras) de inspiração ou dica prática para um escritor. Em português do Brasil. Seja poético mas direto.",
        });
        if (response.text) {
          setInspiracaoDiaria(response.text.replace(/"/g, '').trim());
        }
      } catch (err) {
        console.error("Erro ao buscar inspiração da IA:", err);
      }
    };
    fetchDailyInspiration();
  }, []);

  useEffect(() => {
    if (usuarioAtual) {
      fetchNotes();
    } else {
      setNotas([]);
      setIdsNotasSelecionadas(new Set());
      setSaidaRelatorio('');
    }
  }, [usuarioAtual]);

  // Efeito do Timer
  useEffect(() => {
    if (tempoAtivo && !tempoPausado && tempoRestante > 0) {
      timerRef.current = setInterval(() => {
        setTempoRestante((prev) => prev - 1);
      }, 1000);
    } else if (tempoAtivo && tempoRestante === 0) {
      setTempoAtivo(false);
      if (timerRef.current) clearInterval(timerRef.current);
      setStatusConfiguracoes({ message: "Sessão de escrita finalizada.", type: 'success' });
      setTimeout(() => setStatusConfiguracoes(null), 5000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (recognitionRef.current) recognitionRef.current.stop();
    };
  }, [tempoAtivo, tempoPausado, tempoRestante]);

  // --- Métodos de Autenticação ---
  const logout = async () => {
    await supabase.auth.signOut();
    setUsuarioAtual(null);
    setSecaoAtiva('dashboard');
  };

  // --- Métodos de API ---
  const fetchNotes = async () => {
    if (!usuarioAtual) return;
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('user_id', usuarioAtual.id)
        .order('created_at', { ascending: false });
      
      if (error) {
        console.error("Erro na busca do Supabase:", error);
        return;
      }
      if (data) setNotas(data);
    } catch (err) {
      console.error("Erro ao carregar notas", err);
    }
  };

  const saveNote = async () => {
    if (!usuarioAtual) {
      setStatusConfiguracoes({ message: "Faça login antes de salvar.", type: 'error' });
      setTimeout(() => setStatusConfiguracoes(null), 3000);
      return;
    }
    if (!inputNota.trim()) return;

    try {
      const { error } = await supabase
        .from('notes')
        .insert([{
          user_id: usuarioAtual.id,
          text: inputNota.trim(),
          source: 'text'
        }]);
      
      if (error) {
        console.error("Erro na inserção do Supabase:", error);
        setStatusConfiguracoes({ message: `Erro ao salvar nota: ${error.message}`, type: 'error' });
        setTimeout(() => setStatusConfiguracoes(null), 5000);
        return;
      }
      
      setInputNota('');
      fetchNotes();
    } catch (err: any) {
      console.error("Erro inesperado ao salvar nota:", err);
      setStatusConfiguracoes({ message: "Erro inesperado ao salvar nota.", type: 'error' });
      setTimeout(() => setStatusConfiguracoes(null), 5000);
    }
  };

  const deleteNote = async (noteId: string) => {
    if (!usuarioAtual) return;

    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', noteId)
        .eq('user_id', usuarioAtual.id);
      
      if (error) throw error;
      
      fetchNotes();
      const novasSelecionadas = new Set(idsNotasSelecionadas);
      novasSelecionadas.delete(noteId);
      setIdsNotasSelecionadas(novasSelecionadas);
    } catch (err) {
      console.error("Erro ao excluir nota", err);
    }
  };

  const generateReport = async () => {
    if (!usuarioAtual) {
      setStatusConfiguracoes({ message: "Faça login antes.", type: 'error' });
      setTimeout(() => setStatusConfiguracoes(null), 3000);
      return;
    }
    if (idsNotasSelecionadas.size === 0) {
      setStatusConfiguracoes({ message: "Selecione ao menos uma nota.", type: 'error' });
      setTimeout(() => setStatusConfiguracoes(null), 3000);
      return;
    }

    setGerando(true);
    setSaidaRelatorio('');
    
    try {
      const notasSelecionadas = notas.filter(n => idsNotasSelecionadas.has(n.id));
      const notasUnidas = notasSelecionadas.map((n, i) => `${i + 1}. ${n.text}`).join("\n");
      
      const labelCategoria = {
        'romance': 'Romance',
        'ficcao': 'Ficção Científica/Fantasia',
        'autobiografia': 'Autobiografia/Memórias',
        'poesia': 'Poesia',
        'ensaio': 'Ensaio/Não-ficção',
        'terror': 'Terror/Suspense'
      }[categoriaRelatorio] || 'Geral';

      const prompt = `Você é um assistente de escrita criativa especializado no gênero: ${labelCategoria}. 
Sua tarefa é gerar um relatório coeso, inspirador e EXTREMAMENTE CONCISO.

DIRETRIZES CRÍTICAS:
1. SEJA DIRETO: Evite introduções longas ou conclusões genéricas. Vá direto aos insights.
2. NÃO ALUCINE: Baseie-se estritamente nas notas fornecidas.
3. LIMITE RÍGIDO: O relatório deve ter no MÁXIMO ${limitePalavrasRelatorio} palavras. Menos é melhor.
4. TOM: Adequado para o gênero ${labelCategoria}.

ESTRUTURA DO RELATÓRIO:
[Título Curto]

Ideias selecionadas:
${notasUnidas}

Interpretação Analítica:
- [Insights rápidos e conexões temáticas]

Próximos passos:
- [Ação 1]
- [Ação 2]`;

      const texto = await generateAIContent({ 
        prompt,
        libraryContext: BASE_DE_CONHECIMENTO_INTERNA.map(item => `[${item.type.toUpperCase()}] ${item.title}: ${item.content}`).join('\n'),
        useSearch: true 
      });
      setSaidaRelatorio(texto);
      
    } catch (err: any) {
      console.error("Erro ao gerar relatório:", err);
      setStatusConfiguracoes({ 
        message: `Erro ao gerar relatório: ${err.message || 'Falha na IA'}. Verifique se as chaves de API estão configuradas.`, 
        type: 'error' 
      });
      setTimeout(() => setStatusConfiguracoes(null), 7000);
    } finally {
      setGerando(false);
    }
  };

  const saveOriginalNotes = () => {
    if (idsNotasSelecionadas.size === 0) {
      setStatusConfiguracoes({ message: "Selecione ao menos uma nota.", type: 'error' });
      setTimeout(() => setStatusConfiguracoes(null), 3000);
      return;
    }
    const notasSelecionadas = notas.filter(n => idsNotasSelecionadas.has(n.id));
    const notasUnidas = notasSelecionadas.map((n, i) => `${i + 1}. ${n.text}`).join("\n\n");
    setSaidaRelatorio(`### Notas Originais Selecionadas\n\n${notasUnidas}`);
  };

  const exportToPDF = () => {
    if (!saidaRelatorio) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 20;
    const maxLineWidth = pageWidth - (margin * 2);
    
    // Título
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("AuthorApp - Relatório de Escrita", margin, 30);
    
    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(100);
    doc.text(`Gerado em: ${new Date().toLocaleString('pt-BR')}`, margin, 40);
    
    doc.setDrawColor(200);
    doc.line(margin, 45, pageWidth - margin, 45);
    
    // Conteúdo
    doc.setFontSize(12);
    doc.setTextColor(31, 31, 31);
    
    // Limpeza simples de markdown para texto no PDF
    const textoLimpo = saidaRelatorio
      .replace(/### /g, '')
      .replace(/\*\* /g, '')
      .replace(/\*\*/g, '')
      .replace(/_ /g, '')
      .replace(/_/g, '');

    const textoDividido = doc.splitTextToSize(textoLimpo, maxLineWidth);
    doc.text(textoDividido, margin, 60);
    
    doc.save(`Relatorio_AuthorApp_${new Date().getTime()}.pdf`);
    
    setStatusConfiguracoes({ message: "PDF exportado com sucesso!", type: 'success' });
    setTimeout(() => setStatusConfiguracoes(null), 3000);
  };

  // --- Métodos do Timer ---
  const startTimer = (minutos: number) => {
    setTempoRestante(minutos * 60);
    setTempoAtivo(true);
    setTempoPausado(false);
  };

  const togglePause = () => setTempoPausado(!tempoPausado);
  
  const resetTimer = () => {
    setTempoAtivo(false);
    setTempoPausado(false);
    setTempoRestante(0);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  const formatTime = (segundos: number) => {
    const m = Math.floor(segundos / 60);
    const s = segundos % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  };

  // --- Método de Ditado ---
  const toggleDictation = () => {
    if (ouvindo) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setOuvindo(false);
      return;
    }

    // @ts-ignore
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setStatusConfiguracoes({ message: "Ditado por voz não suportado neste navegador.", type: 'error' });
      setTimeout(() => setStatusConfiguracoes(null), 5000);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = "pt-BR";
      recognition.interimResults = false;
      recognition.continuous = true; // Keep listening until manually stopped
      recognitionRef.current = recognition;

      recognition.onstart = () => {
        setOuvindo(true);
      };
      
      recognition.onresult = (event: any) => {
        let transcricaoFinal = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            transcricaoFinal += event.results[i][0].transcript;
          }
        }
        if (transcricaoFinal) {
          setInputNota(prev => prev + (prev ? ' ' : '') + transcricaoFinal);
        }
      };

      recognition.onerror = (event: any) => {
        console.error("Erro no reconhecimento de voz:", event.error);
        if (event.error === 'not-allowed') {
          setStatusConfiguracoes({ message: "Acesso ao microfone negado. Verifique as permissões do seu navegador.", type: 'error' });
        } else if (event.error !== 'aborted') {
          setStatusConfiguracoes({ message: "Erro no reconhecimento de voz: " + event.error, type: 'error' });
        }
        setTimeout(() => setStatusConfiguracoes(null), 5000);
        setOuvindo(false);
      };

      recognition.onend = () => {
        // Só define como falso se não paramos manualmente
        setOuvindo(false);
        recognitionRef.current = null;
      };

      recognition.start();
    } catch (err) {
      console.error("Falha ao iniciar reconhecimento de voz:", err);
      setOuvindo(false);
    }
  };

  const toggleNoteSelection = (id: string) => {
    const novasSelecionadas = new Set(idsNotasSelecionadas);
    if (novasSelecionadas.has(id)) {
      novasSelecionadas.delete(id);
    } else {
      novasSelecionadas.add(id);
    }
    setIdsNotasSelecionadas(novasSelecionadas);
  };

  // --- Auxiliares de UI ---
  const BotaoNavegacao = ({ id, icon: Icon, label }: { id: string, icon: any, label: string }) => (
    <button
      onClick={() => setSecaoAtiva(id)}
      className={`flex flex-col md:flex-row items-center justify-center gap-1 md:gap-3 w-full px-2 py-2 md:px-[14px] md:py-[12px] rounded-[14px] transition-all border ${
        secaoAtiva === id 
          ? 'bg-[#ffffff] text-[#111] border-[#e9e9e7] font-medium' 
          : 'bg-transparent text-[#6f6f6a] border-transparent hover:bg-[#fafafa] hover:text-[#111]'
      }`}
    >
      <Icon className="w-5 h-5 md:w-5 md:h-5" />
      <span className="text-[10px] md:text-sm font-bold md:font-medium">{label}</span>
    </button>
  );

  const getTrialDaysLeft = () => {
    if (!trialEndsAt) return 0;
    const diff = new Date(trialEndsAt).getTime() - new Date().getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  };

  if (sessionLoading) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-[#fdfdfb]">
        <div className="w-12 h-12 border-4 border-[#111] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (showTerms) {
    return <TermsPage onBack={() => setShowTerms(false)} />;
  }

  if (showPrivacy) {
    return <PrivacyPage onBack={() => setShowPrivacy(false)} />;
  }

  if (!usuarioAtual && showLanding) {
    return <LandingPage onStart={() => setShowLanding(false)} onTerms={() => setShowTerms(true)} onPrivacy={() => setShowPrivacy(true)} />;
  }

  if (!usuarioAtual) {
    return <TelaDeAutenticacao onLogin={setUsuarioAtual} isConfigured={isSupabaseConfigured} setSettingsStatus={setStatusConfiguracoes} settingsStatus={statusConfiguracoes} />;
  }

  if (isTrialExpired && !isPremium) {
    return (
      <div className="min-h-screen bg-[#fdfdfb] flex items-center justify-center p-6">
        <div className="card max-w-md w-full p-10 text-center space-y-6">
          <div className="bg-red-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-3xl font-bold text-[#111]">Seu período de teste expirou</h2>
          <p className="text-[#6f6f6a] leading-relaxed">
            Esperamos que tenha gostado do <strong>AuthorApp</strong>. Para continuar acessando suas notas e ferramentas de IA, ative sua assinatura premium.
          </p>
          <div className="pt-4 space-y-3">
            <a 
              href={KIWIFY_LINKS.annual}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#111] text-white py-4 rounded-xl font-bold hover:bg-[#333] transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" /> Ativar Plano Premium
            </a>
            <button 
              onClick={logout}
              className="w-full bg-white border border-[#e9e9e7] text-[#6f6f6a] py-3 rounded-xl font-medium hover:bg-[#fafafa] transition-all flex items-center justify-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Sair da Conta
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row h-screen bg-transparent text-[#1f1f1f] font-sans selection:bg-[#111111] selection:text-white">
      
      {/* Conteúdo Principal */}
      <main className="content overflow-y-auto order-1 md:order-2 pb-40 md:pb-8">
        <div className="max-w-4xl mx-auto">
          
          {/* Banner de Contador de Dias de Teste (Novo local fixo no topo) */}
          {!isPremium && trialEndsAt && getTrialDaysLeft() > 0 && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between gap-6 mb-10 shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="bg-blue-600 p-3 rounded-2xl shadow-blue-200 shadow-lg">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="text-center sm:text-left">
                  <h4 className="font-bold text-[#111] leading-tight text-lg">Seu Período de Teste Grátis</h4>
                  <p className="text-sm text-blue-800 font-medium opacity-80">Você ainda tem <strong className="text-blue-600">{getTrialDaysLeft()} dias</strong> de acesso total e ilimitado.</p>
                </div>
              </div>
              <a 
                href={KIWIFY_LINKS.annual}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto bg-[#111] text-white px-8 py-3.5 rounded-2xl text-sm font-bold hover:bg-[#333] transition-all shadow-xl shadow-black/10 text-center whitespace-nowrap"
              >
                🚀 Ativar AuthorApp Premium
              </a>
            </motion.div>
          )}
          {!isSupabaseConfigured && (
            <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-2xl text-red-800">
              <h3 className="font-bold flex items-center gap-2 mb-1">
                <Settings className="w-4 h-4" /> Configuração Necessária
              </h3>
              <p className="text-sm">
                As chaves do Supabase não foram configuradas. O login e o salvamento de notas não funcionarão. 
                Por favor, adicione <strong>VITE_SUPABASE_URL</strong> e <strong>VITE_SUPABASE_ANON_KEY</strong> no menu de Secrets.
              </p>
            </div>
          )}

          {/* Dashboard Section */}
          {secaoAtiva === 'dashboard' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <header>
                <div className="flex items-center gap-2 text-[#6f6f6a] mb-1">
                  <BookOpen className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-widest">AuthorApp</span>
                </div>
                <h2 className="text-3xl font-bold text-[#111111] mb-1 tracking-tight flex items-center gap-3">
                  Bem-vindo(a)
                  {isPremium && (
                    <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full uppercase tracking-widest font-bold border border-emerald-200">
                      Premium
                    </span>
                  )}
                </h2>
                <p className="text-[#6f6f6a]">Pronto para escrever sua próxima obra-prima?</p>
              </header>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.button 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSecaoAtiva('notes')} 
                  className="card hover:border-[#111111] transition-all text-center flex flex-col items-center group"
                >
                  <Mic className="w-6 h-6 text-[#111111] mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-[#111111] flex items-center">
                    Gravar Ideia
                    <HelpTooltip text="Clique para falar e a IA transformará sua voz em texto automaticamente." />
                  </h4>
                  <p className="text-sm text-[#6f6f6a] mt-1">Use o ditado por voz</p>
                </motion.button>
                <motion.button 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSecaoAtiva('notes')} 
                  className="card hover:border-[#111111] transition-all text-center flex flex-col items-center group"
                >
                  <FileText className="w-6 h-6 text-[#111111] mb-4 group-hover:scale-110 transition-transform" />
                  <h4 className="font-bold text-[#111111] flex items-center">
                    Escrever Nota
                    <HelpTooltip text="Digite seus pensamentos, rascunhos ou lembretes para sua história." />
                  </h4>
                  <p className="text-sm text-[#6f6f6a] mt-1">Capture pensamentos rápidos</p>
                </motion.button>
              </div>

              {usuarioAtual && (
                <div>
                  <h3 className="text-xl font-bold text-[#111111] mb-4 tracking-tight">Notas Recentes</h3>
                  <div className="space-y-4">
                    <AnimatePresence>
                      {notas.slice(0, 3).map((nota, index) => (
                        <motion.div 
                          key={nota.id} 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.4 + (index * 0.1) }}
                          className="card flex flex-col items-center group"
                        >
                          <div className="w-full text-center">
                            <p className="text-[#1f1f1f]">{nota.text}</p>
                            <p className="text-xs text-[#6f6f6a] mt-3 font-medium">{new Date(nota.created_at).toLocaleString('pt-BR')}</p>
                          </div>
                          <button 
                            onClick={() => deleteNote(nota.id)}
                            className="mt-3 text-[#6f6f6a] hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
                            title="Excluir nota"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                    {notas.length === 0 && (
                      <p className="text-[#6f6f6a] italic">Nenhuma nota encontrada.</p>
                    )}
                  </div>
                </div>
              )}

              <footer className="mt-12 pt-8 border-t border-[#e9e9e7]">
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="card bg-[#fafafa]/50 border-dashed"
                >
                  <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#6f6f6a] mb-3">Inspiração do Dia (IA)</h3>
                  <p className="text-lg font-serif italic text-[#111111] leading-relaxed">"{inspiracaoDiaria}"</p>
                </motion.div>
              </footer>
            </div>
          )}

          {/* Seção de Foco */}
          {secaoAtiva === 'focus' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-4xl font-bold text-[#111111] tracking-tight flex items-center">
                Foco & Timer
                <HelpTooltip text="Um cronômetro para ajudar você a se concentrar na escrita sem distrações." />
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="card text-center flex flex-col justify-center">
                  <div className="text-7xl sm:text-8xl font-mono font-light text-[#111111] mb-10 tracking-tighter">
                    {formatTime(tempoRestante)}
                  </div>
                  
                  {!tempoAtivo ? (
                    <div className="flex justify-center gap-3">
                      <button onClick={() => startTimer(25)} className="bg-[#fafafa] border border-[#e9e9e7] hover:bg-[#111111] hover:text-white hover:border-[#111111] text-[#1f1f1f] px-6 py-3 rounded-xl font-medium transition-colors">
                        25 min
                      </button>
                      <button onClick={() => startTimer(45)} className="bg-[#fafafa] border border-[#e9e9e7] hover:bg-[#111111] hover:text-white hover:border-[#111111] text-[#1f1f1f] px-6 py-3 rounded-xl font-medium transition-colors">
                        45 min
                      </button>
                      <button onClick={() => startTimer(60)} className="bg-[#fafafa] border border-[#e9e9e7] hover:bg-[#111111] hover:text-white hover:border-[#111111] text-[#1f1f1f] px-6 py-3 rounded-xl font-medium transition-colors">
                        60 min
                      </button>
                    </div>
                  ) : (
                    <div className="flex justify-center gap-3">
                      <button onClick={togglePause} className="bg-[#111111] text-white px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2">
                        {tempoPausado ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
                        {tempoPausado ? 'Retomar' : 'Pausar'}
                      </button>
                      <button onClick={resetTimer} className="bg-white border border-[#e9e9e7] hover:bg-red-50 hover:text-red-600 hover:border-red-200 text-[#1f1f1f] px-6 py-3 rounded-xl font-medium transition-colors flex items-center gap-2">
                        <RotateCcw className="w-5 h-5" /> Cancelar
                      </button>
                    </div>
                  )}
                </div>

                <div className="card">
                  <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-[#111111] tracking-tight">
                    <Music className="w-5 h-5" /> 
                    Trilha Sonora
                    <HelpTooltip text="Escolha uma música ambiente para ajudar na sua concentração." />
                  </h3>
                  <div className="flex flex-col gap-3 mb-6">
                    <select 
                      value={categoriaMusica}
                      onChange={(e) => setCategoriaMusica(e.target.value as keyof typeof LINKS_DE_MUSICA)}
                      className="w-full p-3 border border-[#e9e9e7] rounded-xl bg-white outline-none focus:border-[#111111] text-[#1f1f1f]"
                    >
                      <option value="baroque">Barroco (Foco Profundo)</option>
                      <option value="classical">Clássica (Criatividade)</option>
                      <option value="relax">Relaxante (Leitura/Revisão)</option>
                    </select>
                    <button 
                      onClick={() => setUrlMusicaAtiva(LINKS_DE_MUSICA[categoriaMusica])}
                      className="w-full bg-[#111111] hover:bg-[#333333] text-white px-6 py-3 rounded-xl font-medium transition-colors"
                    >
                      Tocar Música
                    </button>
                  </div>
                  
                  {urlMusicaAtiva ? (
                    <div className="aspect-video rounded-xl overflow-hidden bg-white border border-[#e9e9e7]">
                      <iframe 
                        src={urlMusicaAtiva} 
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                        allowFullScreen
                      ></iframe>
                    </div>
                  ) : (
                    <div className="aspect-video rounded-xl bg-white border border-dashed border-[#e9e9e7] flex items-center justify-center text-[#6f6f6a] text-sm">
                      Selecione uma trilha para começar
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Seção de Notas */}
          {secaoAtiva === 'notes' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-4xl font-bold text-[#111111] tracking-tight flex items-center">
                Ideias & Notas
                <HelpTooltip text="Aqui você pode escrever ou ditar suas ideias para que a IA as analise depois." />
              </h2>

              <div className="card">
                <textarea
                  value={inputNota}
                  onChange={(e) => setInputNota(e.target.value)}
                  placeholder="O que está na sua mente?"
                  className="w-full p-4 border border-[#e9e9e7] rounded-xl bg-[#fafafa] outline-none focus:border-[#111111] min-h-[120px] resize-y mb-4 text-[#1f1f1f] placeholder:text-[#6f6f6a]"
                />
                <div className="flex justify-between items-center">
                  <button 
                    onClick={toggleDictation}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-colors ${
                      ouvindo 
                        ? 'bg-red-50 text-red-600 border border-red-200 animate-pulse' 
                        : 'bg-white border border-[#e9e9e7] text-[#1f1f1f] hover:bg-[#fafafa]'
                    }`}
                  >
                    <Mic className="w-5 h-5" />
                    {ouvindo ? 'Ouvindo... (Fale agora)' : 'Ditado por Voz'}
                  </button>
                  {ouvindo && <span className="text-xs text-[#6f6f6a] animate-pulse">O texto aparecerá após uma breve pausa na fala.</span>}
                  
                  <button 
                    onClick={saveNote}
                    disabled={!inputNota.trim() || !usuarioAtual}
                    className="flex items-center gap-2 bg-[#111111] hover:bg-[#333333] disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl font-medium transition-colors"
                  >
                    <Save className="w-5 h-5" /> Salvar Nota
                  </button>
                </div>
                {!usuarioAtual && <p className="text-red-500 text-sm mt-3 font-medium">Faça login para salvar notas.</p>}
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#111111] tracking-tight mb-4 flex items-center">
                  Suas Notas
                  <HelpTooltip text="Lista de todas as suas ideias salvas." />
                </h3>
                <div className="space-y-4">
                  <AnimatePresence>
                    {notas.map((nota, index) => (
                      <motion.div 
                        key={nota.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ delay: index * 0.05 }}
                        className="card flex flex-col items-center group hover:border-[#111111] transition-colors"
                      >
                        <div className="w-full text-center">
                          <p className="text-[#1f1f1f] whitespace-pre-wrap">{nota.text}</p>
                          <div className="text-xs text-[#6f6f6a] mt-3 font-medium flex items-center justify-center gap-2">
                            <span>{new Date(nota.created_at).toLocaleString('pt-BR')}</span>
                            <span>•</span>
                            <span className="uppercase tracking-wider">{nota.source}</span>
                          </div>
                        </div>
                        <button 
                          onClick={() => deleteNote(nota.id)}
                          className="mt-4 text-[#6f6f6a] hover:text-red-600 p-2 rounded-lg hover:bg-red-50 transition-colors"
                          title="Excluir nota"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                {notas.length === 0 && usuarioAtual && (
                  <div className="text-center py-16 text-[#6f6f6a] border border-dashed border-[#e9e9e7] rounded-2xl bg-[#fafafa]">
                    Nenhuma nota salva ainda.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Seção de Relatórios */}
          {secaoAtiva === 'report' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-4xl font-bold text-[#111111] tracking-tight">Relatório de Escrita com IA</h2>
              <p className="text-[#6f6f6a] text-lg">Selecione as notas que deseja incluir para que a IA gere um resumo coeso e inspirador.</p>

              {!usuarioAtual ? (
                <div className="bg-yellow-50 text-yellow-800 p-4 rounded-xl border border-yellow-200 font-medium">
                  Faça login para usar o gerador de relatórios.
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Seleção */}
                  <div className="card h-fit">
                    <h3 className="font-bold mb-6 flex items-center justify-between text-[#111111]">
                      <span className="flex items-center">
                        Selecione as Notas
                        <HelpTooltip text="Escolha quais notas você quer que a IA analise para criar o relatório." />
                      </span>
                      <span className="text-xs font-bold text-[#111111] bg-[#fafafa] border border-[#e9e9e7] px-2 py-1 rounded-md">
                        {idsNotasSelecionadas.size} selecionadas
                      </span>
                    </h3>
                    <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                      {notas.map(nota => (
                        <label 
                          key={nota.id} 
                          className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-colors ${
                            idsNotasSelecionadas.has(nota.id) 
                              ? 'border-[#111111] bg-[#fafafa]' 
                              : 'border-[#e9e9e7] hover:bg-[#fafafa]'
                          }`}
                        >
                          <input 
                            type="checkbox" 
                            checked={idsNotasSelecionadas.has(nota.id)}
                            onChange={() => toggleNoteSelection(nota.id)}
                            className="mt-1 w-4 h-4 text-[#111111] rounded focus:ring-[#111111] border-[#e9e9e7]"
                          />
                          <div className="flex-1">
                            <p className="text-sm text-[#1f1f1f] line-clamp-2">{nota.text}</p>
                            <p className="text-xs text-[#6f6f6a] mt-2 font-medium">{new Date(nota.created_at).toLocaleDateString('pt-BR')}</p>
                          </div>
                        </label>
                      ))}
                      {notas.length === 0 && (
                        <p className="text-[#6f6f6a] italic text-sm">Nenhuma nota disponível.</p>
                      )}
                    </div>
                    
                    <div className="mt-8 pt-6 border-t border-[#e9e9e7] space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-[10px] font-bold uppercase tracking-widest text-[#6f6f6a] mb-2">Gênero Literário</label>
                          <select 
                            value={categoriaRelatorio}
                            onChange={(e) => setCategoriaRelatorio(e.target.value)}
                            className="w-full p-3 bg-[#fafafa] border border-[#e9e9e7] rounded-xl text-sm outline-none focus:border-[#111111]"
                          >
                            <option value="romance">Romance</option>
                            <option value="ficcao">Ficção Científica/Fantasia</option>
                            <option value="autobiografia">Autobiografia/Memórias</option>
                            <option value="poesia">Poesia</option>
                            <option value="ensaio">Ensaio/Não-ficção</option>
                            <option value="terror">Terror/Suspense</option>
                          </select>
                        </div>
                      </div>

                      <motion.button 
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={generateReport}
                        disabled={idsNotasSelecionadas.size === 0 || gerando}
                        className="w-full bg-[#111111] hover:bg-[#333333] disabled:opacity-50 disabled:cursor-not-allowed text-white px-6 py-3.5 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-sm"
                      >
                        {gerando ? (
                          <span className="animate-pulse">Gerando Relatório...</span>
                        ) : (
                          <>
                            <Sparkles className="w-5 h-5" /> Gerar Relatório com IA
                          </>
                        )}
                      </motion.button>
                      <p className="text-[10px] text-[#6f6f6a] text-center italic">
                        A IA utilizará sua base interna de <strong>Conhecimento Literário</strong> para refinar seus insights.
                      </p>

                      <motion.button 
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        onClick={saveOriginalNotes}
                        disabled={idsNotasSelecionadas.size === 0}
                        className="w-full bg-white border border-[#e9e9e7] hover:bg-[#fafafa] disabled:opacity-50 disabled:cursor-not-allowed text-[#1f1f1f] px-6 py-3.5 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 shadow-sm"
                      >
                        <Save className="w-5 h-5" /> Salvar Notas Originais
                      </motion.button>
                    </div>
                  </div>

                  {/* Saída */}
                  <div className="card min-h-[400px]">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="font-bold text-[#111111] flex items-center">
                        Resultado
                        <HelpTooltip text="Aqui aparecerá a análise da IA baseada nas notas que você selecionou." />
                      </h3>
                      <div className="flex gap-2">
                        {saidaRelatorio && (
                          <>
                            <motion.button 
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={exportToPDF}
                              className="text-xs text-blue-600 hover:bg-blue-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 font-medium border border-blue-100"
                              title="Exportar para PDF"
                            >
                              <Download className="w-3.5 h-3.5" /> PDF
                            </motion.button>
                            <motion.button 
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              onClick={() => setSaidaRelatorio('')}
                              className="text-xs text-red-600 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1 font-medium border border-red-100"
                              title="Limpar relatório"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Limpar
                            </motion.button>
                          </>
                        )}
                      </div>
                    </div>
                    {saidaRelatorio ? (
                      <div className="prose prose-stone max-w-none prose-p:leading-relaxed prose-headings:text-[#111111] prose-a:text-[#111111] prose-strong:text-[#111111]">
                        <ReactMarkdown>{saidaRelatorio}</ReactMarkdown>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col items-center justify-center text-[#6f6f6a] text-center space-y-4 py-12">
                        <Sparkles className="w-12 h-12 opacity-20" />
                        <p className="font-medium">O relatório gerado pela IA aparecerá aqui.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Settings Section */}
          {secaoAtiva === 'settings' && (
            <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <h2 className="text-4xl font-bold text-[#111111] tracking-tight">Configurações</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="card">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center">
                      <User className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#111111] flex items-center">
                        Sua Conta
                        <HelpTooltip text="Gerencie seu e-mail e o status da sua assinatura premium." />
                      </h3>
                      <p className="text-xs text-[#6f6f6a] font-medium">Gerencie sua assinatura e dados</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-[#fafafa] rounded-2xl border border-[#e9e9e7]">
                      <p className="text-[10px] text-[#6f6f6a] uppercase font-bold mb-1">E-mail</p>
                      <p className="text-sm font-bold text-[#111] truncate">{usuarioAtual?.email}</p>
                    </div>

                    <div className="p-4 bg-[#fafafa] rounded-2xl border border-[#e9e9e7]">
                      <p className="text-[10px] text-[#6f6f6a] uppercase font-bold mb-1">Status da Assinatura</p>
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-bold text-[#111]">
                          {isPremium ? (
                            <span className="text-emerald-600 flex items-center gap-1">
                              <ShieldCheck className="w-4 h-4" /> Premium Ativo
                            </span>
                          ) : (
                            <span className="text-amber-600">Período de Teste</span>
                          )}
                        </p>
                        {!isPremium && trialEndsAt && (
                          <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-100 font-bold">
                            Expira em: {new Date(trialEndsAt).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>

                    {!isPremium && (
                      <div className="pt-2">
                        <a 
                          href={KIWIFY_LINKS.annual}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full bg-[#111111] hover:bg-[#333333] text-white py-4 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-black/5"
                        >
                          <Sparkles className="w-5 h-5 text-amber-400" />
                          Assinar Premium Agora
                        </a>
                        <p className="text-[10px] text-center text-[#6f6f6a] mt-3 font-medium">
                          Libere IA ilimitada e modo Foco avançado.
                        </p>
                      </div>
                    )}
                  </div>

                  {statusConfiguracoes && (
                    <div className={`mt-6 p-3 rounded-xl text-sm font-medium animate-in fade-in slide-in-from-top-2 ${
                      statusConfiguracoes.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
                    }`}>
                      {statusConfiguracoes.message}
                    </div>
                  )}
                </div>

                <div className="card border-blue-100 bg-blue-50/30">
                  <div className="flex items-center gap-3 mb-4">
                    <ShieldCheck className="w-6 h-6 text-blue-600" />
                    <h3 className="text-xl font-bold text-[#111111] tracking-tight flex items-center">
                      Privacidade
                      <HelpTooltip text="Informações sobre como protegemos seus dados e sua propriedade intelectual." />
                    </h3>
                  </div>
                  <div className="space-y-4 text-sm text-[#4a4a4a] leading-relaxed">
                    <p>
                      Sua privacidade e a segurança dos seus dados são nossa prioridade máxima. Para dúvidas, contate <a href={`mailto:${SUPPORT_EMAIL}`} className="text-[#111] font-bold underline">{SUPPORT_EMAIL}</a>.
                    </p>
                    <ul className="list-disc pl-5 space-y-2 text-xs">
                      <li><strong>Criptografia:</strong> Dados armazenados com segurança.</li>
                      <li><strong>Propriedade:</strong> Você retém 100% da propriedade intelectual.</li>
                      <li><strong>IA Ética:</strong> Não treinamos modelos públicos com suas notas.</li>
                    </ul>
                    <button 
                      onClick={() => logout()}
                      className="w-full mt-4 flex items-center justify-center gap-2 bg-white border border-red-100 text-red-600 py-3 rounded-xl font-bold hover:bg-red-50 transition-colors text-xs"
                    >
                      <LogOut className="w-4 h-4" /> Encerrar Sessão
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      <aside className="w-full md:w-[260px] bg-[#ffffff]/95 backdrop-blur-md border-t md:border-t-0 md:border-r border-[#e9e9e7] py-4 md:py-7 px-4 md:px-[22px] flex flex-col justify-between shrink-0 relative z-10 order-2 md:order-1 sticky bottom-0 md:static">
        <div>
          <div className="hidden md:flex items-center justify-center mb-8">
            <h1 className="text-[24px] font-semibold flex items-center gap-2 tracking-[-0.03em] text-[#111]">
              <BookOpen className="w-6 h-6" />
              AuthorApp
            </h1>
          </div>
          
          <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0 no-scrollbar">
            <BotaoNavegacao id="dashboard" icon={LayoutDashboard} label="Início" />
            <BotaoNavegacao id="focus" icon={Clock} label="Foco" />
            <BotaoNavegacao id="notes" icon={FileText} label="Notas" />
            <BotaoNavegacao id="report" icon={Sparkles} label="IA" />
            <BotaoNavegacao id="settings" icon={Settings} label="Conta" />
          </nav>
        </div>

        <div className="hidden md:block mt-12 pt-6 border-t border-[#e9e9e7]">
          <div className="flex flex-col gap-3">
            {!isPremium && trialEndsAt && (
              <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100 mb-2">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[9px] font-bold text-emerald-700 uppercase tracking-widest">Teste Grátis</span>
                  <span className="text-[9px] font-bold text-emerald-600">{getTrialDaysLeft()}d restantes</span>
                </div>
                <div className="w-full bg-emerald-200 h-1 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${(getTrialDaysLeft() / 7) * 100}%` }}
                    className="bg-emerald-600 h-full"
                  />
                </div>
              </div>
            )}
            <div className="text-sm text-[#6f6f6a] truncate font-medium text-center">
              {usuarioAtual.email}
            </div>
            {isPremium && (
              <div className="flex items-center justify-center gap-1.5 py-1 px-3 bg-emerald-50 text-emerald-700 rounded-full border border-emerald-100 mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="text-[10px] font-bold uppercase tracking-wider">Assinante Premium</span>
              </div>
            )}
            <button 
              onClick={logout}
              className="flex items-center justify-center gap-2 bg-white border border-[#e9e9e7] text-[#1f1f1f] py-2.5 px-4 rounded-xl font-medium hover:bg-[#fafafa] transition-colors w-full"
            >
              <LogOut className="w-4 h-4" /> Sair
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}

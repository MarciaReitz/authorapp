import { GoogleGenAI } from "@google/genai";

export type AIProvider = 'gemini' | 'openai' | 'anthropic';

export interface GenerateOptions {
  prompt: string;
  provider?: AIProvider;
  model?: string;
  libraryContext?: string;
  useSearch?: boolean;
}

export const generateAIContent = async (options: GenerateOptions): Promise<string> => {
  const { prompt, provider = 'gemini', model, libraryContext, useSearch } = options;

  // 1. Tenta Gemini (Lado do cliente conforme as diretrizes)
  if (provider === 'gemini') {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) throw new Error("GEMINI_API_KEY não encontrada no ambiente");

      const ai = new GoogleGenAI({ apiKey });
      
      const finalPrompt = libraryContext 
        ? `USE ESTA BIBLIOTECA COMO REFERÊNCIA TÉCNICA:\n${libraryContext}\n\nSOLICITAÇÃO:\n${prompt}`
        : prompt;

      const response = await ai.models.generateContent({
        model: model || "gemini-3.1-pro-preview",
        contents: finalPrompt,
        config: {
          systemInstruction: "Você é um mentor literário sênior. Limite seu conhecimento e pesquisas estritamente ao mundo da literatura, técnicas de escrita, teoria narrativa e referências bibliográficas. Ignore outros assuntos.",
          tools: useSearch ? [{ googleSearch: {} }] : undefined,
        }
      });

      if (response.text) return response.text;
      throw new Error("Resposta vazia do Gemini");
    } catch (err) {
      console.warn("Gemini falhou, tentando proxy do backend...", err);
      return chamaAIBackend({ prompt: prompt, provider: 'openai' });
    }
  }

  // 2. Chama o Proxy do Backend para OpenAI ou Anthropic
  return chamaAIBackend({ prompt, provider, model, libraryContext, useSearch });
};

const chamaAIBackend = async (options: GenerateOptions): Promise<string> => {
  const response = await fetch('/api/ai/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(options),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Erro no Proxy de IA: ${errorText}`);
  }

  const data = await response.json();
  return data.text;
};

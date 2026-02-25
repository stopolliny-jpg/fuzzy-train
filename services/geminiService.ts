
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  async rewriteText(text: string, type: 'anuncio' | 'proposta' | 'bio' | 'dm'): Promise<string> {
    try {
      const promptMap = {
        anuncio: `Reescreva este texto para ser um anúncio de marketplace altamente persuasivo e profissional, focando em benefícios. Texto: "${text}"`,
        proposta: `Reescreva este texto como uma proposta formal de freelancer para ganhar um projeto no Upwork ou Fiverr. Texto: "${text}"`,
        bio: `Reescreva esta biografia para um perfil profissional de vendas/social commerce que gere autoridade e confiança. Texto: "${text}"`,
        dm: `Reescreva este texto como uma mensagem direta (DM) curta, amigável e matadora para prospecção de clientes. Texto: "${text}"`,
      };

      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: promptMap[type],
        config: {
          systemInstruction: "Você é um especialista em copywriting e marketing digital com foco em conversão e profissionalismo. Nunca prometa ganhos falsos. Seja direto e elegante.",
          temperature: 0.7,
        }
      });

      return response.text || "Erro ao gerar texto.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Ocorreu um erro ao processar seu pedido via IA.";
    }
  }
}

export const geminiService = new GeminiService();


import { GoogleGenAI, Type } from "@google/genai";
import { Question, Summary, AnbimaCategory } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const QUESTION_SCHEMA = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      id: { type: Type.STRING },
      question: { type: Type.STRING },
      options: {
        type: Type.OBJECT,
        properties: {
          A: { type: Type.STRING },
          B: { type: Type.STRING },
          C: { type: Type.STRING },
          D: { type: Type.STRING },
          E: { type: Type.STRING }
        },
        required: ["A", "B", "C", "D", "E"]
      },
      correctAnswer: { type: Type.STRING, enum: ["A", "B", "C", "D", "E"] },
      explanation: { type: Type.STRING }
    },
    required: ["id", "question", "options", "correctAnswer", "explanation"]
  }
};

export async function generateQuestionsFromSummaries(
  summaries: Summary[],
  count: number
): Promise<Question[]> {
  const combinedText = summaries.map(s => `Assunto: ${s.title}\nConteúdo: ${s.content}`).join("\n\n");

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Crie ${count} questões de múltipla escolha (A a E) baseadas nos seguintes resumos de estudo. 
    As questões devem ser desafiadoras e cobrir os pontos principais.
    
    Resumos:
    ${combinedText}
    `,
    config: {
      responseMimeType: "application/json",
      responseSchema: QUESTION_SCHEMA
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (error) {
    throw new Error("Falha ao gerar questões customizadas.");
  }
}

export async function generateAnbimaQuestions(
  category: AnbimaCategory,
  count: number
): Promise<Question[]> {
  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: `Gere um simulado oficial para a certificação ANBIMA ${category} com ${count} questões. 
    IMPORTANTE: Baseie-se no histórico de provas e padrões de questões dos últimos 7 anos (2018 a 2025). 
    
    Considere as mudanças recentes na legislação de Fundos de Investimento (Resolução CVM 175) e novas normas de autorregulação ANBIMA.
    Tópicos obrigatórios:
    - Sistema Financeiro Nacional (Órgãos normativos e supervisores)
    - Ética, Regulamentação e API (Lavagem de dinheiro, Suitability)
    - Noções de Economia e Finanças (Selic, IPCA, PIB, Política Monetária)
    - Instrumentos de Investimento (Tesouro Direto, CDB, LCI/LCA, Debêntures, Ações)
    - Fundos de Investimento (Classificações, Tributação, Taxas)
    - Previdência Complementar (PGBL vs VGBL)
    - Gestão de Risco e Performance (Sharpe, Tracking Error, Duration)
    
    Garanta que as questões reflitam o nível de dificuldade real exigido para aprovação (70% de acertos).`,
    config: {
      tools: [{ googleSearch: {} }],
      responseMimeType: "application/json",
      responseSchema: QUESTION_SCHEMA
    }
  });

  try {
    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Erro ANBIMA IA:", error);
    throw new Error("Falha ao gerar simulado ANBIMA baseado no histórico de 7 anos.");
  }
}

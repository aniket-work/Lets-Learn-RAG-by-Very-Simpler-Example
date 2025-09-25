import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set. Please ensure it is configured.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });
const model = 'gemini-2.5-flash';

export const analyzeDocument = async (documentContent: string, question: string): Promise<string> => {
  if (!documentContent.trim() || !question.trim()) {
    throw new Error("Document content and question cannot be empty.");
  }

  const prompt = `
    You are an expert AI assistant specialized in analyzing documents. Your task is to answer the user's question based *only* on the content of the document provided.
    - Read the document carefully.
    - Provide a concise and accurate answer to the question.
    - If the information needed to answer the question is not present in the document, you must explicitly state: "The answer to this question cannot be found in the provided document."
    - Do not use any external knowledge. Your response should be based solely on the text provided.

    --- DOCUMENT START ---
    ${documentContent}
    --- DOCUMENT END ---

    --- QUESTION ---
    ${question}
    --- ANSWER ---
  `;

  try {
    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Gemini API Error: ${error.message}`);
    }
    throw new Error("An unknown error occurred while communicating with the Gemini API.");
  }
};

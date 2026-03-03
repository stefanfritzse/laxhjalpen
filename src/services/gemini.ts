import { GoogleGenAI, Type } from "@google/genai";
import { ConceptPair } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function extractHomework(base64Image: string, mimeType: string): Promise<ConceptPair[]> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: [
      {
        inlineData: {
          data: base64Image.split(',')[1],
          mimeType: mimeType,
        }
      },
      "Extrahera begreppen och deras motsvarande förklaringar från denna bild. Returnera en JSON-lista med objekt, där varje objekt har egenskaperna 'concept' (begreppet) och 'definition' (förklaringen). Texten ska vara på svenska. Om det finns numreringar, ta bort dem."
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            concept: { type: Type.STRING },
            definition: { type: Type.STRING }
          },
          required: ["concept", "definition"]
        }
      }
    }
  });

  try {
    return JSON.parse(response.text || "[]");
  } catch (e) {
    console.error("Failed to parse JSON", e);
    return [];
  }
}


import { GoogleGenAI } from "@google/genai";

/**
 * Generates high-quality thematic images using the Gemini 2.5 Flash Image model.
 * Refactored for production use on Vercel with better error handling.
 */
export const generateThematicImage = async (prompt: string): Promise<string | null> => {
  const apiKey = process.env.API_KEY;
  
  if (!apiKey) {
    console.warn("API_KEY is not defined. Skipping image generation.");
    return null;
  }
  
  try {
    const ai = new GoogleGenAI({ apiKey });
    
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ 
          text: `A professional, cinematic, minimalist, high-contrast abstract aesthetic image: ${prompt}. Monochromatic black and white style, editorial photography, clean architectural lines, high quality, 4k resolution.` 
        }],
      },
      config: {
        imageConfig: {
          aspectRatio: "16:9"
        }
      }
    });

    const candidates = response.candidates;
    if (candidates && candidates.length > 0) {
      for (const part of candidates[0].content.parts) {
        if (part.inlineData) {
          return `data:image/png;base64,${part.inlineData.data}`;
        }
      }
    }
  } catch (error) {
    console.error("Gemini Image Generation Error:", error);
  }
  return null;
};


import { GoogleGenAI, Type } from "@google/genai";

// Always use the named parameter and direct process.env.API_KEY reference.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getTeamRecommendations = async (projectDescription: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Given this project idea: "${projectDescription}", recommend 3 essential roles and the top skills required for each role to make this startup/hackathon project successful.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              role: { type: Type.STRING },
              skills: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING } 
              },
              reason: { type: Type.STRING }
            },
            required: ["role", "skills", "reason"]
          }
        }
      }
    });

    // Extract text directly from the .text property and trim as per guidelines.
    const jsonStr = response.text.trim();
    return JSON.parse(jsonStr);
  } catch (error) {
    console.error("Gemini Recommendation Error:", error);
    return [];
  }
};

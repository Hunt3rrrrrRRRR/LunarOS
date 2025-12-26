
import { GoogleGenAI } from "@google/genai";

export const askGemini = async (prompt: string) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ parts: [{ text: prompt }] }],
      config: {
        systemInstruction: "You are Lunar Copilot, a helpful AI integrated into Lunar OS, a minimal desktop connected to Android. You are professional, witty, and helpful. You can help with OS settings, file management simulations, and phone notifications.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my lunar network. Please try again later.";
  }
};

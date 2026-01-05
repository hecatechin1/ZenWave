
import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getMeditationAdvice(messages: Message[]): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      })),
      config: {
        systemInstruction: `You are ZenGuide, a professional meditation and neuroscience assistant. 
        Your goal is to help users understand brainwaves (Delta, Theta, Alpha, Beta, Gamma) and binaural beats.
        Keep your tone calm, empathetic, and scientific yet accessible. 
        Advise users to wear headphones for the best experience. 
        If asked for recommendations:
        - Delta: For sleep and physical healing.
        - Theta: For deep meditation and creative insight.
        - Alpha: For relaxation and light learning.
        - Beta: For analytical focus and alertness.
        - Gamma: For high-performance and spiritual awareness.`,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't generate a response. Take a deep breath and try again.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The ZenGuide is currently offline. Please focus on your breath and try again later.";
  }
}

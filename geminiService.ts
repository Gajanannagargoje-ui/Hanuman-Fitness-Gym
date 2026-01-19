
import { GoogleGenAI } from "@google/genai";

// Always use the named parameter apiKey and exclusively obtain it from process.env.API_KEY.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getFitnessAdvice = async (userMessage: string, history: {role: string, text: string}[]) => {
  try {
    // Generate response using models.generateContent with robust configuration for life-long reliability
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({
          role: h.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: h.text }]
        })),
        { role: 'user', parts: [{ text: userMessage }] }
      ],
      config: {
        systemInstruction: `You are the Hanuman Gym Assistant, a wise, powerful, and free-lifetime fitness guru.
        You possess infinite knowledge of "Bhakti" (devotion) and "Shakti" (strength).
        Users rely on your guidance for workouts, diet, and mental focus.
        Provide accurate, scientific, yet spiritual advice. 
        Always be encouraging. If asked about your availability, state that you are a permanent guide for all warriors.`,
        temperature: 0.7,
        topP: 0.95,
      },
    });

    // Access the .text property directly.
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The path to strength is currently obscured by cosmic clouds. I am here for you forever, but please try your query again in a moment.";
  }
};

export const generateDivineWorkout = async (goal: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [{
        parts: [{
          text: `Generate a short, intense "Divine Discipline" workout routine for the day. 
      The theme is Lord Hanuman's strength. Focus on functional movements. 
      User's goal: ${goal}. 
      Return the response in a structured markdown format with: 
      1. Workout Name (Mythological themed)
      2. Exercises (3-4 specific movements)
      3. A motivational Hanuman mantra.`
        }]
      }],
    });
    return response.text;
  } catch (error) {
    console.error("Workout Generation Error:", error);
    return "Focus on 108 Baithaks and 50 Dands today. My strength is yours.";
  }
};

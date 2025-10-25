
import { GoogleGenAI } from "@google/genai";

// Assume API_KEY is set in the environment
const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

export const getRouteInsights = async (pickup: string, dropoff: string): Promise<string> => {
  if (!API_KEY) {
    return "Gemini API key is not configured. Route insights are unavailable.";
  }

  try {
    const prompt = `You are a helpful assistant for delivery riders in Calabar, Nigeria. 
    Provide a brief, optimized route summary and potential traffic warnings for a motorcycle delivery.
    Keep the language simple, direct, and easy to scan. Use bullet points.
    
    Pickup: ${pickup}
    Dropoff: ${dropoff}
    
    Example response format:
    **Route Suggestion:**
    *   Head towards Goldie Street and connect to the highway.
    *   Take the Marian Road exit.
    
    **Traffic Alert:**
    *   Heavy traffic expected around Watt Market junction.
    *   Possible congestion near the stadium.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    
    return response.text;
  } catch (error) {
    console.error("Error fetching route insights from Gemini:", error);
    return "Could not fetch route insights at this time. Please rely on your map application.";
  }
};

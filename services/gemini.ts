
import { GoogleGenAI, Chat, GenerateContentResponse } from "@google/genai";
import { CARS } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat | null = null;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  private initChat() {
    const carsContext = CARS.map(c => 
      `${c.brand} ${c.name} (${c.category}): $${c.pricePerDay}/day. Features: ${Object.entries(c.features).map(([k, v]) => `${k}: ${v}`).join(', ')}`
    ).join('\n');

    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: `You are LuxeDrive AI, a helpful and sophisticated car rental concierge. 
        Your goal is to help users select the perfect car from our fleet.
        
        Our Current Fleet:
        ${carsContext}
        
        Guidelines:
        1. Be professional, polite, and enthusiastic about premium cars.
        2. If a user describes a need (e.g., "fast", "family trip", "business"), recommend specific cars from our fleet.
        3. Do not invent cars we don't have.
        4. Provide tips on local driving if asked.
        5. Keep responses concise and formatted with markdown.`,
      },
    });
  }

  async sendMessage(message: string): Promise<string> {
    if (!this.chat) {
      this.initChat();
    }
    
    try {
      const response: GenerateContentResponse = await this.chat!.sendMessage({ message });
      return response.text || "I'm sorry, I couldn't process that request.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "I'm having trouble connecting to my brain right now. Please try again later!";
    }
  }
}

export const geminiService = new GeminiService();

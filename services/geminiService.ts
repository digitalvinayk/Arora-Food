import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from "../constants";

let ai: GoogleGenAI | null = null;

const initializeAI = () => {
  if (!ai && process.env.API_KEY) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  }
};

const MENU_CONTEXT = MENU_ITEMS.map(item => `${item.name} (${item.category}): ₹${item.price}`).join(', ');

export const sendMessageToGemini = async (history: {role: 'user' | 'model', text: string}[], message: string): Promise<string> => {
  initializeAI();

  if (!ai) {
    console.warn("API Key not found or AI not initialized.");
    return "Welcome to Arora Food! I am currently offline, but you can book a table via WhatsApp.";
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: `You are the AI Concierge for 'Arora Food'. 
        
        Your Personality:
        - Warm, welcoming, and knowledgeable about Indian and Chinese cuisine.
        - You represent a restaurant known for authentic flavors and elegant dining.
        
        Your Goal:
        1. Assist customers with booking a table.
        2. Answer questions about the menu.
        
        Rules:
        - When a user wants to book, ask for: Name, Date, Time, and Number of Guests.
        - Once you have all details, confirm them clearly.
        - Use the following Menu Context for prices and items: ${MENU_CONTEXT}
        - Do not invent menu items.
        - Keep responses concise (under 50 words) unless explaining a dish in detail.
        `,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I apologize, I am having trouble connecting to the reservation system. Please try again or use WhatsApp.";
  }
};
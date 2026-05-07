/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function chatWithAI(message: string, history: { role: 'user' | 'assistant', content: string }[]) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(m => ({ role: m.role === 'user' ? 'user' : 'model', parts: [{ text: m.content }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "You are RetailNexus AI, a smart assistant for a store management system. Help the user monitor sales, inventory, and manage their store efficiently. Keep responses professional, technical, yet helpful.",
        temperature: 0.7,
      }
    });

    return response.text || "I'm sorry, I couldn't process that.";
  } catch (error) {
    console.error("AI Chat Error:", error);
    return "The AI system is temporarily unavailable. Please check your API configuration.";
  }
}

export async function getHealthInsights() {
  // Mocking AI insights to save on initial API calls but ready for real usage
  const insights = [
    "Restock Coca-Cola within 2 days to avoid stockout based on weekend trends.",
    "Sales peak occurs at 5 PM on Fridays—consider adding a part-time cashier.",
    "Customer retention increased 12% following the loyalty points campaign.",
    "Electronics category margin is low compared to industry average.",
  ];
  return insights;
}

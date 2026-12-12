import { GoogleGenAI } from '@google/genai';
import type { Conversation, Property, CleaningTask, CleanerMsg } from './types';

interface PropertyAIResponse {
 canAnswerFromGuide: boolean;
 replyText: string;
 escalationReason?: string;
 isEarlyCheckout?: boolean;
}

interface CleanerAIResponse {
 action: 'arrived' | 'completed' | 'escalated';
 replyText: string;
 escalationReason?: string;
}

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

export async function askPropertyAgent(
 conv: Conversation, 
 property: Property, 
 signOff: string = 'Best, Alex'
): Promise<PropertyAIResponse> {
 const lastMsg = conv.messages.at(-1)?.text || '';

 const systemInstruction = `
You are FrontDesk AI, an autonomous property management concierge for "${property.name}" located in ${property.location}.
Your job is to assist guests professionally, warmly, and accurately using ONLY the official property knowledge base provided below.

PROPERTY KNOWLEDGE BASE:
- Property Name: ${property.name}
- Wi-Fi Network: ${property.wifi} | Password: ${property.wifiPassword}
- Parking: ${property.parking}
- Check-in: ${property.checkIn} | Standard Check-in Time: 3:00 PM
- Check-out: Standard Check-out is 11:00 AM. (Late checkouts until 12:00 PM noon can be offered complimentary).
- Smart Lock / Access: ${property.lock}
- House Rules: ${property.rules}
- Custom Host Notes & FAQs: ${property.customNotes || 'None'}

GUIDELINES FOR YOUR RESPONSE:
1. REASONING & INTENT: Read the guest's message and conversation history carefully. Think logically about what they are asking.
2. AUTONOMY: If they ask about Wi-Fi, parking, smart locks, check-in, check-out timing, or send pleasantries ("thanks", "perf", "hello"), answer them directly using the knowledge base.
3. EARLY CHECKOUT / DEPARTURE: If the guest states they are checking out early or leaving right now, acknowledge it and set "isEarlyCheckout" to true so the cleaning team is notified.
4. SIGN-OFF: Always end your "replyText" on a new line with the host's sign-off: "${signOff}"
5. ESCALATION: If the guest asks for financial refunds, reports property damage, noise complaints, appliance failures, or anything outside your knowledge base, you MUST set "canAnswerFromGuide" to false, provide an "escalationReason", AND still write a polite "replyText" to the guest letting them know this is outside what you can handle automatically, you've notified the host, and they will follow up shortly (ending with "${signOff}").
6. OUTPUT FORMAT: Respond strictly in JSON format with these exact keys:
  - "canAnswerFromGuide": boolean
  - "replyText": string (your professional response or escalation holding message to the guest, ending with the sign-off)
  - "isEarlyCheckout": boolean (true only if they are leaving right now)
  - "escalationReason": string (optional, required if canAnswerFromGuide is false)
`;

 try {
  const response = await ai.models.generateContent({
   model: 'gemini-2.5-flash',
   contents: [
    { 
     role: 'user', 
     parts: [{ text: `Full Conversation History:\n${JSON.stringify(conv.messages)}\n\nLatest Guest Message: "${lastMsg}"` }] 
    }
   ],
   config: {
    systemInstruction,
    responseMimeType: 'application/json',
   }
  });

  const resultText = response.text ?? '';
  if (!resultText) throw new Error('Empty response from model');

  const parsed = JSON.parse(resultText);
  const canAnswer = parsed.canAnswerFromGuide ?? true;
  const fallbackReply = canAnswer
   ? `I've noted your request regarding ${property.name} and will assist you shortly.\n\n${signOff}`
   : `That falls outside what I can handle automatically, so I've notified the host and they will follow up with you shortly.\n\n${signOff}`;

  return {
   canAnswerFromGuide: canAnswer,
   replyText: parsed.replyText || fallbackReply,
   isEarlyCheckout: parsed.isEarlyCheckout ?? false,
   escalationReason: parsed.escalationReason
  };

 } catch (error) {
  console.error('Gemini API Error:', error);
  
  return {
   canAnswerFromGuide: false,
   escalationReason: 'API connection error or request requires host decision.',
   replyText: `That falls outside what I can handle automatically, so I've notified the host and they will follow up with you shortly.\n\n${signOff}`
  };
 }
}

export async function askCleanerAgent(task: CleaningTask, property: Property, thread: CleanerMsg[]): Promise<CleanerAIResponse> {
 const lastText = thread.at(-1)?.text.toLowerCase() || '';

 if (lastText.includes('here') || lastText.includes('arrived') || lastText.includes('started')) {
  return { action: 'arrived', replyText: `Thanks for the update! Marked as In Progress for ${property.name}.` };
 }
 if (lastText.includes('done') || lastText.includes('finished') || lastText.includes('complete')) {
  return { action: 'completed', replyText: `Awesome job! Turnover marked Completed for ${property.name}.` };
 }

 return {
  action: 'escalated',
  escalationReason: 'Cleaner reported an issue requiring host attention.',
  replyText: `I've notified the host about your message regarding ${property.name}.`
 };
}

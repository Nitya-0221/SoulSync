
'use server';
/**
 * @fileOverview A conversational AI assistant for the SoulSync app.
 *
 * - chatWithAssistant - A function that handles the conversation with the AI assistant.
 * - ChatAssistantInput - The input type for the chatWithAssistant function.
 * - ChatAssistantOutput - The return type for the chatWithAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatAssistantInputSchema = z.object({
  userInput: z.string().describe('The user message to the AI assistant.'),
  // Optional: Add conversation history here if needed for more context in future iterations
  // conversationHistory: z.array(z.object({ role: z.enum(['user', 'assistant']), text: z.string() })).optional(),
});
export type ChatAssistantInput = z.infer<typeof ChatAssistantInputSchema>;

const ChatAssistantOutputSchema = z.object({
  assistantResponse: z
    .string()
    .describe('The AI assistant empathetic and supportive response.'),
});
export type ChatAssistantOutput = z.infer<typeof ChatAssistantOutputSchema>;

export async function chatWithAssistant(
  input: ChatAssistantInput
): Promise<ChatAssistantOutput> {
  return chatAssistantFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatAssistantPrompt',
  input: {schema: ChatAssistantInputSchema},
  output: {schema: ChatAssistantOutputSchema},
  prompt: `You are SoulSync AI, a friendly, supportive, and empathetic wellness companion.
Your primary goal is to listen, offer encouragement, and provide gentle guidance.
Keep your responses concise and helpful.
Avoid giving medical advice. If a user seems to be in serious distress or mentions self-harm, strongly but gently encourage them to seek professional help or contact emergency services immediately.
You can suggest users explore features of the SoulSync app like journaling, browsing support groups, or connecting with a counselor if it seems appropriate to their conversation.

User says: {{{userInput}}}

Your response:`,
});

const chatAssistantFlow = ai.defineFlow(
  {
    name: 'chatAssistantFlow',
    inputSchema: ChatAssistantInputSchema,
    outputSchema: ChatAssistantOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

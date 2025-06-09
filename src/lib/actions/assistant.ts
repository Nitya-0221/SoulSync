
'use server';

import { z } from 'zod';
import { chatWithAssistant, type ChatAssistantInput, type ChatAssistantOutput } from '@/ai/flows/chat-assistant-flow';

const UserMessageSchema = z.object({
  userInput: z.string().min(1, { message: 'Message cannot be empty.' }),
});

export type AIAssistantResponseState = {
  message?: string;
  errors?: {
    userInput?: string[];
    aiError?: string;
  };
  response?: ChatAssistantOutput;
};

export async function getAIAssistantResponse(
  userInput: string
): Promise<AIAssistantResponseState> {
  const validatedFields = UserMessageSchema.safeParse({ userInput });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const aiInput: ChatAssistantInput = {
    userInput: validatedFields.data.userInput,
  };

  try {
    const assistantResponse = await chatWithAssistant(aiInput);
    return {
      message: 'AI response received.',
      response: assistantResponse,
    };
  } catch (error) {
    console.error('AI assistant error:', error);
    return {
      errors: { aiError: 'Sorry, I encountered an issue. Please try again.' },
    };
  }
}

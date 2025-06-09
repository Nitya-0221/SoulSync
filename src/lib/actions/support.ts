'use server';

import { z } from 'zod';
import { summarizeSupportGroupConversations, type SummarizeSupportGroupConversationsInput, type SummarizeSupportGroupConversationsOutput } from '@/ai/flows/summarize-support-group-conversations';

const NewMessageSchema = z.object({
  groupId: z.string(),
  userId: z.string(),
  text: z.string().min(1, { message: "Message cannot be empty." }),
});

export type NewMessageState = {
  message?: string;
  errors?: {
    text?: string[];
    aiError?: string;
  };
  summary?: SummarizeSupportGroupConversationsOutput; // Optional: if we want to return summary
};

// This is a mock function. In a real app, you'd save to a database.
const MOCK_CONVERSATIONS: Record<string, { text: string }[]> = {};

export async function postMessageToGroup(
  prevState: NewMessageState | undefined,
  formData: FormData
): Promise<NewMessageState> {
  const validatedFields = NewMessageSchema.safeParse({
    groupId: formData.get('groupId'),
    userId: formData.get('userId'), // Assume userId is passed or derived
    text: formData.get('text'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { groupId, text } = validatedFields.data;

  // Mock: Add message to conversation
  if (!MOCK_CONVERSATIONS[groupId]) {
    MOCK_CONVERSATIONS[groupId] = [];
  }
  MOCK_CONVERSATIONS[groupId].push({ text });

  // For demonstration, let's try to summarize if conversation is long enough
  // This part is more for a moderator tool, but can be triggered here.
  // A user posting a message wouldn't typically see the summary directly.
  if (MOCK_CONVERSATIONS[groupId].length % 5 === 0) { // Summarize every 5 messages
    const conversationText = MOCK_CONVERSATIONS[groupId].map(m => m.text).join('\n');
    const aiInput: SummarizeSupportGroupConversationsInput = { conversationText };
    try {
      const summaryResult = await summarizeSupportGroupConversations(aiInput);
      console.log(`Summary for group ${groupId}:`, summaryResult.summary);
      // This summary wouldn't typically be returned to the user posting.
      // It's more for backend/moderator use.
      // We can include it in the state if needed for some specific UI.
      return { message: 'Message posted.', summary: summaryResult };
    } catch (error) {
      console.error('AI summarization error:', error);
      return { message: 'Message posted, but summarization failed.', errors: { aiError: 'Summarization failed.' } };
    }
  }

  return { message: 'Message posted successfully.' };
}

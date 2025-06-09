'use server';
/**
 * @fileOverview Summarizes support group conversations to identify key themes and issues.
 *
 * - summarizeSupportGroupConversations - A function that summarizes the conversation.
 * - SummarizeSupportGroupConversationsInput - The input type for the summarizeSupportGroupConversations function.
 * - SummarizeSupportGroupConversationsOutput - The return type for the summarizeSupportGroupConversations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeSupportGroupConversationsInputSchema = z.object({
  conversationText: z
    .string()
    .describe('The complete text of the support group conversation.'),
});
export type SummarizeSupportGroupConversationsInput = z.infer<
  typeof SummarizeSupportGroupConversationsInputSchema
>;

const SummarizeSupportGroupConversationsOutputSchema = z.object({
  summary: z
    .string()
    .describe(
      'A concise summary of the support group conversation, highlighting key themes, concerns, and any potential issues that require moderator attention.'
    ),
});
export type SummarizeSupportGroupConversationsOutput = z.infer<
  typeof SummarizeSupportGroupConversationsOutputSchema
>;

export async function summarizeSupportGroupConversations(
  input: SummarizeSupportGroupConversationsInput
): Promise<SummarizeSupportGroupConversationsOutput> {
  return summarizeSupportGroupConversationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeSupportGroupConversationsPrompt',
  input: {schema: SummarizeSupportGroupConversationsInputSchema},
  output: {schema: SummarizeSupportGroupConversationsOutputSchema},
  prompt: `You are a moderator tasked with summarizing support group conversations to identify key themes and potential issues requiring attention. Please provide a concise summary of the following conversation, highlighting any concerns or issues that a moderator should address:\n\n{{{conversationText}}}`,
});

const summarizeSupportGroupConversationsFlow = ai.defineFlow(
  {
    name: 'summarizeSupportGroupConversationsFlow',
    inputSchema: SummarizeSupportGroupConversationsInputSchema,
    outputSchema: SummarizeSupportGroupConversationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

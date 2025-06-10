
'use server';
/**
 * @fileOverview Generates thoughtful journal prompts.
 *
 * - generateJournalPrompts - A function that generates a list of journal prompts.
 * - GenerateJournalPromptsInput - The input type (optional theme).
 * - GenerateJournalPromptsOutput - The return type (array of prompt strings).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateJournalPromptsInputSchema = z.object({
  count: z.number().optional().default(3).describe('The number of prompts to generate.'),
  theme: z.string().optional().describe('An optional theme for the prompts (e.g., gratitude, self-reflection, overcoming challenges).'),
});
export type GenerateJournalPromptsInput = z.infer<typeof GenerateJournalPromptsInputSchema>;

const GenerateJournalPromptsOutputSchema = z.object({
  prompts: z.array(z.string()).describe('A list of generated journal prompts.'),
});
export type GenerateJournalPromptsOutput = z.infer<typeof GenerateJournalPromptsOutputSchema>;

export async function generateJournalPrompts(
  input?: GenerateJournalPromptsInput
): Promise<GenerateJournalPromptsOutput> {
  return generateJournalPromptsFlow(input || { count: 3 });
}

const prompt = ai.definePrompt({
  name: 'generateJournalPromptsPrompt',
  input: {schema: GenerateJournalPromptsInputSchema},
  output: {schema: GenerateJournalPromptsOutputSchema},
  prompt: `You are an insightful and empathetic AI. Generate {{{count}}} thoughtful journal prompts.
  {{#if theme}}
  The prompts should be related to the theme of: {{{theme}}}.
  {{else}}
  The prompts can cover general well-being, self-reflection, emotional awareness, or personal growth.
  {{/if}}
  Keep each prompt concise, open-ended, and encouraging for introspection.
  Return the prompts as a list of strings under the "prompts" key.`,
});

const generateJournalPromptsFlow = ai.defineFlow(
  {
    name: 'generateJournalPromptsFlow',
    inputSchema: GenerateJournalPromptsInputSchema,
    outputSchema: GenerateJournalPromptsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

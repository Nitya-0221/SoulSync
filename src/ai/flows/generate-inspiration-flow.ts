
'use server';
/**
 * @fileOverview Generates inspirational quotes or affirmations.
 *
 * - generateInspiration - A function that generates an inspirational message.
 * - GenerateInspirationInput - The input type (optional topic).
 * - GenerateInspirationOutput - The return type (the inspirational text).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInspirationInputSchema = z.object({
  topic: z.string().optional().describe('An optional topic for the inspiration (e.g., mindfulness, resilience, positivity).'),
});
export type GenerateInspirationInput = z.infer<typeof GenerateInspirationInputSchema>;

const GenerateInspirationOutputSchema = z.object({
  inspirationText: z.string().describe('The generated inspirational quote or affirmation.'),
});
export type GenerateInspirationOutput = z.infer<typeof GenerateInspirationOutputSchema>;

export async function generateInspiration(
  input?: GenerateInspirationInput
): Promise<GenerateInspirationOutput> {
  return generateInspirationFlow(input || {});
}

const prompt = ai.definePrompt({
  name: 'generateInspirationPrompt',
  input: {schema: GenerateInspirationInputSchema},
  output: {schema: GenerateInspirationOutputSchema},
  prompt: `You are a wise and uplifting AI. Generate a concise and powerful inspirational quote or affirmation.
  {{#if topic}}
  The theme should be related to: {{{topic}}}.
  {{else}}
  The theme can be general well-being, positivity, or inner strength.
  {{/if}}
  Keep it short, ideally one to two sentences.
  Output only the quote/affirmation itself.`,
});

const generateInspirationFlow = ai.defineFlow(
  {
    name: 'generateInspirationFlow',
    inputSchema: GenerateInspirationInputSchema,
    outputSchema: GenerateInspirationOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);

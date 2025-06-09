
// src/ai/flows/detect-emotional-distress.ts
'use server';

/**
 * @fileOverview Detects early signs of panic attacks or emotional distress using journal entries and contextual user notes.
 *
 * - detectEmotionalDistress - A function that analyzes user data for signs of emotional distress.
 * - DetectEmotionalDistressInput - The input type for the detectEmotionalDistress function.
 * - DetectEmotionalDistressOutput - The return type for the detectEmotionalDistress function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DetectEmotionalDistressInputSchema = z.object({
  journalEntry: z
    .string()
    .describe('A journal entry from the user, describing their current feelings and experiences.'),
  heartRateContext: z
    .string()
    .optional()
    .describe("Optional user-provided context about their heart rate (e.g., 'felt unusually high after a stressful meeting')."),
  sleepContext: z
    .string()
    .optional()
    .describe("Optional user-provided context about their sleep (e.g., 'didn't sleep well, woke up multiple times')."),
  activityContext: z
    .string()
    .optional()
    .describe("Optional user-provided context about their activity level (e.g., 'felt lethargic, skipped my usual walk')."),
});

export type DetectEmotionalDistressInput = z.infer<
  typeof DetectEmotionalDistressInputSchema
>;

const DetectEmotionalDistressOutputSchema = z.object({
  distressDetected: z
    .boolean()
    .describe('Whether or not emotional distress or a potential panic attack is detected.'),
  distressLevel: z
    .string()
    .describe(
      'The level of distress detected (e.g., none, low, medium, high). If no distress is detected, this should be set to none.'
    ),
  suggestedIntervention: z
    .string()
    .describe(
      'A suggested intervention based on the detected distress level (e.g., breathing exercises, grounding techniques, connect to counselor).'
    ),
});

export type DetectEmotionalDistressOutput = z.infer<
  typeof DetectEmotionalDistressOutputSchema
>;

export async function detectEmotionalDistress(
  input: DetectEmotionalDistressInput
): Promise<DetectEmotionalDistressOutput> {
  return detectEmotionalDistressFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectEmotionalDistressPrompt',
  input: {schema: DetectEmotionalDistressInputSchema},
  output: {schema: DetectEmotionalDistressOutputSchema},
  prompt: `You are an AI assistant specializing in detecting emotional distress and potential panic attacks based on user journal entries and supplementary contextual notes.

  Analyze the following information to determine if the user is experiencing emotional distress or is at risk of a panic attack. Provide a distress level (none, low, medium, high) and suggest an appropriate intervention.

  Journal Entry: {{{journalEntry}}}
  {{#if heartRateContext}}Heart Rate Context: {{{heartRateContext}}}{{/if}}
  {{#if sleepContext}}Sleep Context: {{{sleepContext}}}{{/if}}
  {{#if activityContext}}Activity Context: {{{activityContext}}}{{/if}}

  Consider the following factors when making your determination:
  - Expressions of anxiety, fear, hopelessness, or overwhelm in the journal entry.
  - Mentions of physiological symptoms like rapid heartbeat, shortness of breath, dizziness, or chest pain (as described in journal or context).
  - Descriptions of poor sleep quality, significant changes in sleep patterns, or fatigue (from journal or context).
  - Notes on decreased activity level or unusual physical sensations (from journal or context).
  - Sudden changes in behavior or mood indicated in the text.

  Set the distressDetected field to true if distress is detected, and provide a corresponding distressLevel and suggestedIntervention.
  If no distress is detected, set distressDetected to false, distressLevel to none, and leave suggestedIntervention blank or provide a generally positive/neutral affirmation.
`,
});

const detectEmotionalDistressFlow = ai.defineFlow(
  {
    name: 'detectEmotionalDistressFlow',
    inputSchema: DetectEmotionalDistressInputSchema,
    outputSchema: DetectEmotionalDistressOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

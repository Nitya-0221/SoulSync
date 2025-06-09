// src/ai/flows/detect-emotional-distress.ts
'use server';

/**
 * @fileOverview Detects early signs of panic attacks or emotional distress using journal entries and wearable data.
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
  heartRateData: z
    .string()
    .describe('Heart rate data from a wearable device, in JSON format.'),
  sleepData: z
    .string()
    .describe('Sleep pattern data from a wearable device, in JSON format.'),
  activityLevel: z
    .string()
    .describe('Activity level data from a wearable device, in JSON format.'),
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
      'The level of distress detected (e.g., low, medium, high). If no distress is detected, this should be set to none.'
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
  prompt: `You are an AI assistant specializing in detecting emotional distress and potential panic attacks based on user journal entries and wearable data.

  Analyze the following information to determine if the user is experiencing emotional distress or is at risk of a panic attack. Provide a distress level (none, low, medium, high) and suggest an appropriate intervention.

  Journal Entry: {{{journalEntry}}}
  Heart Rate Data: {{{heartRateData}}}
  Sleep Data: {{{sleepData}}}
  Activity Level: {{{activityLevel}}}

  Consider the following factors when making your determination:
  - Sudden changes in heart rate
  - Poor sleep quality or significant changes in sleep patterns
  - Decreased activity level
  - Expressions of anxiety, fear, or hopelessness in the journal entry

  Set the distressDetected field to true if distress is detected, and provide a corresponding distressLevel and suggestedIntervention.
  If no distress is detected, set distressDetected to false, distressLevel to none, and leave suggestedIntervention blank.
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

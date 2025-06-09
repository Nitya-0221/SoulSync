
'use server';

import { z } from 'zod';
import { detectEmotionalDistress, type DetectEmotionalDistressInput, type DetectEmotionalDistressOutput } from '@/ai/flows/detect-emotional-distress';

const JournalEntrySchema = z.object({
  entryText: z.string().min(10, { message: 'Journal entry must be at least 10 characters long.' }),
  heartRateContext: z.string().optional(),
  sleepContext: z.string().optional(),
  activityContext: z.string().optional(),
});

export type JournalAnalysisState = {
  message?: string;
  errors?: {
    entryText?: string[];
    heartRateContext?: string[];
    sleepContext?: string[];
    activityContext?: string[];
    aiError?: string;
  };
  analysis?: DetectEmotionalDistressOutput;
};

export async function analyzeJournalEntry(
  prevState: JournalAnalysisState | undefined,
  formData: FormData
): Promise<JournalAnalysisState> {
  const validatedFields = JournalEntrySchema.safeParse({
    entryText: formData.get('entryText'),
    heartRateContext: formData.get('heartRateContext'),
    sleepContext: formData.get('sleepContext'),
    activityContext: formData.get('activityContext'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const aiInput: DetectEmotionalDistressInput = {
    journalEntry: validatedFields.data.entryText,
    heartRateContext: validatedFields.data.heartRateContext,
    sleepContext: validatedFields.data.sleepContext,
    activityContext: validatedFields.data.activityContext,
  };

  try {
    const analysisResult = await detectEmotionalDistress(aiInput);
    return {
      message: 'Journal entry analyzed successfully.',
      analysis: analysisResult,
    };
  } catch (error) {
    console.error('AI analysis error:', error);
    return {
      errors: { aiError: 'Failed to analyze journal entry. Please try again later.' },
    };
  }
}

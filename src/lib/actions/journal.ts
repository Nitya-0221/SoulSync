'use server';

import { z } from 'zod';
import { detectEmotionalDistress, type DetectEmotionalDistressInput, type DetectEmotionalDistressOutput } from '@/ai/flows/detect-emotional-distress';

const JournalEntrySchema = z.object({
  entryText: z.string().min(10, { message: 'Journal entry must be at least 10 characters long.' }),
  // Mocking wearable data for now. In a real app, this would be fetched or passed.
  heartRateData: z.string().optional().default(JSON.stringify({ average: 70, variability: 45 })),
  sleepData: z.string().optional().default(JSON.stringify({ duration: 7.5, quality: 'good' })),
  activityLevel: z.string().optional().default(JSON.stringify({ steps: 8000, activeMinutes: 60 })),
});

export type JournalAnalysisState = {
  message?: string;
  errors?: {
    entryText?: string[];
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
    // Optionally get other fields if they are part of the form
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const aiInput: DetectEmotionalDistressInput = {
    journalEntry: validatedFields.data.entryText,
    heartRateData: validatedFields.data.heartRateData!, // Default values ensure these are present
    sleepData: validatedFields.data.sleepData!,
    activityLevel: validatedFields.data.activityLevel!,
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

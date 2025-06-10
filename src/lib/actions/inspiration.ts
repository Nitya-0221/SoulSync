
'use server';

import { generateInspiration, type GenerateInspirationOutput } from '@/ai/flows/generate-inspiration-flow';

export type InspirationState = {
  message?: string;
  errors?: {
    aiError?: string;
  };
  inspiration?: GenerateInspirationOutput;
};

export async function getInspirationalMessage(topic?: string): Promise<InspirationState> {
  try {
    const inspirationResponse = await generateInspiration({ topic });
    return {
      message: 'Inspiration received.',
      inspiration: inspirationResponse,
    };
  } catch (error) {
    console.error('AI inspiration error:', error);
    return {
      errors: { aiError: 'Sorry, I could not fetch an inspiration at this time. Please try again.' },
    };
  }
}

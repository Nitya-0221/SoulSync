'use client';

import { useState } from 'react';
import JournalEditor from '@/components/journal/JournalEditor';
import AnalysisDisplay from '@/components/journal/AnalysisDisplay';
import type { DetectEmotionalDistressOutput } from '@/ai/flows/detect-emotional-distress';
import { BookHeart } from 'lucide-react';

export default function JournalPage() {
  const [analysisResult, setAnalysisResult] = useState<DetectEmotionalDistressOutput | undefined>(undefined);

  const handleAnalysisComplete = (analysis: DetectEmotionalDistressOutput | undefined) => {
    setAnalysisResult(analysis);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <BookHeart className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">My Journal</h1>
      </div>
      <p className="text-lg text-foreground/80">
        Reflect on your thoughts and feelings. Our AI will provide insights to help you understand your emotional state.
      </p>
      
      <JournalEditor onAnalysisComplete={handleAnalysisComplete} />
      
      {analysisResult && <AnalysisDisplay analysis={analysisResult} />}
      
      {!analysisResult && (
        <div className="mt-6 p-4 text-center text-foreground/70 border border-dashed border-border rounded-md">
          Your analysis will appear here once you submit an entry.
        </div>
      )}
    </div>
  );
}

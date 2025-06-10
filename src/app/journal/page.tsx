
'use client';

import { useState, useEffect } from 'react';
import JournalEditor from '@/components/journal/JournalEditor';
import AnalysisDisplay from '@/components/journal/AnalysisDisplay';
import type { DetectEmotionalDistressOutput } from '@/ai/flows/detect-emotional-distress';
import { getJournalPrompts, type JournalPromptsState } from '@/lib/actions/journal';
import { BookHeart, Brain, Loader2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function JournalPage() {
  const [analysisResult, setAnalysisResult] = useState<DetectEmotionalDistressOutput | undefined>(undefined);
  const [journalPrompts, setJournalPrompts] = useState<string[]>([]);
  const [isLoadingPrompts, setIsLoadingPrompts] = useState(false);
  const [selectedPromptText, setSelectedPromptText] = useState<string | undefined>(undefined);
  const { toast } = useToast();

  const handleAnalysisComplete = (analysis: DetectEmotionalDistressOutput | undefined) => {
    setAnalysisResult(analysis);
    if (analysis) { // Clear selected prompt after successful analysis
        setSelectedPromptText(undefined);
    }
  };

  const fetchPrompts = async () => {
    setIsLoadingPrompts(true);
    setSelectedPromptText(undefined); // Clear any selected prompt when fetching new ones
    const result: JournalPromptsState = await getJournalPrompts();
    if (result.prompts?.prompts) {
      setJournalPrompts(result.prompts.prompts);
    } else if (result.errors?.aiError) {
      toast({
        title: "Prompt Error",
        description: result.errors.aiError,
        variant: "destructive",
      });
      setJournalPrompts([]);
    }
    setIsLoadingPrompts(false);
  };

  useEffect(() => {
    fetchPrompts();
  }, []);

  const handlePromptClick = (prompt: string) => {
    setSelectedPromptText(prompt);
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <BookHeart className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">My Journal</h1>
      </div>
      <p className="text-lg text-muted-foreground">
        Reflect on your thoughts and feelings. Our AI will provide insights to help you understand your emotional state.
      </p>

      <section className="space-y-4 p-4 border border-border rounded-lg bg-card/70 shadow">
        <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-foreground flex items-center">
            <Brain className="mr-2 h-6 w-6 text-primary" />
            Need a Spark? Try a Prompt!
            </h2>
            <Button onClick={fetchPrompts} variant="outline" size="sm" disabled={isLoadingPrompts} className="border-primary text-primary hover:bg-primary/10">
                {isLoadingPrompts ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <RefreshCw className="mr-2 h-4 w-4"/>}
                New Prompts
            </Button>
        </div>
        {isLoadingPrompts && journalPrompts.length === 0 && (
          <div className="flex justify-center items-center py-4">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
            <p className="ml-2 text-muted-foreground">Loading prompts...</p>
          </div>
        )}
        {!isLoadingPrompts && journalPrompts.length === 0 && (
          <p className="text-sm text-muted-foreground text-center py-2">Could not load prompts. Try refreshing.</p>
        )}
        {journalPrompts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {journalPrompts.map((prompt, index) => (
              <Button
                key={index}
                variant="outline"
                className="text-left h-auto whitespace-normal py-2 px-3 border-dashed hover:border-solid hover:bg-primary/5 hover:border-primary text-card-foreground"
                onClick={() => handlePromptClick(prompt)}
              >
                {prompt}
              </Button>
            ))}
          </div>
        )}
      </section>
      
      <JournalEditor onAnalysisComplete={handleAnalysisComplete} initialEntryText={selectedPromptText} />
      
      <AnalysisDisplay analysis={analysisResult} />
      
      {!analysisResult && (
        <div className="mt-6 p-6 text-center text-muted-foreground border-2 border-dashed border-border rounded-lg bg-card/50">
          <p className="text-lg font-medium">Your analysis will appear here.</p>
          <p className="text-sm">Submit a journal entry above, or select a prompt to get started.</p>
        </div>
      )}
    </div>
  );
}

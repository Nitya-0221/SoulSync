'use client';

import { useFormState } from 'react-dom';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { analyzeJournalEntry, type JournalAnalysisState } from '@/lib/actions/journal';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';

interface JournalEditorProps {
  onAnalysisComplete: (analysis: JournalAnalysisState['analysis']) => void;
}

export default function JournalEditor({ onAnalysisComplete }: JournalEditorProps) {
  const initialState: JournalAnalysisState | undefined = undefined;
  const [state, formAction] = useFormState(analyzeJournalEntry, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state?.message) {
      toast({
        title: "Journal Analysis",
        description: state.message,
      });
    }
    if (state?.errors?.aiError) {
      toast({
        title: "Analysis Error",
        description: state.errors.aiError,
        variant: "destructive",
      });
    }
    if (state?.analysis) {
      onAnalysisComplete(state.analysis);
    }
  }, [state, toast, onAnalysisComplete]);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <Textarea
          name="entryText"
          placeholder="Write about your day, your feelings, or anything on your mind..."
          rows={10}
          className="w-full bg-input text-input-foreground placeholder:text-input-foreground/70"
          aria-describedby="entryText-error"
        />
        {state?.errors?.entryText && (
          <p id="entryText-error" className="text-sm text-destructive mt-1">
            {state.errors.entryText.join(', ')}
          </p>
        )}
      </div>
      <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
        <Send className="mr-2 h-4 w-4" />
        Analyze Entry
      </Button>
    </form>
  );
}

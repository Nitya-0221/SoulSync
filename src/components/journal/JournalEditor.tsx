
'use client';

import { useFormState } from 'react-dom';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { analyzeJournalEntry, type JournalAnalysisState } from '@/lib/actions/journal';
import { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Send } from 'lucide-react';
import { Label } from '@/components/ui/label';

interface JournalEditorProps {
  onAnalysisComplete: (analysis: JournalAnalysisState['analysis']) => void;
  initialEntryText?: string;
}

export default function JournalEditor({ onAnalysisComplete, initialEntryText }: JournalEditorProps) {
  const initialState: JournalAnalysisState | undefined = undefined;
  const [state, formAction] = useFormState(analyzeJournalEntry, initialState);
  const { toast } = useToast();
  const [currentEntryText, setCurrentEntryText] = useState(initialEntryText || '');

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
     // Clear text area if submission was successful (no errors)
    if (state && !state.errors) {
      setCurrentEntryText('');
    }
  }, [state, toast, onAnalysisComplete]);

  useEffect(() => {
    setCurrentEntryText(initialEntryText || '');
  }, [initialEntryText]);

  return (
    <form action={formAction} className="space-y-6">
      <div>
        <Label htmlFor="entryText" className="text-foreground font-medium mb-1 block">Your Journal Entry</Label>
        <Textarea
          name="entryText"
          id="entryText"
          placeholder="Write about your day, your feelings, or anything on your mind..."
          rows={10}
          className="w-full bg-input text-input-foreground placeholder:text-input-foreground/70"
          aria-describedby="entryText-error"
          value={currentEntryText}
          onChange={(e) => setCurrentEntryText(e.target.value)}
        />
        {state?.errors?.entryText && (
          <p id="entryText-error" className="text-sm text-destructive mt-1">
            {state.errors.entryText.join(', ')}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="heartRateContext" className="text-foreground font-medium">Heart Rate Context (Optional)</Label>
        <Textarea
          name="heartRateContext"
          id="heartRateContext"
          placeholder="e.g., 'Felt unusually high after a stressful meeting' or 'Calm and steady all day'"
          rows={2}
          className="w-full bg-input text-input-foreground placeholder:text-input-foreground/70"
          aria-describedby="heartRateContext-error"
        />
        {state?.errors?.heartRateContext && (
          <p id="heartRateContext-error" className="text-sm text-destructive mt-1">
            {state.errors.heartRateContext.join(', ')}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="sleepContext" className="text-foreground font-medium">Sleep Patterns Context (Optional)</Label>
        <Textarea
          name="sleepContext"
          id="sleepContext"
          placeholder="e.g., 'Slept poorly, woke up multiple times' or 'Had a restful 8 hours'"
          rows={2}
          className="w-full bg-input text-input-foreground placeholder:text-input-foreground/70"
          aria-describedby="sleepContext-error"
        />
         {state?.errors?.sleepContext && (
          <p id="sleepContext-error" className="text-sm text-destructive mt-1">
            {state.errors.sleepContext.join(', ')}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="activityContext" className="text-foreground font-medium">Activity Context (Optional)</Label>
        <Textarea
          name="activityContext"
          id="activityContext"
          placeholder="e.g., 'Felt lethargic, skipped my usual walk' or 'Energized after a morning jog'"
          rows={2}
          className="w-full bg-input text-input-foreground placeholder:text-input-foreground/70"
          aria-describedby="activityContext-error"
        />
        {state?.errors?.activityContext && (
          <p id="activityContext-error" className="text-sm text-destructive mt-1">
            {state.errors.activityContext.join(', ')}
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

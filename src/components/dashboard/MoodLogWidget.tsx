
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Smile, Send, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import Link from 'next/link';

const moodOptions = [
  { name: 'Happy', emoji: '😊' },
  { name: 'Calm', emoji: '😌' },
  { name: 'Okay', emoji: '😐' },
  { name: 'Anxious', emoji: '😟' },
  { name: 'Sad', emoji: '😢' },
] as const;

export type MoodOptionType = typeof moodOptions[number]['name'];

export interface MoodLog {
  id: string;
  mood: MoodOptionType;
  notes?: string;
  timestamp: Date;
}

interface MoodLogWidgetProps {
  onMoodLogged: (log: MoodLog) => void;
}

const MoodLogWidget = ({ onMoodLogged }: MoodLogWidgetProps) => {
  const [selectedMood, setSelectedMood] = useState<MoodOptionType | null>(null);
  const [notes, setNotes] = useState('');
  const [isLogged, setIsLogged] = useState(false);
  const { toast } = useToast();

  const handleLogMood = () => {
    if (!selectedMood) {
      toast({ title: "Please select a mood", variant: "destructive" });
      return;
    }
    const newLog: MoodLog = {
      id: String(Date.now()),
      mood: selectedMood,
      notes: notes.trim(),
      timestamp: new Date(),
    };
    onMoodLogged(newLog);
    toast({ title: "Mood Logged!", description: `You're feeling ${selectedMood.toLowerCase()}.` });
    setSelectedMood(null);
    setNotes('');
    setIsLogged(true);
    setTimeout(() => setIsLogged(false), 3000); // Reset icon after a few seconds
  };

  return (
    <Card className="shadow-lg bg-card text-card-foreground transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30 flex flex-col">
      <CardHeader>
        <CardTitle className="text-xl flex items-center">
          <Smile className="mr-2 h-6 w-6 text-primary" />
          Log Your Mood
        </CardTitle>
        <CardDescription className="text-muted-foreground">
          How are you feeling right now? Quickly log it.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4 flex-grow">
        <div className="text-center text-sm text-muted-foreground mb-2">Select your current mood:</div>
        <div className="grid grid-cols-5 gap-2 mb-4">
          {moodOptions.map(opt => (
            <Button
              key={opt.name}
              variant={selectedMood === opt.name ? 'default' : 'outline'}
              onClick={() => setSelectedMood(opt.name)}
              className={`flex flex-col items-center justify-center h-16 p-2 text-xs
                ${selectedMood === opt.name ? 'bg-primary text-primary-foreground border-primary' : 'border-border text-card-foreground hover:bg-accent hover:text-accent-foreground'}
              `}
            >
              <span className="text-2xl">{opt.emoji}</span>
              {opt.name}
            </Button>
          ))}
        </div>
        <Textarea
          placeholder="Add a short note (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className="bg-input text-input-foreground placeholder:text-muted-foreground"
        />
      </CardContent>
      <CardFooter className="flex-col space-y-3 items-stretch">
        <Button onClick={handleLogMood} disabled={!selectedMood} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          {isLogged ? <CheckCircle className="mr-2 h-5 w-5" /> : <Send className="mr-2 h-5 w-5" />}
          {isLogged ? 'Logged!' : 'Log Mood'}
        </Button>
        <Button asChild variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
            <Link href="/mood-tracker">
              View Mood History
            </Link>
          </Button>
      </CardFooter>
    </Card>
  );
};

export default MoodLogWidget;

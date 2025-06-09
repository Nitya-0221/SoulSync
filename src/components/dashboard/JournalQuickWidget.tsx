
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { BookOpen, Send } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

const JournalQuickWidget = () => {
  const [entry, setEntry] = useState('');

  const handleSubmit = () => {
    // In a real app, this would submit the quick entry
    // For now, it just clears the textarea and perhaps navigates
    console.log('Quick journal entry:', entry);
    setEntry('');
    // Potentially show a toast message
  };

  return (
    <Card className="shadow-lg bg-card text-card-foreground col-span-1 md:col-span-2 transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
      <CardHeader>
        <CardTitle className="text-xl flex items-center">
          <BookOpen className="mr-2 h-6 w-6 text-primary" />
          Quick Journal
        </CardTitle>
        <CardDescription className="text-card-foreground/80">
          Jot down your thoughts or feelings.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          placeholder="How are you feeling right now?"
          value={entry}
          onChange={(e) => setEntry(e.target.value)}
          className="min-h-[80px] bg-input text-input-foreground placeholder:text-input-foreground/70"
        />
        <div className="flex justify-between items-center">
          <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
            <Link href="/journal">
              Go to Full Journal
            </Link>
          </Button>
          <Button onClick={handleSubmit} disabled={!entry.trim()} className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Send className="mr-2 h-4 w-4" />
            Submit
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default JournalQuickWidget;

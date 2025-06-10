
'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, RefreshCw, Loader2 } from 'lucide-react';
import { getInspirationalMessage } from '@/lib/actions/inspiration';
import { useToast } from '@/hooks/use-toast';

const InspirationWidget = () => {
  const [inspiration, setInspiration] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchInspiration = useCallback(async () => {
    setIsLoading(true);
    const result = await getInspirationalMessage();
    if (result.inspiration?.inspirationText) {
      setInspiration(result.inspiration.inspirationText);
    } else if (result.errors?.aiError) {
      setInspiration("Could not fetch inspiration. Try again later.");
      toast({
        title: "Error",
        description: result.errors.aiError,
        variant: "destructive",
      });
    }
    setIsLoading(false);
  }, [toast]);

  useEffect(() => {
    fetchInspiration();
  }, [fetchInspiration]);

  return (
    <Card className="shadow-lg bg-card text-card-foreground transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30 flex flex-col">
      <CardHeader>
        <CardTitle className="text-xl flex items-center">
          <Sparkles className="mr-2 h-6 w-6 text-primary" />
          Daily Inspiration
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        {isLoading && !inspiration ? (
          <div className="flex items-center justify-center h-20">
            <Loader2 className="h-6 w-6 animate-spin text-primary" />
          </div>
        ) : (
          <blockquote className="text-lg italic text-center text-card-foreground/90 p-4 border-l-4 border-primary bg-primary/5 rounded-md min-h-[6rem] flex items-center justify-center">
            {inspiration || "Loading your daily dose of positivity..."}
          </blockquote>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={fetchInspiration} disabled={isLoading} variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <RefreshCw className="mr-2 h-4 w-4" />}
          New Inspiration
        </Button>
      </CardFooter>
    </Card>
  );
};

export default InspirationWidget;


import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smile, Frown, Meh, AlertTriangle, Lightbulb } from 'lucide-react'; 

interface CurrentMoodWidgetProps {
  mood?: 'positive' | 'neutral' | 'negative' | 'distress';
  message?: string;
  intervention?: string;
}

const CurrentMoodWidget = ({ mood = 'neutral', message = "Let's check in.", intervention }: CurrentMoodWidgetProps) => {
  const MoodIcon = mood === 'positive' ? Smile : mood === 'negative' ? Frown : mood === 'distress' ? AlertTriangle : Meh;
  const iconColor = mood === 'positive' ? 'text-green-400' : mood === 'negative' ? 'text-red-400' : mood === 'distress' ? 'text-orange-400' : 'text-primary';

  return (
    <Card className="shadow-lg bg-card text-card-foreground transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
      <CardHeader>
        <CardTitle className="text-xl flex items-center">
          <MoodIcon className={`mr-2 h-6 w-6 ${iconColor}`} />
          Current State
        </CardTitle>
        <CardDescription className="text-card-foreground/80">{message}</CardDescription>
      </CardHeader>
      <CardContent>
        {intervention && (
          <div className="mt-2 p-3 rounded-md bg-primary/10 border border-primary/20">
            <h4 className="text-sm font-semibold text-primary flex items-center mb-1">
              <Lightbulb className="mr-2 h-4 w-4"/>
              Suggested Action:
            </h4>
            <p className="text-sm text-card-foreground/90">{intervention}</p>
          </div>
        )}
        {!intervention && mood === 'neutral' && (
          <p className="text-sm text-card-foreground/80">No immediate concerns detected. Keep up the self-awareness!</p>
        )}
         {!intervention && mood !== 'neutral' && mood !== 'distress' && (
          <p className="text-sm text-card-foreground/80">Consider writing a journal entry to explore your feelings.</p>
        )}
      </CardContent>
    </Card>
  );
};

export default CurrentMoodWidget;

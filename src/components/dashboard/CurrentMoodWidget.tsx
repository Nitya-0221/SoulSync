
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smile, Frown, Meh, AlertTriangle, Lightbulb } from 'lucide-react'; 

interface CurrentMoodWidgetProps {
  mood?: 'positive' | 'neutral' | 'negative' | 'distress';
  intervention?: string;
}

const CurrentMoodWidget = ({ mood = 'neutral', intervention }: CurrentMoodWidgetProps) => {
  const MoodIcon = mood === 'positive' ? Smile : mood === 'negative' ? Frown : mood === 'distress' ? AlertTriangle : Meh;
  const iconColor = mood === 'positive' ? 'text-green-400' : mood === 'negative' ? 'text-red-400' : mood === 'distress' ? 'text-orange-400' : 'text-primary';

  let descriptionText = "Let's check in.";
  switch (mood) {
    case 'positive':
      descriptionText = "Things are looking bright! Keep embracing the good vibes.";
      break;
    case 'neutral':
      descriptionText = "Feeling balanced. A good time for mindful observation.";
      break;
    case 'negative':
      descriptionText = "It's okay to not be okay. Gentle self-reflection might be helpful.";
      break;
    case 'distress':
      descriptionText = "It seems you might be feeling overwhelmed. Remember to prioritize your well-being.";
      break;
  }

  return (
    <Card className="shadow-lg bg-card text-card-foreground transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
      <CardHeader>
        <CardTitle className="text-xl flex items-center">
          <MoodIcon className={`mr-2 h-6 w-6 ${iconColor}`} />
          Current State
        </CardTitle>
        <CardDescription className="text-muted-foreground">{descriptionText}</CardDescription>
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
        {!intervention && mood === 'neutral' && !descriptionText.includes("overwhelmed") && ( // Avoid redundant message if neutral already says something good
          <p className="text-sm text-muted-foreground">No immediate concerns detected. Keep up the self-awareness!</p>
        )}
         {!intervention && mood !== 'neutral' && mood !== 'distress' && !descriptionText.includes("self-reflection") && (
          <p className="text-sm text-muted-foreground">Consider writing a journal entry to explore your feelings.</p>
        )}
      </CardContent>
    </Card>
  );
};

export default CurrentMoodWidget;

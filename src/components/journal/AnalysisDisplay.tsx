
import type { DetectEmotionalDistressOutput } from '@/ai/flows/detect-emotional-distress';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { AlertTriangle, CheckCircle2, Lightbulb, Smile, Meh, Frown } from 'lucide-react';

interface AnalysisDisplayProps {
  analysis?: DetectEmotionalDistressOutput;
}

export default function AnalysisDisplay({ analysis }: AnalysisDisplayProps) {
  if (!analysis) {
    return null;
  }

  const getStatusIcon = () => {
    if (!analysis.distressDetected) return <CheckCircle2 className="h-6 w-6 text-green-500 dark:text-green-400" />;
    switch (analysis.distressLevel?.toLowerCase()) {
      case 'low': return <Meh className="h-6 w-6 text-yellow-500 dark:text-yellow-400" />;
      case 'medium': return <Frown className="h-6 w-6 text-orange-500 dark:text-orange-400" />;
      case 'high': return <AlertTriangle className="h-6 w-6 text-red-500 dark:text-red-400" />;
      default: return <Smile className="h-6 w-6 text-primary" />; // Fallback, should ideally not happen if distressLevel is set
    }
  };

  const distressLevelText = analysis.distressLevel && analysis.distressLevel !== 'none' 
    ? analysis.distressLevel.charAt(0).toUpperCase() + analysis.distressLevel.slice(1) 
    : 'N/A';

  return (
    <Card className="mt-6 bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
      <CardHeader>
        <div className="flex items-center space-x-3">
          {getStatusIcon()}
          <CardTitle className="text-xl">Emotional Analysis</CardTitle>
        </div>
        <CardDescription className="text-muted-foreground pt-1">
          {analysis.distressDetected 
            ? `Potential distress detected. Level: ${distressLevelText}`
            : "No significant emotional distress detected at this time."}
        </CardDescription>
      </CardHeader>
      {analysis.distressDetected && analysis.suggestedIntervention && (
        <CardContent>
          <div className="p-4 rounded-md bg-accent/10 border border-accent/30 text-accent-foreground">
            <h4 className="text-md font-semibold text-accent flex items-center mb-1">
                <Lightbulb className="mr-2 h-5 w-5"/>
                Suggested Coping Strategy:
            </h4>
            <p className="text-sm text-accent-foreground/90">{analysis.suggestedIntervention}</p>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

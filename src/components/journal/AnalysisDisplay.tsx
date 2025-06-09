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
    if (!analysis.distressDetected) return <CheckCircle2 className="h-6 w-6 text-green-400" />;
    switch (analysis.distressLevel?.toLowerCase()) {
      case 'low': return <Meh className="h-6 w-6 text-yellow-400" />;
      case 'medium': return <Frown className="h-6 w-6 text-orange-400" />;
      case 'high': return <AlertTriangle className="h-6 w-6 text-red-500" />;
      default: return <Smile className="h-6 w-6 text-primary" />;
    }
  };

  return (
    <Card className="mt-6 bg-card text-card-foreground shadow-lg">
      <CardHeader>
        <div className="flex items-center space-x-2">
          {getStatusIcon()}
          <CardTitle className="text-xl">Emotional Analysis</CardTitle>
        </div>
        <CardDescription className="text-card-foreground/80">
          {analysis.distressDetected 
            ? `Potential distress detected. Level: ${analysis.distressLevel || 'N/A'}`
            : "No significant emotional distress detected at this time."}
        </CardDescription>
      </CardHeader>
      {analysis.distressDetected && analysis.suggestedIntervention && (
        <CardContent>
          <div className="p-3 rounded-md bg-primary/10 border border-primary/20">
            <h4 className="text-md font-semibold text-primary flex items-center mb-1">
                <Lightbulb className="mr-2 h-5 w-5"/>
                Suggested Coping Strategy:
            </h4>
            <p className="text-sm text-card-foreground/90">{analysis.suggestedIntervention}</p>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

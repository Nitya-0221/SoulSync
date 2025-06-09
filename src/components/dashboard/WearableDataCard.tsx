
import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';

interface WearableDataCardProps {
  title: string;
  icon: LucideIcon;
  value: string;
  details?: string;
  trend?: 'stable' | 'increasing' | 'decreasing' | string;
}

const WearableDataCard = ({ title, icon: Icon, value, details, trend }: WearableDataCardProps) => {
  
  const trendColorClass = () => {
    if (trend === 'increasing') return 'text-destructive'; 
    if (trend === 'decreasing') return 'text-green-500 dark:text-green-400';
    return 'text-card-foreground/80'; // Neutral
  };

  return (
    <Card className="shadow-lg bg-card text-card-foreground transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium text-card-foreground">{title}</CardTitle>
        <Icon className="h-6 w-6 text-primary" />
      </CardHeader>
      <CardContent>
        <div className="text-3xl font-bold text-primary">{value}</div>
        {details && <p className="text-xs text-card-foreground/80 pt-1">{details}</p>}
        {trend && <p className={cn("text-xs pt-1", trendColorClass())}>Trend: {trend}</p>}
      </CardContent>
    </Card>
  );
};

export default WearableDataCard;

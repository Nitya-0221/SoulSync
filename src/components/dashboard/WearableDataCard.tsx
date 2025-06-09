import type { LucideIcon } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WearableDataCardProps {
  title: string;
  icon: LucideIcon;
  value: string;
  details?: string;
  trend?: 'stable' | 'increasing' | 'decreasing' | string;
  colorClass?: string;
}

const WearableDataCard = ({ title, icon: Icon, value, details, trend, colorClass = 'text-primary' }: WearableDataCardProps) => {
  return (
    <Card className="shadow-lg bg-card text-card-foreground">
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-lg font-medium text-card-foreground">{title}</CardTitle>
        <Icon className={`h-6 w-6 ${colorClass}`} />
      </CardHeader>
      <CardContent>
        <div className={`text-3xl font-bold ${colorClass}`}>{value}</div>
        {details && <p className="text-xs text-card-foreground/80 pt-1">{details}</p>}
        {trend && <p className={`text-xs pt-1 ${trend === 'increasing' ? 'text-destructive' : trend === 'decreasing' ? 'text-green-400' : 'text-card-foreground/80'}`}>Trend: {trend}</p>}
      </CardContent>
    </Card>
  );
};

export default WearableDataCard;

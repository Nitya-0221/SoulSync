
'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Smile, ListOrdered, BarChart3, AlertCircle } from 'lucide-react';
import type { MoodLog, MoodOptionType } from '@/components/dashboard/MoodLogWidget';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip as RechartsTooltip } from 'recharts';
import { cn } from '@/lib/utils';

const moodColors: Record<MoodOptionType, string> = {
  Happy: 'hsl(var(--chart-1))', // Use chart colors from theme
  Calm: 'hsl(var(--chart-2))',
  Okay: 'hsl(var(--chart-3))',
  Anxious: 'hsl(var(--chart-4))',
  Sad: 'hsl(var(--chart-5))',
};

const moodChartConfig = Object.keys(moodColors).reduce((acc, mood) => {
  acc[mood.toLowerCase()] = { label: mood, color: moodColors[mood as MoodOptionType] };
  return acc;
}, {} as ChartConfig);

const mockMoodLogs: MoodLog[] = [
    { id: '1', mood: 'Happy', notes: 'Great day at work, feeling productive!', timestamp: new Date(new Date().setDate(new Date().getDate() - 1)) },
    { id: '2', mood: 'Anxious', notes: 'Big presentation tomorrow, feeling nervous.', timestamp: new Date(new Date().setDate(new Date().getDate() - 2)) },
    { id: '3', mood: 'Okay', notes: 'Just a regular day.', timestamp: new Date(new Date().setDate(new Date().getDate() - 3)) },
    { id: '4', mood: 'Calm', notes: 'Did a 10-minute meditation, feeling centered.', timestamp: new Date(new Date().setDate(new Date().getDate() - 4)) },
    { id: '5', mood: 'Sad', notes: 'Missing my family today.', timestamp: new Date(new Date().setDate(new Date().getDate() - 5)) },
    { id: '6', mood: 'Happy', notes: 'Caught up with an old friend.', timestamp: new Date(new Date().setDate(new Date().getDate() - 6)) },
    { id: '7', mood: 'Okay', notes: '', timestamp: new Date(new Date().setDate(new Date().getDate() - 7)) },
];

export default function MoodTrackerPage() {
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([]);
  const [moodFrequencyData, setMoodFrequencyData] = useState<Array<{ mood: string; count: number }>>([]);

  useEffect(() => {
    const processLogs = (logs: MoodLog[]) => {
      const sortedLogs = logs.sort((a,b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
      setMoodLogs(sortedLogs);

      // Calculate mood frequency for the last 7 days from the provided logs
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      const recentLogs = logs.filter(log => new Date(log.timestamp) >= sevenDaysAgo);
      
      const frequency: Record<string, number> = {};
      recentLogs.forEach(log => {
        frequency[log.mood] = (frequency[log.mood] || 0) + 1;
      });
      const chartData = Object.entries(frequency).map(([mood, count]) => ({ mood, count }));
      setMoodFrequencyData(chartData);
    };

    const storedMoodLogs = localStorage.getItem('soulSyncMoodLogs');
    if (storedMoodLogs) {
      const parsedLogs: MoodLog[] = JSON.parse(storedMoodLogs).map((log: MoodLog) => ({
        ...log,
        timestamp: new Date(log.timestamp)
      }));
       processLogs(parsedLogs);
    } else {
        processLogs(mockMoodLogs);
    }
  }, []);

  const getMoodEmoji = (mood: MoodOptionType): string => {
    const options = { Happy: '😊', Calm: '😌', Okay: '😐', Anxious: '😟', Sad: '😢' };
    return options[mood] || '❔';
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center space-x-3">
        <Smile className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">My Mood Journey</h1>
      </div>
      <p className="text-lg text-muted-foreground">
        Track your emotional landscape. Review your logged moods and identify patterns over time.
      </p>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Card className="shadow-lg bg-card text-card-foreground transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              <BarChart3 className="mr-2 h-6 w-6 text-primary" />
              Mood Frequency (Last 7 Days)
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Visualize how you've been feeling recently.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {moodFrequencyData.length > 0 ? (
              <ChartContainer config={moodChartConfig} className="h-[300px] w-full">
                <BarChart data={moodFrequencyData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="mood" 
                    tickLine={false} 
                    axisLine={false} 
                    tickMargin={8}
                    stroke="hsl(var(--foreground))" 
                  />
                  <YAxis 
                    allowDecimals={false} 
                    tickLine={false} 
                    axisLine={false} 
                    tickMargin={8}
                    stroke="hsl(var(--foreground))" 
                  />
                  <RechartsTooltip 
                    cursor={false} 
                    content={<ChartTooltipContent indicator="dot" />}
                  />
                  <Bar dataKey="count" radius={4}>
                    {moodFrequencyData.map((entry, index) => (
                      <rect key={`cell-${index}`} fill={moodColors[entry.mood as MoodOptionType] || 'hsl(var(--muted))'} />
                    ))}
                  </Bar>
                </BarChart>
              </ChartContainer>
            ) : (
              <div className="text-center py-10 text-muted-foreground flex flex-col items-center justify-center space-y-2">
                <AlertCircle className="h-12 w-12 text-muted-foreground/70" />
                <p className="text-lg font-medium">No mood data logged recently.</p>
                <p className="text-sm">Log your mood on the dashboard to see trends here.</p>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="shadow-lg bg-card text-card-foreground transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              <ListOrdered className="mr-2 h-6 w-6 text-primary" />
              Mood Log History
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              A chronological list of your logged moods.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {moodLogs.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground flex flex-col items-center justify-center space-y-2">
                <AlertCircle className="h-12 w-12 text-muted-foreground/70" />
                 <p className="text-lg font-medium">No moods logged yet.</p>
                 <p className="text-sm">Start logging your mood from the dashboard!</p>
              </div>
            ) : (
              <ul className="space-y-4 max-h-[500px] overflow-y-auto pr-2">
                {moodLogs.map(log => (
                  <li key={log.id} className="p-4 border border-border rounded-lg bg-background/50">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center">
                        <span className="text-2xl mr-2">{getMoodEmoji(log.mood)}</span>
                        <span className="font-semibold text-card-foreground">{log.mood}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {new Date(log.timestamp).toLocaleDateString()} - {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    {log.notes && <p className="text-sm text-muted-foreground italic whitespace-pre-wrap">"{log.notes}"</p>}
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

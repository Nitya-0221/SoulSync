
'use client';

import { useState, useEffect } from 'react';
import { Heart, Moon, Footprints, Activity as ActivityIcon, Sparkles, CheckSquare, Smile as SmileIcon, Zap, Link as LinkIcon, CheckCircle, Settings2, ThumbsUp, Brain, Wind } from 'lucide-react';
import WearableDataCard from '@/components/dashboard/WearableDataCard';
import JournalQuickWidget from '@/components/dashboard/JournalQuickWidget';
import CurrentMoodWidget from '@/components/dashboard/CurrentMoodWidget';
import InspirationWidget from '@/components/dashboard/InspirationWidget';
import GoalSettingWidget, { type Goal } from '@/components/dashboard/GoalSettingWidget';
import MoodLogWidget, { type MoodLog } from '@/components/dashboard/MoodLogWidget';
import BreathingExerciseWidget from '@/components/dashboard/BreathingExerciseWidget';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip as RechartsTooltip } from 'recharts';
import { ChartContainer, ChartTooltipContent, type ChartConfig } from '@/components/ui/chart';


const mockMoodAnalysis = {
  mood: 'positive', 
  // message prop for CurrentMoodWidget will be overridden by dynamic text
  intervention: 'Continue practicing mindfulness. Maybe try a short walk.'
};


const initialWearableData = {
  heartRate: { current: 72, avgToday: 75, trend: 'stable' },
  sleep: { duration: '7h 30m', quality: 'good', stages: { deep: '1h 30m', light: '5h', rem: '1h' } },
  activity: { steps: 8500, goal: 10000, calories: 350 },
};

const chartConfig = {
  activity: {
    label: "Activity Level",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig;


export default function DashboardPage() {
  const [wearableData, setWearableData] = useState(initialWearableData);
  const [weeklyActivityData, setWeeklyActivityData] = useState<Array<{ day: string; activity: number }>>([]);
  const [moodAnalysis, setMoodAnalysis] = useState(mockMoodAnalysis);
  const [moodLogs, setMoodLogs] = useState<MoodLog[]>([]); // For new MoodLogWidget

  useEffect(() => {
    setWearableData(prev => ({
      ...prev,
      heartRate: { ...prev.heartRate, current: 65 + Math.floor(Math.random() * 20) },
      activity: { ...prev.activity, steps: 7000 + Math.floor(Math.random() * 3000) },
    }));

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const newChartData = days.map(day => ({
      day,
      activity: Math.floor(Math.random() * 120) + 20, 
    }));
    setWeeklyActivityData(newChartData);

    const storedMoodLogs = localStorage.getItem('soulSyncMoodLogs');
    if (storedMoodLogs) {
      setMoodLogs(JSON.parse(storedMoodLogs).map((log: MoodLog) => ({...log, timestamp: new Date(log.timestamp)})));
    }
  }, []);

  const handleMoodLogged = (newLog: MoodLog) => {
    setMoodLogs(prevLogs => {
      const updatedLogs = [newLog, ...prevLogs];
      localStorage.setItem('soulSyncMoodLogs', JSON.stringify(updatedLogs));
      return updatedLogs;
    });
  };


  return (
    <div className="space-y-8">
      <header className="text-center py-6 space-y-2">
        <div className="flex items-center justify-center space-x-3 text-primary">
          <Sparkles className="h-10 w-10" />
          <h1 className="text-4xl font-headline font-bold text-foreground">
            Welcome to SoulSync
          </h1>
          <Sparkles className="h-10 w-10" />
        </div>
        <p className="text-lg text-muted-foreground">
          Feel seen, even in silence—with SoulSync.
        </p>
        <p className="text-md text-muted-foreground max-w-3xl mx-auto mt-4">
          SoulSync is your personal companion on the journey to better mental well-being. We help you understand your patterns by integrating data from your wearables, offering a space for private reflection through journaling, and connecting you with supportive communities and professional guidance when you need it. Start exploring your path to a more balanced life today.
        </p>
      </header>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground flex items-center">
          <Zap className="mr-3 h-7 w-7 text-primary" /> {/* Changed icon here */}
          Connect &amp; Sync Your Devices
        </h2>
        <Card className="shadow-lg bg-primary text-primary-foreground transition-all duration-300 ease-in-out hover:shadow-xl">
          <CardHeader>
            <div className="flex items-center space-x-2">
              <Zap className="h-6 w-6 text-primary-foreground" /> {/* Added icon here */}
              <CardTitle className="text-xl">Unlock Personalized Insights</CardTitle>
            </div>
            <CardDescription className="text-primary-foreground/80 pt-1">
              Link your smart watch, fitness tracker, or health ring to SoulSync. By syncing health data like heart rate, sleep patterns, and activity levels, SoulSync offers personalized insights and a deeper understanding of your well-being.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <ul className="list-none space-y-2 text-sm">
              <li className="flex items-start">
                <CheckCircle className="mr-2 mt-0.5 h-5 w-5 text-primary-foreground flex-shrink-0" />
                <span className="text-primary-foreground/90">Personalized analysis based on your heart rate, sleep, and activity patterns.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-2 mt-0.5 h-5 w-5 text-primary-foreground flex-shrink-0" />
                <span className="text-primary-foreground/90">Identify correlations between your lifestyle habits and emotional state.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="mr-2 mt-0.5 h-5 w-5 text-primary-foreground flex-shrink-0" />
                <span className="text-primary-foreground/90">Receive more tailored suggestions and wellness interventions.</span>
              </li>
            </ul>
            <p className="text-xs text-primary-foreground/70 pt-2">
              SoulSync uses a secure Bluetooth connection to sync data from compatible devices. Your privacy is our priority.
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full sm:w-auto bg-primary-foreground text-primary hover:bg-primary-foreground/90">
              <Link href="/settings">
                <Settings2 className="mr-2 h-5 w-5" />
                Connect Your Devices
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </section>
      
      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground flex items-center">
          <Heart className="mr-3 h-7 w-7 text-primary" />
          Wearable Health Snapshot
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <WearableDataCard
            title="Heart Rate"
            icon={Heart}
            value={`${wearableData.heartRate.current} bpm`}
            details={`Avg: ${wearableData.heartRate.avgToday} bpm`}
            trend={wearableData.heartRate.trend}
          />
          <WearableDataCard
            title="Sleep"
            icon={Moon}
            value={wearableData.sleep.duration}
            details={`Quality: ${wearableData.sleep.quality} | Deep: ${wearableData.sleep.stages.deep}`}
          />
          <WearableDataCard
            title="Activity"
            icon={Footprints}
            value={`${wearableData.activity.steps} steps`}
            details={`Goal: ${wearableData.activity.goal} | ${wearableData.activity.calories} Cal`}
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground flex items-center">
          <CheckSquare className="mr-3 h-7 w-7 text-primary" /> 
          Daily Check-in &amp; AI Insights
        </h2>
        <div className="grid gap-6 md:grid-cols-3">
          <JournalQuickWidget />
          <CurrentMoodWidget 
            mood={moodAnalysis?.mood as any} 
            intervention={moodAnalysis?.intervention}
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground flex items-center">
          <Brain className="mr-3 h-7 w-7 text-primary" />
          Engage &amp; Reflect
        </h2>
        <p className="text-muted-foreground mb-6 -mt-2 max-w-3xl">
          Discover tools to enhance your self-awareness, foster positive habits, and find daily encouragement. These features are designed to help you actively participate in your mental wellness journey.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InspirationWidget />
          <MoodLogWidget onMoodLogged={handleMoodLogged} />
          <GoalSettingWidget />
          <BreathingExerciseWidget />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground flex items-center">
          <ActivityIcon className="mr-3 h-7 w-7 text-primary" />
          Activity Overview
        </h2>
        <Card className="shadow-lg bg-card text-card-foreground transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              Weekly Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">Track your weekly activity trends at a glance. Understanding your patterns can help you stay motivated and make informed decisions about your physical well-being, contributing positively to your mental clarity.</p>
            {weeklyActivityData.length > 0 ? (
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <BarChart accessibilityLayer data={weeklyActivityData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid vertical={false} strokeDasharray="3 3" />
                  <XAxis 
                    dataKey="day" 
                    tickLine={false} 
                    axisLine={false} 
                    tickMargin={8} 
                    tickFormatter={(value) => value.slice(0, 3)}
                    stroke="hsl(var(--foreground))"
                  />
                  <YAxis 
                    tickLine={false} 
                    axisLine={false} 
                    tickMargin={8}
                    stroke="hsl(var(--foreground))"
                  />
                  <RechartsTooltip 
                    cursor={false} 
                    content={<ChartTooltipContent indicator="dot" />} 
                  />
                  <Bar dataKey="activity" fill="var(--color-activity)" radius={4} />
                </BarChart>
              </ChartContainer>
            ) : (
              <div className="text-center py-10 text-muted-foreground">Loading chart data...</div>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}


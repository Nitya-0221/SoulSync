
import { Heart, Moon, Footprints, Activity as ActivityIcon } from 'lucide-react';
import WearableDataCard from '@/components/dashboard/WearableDataCard';
import JournalQuickWidget from '@/components/dashboard/JournalQuickWidget';
import CurrentMoodWidget from '@/components/dashboard/CurrentMoodWidget';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

export default function DashboardPage() {
  // Mock data - in a real app, this would come from APIs/backend
  const wearableData = {
    heartRate: { current: 72, avgToday: 75, trend: 'stable' },
    sleep: { duration: '7h 30m', quality: 'good', stages: { deep: '1h 30m', light: '5h', rem: '1h' } },
    activity: { steps: 8500, goal: 10000, calories: 350 },
  };

  // Mock AI analysis result
  const moodAnalysis = {
    mood: 'positive', // 'neutral', 'negative', 'distress'
    message: 'Feeling calm and collected today.',
    intervention: 'Continue practicing mindfulness. Maybe try a short walk.'
  };
  // const moodAnalysis = null; // To test initial state

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-headline font-semibold text-foreground">Welcome to SoulSync</h1>
      
      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">Wearable Health Data</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <WearableDataCard
            title="Heart Rate"
            icon={Heart}
            value={`${wearableData.heartRate.current} bpm`}
            details={`Avg: ${wearableData.heartRate.avgToday} bpm`}
            trend={wearableData.heartRate.trend}
            colorClass="text-red-400"
          />
          <WearableDataCard
            title="Sleep"
            icon={Moon}
            value={wearableData.sleep.duration}
            details={`Quality: ${wearableData.sleep.quality} | Deep: ${wearableData.sleep.stages.deep}`}
            colorClass="text-blue-400"
          />
          <WearableDataCard
            title="Activity"
            icon={Footprints}
            value={`${wearableData.activity.steps} steps`}
            details={`Goal: ${wearableData.activity.goal} | ${wearableData.activity.calories} Cal`}
            colorClass="text-green-400"
          />
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <JournalQuickWidget />
        <CurrentMoodWidget 
          mood={moodAnalysis?.mood as any} 
          message={moodAnalysis?.message}
          intervention={moodAnalysis?.intervention}
        />
      </section>

      <section>
        <h2 className="text-2xl font-headline font-semibold mb-4 text-foreground">Activity Overview</h2>
        <Card className="shadow-lg bg-card text-card-foreground">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              <ActivityIcon className="mr-2 h-6 w-6 text-primary" />
              Weekly Activity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-card-foreground/80 mb-4">A visual representation of your activity levels throughout the week.</p>
            <div className="relative h-64 w-full">
               <Image 
                src="https://placehold.co/600x300.png" 
                alt="Activity chart placeholder" 
                layout="fill" 
                objectFit="contain"
                data-ai-hint="activity chart"
              />
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

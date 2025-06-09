import GroupCard from '@/components/support/GroupCard';
import { Users2 as Users2Icon } from 'lucide-react'; // Renamed to avoid conflict if Users2 is used as component name

// Mock data for support groups
const mockGroups = [
  { 
    id: 'anxiety-support', 
    name: 'Anxiety Warriors', 
    description: 'Share coping strategies and find understanding for anxiety-related challenges.', 
    memberCount: 128,
  },
  { 
    id: 'stress-busters', 
    name: 'Stress Busters', 
    description: 'A place to discuss stress management techniques and daily stressors.', 
    memberCount: 97,
  },
  { 
    id: 'mindfulness-circle', 
    name: 'Mindfulness Circle', 
    description: 'Explore mindfulness practices and share your journey towards presence.', 
    memberCount: 153,
  },
  { 
    id: 'positive-vibes', 
    name: 'Positive Vibes Tribe', 
    description: 'Focus on positivity, gratitude, and uplifting one another.', 
    memberCount: 210,
  },
];

export default function SupportGroupsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <Users2Icon className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">Support Groups</h1>
      </div>
      <p className="text-lg text-muted-foreground">
        Connect with others in a safe and anonymous environment. Share your experiences and find support.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockGroups.map((group) => (
          <GroupCard
            key={group.id}
            id={group.id}
            name={group.name}
            description={group.description}
            memberCount={group.memberCount}
          />
        ))}
      </div>
    </div>
  );
}

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, MessageSquare, Users2 } from 'lucide-react';

interface GroupCardProps {
  id: string;
  name: string;
  description: string;
  memberCount: number;
}

export default function GroupCard({ id, name, description, memberCount }: GroupCardProps) {
  return (
    <Card className="flex flex-col h-full bg-card text-card-foreground shadow-lg overflow-hidden transition-all hover:shadow-xl">
      <div className="relative w-full h-40 bg-muted flex items-center justify-center">
        <Users2 className="h-20 w-20 text-primary/70" />
      </div>
      <CardHeader>
        <CardTitle className="text-xl text-primary">{name}</CardTitle>
        <CardDescription className="text-card-foreground/80 min-h-[3rem]">{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="flex items-center text-sm text-card-foreground/70">
          <Users className="mr-2 h-4 w-4" />
          <span>{memberCount} members</span>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
          <Link href={`/support-groups/${id}`}>
            <MessageSquare className="mr-2 h-4 w-4" />
            Join Discussion
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

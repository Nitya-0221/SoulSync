import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Users, MessageSquare } from 'lucide-react';
import Image from 'next/image';

interface GroupCardProps {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  imageUrl?: string;
  imageHint?: string;
}

export default function GroupCard({ id, name, description, memberCount, imageUrl, imageHint }: GroupCardProps) {
  return (
    <Card className="flex flex-col h-full bg-card text-card-foreground shadow-lg overflow-hidden transition-all hover:shadow-xl">
      {imageUrl && (
        <div className="relative w-full h-40">
          <Image 
            src={imageUrl} 
            alt={name} 
            layout="fill" 
            objectFit="cover" 
            data-ai-hint={imageHint || "support group"}
          />
        </div>
      )}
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

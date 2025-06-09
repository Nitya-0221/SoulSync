import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PhoneOutgoing, Video, MessageSquareHeart } from 'lucide-react';
import Image from 'next/image';

export default function ConnectPage() {
  return (
    <div className="space-y-6 flex flex-col items-center text-center">
      <div className="flex items-center space-x-3">
        <PhoneOutgoing className="h-10 w-10 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">Connect with a Counselor</h1>
      </div>
      <p className="text-lg text-foreground/80 max-w-2xl">
        If you're feeling overwhelmed or need professional support, you can connect with a licensed mental health professional. Help is available.
      </p>

      <Card className="w-full max-w-md bg-card text-card-foreground shadow-xl">
        <CardHeader className="items-center">
          <Image 
            src="https://placehold.co/120x120.png" 
            alt="Counselor placeholder" 
            width={120} 
            height={120} 
            className="rounded-full border-4 border-primary"
            data-ai-hint="friendly counselor"
          />
          <CardTitle className="text-2xl pt-4 text-primary">Dr. Evelyn Reed</CardTitle>
          <CardDescription className="text-card-foreground/80">Licensed Clinical Psychologist</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          <p className="text-sm text-card-foreground/90">Specializes in anxiety, stress management, and CBT.</p>
          <p className="text-sm text-card-foreground/80">Availability: <span className="font-semibold text-green-600 dark:text-green-400">Online Now</span></p>
        </CardContent>
        <CardFooter className="flex flex-col space-y-3 pt-4">
          <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            <MessageSquareHeart className="mr-2 h-5 w-5" />
            Start Chat Session
          </Button>
          <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary/10">
            <Video className="mr-2 h-5 w-5" />
            Request Video Call
          </Button>
        </CardFooter>
      </Card>

      <div className="pt-4 max-w-2xl">
        <h2 className="text-xl font-semibold text-foreground mb-2">What to Expect:</h2>
        <ul className="list-disc list-inside text-left text-foreground/80 space-y-1">
          <li>Sessions are confidential and secure.</li>
          <li>Our counselors are licensed professionals ready to listen and support you.</li>
          <li>You can choose between chat or video call based on your comfort.</li>
        </ul>
        <p className="mt-4 text-sm text-foreground/70">
          If this is an emergency, please call your local emergency number or a crisis hotline immediately.
        </p>
      </div>
    </div>
  );
}

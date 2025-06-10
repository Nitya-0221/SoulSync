
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PhoneForwarded, Video, MessageSquareHeart, UserCircle, ShieldCheck, BadgeCheck, MessagesSquare } from 'lucide-react';

export default function ConnectPage() {
  return (
    <div className="space-y-6 flex flex-col items-center text-center">
      <div className="flex items-center space-x-3">
        <PhoneForwarded className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">Connect with a Counselor</h1>
      </div>
      <p className="text-lg text-muted-foreground max-w-2xl">
        If you're feeling overwhelmed or need professional support, you can connect with a licensed mental health professional. Help is available.
      </p>

      <Card className="w-full max-w-lg bg-card text-card-foreground shadow-xl transition-all duration-300 ease-in-out hover:border-primary/30">
        <CardHeader className="items-center">
          <div className="rounded-full border-4 border-primary p-3 bg-muted shadow-md">
            <UserCircle className="h-28 w-28 text-primary" />
          </div>
          <CardTitle className="text-2xl pt-4 text-primary">Dr. Evelyn Reed</CardTitle>
          <CardDescription className="text-muted-foreground">Licensed Clinical Psychologist</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 px-6 text-left">
          <p className="text-sm text-card-foreground">
            Dr. Reed has over 10 years of experience helping individuals navigate anxiety, manage stress effectively, and build resilience using Cognitive Behavioral Therapy (CBT) and mindfulness-based approaches. She believes in a collaborative and empathetic approach to therapy.
          </p>
          <p className="text-sm text-card-foreground"><span className="font-semibold">Specializes in:</span> Anxiety, Stress Management, CBT.</p>
          <p className="text-sm text-muted-foreground"><span className="font-semibold text-card-foreground">Availability:</span> <span className="font-semibold text-green-600 dark:text-green-400">Online Now</span></p>
        </CardContent>
        <CardFooter className="flex flex-col space-y-3 pt-6">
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
        <h2 className="text-xl font-semibold text-foreground mb-3">What to Expect:</h2>
        <ul className="space-y-3 text-left text-muted-foreground">
          <li className="flex items-start">
            <ShieldCheck className="mr-3 h-5 w-5 text-primary flex-shrink-0 mt-1" />
            <span>Sessions are confidential and secure, ensuring your privacy.</span>
          </li>
          <li className="flex items-start">
            <BadgeCheck className="mr-3 h-5 w-5 text-primary flex-shrink-0 mt-1" />
            <span>Our counselors are licensed professionals, ready to listen and support you effectively.</span>
          </li>
          <li className="flex items-start">
            <MessagesSquare className="mr-3 h-5 w-5 text-primary flex-shrink-0 mt-1" />
            <span>You can choose between chat or video call based on your comfort and preference.</span>
          </li>
        </ul>
        <p className="mt-6 text-sm text-muted-foreground">
          If this is an emergency, please call your local emergency number or a crisis hotline immediately.
        </p>
      </div>
    </div>
  );
}

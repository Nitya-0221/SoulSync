
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PhoneForwarded, Video, MessageSquareHeart, UserCircle, ShieldCheck, BadgeCheck, MessagesSquare, HelpingHand } from 'lucide-react';

export default function ConnectPage() {
  return (
    <div className="space-y-8">
      <div className="space-y-2 text-center">
        <div className="flex items-center justify-center space-x-3">
          <PhoneForwarded className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-headline font-semibold text-foreground">Connect with a Counselor</h1>
        </div>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          If you're feeling overwhelmed or need professional support, you can connect with a licensed mental health professional. Help is available.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        {/* Counselor Profile Card */}
        <Card className="w-full max-w-md mx-auto bg-card text-card-foreground shadow-xl transition-all duration-300 ease-in-out hover:border-primary/30">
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

        {/* What to Expect Card */}
        <div className="space-y-6">
          <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
             <CardHeader>
                <CardTitle className="text-xl flex items-center">
                    <HelpingHand className="mr-2 h-5 w-5 text-primary" />
                    What to Expect
                </CardTitle>
                <CardDescription>Your guide to a safe and supportive session.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-start">
                  <ShieldCheck className="mr-3 h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-card-foreground">Confidential & Secure</h3>
                    <span>All sessions are confidential and secure, ensuring your privacy is protected at all times.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <BadgeCheck className="mr-3 h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-card-foreground">Licensed Professionals</h3>
                    <span>Our counselors are licensed and credentialed professionals, ready to listen and support you effectively.</span>
                  </div>
                </li>
                <li className="flex items-start">
                  <MessagesSquare className="mr-3 h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-card-foreground">Your Choice of Communication</h3>
                    <span>You can choose between chat or video call based on what feels most comfortable for you.</span>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>
           <p className="mt-6 text-sm text-center text-muted-foreground bg-background/50 p-3 rounded-lg border border-border">
              If this is an emergency, please call your local emergency number or a crisis hotline immediately. Your safety is the first priority.
            </p>
        </div>
      </div>
    </div>
  );
}

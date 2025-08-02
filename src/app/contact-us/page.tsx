
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Mail, Send, Info, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export default function ContactUsPage() {
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    
    toast({
      title: "Message Sent!",
      description: "Thank you for contacting us. We'll get back to you shortly.",
    });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-3">
        <Mail className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-headline font-semibold text-foreground">Contact Us</h1>
      </div>
      <p className="text-lg text-muted-foreground">
        Have questions, feedback, or need support? We&apos;re here to help.
      </p>

      <div className="grid md:grid-cols-2 gap-8 items-start">
        <Card className="bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              <Send className="mr-2 h-5 w-5 text-primary" />
              Send Us a Message
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              Fill out the form below and we&apos;ll get back to you as soon as possible.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-card-foreground">Full Name</Label>
                <Input 
                  id="name" 
                  type="text" 
                  placeholder="Your Name" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required 
                  className="bg-input text-input-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-card-foreground">Email Address</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="you@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                  className="bg-input text-input-foreground"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-card-foreground">Your Message</Label>
                <Textarea 
                  id="message" 
                  placeholder="How can we help you?" 
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required 
                  className="bg-input text-input-foreground"
                />
              </div>
              <Button type="submit" disabled={isSubmitting} className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="bg-card text-card-foreground shadow-lg h-fit transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
            <CardHeader>
              <CardTitle className="text-xl flex items-center">
                <Info className="mr-2 h-5 w-5 text-primary" />
                Other Ways to Reach Us
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-muted-foreground">
              <div>
                <h3 className="font-semibold text-card-foreground">General Inquiries:</h3>
                <p>For general questions about SoulSync, features, or partnerships.</p>
                <a href="mailto:info@soulsync.example.com" className="text-primary hover:underline">info@soulsync.example.com</a>
              </div>
              <div>
                <h3 className="font-semibold text-card-foreground">Support:</h3>
                <p>If you need technical assistance or help with your account.</p>
                <a href="mailto:support@soulsync.example.com" className="text-primary hover:underline">support@soulsync.example.com</a>
              </div>
              <div>
                <h3 className="font-semibold text-card-foreground">Response Time:</h3>
                <p>We aim to respond to all inquiries within 24-48 business hours. Thank you for your patience.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

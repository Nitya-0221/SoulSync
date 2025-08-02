
'use client';

import { useState, useEffect, useRef } from 'react';
import ChatMessageList, { type Message } from '@/components/support/ChatMessageList';
import MessageInput from '@/components/support/MessageInput';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Info, Users, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

// Mock data - in a real app, this would come from an API
const mockGroupDetails = {
  'anxiety-support': { name: 'Anxiety Warriors', members: 128, description: 'A safe space to discuss anxiety, share coping strategies, and support one another through challenges. We are here to listen and help.' },
  'stress-busters': { name: 'Stress Busters', members: 97, description: 'Feeling overwhelmed? This group focuses on managing daily stressors, learning relaxation techniques, and finding balance.' },
  'mindfulness-circle': { name: 'Mindfulness Circle', members: 153, description: 'Practice the art of being present. Share your mindfulness journey, meditation tips, and how you find calm in the chaos.' },
  'positive-vibes': { name: 'Positive Vibes Tribe', members: 210, description: 'A community dedicated to focusing on gratitude, celebrating small wins, and spreading positivity. Let\'s uplift each other!' },
};

// Mock current user ID
const currentUserId = "currentUser123";
const currentUser = { name: "You", avatar: undefined }; 

const otherUsers = [
  { id: "user1", name: "Alex P.", avatar: undefined }, 
  { id: "user2", name: "Sam K.", avatar: undefined }, 
  { id: "user3", name: "Jordan L.", avatar: undefined },
];

export default function GroupChatPage({ params }: { params: { id: string } }) {
  const groupId = params.id;
  const groupInfo = mockGroupDetails[groupId as keyof typeof mockGroupDetails] || { name: 'Unknown Group', members: 0, description: 'No description available for this group.' };
  
  const [messages, setMessages] = useState<Message[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock initial messages
  useEffect(() => {
    setMessages([
      { id: '1', sender: otherUsers[0].id, senderName: otherUsers[0].name, avatar: otherUsers[0].avatar, text: 'Welcome to the group! Glad to have you here.', timestamp: '10:00 AM' },
      { id: '2', sender: otherUsers[1].id, senderName: otherUsers[1].name, avatar: otherUsers[1].avatar, text: 'Hi everyone! Hope you are having a good day.', timestamp: '10:01 AM' },
    ]);
  }, [groupId]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: String(Date.now()),
      sender: currentUserId,
      senderName: currentUser.name,
      avatar: currentUser.avatar,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prevMessages) => [...prevMessages, newMessage]);

    // Mock a reply from another user after a short delay
    setTimeout(() => {
      const randomUser = otherUsers[Math.floor(Math.random() * otherUsers.length)];
      const replyMessage: Message = {
        id: String(Date.now() + 1),
        sender: randomUser.id,
        senderName: randomUser.name,
        avatar: randomUser.avatar,
        text: `Thanks for sharing, ${currentUser.name}! That's a great point.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prevMessages) => [...prevMessages, replyMessage]);
    }, 1500 + Math.random() * 1000);
  };


  return (
    <div className="grid lg:grid-cols-3 gap-6 h-full max-h-[calc(100vh-var(--header-height,4rem)-2rem)]">
      <div className="lg:col-span-2 flex flex-col bg-background h-full">
        <header className="flex items-center justify-between p-4 border-b border-border bg-card text-card-foreground rounded-t-lg shadow-md">
          <div className="flex items-center space-x-3">
            <Button variant="ghost" size="icon" asChild className="text-card-foreground hover:bg-card-foreground/10">
              <Link href="/support-groups">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </Button>
            <Avatar className="h-10 w-10 border border-primary/30">
              <AvatarFallback className="bg-muted">
                  <Users className="h-5 w-5 text-primary"/>
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-lg font-semibold">{groupInfo.name}</h2>
              <p className="text-xs text-muted-foreground">{groupInfo.members} members</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" className="text-card-foreground hover:bg-card-foreground/10 lg:hidden">
            <Info className="h-5 w-5" />
            <span className="sr-only">Group Info</span>
          </Button>
        </header>
        
        <div className="flex-grow overflow-hidden">
          <ChatMessageList messages={messages} currentUserId={currentUserId} />
        </div>
        
        <MessageInput onSendMessage={handleSendMessage} />
        <div ref={messagesEndRef} />
      </div>

      <aside className="hidden lg:block lg:col-span-1">
        <Card className="sticky top-4 bg-card text-card-foreground shadow-lg transition-all duration-300 ease-in-out hover:shadow-xl hover:border-primary/30">
          <CardHeader>
            <CardTitle className="text-xl flex items-center">
              <Info className="mr-2 h-5 w-5 text-primary" />
              Group Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-card-foreground mb-1">About this Group</h3>
              <p className="text-sm text-muted-foreground">{groupInfo.description}</p>
            </div>
            <div>
              <h3 className="font-semibold text-card-foreground mb-2">Group Guidelines</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex items-start">
                  <ShieldCheck className="mr-2 mt-0.5 h-4 w-4 text-primary flex-shrink-0" />
                  <span>Be respectful and supportive. No judgment.</span>
                </li>
                 <li className="flex items-start">
                  <ShieldCheck className="mr-2 mt-0.5 h-4 w-4 text-primary flex-shrink-0" />
                  <span>Maintain confidentiality. What's shared here, stays here.</span>
                </li>
                 <li className="flex items-start">
                  <ShieldCheck className="mr-2 mt-0.5 h-4 w-4 text-primary flex-shrink-0" />
                  <span>Avoid giving medical advice. Share personal experiences instead.</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}

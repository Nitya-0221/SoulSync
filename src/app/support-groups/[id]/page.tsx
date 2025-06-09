'use client';

import { useState, useEffect, useRef } from 'react';
import ChatMessageList, { type Message } from '@/components/support/ChatMessageList';
import MessageInput from '@/components/support/MessageInput';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Info, UserCircle, Users } from 'lucide-react';
import Link from 'next/link';

// Mock data - in a real app, this would come from an API
const mockGroupDetails = {
  'anxiety-support': { name: 'Anxiety Warriors', members: 128, description: 'A safe space for anxiety discussions.' },
  'stress-busters': { name: 'Stress Busters', members: 97, description: 'Managing stress together.' },
  'mindfulness-circle': { name: 'Mindfulness Circle', members: 153, description: 'Practicing presence.' },
  'positive-vibes': { name: 'Positive Vibes Tribe', members: 210, description: 'Spreading positivity.' },
};

// Mock current user ID
const currentUserId = "currentUser123";
const currentUser = { name: "You", avatar: "https://placehold.co/40x40.png?text=Me" };

const otherUsers = [
  { id: "user1", name: "Alex P.", avatar: "https://placehold.co/40x40.png?text=AP" },
  { id: "user2", name: "Sam K.", avatar: "https://placehold.co/40x40.png?text=SK" },
  { id: "user3", name: "Jordan L.", avatar: "https://placehold.co/40x40.png?text=JL" },
];

export default function GroupChatPage({ params }: { params: { id: string } }) {
  const groupId = params.id;
  const groupInfo = mockGroupDetails[groupId as keyof typeof mockGroupDetails] || { name: 'Unknown Group', members: 0, description: '' };
  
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
    <div className="flex flex-col h-full max-h-[calc(100vh-var(--header-height,4rem)-2rem)] bg-background">
      <header className="flex items-center justify-between p-4 border-b border-border bg-card text-card-foreground rounded-t-lg">
        <div className="flex items-center space-x-3">
          <Button variant="ghost" size="icon" asChild className="text-card-foreground hover:bg-card-foreground/10">
            <Link href="/support-groups">
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>
          <Avatar className="h-10 w-10">
            <AvatarImage src={`https://placehold.co/100x100.png?text=${groupInfo.name.substring(0,1)}`} alt={groupInfo.name} data-ai-hint="group avatar" />
            <AvatarFallback><Users className="h-5 w-5"/></AvatarFallback>
          </Avatar>
          <div>
            <h2 className="text-lg font-semibold">{groupInfo.name}</h2>
            <p className="text-xs text-card-foreground/70">{groupInfo.members} members</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="text-card-foreground hover:bg-card-foreground/10">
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
  );
}

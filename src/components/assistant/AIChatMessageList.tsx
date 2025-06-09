
'use client';

import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { UserCircle, Bot } from 'lucide-react';

export interface AIMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}

interface AIChatMessageListProps {
  messages: AIMessage[];
}

export default function AIChatMessageList({ messages }: AIChatMessageListProps) {
  return (
    <div className="space-y-4 p-4 h-[calc(100vh-var(--header-height,4rem)-14rem)] overflow-y-auto rounded-md border border-border bg-card/50 shadow-inner">
      {messages.map((msg) => {
        const isCurrentUser = msg.sender === 'user';
        return (
          <div
            key={msg.id}
            className={cn(
              "flex items-end space-x-2 max-w-[80%]",
              isCurrentUser ? "ml-auto flex-row-reverse space-x-reverse" : ""
            )}
          >
            <Avatar className="h-8 w-8 border border-primary/50">
              <AvatarFallback className={cn(isCurrentUser ? "bg-primary/20" : "bg-secondary/20")}>
                {isCurrentUser ? (
                  <UserCircle className="h-6 w-6 text-primary" />
                ) : (
                  <Bot className="h-6 w-6 text-accent" />
                )}
              </AvatarFallback>
            </Avatar>
            <div
              className={cn(
                "p-3 rounded-lg shadow-md",
                isCurrentUser
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-card-foreground border border-border" 
              )}
            >
              <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              <p className={cn(
                "text-xs mt-1",
                isCurrentUser ? "text-primary-foreground/70" : "text-card-foreground/70"
              )}>
                {msg.timestamp}
              </p>
            </div>
          </div>
        );
      })}
      {messages.length === 0 && ( // Should not happen due to initial greeting
        <div className="text-center text-muted-foreground py-10">
          No messages yet. Ask the AI assistant something!
        </div>
      )}
    </div>
  );
}

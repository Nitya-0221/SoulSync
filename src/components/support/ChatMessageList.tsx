
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { UserCircle } from 'lucide-react';

export interface Message {
  id: string;
  sender: string; 
  text: string;
  timestamp: string;
  avatar?: string; 
  senderName?: string;
}

interface ChatMessageListProps {
  messages: Message[];
  currentUserId: string; 
}

export default function ChatMessageList({ messages, currentUserId }: ChatMessageListProps) {
  return (
    <div className="space-y-4 p-4 h-full overflow-y-auto rounded-b-md border-x border-b border-border bg-card/50 shadow-inner">
      {messages.map((msg) => {
        const isCurrentUser = msg.sender === currentUserId;
        return (
          <div
            key={msg.id}
            className={cn(
              "flex items-end space-x-2 max-w-[80%]",
              isCurrentUser ? "ml-auto flex-row-reverse space-x-reverse" : ""
            )}
          >
            <Avatar className="h-8 w-8 border border-primary/50 shrink-0">
              <AvatarFallback className={cn(isCurrentUser ? "bg-primary/10" : "bg-secondary/20")}>
                <UserCircle className={cn("h-6 w-6", isCurrentUser ? "text-primary" : "text-secondary-foreground")} />
              </AvatarFallback>
            </Avatar>
            <div
              className={cn(
                "p-3 rounded-lg shadow-md",
                isCurrentUser
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-card-foreground border border-border" // Changed from secondary for better contrast
              )}
            >
              {!isCurrentUser && msg.senderName && (
                <p className="text-xs font-semibold mb-0.5 text-primary">{msg.senderName}</p>
              )}
              <p className="text-sm whitespace-pre-wrap">{msg.text}</p>
              <p className={cn(
                "text-xs mt-1 text-right",
                isCurrentUser ? "text-primary-foreground/70" : "text-card-foreground/70"
              )}>
                {msg.timestamp}
              </p>
            </div>
          </div>
        );
      })}
      {messages.length === 0 && (
        <div className="text-center text-muted-foreground py-10">
          No messages yet. Start the conversation!
        </div>
      )}
    </div>
  );
}

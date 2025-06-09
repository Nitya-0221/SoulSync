import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { UserCircle } from 'lucide-react';

export interface Message {
  id: string;
  sender: string; // 'user' or 'other' or a user ID/name
  text: string;
  timestamp: string;
  avatar?: string; // This can be kept if actual image URLs might be used later
  senderName?: string;
}

interface ChatMessageListProps {
  messages: Message[];
  currentUserId: string; // To determine if message is from current user
}

export default function ChatMessageList({ messages, currentUserId }: ChatMessageListProps) {
  return (
    <div className="space-y-4 p-4 h-[calc(100vh-20rem)] overflow-y-auto rounded-md border border-border bg-card/50">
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
            <Avatar className="h-8 w-8">
              {/* Conditionally render AvatarImage only if msg.avatar is a valid URL, otherwise fallback shows */}
              {msg.avatar && <AvatarImage src={msg.avatar} alt={msg.senderName || 'User'} />}
              <AvatarFallback>
                <UserCircle className="h-8 w-8 text-muted-foreground" />
              </AvatarFallback>
            </Avatar>
            <div
              className={cn(
                "p-3 rounded-lg shadow",
                isCurrentUser
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground"
              )}
            >
              {!isCurrentUser && msg.senderName && (
                <p className="text-xs font-semibold mb-0.5">{msg.senderName}</p>
              )}
              <p className="text-sm">{msg.text}</p>
              <p className={cn(
                "text-xs mt-1",
                isCurrentUser ? "text-primary-foreground/70" : "text-secondary-foreground/70"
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

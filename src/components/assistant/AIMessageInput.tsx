
'use client';

import { useState } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Send, Loader2 } from 'lucide-react';

interface AIMessageInputProps {
  onSendMessage: (text: string) => Promise<void>;
  isLoading: boolean;
}

export default function AIMessageInput({ onSendMessage, isLoading }: AIMessageInputProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !isLoading) {
      await onSendMessage(message.trim());
      setMessage('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-center space-x-2 p-4 border-t border-border bg-background">
      <Textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type your message to SoulSync AI..."
        className="flex-grow resize-none bg-input text-input-foreground placeholder:text-input-foreground/70"
        rows={1}
        disabled={isLoading}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey && !isLoading) {
            e.preventDefault();
            handleSubmit(e);
          }
        }}
      />
      <Button type="submit" disabled={!message.trim() || isLoading} className="bg-primary hover:bg-primary/90 text-primary-foreground w-24">
        {isLoading ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <>
            <Send className="h-5 w-5 mr-2" />
            Send
          </>
        )}
      </Button>
    </form>
  );
}

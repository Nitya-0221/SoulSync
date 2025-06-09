
'use client';

import { useState, useEffect, useRef } from 'react';
import AIChatMessageList, { type AIMessage } from '@/components/assistant/AIChatMessageList';
import AIMessageInput from '@/components/assistant/AIMessageInput';
import { getAIAssistantResponse } from '@/lib/actions/assistant';
import { Bot } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export default function AIAssistantPage() {
  const { toast } = useToast();
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: '0',
      sender: 'ai',
      text: "Hello! I'm SoulSync AI, your friendly wellness companion. How can I help you today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSendMessage = async (text: string) => {
    const userMessage: AIMessage = {
      id: String(Date.now()),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages((prevMessages) => [...prevMessages, userMessage]);
    setIsLoading(true);

    const result = await getAIAssistantResponse(text);

    if (result.response?.assistantResponse) {
      const aiMessage: AIMessage = {
        id: String(Date.now() + 1),
        sender: 'ai',
        text: result.response.assistantResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prevMessages) => [...prevMessages, aiMessage]);
    } else if (result.errors?.aiError) {
      const errorMessage: AIMessage = {
        id: String(Date.now() + 1),
        sender: 'ai',
        text: result.errors.aiError,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prevMessages) => [...prevMessages, errorMessage]);
      toast({
        title: "AI Error",
        description: result.errors.aiError,
        variant: "destructive",
      });
    } else if (result.errors?.userInput) {
       toast({
        title: "Input Error",
        description: result.errors.userInput.join(', '),
        variant: "destructive",
      });
       // Optionally add a message to chat or just rely on toast
    }
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-var(--header-height,4rem)-2rem)] bg-background">
      <header className="flex items-center space-x-3 p-4 border-b border-border bg-card text-card-foreground rounded-t-lg">
        <Bot className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-2xl font-headline font-semibold">AI Wellness Companion</h1>
          <p className="text-sm text-card-foreground/80">Chat with SoulSync AI for support and guidance.</p>
        </div>
      </header>
      
      <div className="flex-grow overflow-hidden">
        <AIChatMessageList messages={messages} />
      </div>
      
      <AIMessageInput onSendMessage={handleSendMessage} isLoading={isLoading} />
      <div ref={messagesEndRef} />
    </div>
  );
}

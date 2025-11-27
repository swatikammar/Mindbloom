'use client';

import type { Message, Recommendation } from '@/lib/types';
import { getChatResponse, getInitialSuggestions } from '@/app/actions';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import { Bot, ExternalLink, Send, User } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useToast } from '@/hooks/use-toast';

const WelcomeScreen = ({
  onSuggestionClick,
}: {
  onSuggestionClick: (suggestion: string) => void;
}) => {
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSuggestions() {
      const result = await getInitialSuggestions();
      if (result.type === 'success' && result.suggestions) {
        setSuggestions(result.suggestions);
      }
      setLoading(false);
    }
    fetchSuggestions();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-4">
      <div className="bg-background/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg border">
        <Bot className="mx-auto h-12 w-12 text-primary" />
        <h2 className="mt-6 text-2xl font-semibold font-headline">
          Welcome to Mind Bloom
        </h2>
        <p className="mt-2 text-muted-foreground">
          I'm here to listen and help you on your journey to wellness.
        </p>
        <div className="mt-6">
          <p className="text-sm font-medium text-foreground mb-3">
            To get started, you could try:
          </p>
          <div className="flex flex-col gap-2">
            {loading ? (
              <>
                <div className="animate-pulse bg-muted h-10 rounded-md w-full"></div>
                <div className="animate-pulse bg-muted h-10 rounded-md w-full"></div>
                <div className="animate-pulse bg-muted h-10 rounded-md w-full"></div>
              </>
            ) : (
              suggestions.map((s, i) => (
                <Button
                  key={i}
                  variant="outline"
                  onClick={() => onSuggestionClick(s)}
                >
                  {s}
                </Button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const RecommendationCard = ({
  recommendation,
}: {
  recommendation: Recommendation;
}) => (
  <Card className="bg-secondary/50 border-primary/20">
    <CardHeader>
      <CardTitle className="text-base">{recommendation.title}</CardTitle>
      {recommendation.description && (
        <CardDescription>{recommendation.description}</CardDescription>
      )}
      {recommendation.steps && (
        <ol className="list-decimal list-inside text-sm text-card-foreground space-y-1 mt-2">
          {recommendation.steps.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>
      )}
    </CardHeader>
    <CardFooter>
      <Button asChild variant="link" className="p-0 h-auto">
        <a href={recommendation.link} target="_blank" rel="noopener noreferrer">
          Learn More <ExternalLink className="ml-2 h-4 w-4" />
        </a>
      </Button>
    </CardFooter>
  </Card>
);

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const scrollToBottom = () => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSuggestionClick = (suggestion: string) => {
    setInput(suggestion);
  };

  const handleSend = async () => {
    if (input.trim() === '' || isLoading) return;

    const newUserMessage: Message = { role: 'user', content: input };
    setMessages(prev => [...prev, newUserMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await getChatResponse([...messages, newUserMessage]);

      if (response.type === 'success') {
        if (response.recommendations) {
          const assistantMessage: Message = {
            role: 'assistant',
            content: 'Here are some resources I found that might be helpful:',
            recommendations: response.recommendations,
          };
          setMessages(prev => [...prev, assistantMessage]);
        } else if (response.message) {
          const assistantMessage: Message = {
            role: 'assistant',
            content: response.message,
          };
          setMessages(prev => [...prev, assistantMessage]);
        }
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: response.message,
        });
        const assistantMessage: Message = {
          role: 'assistant',
          content:
            "I'm having a little trouble right now. Let's try that again in a moment.",
        };
        setMessages(prev => [...prev, assistantMessage]);
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An unexpected error occurred.',
      });
      const assistantMessage: Message = {
        role: 'assistant',
        content:
          "I'm having a little trouble right now. Let's try that again in a moment.",
      };
      setMessages(prev => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-card rounded-lg">
      {messages.length === 0 ? (
        <WelcomeScreen onSuggestionClick={handleSuggestionClick} />
      ) : (
        <ScrollArea className="flex-1 p-4" ref={scrollAreaRef}>
          <div className="space-y-6">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  'flex items-start gap-3',
                  message.role === 'user' ? 'justify-end' : 'justify-start'
                )}
              >
                {message.role === 'assistant' && (
                  <Avatar className="h-8 w-8">
                    <div className="flex h-full w-full items-center justify-center rounded-full bg-primary text-primary-foreground">
                      <Bot className="h-5 w-5" />
                    </div>
                  </Avatar>
                )}
                <div
                  className={cn(
                    'max-w-md rounded-2xl p-3 text-sm',
                    message.role === 'user'
                      ? 'bg-primary text-primary-foreground rounded-br-none'
                      : 'bg-muted rounded-bl-none'
                  )}
                >
                  {typeof message.content === 'string' && (
                    <p>{message.content}</p>
                  )}
                  {message.recommendations && (
                    <div className="space-y-4 mt-2">
                      {message.recommendations.map((rec, i) => (
                        <RecommendationCard key={i} recommendation={rec} />
                      ))}
                    </div>
                  )}
                </div>
                {message.role === 'user' && (
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://picsum.photos/seed/avatar/100/100" />
                    <AvatarFallback>
                      <User className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex items-start gap-3 justify-start">
                <Avatar className="h-8 w-8">
                  <div className="flex h-full w-full items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Bot className="h-5 w-5" />
                  </div>
                </Avatar>
                <div className="bg-muted rounded-2xl rounded-bl-none p-3">
                  <div className="flex items-center space-x-1">
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                    <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse"></span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
      )}

      <div className="border-t p-4 bg-background">
        <form
          onSubmit={e => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center gap-2"
        >
          <Input
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Type your message..."
            className="flex-1"
            disabled={isLoading}
            suppressHydrationWarning
          />
          <Button
            type="submit"
            size="icon"
            disabled={isLoading || !input.trim()}
          >
            <Send className="h-4 w-4" />
          </Button>
        </form>
      </div>
    </div>
  );
}

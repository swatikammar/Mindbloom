'use client';

import React, { useState } from 'react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import { Frown, Laugh, Meh, Smile, SmilePlus } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig
} from '@/components/ui/chart';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import type { MoodEntry } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ClientOnly } from '@/components/client-only';

const moods = [
  { level: 1, label: 'Awful', icon: Frown },
  { level: 2, label: 'Sad', icon: Meh },
  { level: 3, label: 'Okay', icon: Smile },
  { level: 4, label: 'Good', icon: SmilePlus },
  { level: 5, label: 'Great', icon: Laugh },
];

const chartConfig = {
  moodLevel: {
    label: 'Mood Level',
    color: 'hsl(var(--primary))',
  },
} satisfies ChartConfig;

export function MoodTracker({ initialHistory }: { initialHistory: MoodEntry[] }) {
  const [history, setHistory] = useState<MoodEntry[]>(initialHistory);
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const { toast } = useToast();

  const handleMoodSelect = (level: number) => {
    setSelectedMood(level);
  };
  
  const handleLogMood = () => {
    if (selectedMood === null) {
      toast({
        variant: 'destructive',
        title: 'No mood selected',
        description: 'Please select a mood to log it.',
      });
      return;
    }
    
    const newEntry: MoodEntry = {
      date: new Date().toISOString(),
      mood: moods.find(m => m.level === selectedMood)?.label || 'Unknown',
      level: selectedMood,
    };
    
    setHistory(prev => [newEntry, ...prev]);
    setSelectedMood(null);

    toast({
      title: 'Mood Logged',
      description: `You've logged your mood as "${newEntry.mood}".`,
    });
  };

  const chartData = history.slice(0, 10).reverse().map(entry => ({
    date: format(new Date(entry.date), 'MMM d'),
    moodLevel: entry.level,
  }));

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Mood History</CardTitle>
          <CardDescription>Your recent mood trends.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-64 w-full">
            <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: -10 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                tickFormatter={(value) => value.slice(0, 6)}
              />
               <YAxis
                dataKey="moodLevel"
                domain={[0, 5]}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                ticks={[1, 2, 3, 4, 5]}
              />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent indicator="dot" />}
              />
              <Bar dataKey="moodLevel" fill="var(--color-moodLevel)" radius={4} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Log Your Mood</CardTitle>
          <CardDescription>Select how you feel right now.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex justify-between">
            {moods.map((mood) => (
              <Button
                key={mood.level}
                variant="ghost"
                size="icon"
                className={cn(
                  'h-14 w-14 rounded-full flex-col gap-1 transition-all duration-300',
                   selectedMood === mood.level ? 'bg-accent scale-110' : ''
                )}
                onClick={() => handleMoodSelect(mood.level)}
              >
                <mood.icon className="h-6 w-6" />
                <span className="text-xs text-muted-foreground">{mood.label}</span>
              </Button>
            ))}
          </div>
          <Button onClick={handleLogMood} disabled={selectedMood === null}>Log Mood</Button>
        </CardContent>
      </Card>
      
       <Card className="lg:col-span-3">
        <CardHeader>
          <CardTitle>Full History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {history.map((entry, index) => (
              <div key={index} className="flex justify-between items-center p-2 rounded-md bg-muted/50">
                <div className="flex items-center gap-3">
                  {React.createElement(moods.find(m => m.level === entry.level)?.icon || Meh, { className: "h-5 w-5 text-primary" })}
                  <span className="font-medium">{entry.mood}</span>
                </div>
                <ClientOnly>
                  <span className="text-sm text-muted-foreground">{format(new Date(entry.date), 'PP p')}</span>
                </ClientOnly>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

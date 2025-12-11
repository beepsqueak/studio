'use client';

import * as React from 'react';
import Link from 'next/link';
import { journalEntries } from '@/lib/data';
import type { JournalEntry } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Smile, Frown, Meh, Laugh, Annoyed } from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const moodIcons = {
  Happy: { icon: Laugh, color: 'bg-green-500' },
  Calm: { icon: Smile, color: 'bg-blue-500' },
  Okay: { icon: Meh, color: 'bg-yellow-500' },
  Anxious: { icon: Annoyed, color: 'bg-orange-500' },
  Sad: { icon: Frown, color: 'bg-gray-500' },
};

export default function JournalPage() {
  const [entries, setEntries] = React.useState<JournalEntry[]>(journalEntries);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">My Journal</h1>
          <p className="text-muted-foreground">A space for your thoughts, feelings, and reflections.</p>
        </div>
        <Link href="/journal/new">
          <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            New Entry
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {entries
          .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
          .map((entry) => {
            const MoodIcon = moodIcons[entry.mood].icon;
            const moodColor = moodIcons[entry.mood].color;
            return (
              <Link key={entry.id} href={`/journal/${entry.id}`} className="group">
                <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-primary/50">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="font-headline">{entry.title}</CardTitle>
                            <p className="text-sm text-muted-foreground">{format(new Date(entry.date), 'MMMM d, yyyy')}</p>
                        </div>
                        <TooltipProvider>
                            <Tooltip>
                                <TooltipTrigger>
                                    <div className={cn("p-1.5 rounded-full", moodColor)}>
                                        <MoodIcon className="h-5 w-5 text-white" />
                                    </div>
                                </TooltipTrigger>
                                <TooltipContent>
                                    <p>{entry.mood}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    </div>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="line-clamp-3 text-sm text-muted-foreground">{entry.content}</p>
                  </CardContent>
                  <CardFooter>
                     <p className="text-sm font-medium text-accent group-hover:text-accent/80">Read more</p>
                  </CardFooter>
                </Card>
              </Link>
            );
          })}
      </div>
    </div>
  );
}

// These components are needed for the tooltips on the mood icons
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

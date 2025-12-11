'use client';

import * as React from 'react';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Smile, Frown, Meh, Laugh, Annoyed } from 'lucide-react';
import { users, moodLog } from '@/lib/data';
import type { MoodLogItem } from '@/lib/types';

const moodOptions = [
  { mood: 'Happy', icon: Laugh, color: 'text-green-500' },
  { mood: 'Calm', icon: Smile, color: 'text-blue-500' },
  { mood: 'Okay', icon: Meh, color: 'text-yellow-500' },
  { mood: 'Anxious', icon: Annoyed, color: 'text-orange-500' },
  { mood: 'Sad', icon: Frown, color: 'text-gray-500' },
] as const;

const chartData: MoodLogItem[] = moodLog;

const chartConfig = {
  rating: {
    label: 'Mood Rating',
  },
  Happy: {
    label: 'Happy',
    color: 'hsl(var(--chart-1))',
  },
  Calm: {
    label: 'Calm',
    color: 'hsl(var(--chart-2))',
  },
   Okay: {
    label: 'Okay',
    color: 'hsl(var(--chart-3))',
  },
   Anxious: {
    label: 'Anxious',
    color: 'hsl(var(--chart-4))',
  },
  Sad: {
    label: 'Sad',
    color: 'hsl(var(--chart-5))',
  },
} satisfies React.ComponentProps<typeof ChartContainer>['config'];

export default function DashboardPage() {
  const [selectedMood, setSelectedMood] = React.useState<string | null>(null);

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Welcome back, {users.patient.name}</h1>
        <p className="text-muted-foreground">Here&apos;s a summary of your journey today.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>How are you feeling?</CardTitle>
            <CardDescription>Log your current mood to track your emotional well-being.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-6">
            <div className="flex flex-wrap justify-center gap-4">
              {moodOptions.map(({ mood, icon: Icon, color }) => (
                <Button
                  key={mood}
                  variant={selectedMood === mood ? 'default' : 'outline'}
                  size="lg"
                  className={`h-20 w-20 flex-col gap-2 rounded-lg border-2 ${selectedMood === mood ? 'border-primary-foreground/50' : 'border-current'}`}
                  onClick={() => setSelectedMood(mood)}
                >
                  <Icon className={`h-8 w-8 ${color}`} />
                  <span className="text-xs">{mood}</span>
                </Button>
              ))}
            </div>
            {selectedMood && (
              <p className="text-sm text-muted-foreground">You&apos;ve logged your mood as: <span className="font-semibold text-foreground">{selectedMood}</span></p>
            )}
          </CardContent>
        </Card>
        
        <Card>
           <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Your next steps.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
             <Link href="/meal-planner">
                <Button className="w-full">Log a Meal</Button>
             </Link>
             <Link href="/journal">
                <Button variant="outline" className="w-full">Write in Journal</Button>
             </Link>
             <Link href="/messages">
              <Button variant="outline" className="w-full">Contact Support</Button>
             </Link>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Weekly Mood Trend</CardTitle>
          <CardDescription>A look at your mood ratings over the last 7 days.</CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[250px] w-full">
            <ResponsiveContainer>
              <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: -20}}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  tickMargin={10}
                  axisLine={false}
                  tickFormatter={(value) => new Date(value).toLocaleDateString('en-US', { weekday: 'short' })}
                />
                <YAxis dataKey="rating" domain={[0, 5]} hide/>
                <ChartTooltip
                  cursor={false}
                  content={<ChartTooltipContent 
                    labelFormatter={(label, payload) => `${payload[0]?.payload.mood} - ${new Date(label).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`}
                    indicator="dot" 
                  />}
                />
                <Bar dataKey="rating" radius={8}>
                  {chartData.map((entry) => (
                    <Bar key={entry.date} dataKey="rating" fill={`var(--color-${entry.mood})`} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

'use client';

import * as React from 'react';
import { notFound, useParams } from 'next/navigation';
import { journalEntries } from '@/lib/data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Smile, Frown, Meh, Laugh, Annoyed } from 'lucide-react';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

const moodIcons = {
  Happy: { icon: Laugh, color: 'text-green-500' },
  Calm: { icon: Smile, color: 'text-blue-500' },
  Okay: { icon: Meh, color: 'text-yellow-500' },
  Anxious: { icon: Annoyed, color: 'text-orange-500' },
  Sad: { icon: Frown, color: 'text-gray-500' },
};

export default function JournalEntryPage() {
  const { id } = useParams();
  const entry = journalEntries.find((e) => e.id === id);

  if (!entry) {
    // In a real app, you might want a more specific "new entry" page
    if (id === 'new') {
        return <NewJournalEntryPage />;
    }
    notFound();
  }
  
  const MoodIcon = moodIcons[entry.mood].icon;

  return (
    <div className="max-w-3xl mx-auto">
        <Link href="/journal" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
            <ArrowLeft className="w-4 h-4" />
            Back to Journal
        </Link>

        <Card>
            <CardHeader>
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="font-headline text-3xl">{entry.title}</CardTitle>
                        <CardDescription>{format(new Date(entry.date), 'EEEE, MMMM d, yyyy')}</CardDescription>
                    </div>
                    <Badge variant="outline" className="flex items-center gap-2">
                        <MoodIcon className={`w-4 h-4 ${moodIcons[entry.mood].color}`} />
                        <span>{entry.mood}</span>
                    </Badge>
                </div>
            </CardHeader>
            <CardContent>
                <div className="prose prose-lg max-w-none text-foreground prose-p:leading-relaxed">
                    <p>{entry.content}</p>
                </div>
            </CardContent>
        </Card>
    </div>
  );
}


import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  content: z.string().min(1, 'Content is required.'),
  mood: z.string().min(1, 'Please select your mood.'),
});

function NewJournalEntryPage() {
    const router = useRouter();
    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            title: '',
            content: '',
            mood: '',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        console.log('New journal entry:', values);
        // Here you would typically save the data to your backend.
        // For now, we'll just log it and redirect.
        alert('Journal entry saved! (Check the console)');
        router.push('/journal');
    }

    return (
       <div className="max-w-3xl mx-auto">
            <Link href="/journal" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-4">
                <ArrowLeft className="w-4 h-4" />
                Back to Journal
            </Link>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-3xl">New Journal Entry</CardTitle>
                    <CardDescription>Record your thoughts and feelings for today.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Title</FormLabel>
                                        <FormControl>
                                            <Input placeholder="e.g., A challenging but rewarding day" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="mood"
                                render={({ field }) => (
                                    <FormItem>
                                    <FormLabel>Current Mood</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                        <FormControl>
                                        <SelectTrigger>
                                            <SelectValue placeholder="How are you feeling?" />
                                        </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                        <SelectItem value="Happy">Happy</SelectItem>
                                        <SelectItem value="Calm">Calm</SelectItem>
                                        <SelectItem value="Okay">Okay</SelectItem>
                                        <SelectItem value="Anxious">Anxious</SelectItem>
                                        <SelectItem value="Sad">Sad</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="content"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Body</FormLabel>
                                        <FormControl>
                                            <Textarea placeholder="Write about your day, your feelings, or anything on your mind..." {...field} rows={10} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <div className="flex justify-end gap-2">
                                <Button type="button" variant="outline" onClick={() => router.push('/journal')}>Cancel</Button>
                                <Button type="submit">Save Entry</Button>
                            </div>
                        </form>
                    </Form>
                </CardContent>
            </Card>
       </div>
    );
}
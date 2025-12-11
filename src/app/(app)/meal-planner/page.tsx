'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import * as React from 'react';
import { initialFoodLog } from '@/lib/data';
import type { FoodLogItem } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, Bot, Send, BrainCircuit, Loader2 } from 'lucide-react';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getAdjustedMealRecommendations } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const totalCaloriesGoal = 2000;

const formSchema = z.object({
  mood: z.string().min(1, 'Please select your current mood.'),
  progressTowardsGoals: z.string().min(1, 'Please describe your progress.'),
  overallCondition: z.string().min(1, 'Please describe your overall condition.'),
});

type FormSchemaType = z.infer<typeof formSchema>;

export default function MealPlannerPage() {
  const [foodLog] = React.useState<FoodLogItem[]>(initialFoodLog);
  const totalCalories = foodLog.reduce((acc, item) => acc + item.calories, 0);

  const meals = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'] as const;

  const [formState, formAction] = useActionState(getAdjustedMealRecommendations, null);
  const { toast } = useToast();
  const formRef = React.useRef<HTMLFormElement>(null);

  const form = useForm<FormSchemaType>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      mood: '',
      progressTowardsGoals: '',
      overallCondition: '',
    },
  });

  React.useEffect(() => {
    if (formState?.message === 'success') {
      toast({
        title: 'New Recommendations Ready!',
        description: 'The AI has generated new meal recommendations for you.',
      });
    } else if (formState?.message && formState.message !== 'success') {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: formState.message,
        });
    }
  }, [formState, toast]);


  const handleFormAction = (formData: FormData) => {
    const loggedFoodIntake = foodLog.map((f) => f.name).join(', ');
    const data = new FormData(formRef.current!);
    data.append('loggedFoodIntake', loggedFoodIntake);
    formAction(data);
  };


  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="flex flex-col gap-8 lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Daily Nutrition Goals</CardTitle>
            <CardDescription>Your progress for today.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Calories</span>
                <span>
                  {totalCalories} / {totalCaloriesGoal} kcal
                </span>
              </div>
              <Progress value={(totalCalories / totalCaloriesGoal) * 100} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s Food Log</CardTitle>
            <CardDescription>What you&apos;ve nourished your body with today.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs key={React.useId()} defaultValue="Breakfast">
              <TabsList className="grid w-full grid-cols-4">
                {meals.map((meal) => (
                  <TabsTrigger key={meal} value={meal}>
                    {meal}
                  </TabsTrigger>
                ))}
              </TabsList>
              {meals.map((meal) => (
                <TabsContent key={meal} value={meal}>
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Food</TableHead>
                        <TableHead className="text-right">Calories</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {foodLog
                        .filter((item) => item.meal === meal)
                        .map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>{item.name}</TableCell>
                            <TableCell className="text-right">{item.calories}</TableCell>
                          </TableRow>
                        ))}
                    </TableBody>
                  </Table>
                </TabsContent>
              ))}
            </Tabs>
          </CardContent>
          <CardFooter>
            <Button variant="outline" className="w-full">
              <PlusCircle className="mr-2 h-4 w-4" /> Add Food Item
            </Button>
          </CardFooter>
        </Card>
      </div>

      <div className="lg:col-span-1">
        <Card className="sticky top-20">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-accent" />
              <CardTitle>AI Meal Advisor</CardTitle>
            </div>
            <CardDescription>Get personalized meal recommendations from your AI assistant.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form ref={formRef} action={handleFormAction} className="space-y-4">
                 <FormField
                  control={form.control}
                  name="mood"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Current Mood</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} name={field.name}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="How are you feeling?" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="happy">Happy</SelectItem>
                          <SelectItem value="calm">Calm</SelectItem>
                          <SelectItem value="okay">Okay</SelectItem>
                          <SelectItem value="anxious">Anxious</SelectItem>
                          <SelectItem value="sad">Sad</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="progressTowardsGoals"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Progress Towards Goals</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., I was able to eat without feeling guilty today." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="overallCondition"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Overall Condition</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Feeling a bit tired, but hopeful." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <SubmitButton />
              </form>
            </Form>

            {formState?.recommendation && formState?.message === 'success' && (
               <Alert className="mt-6 bg-primary/10 border-primary/20">
                 <BrainCircuit className="h-4 w-4 text-primary" />
                 <AlertTitle className="font-bold text-primary">New AI Recommendation</AlertTitle>
                 <AlertDescription className="text-foreground/80">
                   {formState.recommendation}
                 </AlertDescription>
               </Alert>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90" disabled={pending}>
            {pending ? (
                <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                </>
            ) : (
                <>
                    <Send className="mr-2 h-4 w-4" />
                    Get Recommendations
                </>
            )}
        </Button>
    )
}

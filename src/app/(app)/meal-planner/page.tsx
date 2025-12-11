'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import * as React from 'react';
import Image from 'next/image';
import { initialFoodLog } from '@/lib/data';
import type { FoodLogItem, Meal } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PlusCircle, Bot, Send, BrainCircuit, Loader2 } from 'lucide-react';

import { z } from 'zod';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getAdjustedMealRecommendations } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogClose, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const totalCaloriesGoal = 2000;

export default function MealPlannerPage() {
  const [foodLog, setFoodLog] = React.useState<FoodLogItem[]>(initialFoodLog);
  const totalCalories = foodLog.reduce((acc, item) => acc + item.calories, 0);

  const meals: Meal[] = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  const [formState, formAction] = useActionState(getAdjustedMealRecommendations, null);
  const { toast } = useToast();
  const [isAdvisorDialogOpen, setIsAdvisorDialogOpen] = React.useState(false);
  const formRef = React.useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (formState?.message === 'success' && formState?.recommendations) {
      setIsAdvisorDialogOpen(true);
      formRef.current?.reset();
    } else if (formState?.message && formState.message !== 'success') {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: formState.message,
      });
    }
  }, [formState, toast]);

  const handleAddFood = (newItem: Omit<FoodLogItem, 'id'>) => {
    setFoodLog(prevLog => [...prevLog, { ...newItem, id: Date.now() }]);
  };


  return (
    <>
      <div className="flex flex-col gap-8">
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bot className="h-6 w-6 text-accent" />
              <CardTitle>AI Meal Advisor</CardTitle>
            </div>
            <CardDescription>Get personalized meal recommendations from your AI assistant.</CardDescription>
          </CardHeader>
          <CardContent>
            <form ref={formRef} action={formAction} className="space-y-4">
              <input type="hidden" name="loggedFoodIntake" value={JSON.stringify(foodLog)} />
              <div className="grid gap-4 md:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="mood">Current Mood</Label>
                  <Select name="mood">
                    <SelectTrigger id="mood">
                      <SelectValue placeholder="How are you feeling?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="happy">Happy</SelectItem>
                      <SelectItem value="calm">Calm</SelectItem>
                      <SelectItem value="okay">Okay</SelectItem>
                      <SelectItem value="anxious">Anxious</SelectItem>
                      <SelectItem value="sad">Sad</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="progressTowardsGoals">Progress Towards Goals</Label>
                  <Select name="progressTowardsGoals">
                    <SelectTrigger id="progressTowardsGoals">
                      <SelectValue placeholder="How's your progress?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Making great progress">Making great progress</SelectItem>
                      <SelectItem value="Making some progress">Making some progress</SelectItem>
                      <SelectItem value="Sticking to the plan">Sticking to the plan</SelectItem>
                      <SelectItem value="Finding it challenging">Finding it challenging</SelectItem>
                      <SelectItem value="Struggled a bit">Struggled a bit</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="overallCondition">Overall Condition</Label>
                   <Select name="overallCondition">
                    <SelectTrigger id="overallCondition">
                      <SelectValue placeholder="How are you overall?" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Feeling energetic and positive">Feeling energetic and positive</SelectItem>
                      <SelectItem value="Feeling good">Feeling good</SelectItem>
                      <SelectItem value="A bit tired, but hopeful">A bit tired, but hopeful</SelectItem>
                      <SelectItem value="Feeling stressed or overwhelmed">Feeling stressed or overwhelmed</SelectItem>
                       <SelectItem value="Feeling unwell">Feeling unwell</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>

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
            <Tabs defaultValue="Breakfast" className="w-full" key={foodLog.length}>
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
            <AddFoodDialog meals={meals} onAddFood={handleAddFood}>
              <Button variant="outline" className="w-full">
                <PlusCircle className="mr-2 h-4 w-4" /> Add Food Item
              </Button>
            </AddFoodDialog>
          </CardFooter>
        </Card>
      </div>

      <Dialog open={isAdvisorDialogOpen} onOpenChange={setIsAdvisorDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl font-headline">
              <BrainCircuit className="h-6 w-6 text-primary" />
              Your AI Meal Recommendations
            </DialogTitle>
            <DialogDescription>
              Here are some personalized meal ideas from your AI assistant, designed to support you.
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="max-h-[70vh] pr-6">
            <Accordion type="single" collapsible className="w-full">
              {formState?.recommendations?.map((rec, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-lg font-semibold hover:no-underline">{rec.mealName}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <div className="relative w-full aspect-video rounded-md overflow-hidden">
                        <Image src={rec.imageUrl} alt={rec.mealName} fill objectFit="cover" />
                      </div>
                      <p className="text-sm text-muted-foreground">{rec.description}</p>
                      <div className="prose prose-sm max-w-none text-foreground prose-p:leading-relaxed">
                        <h4 className="font-bold">Recipe:</h4>
                        <div dangerouslySetInnerHTML={{ __html: rec.recipe.replace(/\n/g, '<br />') }} />
                      </div>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </ScrollArea>
          <DialogClose asChild>
            <Button type="button" variant="outline" className="mt-4">
              Close
            </Button>
          </DialogClose>
        </DialogContent>
      </Dialog>
    </>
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
  );
}


const addFoodFormSchema = z.object({
  name: z.string().min(1, 'Food name is required.'),
  calories: z.coerce.number().min(0, 'Calories must be a positive number.'),
  meal: z.string().min(1, 'Please select a meal type.'),
});

type AddFoodFormSchemaType = z.infer<typeof addFoodFormSchema>;

type AddFoodDialogProps = {
  children: React.ReactNode;
  meals: readonly Meal[];
  onAddFood: (newItem: Omit<FoodLogItem, 'id'>) => void;
};

function AddFoodDialog({ children, meals, onAddFood }: AddFoodDialogProps) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [formValues, setFormValues] = React.useState<AddFoodFormSchemaType>({
    name: '',
    calories: 0,
    meal: '',
  });
  const [errors, setErrors] = React.useState<Partial<Record<keyof AddFoodFormSchemaType, string>>>({});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = addFoodFormSchema.safeParse(formValues);
    if (result.success) {
      onAddFood(result.data as Omit<FoodLogItem, 'id'>);
      setFormValues({ name: '', calories: 0, meal: '' });
      setErrors({});
      setIsOpen(false);
    } else {
      const newErrors: Partial<Record<keyof AddFoodFormSchemaType, string>> = {};
      for (const issue of result.error.issues) {
        newErrors[issue.path[0] as keyof AddFoodFormSchemaType] = issue.message;
      }
      setErrors(newErrors);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: name === 'calories' ? Number(value) : value }));
  };

  const handleSelectChange = (value: string) => {
    setFormValues(prev => ({ ...prev, meal: value }));
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a New Food Item</DialogTitle>
          <DialogDescription>Log what you ate to keep track of your nutrition.</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Food Name</Label>
            <Input id="name" name="name" placeholder="e.g., Apple slices with peanut butter" value={formValues.name} onChange={handleChange} />
            {errors.name && <p className="text-sm font-medium text-destructive">{errors.name}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="calories">Calories (kcal)</Label>
            <Input id="calories" name="calories" type="number" placeholder="e.g., 250" value={formValues.calories} onChange={handleChange} />
            {errors.calories && <p className="text-sm font-medium text-destructive">{errors.calories}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="meal">Meal</Label>
            <Select onValueChange={handleSelectChange} value={formValues.meal}>
              <SelectTrigger id="meal">
                <SelectValue placeholder="Select a meal" />
              </SelectTrigger>
              <SelectContent>
                {meals.map(meal => (
                  <SelectItem key={meal} value={meal}>{meal}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.meal && <p className="text-sm font-medium text-destructive">{errors.meal}</p>}
          </div>
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save Food</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

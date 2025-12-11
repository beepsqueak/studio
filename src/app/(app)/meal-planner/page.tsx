'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import * as React from 'react';
import { initialFoodLog } from '@/lib/data';
import type { FoodLogItem, Meal } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
import { PlusCircle, Loader2, NotebookText, BrainCircuit } from 'lucide-react';

import { z } from 'zod';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { getMealPlan } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogClose, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const totalCaloriesGoal = 2000;

export default function MealPlannerPage() {
  const [foodLog, setFoodLog] = React.useState<FoodLogItem[]>(initialFoodLog);
  const totalCalories = foodLog.reduce((acc, item) => acc + item.calories, 0);

  const meals: Meal[] = ['Breakfast', 'Lunch', 'Dinner', 'Snacks'];

  const [mealPlanState, mealPlanAction] = useActionState(getMealPlan, null);
  const { toast } = useToast();
  
  const [isMealPlanDialogOpen, setIsMealPlanDialogOpen] = React.useState(false);
  const [savedMealPlans, setSavedMealPlans] = React.useState<string[]>([]);
  
  const mealPlanFormRef = React.useRef<HTMLFormElement>(null);

  React.useEffect(() => {
    if (mealPlanState?.message === 'success' && mealPlanState?.mealPlan) {
      setIsMealPlanDialogOpen(true);
      mealPlanFormRef.current?.reset();
    } else if (mealPlanState?.message && mealPlanState.message !== 'success') {
      toast({
        variant: 'destructive',
        title: 'Meal Plan Error',
        description: mealPlanState.message,
      });
    }
  }, [mealPlanState, toast]);

  const handleAddFood = (newItem: Omit<FoodLogItem, 'id'>) => {
    setFoodLog(prevLog => [...prevLog, { ...newItem, id: Date.now() }]);
  };
  
  const handleSavePlan = () => {
    if (mealPlanState?.mealPlan?.mealPlan) {
      setSavedMealPlans(prev => [...prev, mealPlanState.mealPlan!.mealPlan]);
      setIsMealPlanDialogOpen(false);
      toast({
        title: "Meal Plan Saved",
        description: "Your new meal plan has been saved.",
      });
    }
  };


  return (
    <>
      <div className="flex flex-col gap-8">
        <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <NotebookText className="h-6 w-6 text-accent" />
                <CardTitle>AI Meal Plan Generator</CardTitle>
              </div>
              <CardDescription>Get a personalized meal plan for the week.</CardDescription>
            </CardHeader>
            <CardContent>
               <form ref={mealPlanFormRef} action={mealPlanAction} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="dietaryPreferences">Dietary Preferences</Label>
                    <Input id="dietaryPreferences" name="dietaryPreferences" placeholder="e.g., Vegetarian, Low-carb" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="goals">Health Goals</Label>
                    <Input id="goals" name="goals" placeholder="e.g., Weight loss, Muscle gain" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="allergies">Allergies or Dislikes</Label>
                  <Input id="allergies" name="allergies" placeholder="e.g., Peanuts, shellfish" />
                </div>
                <SubmitButton icon={<BrainCircuit className="mr-2" />} text="Create Meal Plan" />
              </form>
            </CardContent>
          </Card>
        
        {savedMealPlans.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Saved Meal Plans</CardTitle>
              <CardDescription>Review your previously generated meal plans.</CardDescription>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                {savedMealPlans.map((plan, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger>Meal Plan #{index + 1}</AccordionTrigger>
                    <AccordionContent>
                      <div
                        className="prose prose-sm max-w-none text-foreground prose-p:leading-relaxed whitespace-pre-wrap"
                        dangerouslySetInnerHTML={{ __html: plan }}
                      />
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        )}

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
            <Tabs defaultValue="Breakfast" className="w-full">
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

      <Dialog open={isMealPlanDialogOpen} onOpenChange={setIsMealPlanDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-2xl font-headline">
              <NotebookText className="h-6 w-6 text-primary" />
              Your Personalized Meal Plan
            </DialogTitle>
             <DialogDescription>
              Here is a sample meal plan generated by your AI assistant.
            </DialogDescription>
          </DialogHeader>
          {mealPlanState?.mealPlan && (
            <ScrollArea className="max-h-[70vh] pr-6">
              <div className="prose prose-sm max-w-none text-foreground prose-p:leading-relaxed whitespace-pre-wrap"
                dangerouslySetInnerHTML={{ __html: mealPlanState.mealPlan.mealPlan }} />
            </ScrollArea>
          )}
          <DialogFooter>
             <DialogClose asChild>
                <Button type="button" variant="outline">
                  Close
                </Button>
              </DialogClose>
              <Button type="button" onClick={handleSavePlan}>
                Save Plan
              </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function SubmitButton({icon, text}: {icon: React.ReactNode, text: string}) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="bg-accent text-accent-foreground hover:bg-accent/90 self-end" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          {icon}
          {text}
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

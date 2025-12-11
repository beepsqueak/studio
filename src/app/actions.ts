'use server';

import {
  generateInitialMealPlan,
  GenerateInitialMealPlanOutput,
} from '@/ai/flows/generate-initial-meal-plan';
import {
  reframeThought,
  ReframeThoughtOutput,
} from '@/ai/flows/reframe-thought';
import {
  summarizeProgressForNutritionist,
  SummarizeProgressOutput,
} from '@/ai/flows/summarize-progress-for-nutritionist';
import { initialFoodLog, moodLog, users } from '@/lib/data';
import { z } from 'zod';

// Meal Plan Action
const mealPlanFormSchema = z.object({
  dietaryPreferences: z.string().min(1, 'Please specify your dietary preferences.'),
  goals: z.string().min(1, 'Please specify your goals.'),
  allergies: z.string().optional(),
});

export type MealPlanState = {
  message: string;
  mealPlan?: GenerateInitialMealPlanOutput;
  issues?: string[];
} | null;

export async function getMealPlan(
  prevState: MealPlanState,
  data: FormData
): Promise<MealPlanState> {
  const formData = Object.fromEntries(data);
  const parsed = mealPlanFormSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      message: 'Invalid form data.',
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }
  
  const allergies = parsed.data.allergies;

  try {
    const mealPlanResult = await generateInitialMealPlan({
      dietaryPreferences: parsed.data.dietaryPreferences,
      goals: parsed.data.goals,
      ...(allergies && { allergies }),
      dailyCalories: 2000, // Example value
    });

    return {
      message: 'success',
      mealPlan: mealPlanResult,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to generate meal plan. Please try again later.',
    };
  }
}

// Thought Reframing Action
const reframeThoughtFormSchema = z.object({
  negativeThought: z.string().min(1, 'Please enter a thought to reframe.'),
});

export type ReframeThoughtState = {
  message: string;
  reframedThought?: ReframeThoughtOutput;
  issues?: string[];
} | null;

export async function getReframedThought(
  prevState: ReframeThoughtState,
  data: FormData
): Promise<ReframeThoughtState> {
  const formData = Object.fromEntries(data);
  const parsed = reframeThoughtFormSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      message: 'Invalid form data.',
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }

  try {
    const reframedThoughtResult = await reframeThought({
      negativeThought: parsed.data.negativeThought,
    });

    return {
      message: 'success',
      reframedThought: reframedThoughtResult,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to reframe thought. Please try again later.',
    };
  }
}


// Progress Summary Action
export type ProgressSummaryState = {
  message: string;
  summary?: SummarizeProgressOutput;
} | null;

export async function getProgressSummary(
  prevState: ProgressSummaryState,
  data: FormData
): Promise<ProgressSummaryState> {
  
  try {
    // In a real app, you would fetch this data from a database
    // for the currently logged-in user.
    const foodData = initialFoodLog.map(item => ({
      date: new Date().toISOString().split('T')[0], // Using today's date for demo
      food: item.name,
      notes: `Ate for ${item.meal}`,
    }));

    const moodData = moodLog.map(item => ({
      date: item.date,
      mood: item.mood,
    }));
    
    const today = new Date();
    const sevenDaysAgo = new Date(today);
    sevenDaysAgo.setDate(today.getDate() - 7);

    const summaryResult = await summarizeProgressForNutritionist({
      userId: users.patient.id,
      startDate: sevenDaysAgo.toISOString(),
      endDate: today.toISOString(),
      foodIntakeData: foodData,
      moodData: moodData,
    });

    return {
      message: 'success',
      summary: summaryResult,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to generate progress summary. Please try again later.',
    };
  }
}

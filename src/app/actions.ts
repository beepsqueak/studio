'use server';

import {
  generateInitialMealPlan,
  GenerateInitialMealPlanInput,
  GenerateInitialMealPlanOutput,
} from '@/ai/flows/generate-initial-meal-plan';
import { generateRecipe, GenerateRecipeInput, GenerateRecipeOutput } from '@/ai/flows/generate-recipe';
import { generateMealPhoto } from '@/ai/flows/generate-meal-photo';
import { users } from '@/lib/data';
import { z } from 'zod';


// New action for recipe generation
const recipeFormSchema = z.object({
  query: z.string().min(1, 'Please enter an ingredient or dish name.'),
});

export type RecipeWithImage = GenerateRecipeOutput & {
  imageUrl: string;
};

export type RecipeFormState = {
  message: string;
  recipe?: RecipeWithImage;
  issues?: string[];
} | null;

export async function getRecipe(
  prevState: RecipeFormState,
  data: FormData
): Promise<RecipeFormState> {
  const formData = Object.fromEntries(data);
  const parsed = recipeFormSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      message: 'Invalid form data.',
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }

  try {
    const recipeResult = await generateRecipe({ query: parsed.data.query });
    const photoResult = await generateMealPhoto({ mealName: recipeResult.mealName });

    return {
      message: 'success',
      recipe: {
        ...recipeResult,
        imageUrl: photoResult.photoDataUri,
      },
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to generate recipe. Please try again later.',
    };
  }
}

// New action for meal plan generation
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

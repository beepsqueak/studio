'use server';

import {
  adjustMealRecommendations,
  AdjustMealRecommendationsInput,
  AdjustMealRecommendationsOutput,
} from '@/ai/flows/adjust-meal-recommendations';
import { generateRecipe, GenerateRecipeInput, GenerateRecipeOutput } from '@/ai/flows/generate-recipe';
import { generateMealPhoto } from '@/ai/flows/generate-meal-photo';
import { users } from '@/lib/data';
import { z } from 'zod';

const recommendationFormSchema = z.object({
  loggedFoodIntake: z.string(),
  mood: z.string().optional(),
  progressTowardsGoals: z.string().optional(),
  overallCondition: z.string().optional(),
});

export type MealRecommendationWithImage = AdjustMealRecommendationsOutput['recommendations'][0] & {
  imageUrl: string;
};

export type RecommendationFormState = {
  message: string;
  recommendations?: MealRecommendationWithImage[];
  fields?: Record<string, string>;
  issues?: string[];
} | null;

export async function getAdjustedMealRecommendations(
  prevState: RecommendationFormState,
  data: FormData
): Promise<RecommendationFormState> {
  const formData = Object.fromEntries(data);
  const parsed = recommendationFormSchema.safeParse(formData);

  if (!parsed.success) {
    return {
      message: 'Invalid form data.',
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }

  try {
    const input: AdjustMealRecommendationsInput = {
      loggedFoodIntake: parsed.data.loggedFoodIntake || 'Not specified',
      mood: parsed.data.mood || 'Not specified',
      progressTowardsGoals: parsed.data.progressTowardsGoals || 'Not specified',
      overallCondition: parsed.data.overallCondition || 'Not specified',
      age: 25, 
    };

    const result = await adjustMealRecommendations(input);
    
    const recommendationsWithImages = await Promise.all(
        result.recommendations.map(async (rec) => {
            const photoResult = await generateMealPhoto({ mealName: rec.mealName });
            return {
                ...rec,
                imageUrl: photoResult.photoDataUri,
            };
        })
    );

    return {
      message: 'success',
      recommendations: recommendationsWithImages,
    };
  } catch (error) {
    console.error(error);
    return {
      message: 'Failed to get recommendations. Please try again later.',
    };
  }
}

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

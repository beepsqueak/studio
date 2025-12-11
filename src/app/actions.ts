'use server';

import {
  adjustMealRecommendations,
  AdjustMealRecommendationsInput,
  AdjustMealRecommendationsOutput,
} from '@/ai/flows/adjust-meal-recommendations';
import { generateMealPhoto } from '@/ai/flows/generate-meal-photo';
import { users } from '@/lib/data';
import { z } from 'zod';

const formSchema = z.object({
  loggedFoodIntake: z.string().optional(),
  mood: z.string().optional(),
  progressTowardsGoals: z.string().optional(),
  overallCondition: z.string().optional(),
});

export type MealRecommendationWithImage = AdjustMealRecommendationsOutput['recommendations'][0] & {
  imageUrl: string;
};

export type FormState = {
  message: string;
  recommendations?: MealRecommendationWithImage[];
  fields?: Record<string, string>;
  issues?: string[];
} | null;

export async function getAdjustedMealRecommendations(
  prevState: FormState,
  data: FormData
): Promise<FormState> {
  const formData = Object.fromEntries(data);
  const parsed = formSchema.safeParse(formData);

  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const key of Object.keys(formData)) {
      fields[key] = formData[key].toString();
    }
    return {
      message: 'Invalid form data.',
      fields,
      issues: parsed.error.issues.map((issue) => issue.message),
    };
  }

  try {
    const input: AdjustMealRecommendationsInput = {
      loggedFoodIntake: parsed.data.loggedFoodIntake || 'Not specified',
      mood: parsed.data.mood || 'Not specified',
      progressTowardsGoals: parsed.data.progressTowardsGoals || 'Not specified',
      overallCondition: parsed.data.overallCondition || 'Not specified',
      // In a real app, age would come from the logged-in user's profile.
      // For this demo, we'll use a hardcoded value.
      age: 25, 
    };

    const result = await adjustMealRecommendations(input);
    
    // Generate images for each recommendation in parallel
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
      fields: parsed.data,
    };
  }
}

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
  loggedFoodIntake: z.string().min(1, 'Please log some food intake.'),
  mood: z.string().min(1, 'Please select your current mood.'),
  progressTowardsGoals: z.string().min(1, 'Please describe your progress.'),
  overallCondition: z.string().min(1, 'Please describe your overall condition.'),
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
      ...parsed.data,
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

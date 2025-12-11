'use server';

import {
  adjustMealRecommendations,
  AdjustMealRecommendationsInput,
} from '@/ai/flows/adjust-meal-recommendations';
import { z } from 'zod';

const formSchema = z.object({
  loggedFoodIntake: z.string().min(1, 'Please log some food intake.'),
  mood: z.string().min(1, 'Please select your current mood.'),
  progressTowardsGoals: z.string().min(1, 'Please describe your progress.'),
  overallCondition: z.string().min(1, 'Please describe your overall condition.'),
});

export type FormState = {
  message: string;
  recommendation?: string;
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
    const input: AdjustMealRecommendationsInput = parsed.data;
    const result = await adjustMealRecommendations(input);
    return {
      message: 'success',
      recommendation: result.adjustedRecommendations,
    };
  } catch (error) {
    return {
      message: 'Failed to get recommendations. Please try again later.',
      fields: parsed.data,
    };
  }
}

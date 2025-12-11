'use server';

/**
 * @fileOverview Adjusts meal recommendations based on user data.
 *
 * - adjustMealRecommendations - A function that adjusts meal recommendations.
 * - AdjustMealRecommendationsInput - The input type for the adjustMealRecommendations function.
 * - AdjustMealRecommendationsOutput - The return type for the adjustMealRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustMealRecommendationsInputSchema = z.object({
  loggedFoodIntake: z.string().describe('The user’s logged food intake for the day.'),
  mood: z.string().describe('The user’s current mood.'),
  progressTowardsGoals: z.string().describe('The user’s progress towards recovery goals.'),
  overallCondition: z.string().describe('The user’s overall condition.'),
  age: z.number().describe("The user's age."),
});
export type AdjustMealRecommendationsInput = z.infer<
  typeof AdjustMealRecommendationsInputSchema
>;

const MealRecommendationSchema = z.object({
  mealName: z.string().describe('The name of the recommended meal.'),
  description: z.string().describe('A brief, encouraging description of the meal and why it was chosen.'),
  recipe: z.string().describe('A detailed recipe for the meal, including ingredients and step-by-step instructions.'),
});

const AdjustMealRecommendationsOutputSchema = z.object({
  recommendations: z.array(MealRecommendationSchema).describe('A list of adjusted meal recommendations.'),
});
export type AdjustMealRecommendationsOutput = z.infer<
  typeof AdjustMealRecommendationsOutputSchema
>;

export async function adjustMealRecommendations(
  input: AdjustMealRecommendationsInput
): Promise<AdjustMealRecommendationsOutput> {
  return adjustMealRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustMealRecommendationsPrompt',
  input: {schema: AdjustMealRecommendationsInputSchema},
  output: {schema: AdjustMealRecommendationsOutputSchema},
  prompt: `You are an expert nutritionist and chef creating meal recommendations for a user in eating disorder recovery.

Given the user's age: {{{age}}}, logged food intake: {{{loggedFoodIntake}}}, current mood: {{{mood}}}, progress towards goals: {{{progressTowardsGoals}}}, and overall condition: {{{overallCondition}}}, create 2-3 meal recommendations that are realistic, healthy, and aligned with their recovery goals.

For each meal, provide:
1. A simple and appealing meal name.
2. A short, encouraging description of why this meal is a good choice for them.
3. A complete, easy-to-follow recipe with ingredients and instructions.

Return the recommendations in a way that encourages long-term comfort and sustainability. Be gentle and supportive in your language.`,
});

const adjustMealRecommendationsFlow = ai.defineFlow(
  {
    name: 'adjustMealRecommendationsFlow',
    inputSchema: AdjustMealRecommendationsInputSchema,
    outputSchema: AdjustMealRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

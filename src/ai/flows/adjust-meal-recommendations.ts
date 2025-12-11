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
});
export type AdjustMealRecommendationsInput = z.infer<
  typeof AdjustMealRecommendationsInputSchema
>;

const AdjustMealRecommendationsOutputSchema = z.object({
  adjustedRecommendations: z
    .string()
    .describe('Adjusted meal recommendations based on user data.'),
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
  prompt: `Given the user's logged food intake: {{{loggedFoodIntake}}}, current mood: {{{mood}}}, progress towards goals: {{{progressTowardsGoals}}}, and overall condition: {{{overallCondition}}},
  adjust the meal recommendations to be realistic, healthy, and aligned with their recovery goals. Return the adjusted meal recommendations in a way that encourages long-term comfort and sustainability.`,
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

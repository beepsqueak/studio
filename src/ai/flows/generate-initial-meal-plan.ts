'use server';

/**
 * @fileOverview Generates an initial meal plan based on user dietary preferences and goals.
 *
 * - generateInitialMealPlan - A function that generates a personalized sample meal plan.
 * - GenerateInitialMealPlanInput - The input type for the generateInitialMealPlan function.
 * - GenerateInitialMealPlanOutput - The return type for the generateInitialMealPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInitialMealPlanInputSchema = z.object({
  dietaryPreferences: z
    .string()
    .describe('The user\'s dietary preferences, such as vegetarian, vegan, gluten-free, etc.'),
  goals: z
    .string()
    .describe('The user\'s goals, such as weight loss, muscle gain, healthy eating, etc.'),
  allergies: z
    .string()
    .optional()
    .describe('The user\'s allergies, if any.'),
  dailyCalories: z
    .number()
    .optional()
    .describe('The target daily calorie intake of the user'),
});

export type GenerateInitialMealPlanInput = z.infer<typeof GenerateInitialMealPlanInputSchema>;

const GenerateInitialMealPlanOutputSchema = z.object({
  mealPlan: z.string().describe('A personalized sample meal plan, formatted as markdown.'),
});

export type GenerateInitialMealPlanOutput = z.infer<typeof GenerateInitialMealPlanOutputSchema>;

export async function generateInitialMealPlan(input: GenerateInitialMealPlanInput): Promise<GenerateInitialMealPlanOutput> {
  return generateInitialMealPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInitialMealPlanPrompt',
  input: {schema: GenerateInitialMealPlanInputSchema},
  output: {schema: GenerateInitialMealPlanOutputSchema},
  prompt: `You are a personal nutritionist. Please create a personalized sample meal plan based on the user's dietary preferences, goals, allergies, and daily calorie intake.
Please provide the output in Markdown format.

Dietary Preferences: {{{dietaryPreferences}}}
Goals: {{{goals}}}
{{#if allergies}}
Allergies: {{{allergies}}}
{{/if}}
{{#if dailyCalories}}
Daily Calorie Intake: {{{dailyCalories}}}
{{/if}}

Meal Plan:`,
});

const generateInitialMealPlanFlow = ai.defineFlow(
  {
    name: 'generateInitialMealPlanFlow',
    inputSchema: GenerateInitialMealPlanInputSchema,
    outputSchema: GenerateInitialMealPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

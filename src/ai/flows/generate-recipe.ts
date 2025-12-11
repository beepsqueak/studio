'use server';

/**
 * @fileOverview Generates a recipe based on a user's query (ingredient or dish name).
 *
 * - generateRecipe - A function that generates a recipe.
 * - GenerateRecipeInput - The input type for the generateRecipe function.
 * - GenerateRecipeOutput - The return type for the generateRecipe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeInputSchema = z.object({
  query: z.string().describe('An ingredient or a dish name to generate a recipe for.'),
});
export type GenerateRecipeInput = z.infer<typeof GenerateRecipeInputSchema>;

const GenerateRecipeOutputSchema = z.object({
  mealName: z.string().describe('The name of the generated meal.'),
  description: z.string().describe('A brief, encouraging description of the meal.'),
  recipe: z.string().describe('A detailed recipe, including ingredients and step-by-step instructions. Should be formatted as HTML.'),
});
export type GenerateRecipeOutput = z.infer<typeof GenerateRecipeOutputSchema>;

export async function generateRecipe(input: GenerateRecipeInput): Promise<GenerateRecipeOutput> {
  return generateRecipeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipePrompt',
  input: {schema: GenerateRecipeInputSchema},
  output: {schema: GenerateRecipeOutputSchema},
  prompt: `You are an expert nutritionist and chef. A user wants a recipe based on the following query: "{{{query}}}".

The query could be a specific dish name (e.g., "Chicken Alfredo") or a list of ingredients (e.g., "chicken, broccoli, rice").

Generate a single, healthy, and delicious recipe based on this query.

Your response must include:
1. A clear and appealing meal name.
2. A short, encouraging description of the meal.
3. A complete recipe with a list of ingredients and step-by-step instructions. Format the recipe section with HTML list tags (<ul>, <li> for ingredients, <ol>, <li> for instructions).

Be creative and ensure the recipe is easy to follow. If the query is just ingredients, create a cohesive dish that uses them well.`,
});

const generateRecipeFlow = ai.defineFlow(
  {
    name: 'generateRecipeFlow',
    inputSchema: GenerateRecipeInputSchema,
    outputSchema: GenerateRecipeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

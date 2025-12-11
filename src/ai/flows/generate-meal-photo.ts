'use server';
/**
 * @fileOverview Generates a photo for a given meal name.
 *
 * - generateMealPhoto - A function that generates a photo of a meal.
 */
import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateMealPhotoInputSchema = z.object({
  mealName: z.string().describe('The name of the meal to generate a photo for.'),
});
export type GenerateMealPhotoInput = z.infer<typeof GenerateMealPhotoInputSchema>;

const GenerateMealPhotoOutputSchema = z.object({
  photoDataUri: z.string().describe('The generated photo as a data URI.'),
});
export type GenerateMealPhotoOutput = z.infer<typeof GenerateMealPhotoOutputSchema>;

export async function generateMealPhoto(input: GenerateMealPhotoInput): Promise<GenerateMealPhotoOutput> {
  return generateMealPhotoFlow(input);
}

const generateMealPhotoFlow = ai.defineFlow(
  {
    name: 'generateMealPhotoFlow',
    inputSchema: GenerateMealPhotoInputSchema,
    outputSchema: GenerateMealPhotoOutputSchema,
  },
  async ({ mealName }) => {
    const { media } = await ai.generate({
      model: 'googleai/imagen-4.0-fast-generate-001',
      prompt: `Generate a delicious, bright, and appealing photo of "${mealName}". The image should be well-lit, appetizing, and look like it belongs in a modern cookbook.`,
    });
    
    const photoDataUri = media.url;
    if (!photoDataUri) {
      throw new Error('Image generation failed.');
    }

    return { photoDataUri };
  }
);

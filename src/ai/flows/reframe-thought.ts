'use server';

/**
 * @fileOverview An AI tool to help users reframe negative thoughts using CBT principles.
 *
 * - reframeThought - A function that takes a negative thought and provides a reframed perspective.
 * - ReframeThoughtInput - The input type for the reframeThought function.
 * - ReframeThoughtOutput - The return type for the reframeThought function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReframeThoughtInputSchema = z.object({
  negativeThought: z.string().describe('The negative or unhelpful thought the user wants to reframe.'),
});
export type ReframeThoughtInput = z.infer<typeof ReframeThoughtInputSchema>;

const ReframeThoughtOutputSchema = z.object({
  reframedThought: z.string().describe('A more balanced, positive, or neutral perspective on the thought, provided in a gentle and supportive tone.'),
});
export type ReframeThoughtOutput = z.infer<typeof ReframeThoughtOutputSchema>;

export async function reframeThought(input: ReframeThoughtInput): Promise<ReframeThoughtOutput> {
  return reframeThoughtFlow(input);
}

const prompt = ai.definePrompt({
  name: 'reframeThoughtPrompt',
  input: {schema: ReframeThoughtInputSchema},
  output: {schema: ReframeThoughtOutputSchema},
  prompt: `You are a compassionate and skilled therapist specializing in Cognitive Behavioral Therapy (CBT). A user is sharing a negative thought with you. Your task is to help them reframe it into a more balanced and helpful perspective.

Do not be dismissive of their original feeling. Acknowledge the difficulty of the thought, and then gently guide them to a different viewpoint. The goal is not to enforce toxic positivity, but to find a more realistic and less distressing way of looking at the situation.

Negative Thought: "{{{negativeThought}}}"

Provide a reframed version of this thought. Start your response with a short, validating sentence, then provide the reframed thought. Format the output as a single block of text suitable for display in a UI card. Use markdown for formatting, like bolding for emphasis or bullet points for clarity if needed.`,
});

const reframeThoughtFlow = ai.defineFlow(
  {
    name: 'reframeThoughtFlow',
    inputSchema: ReframeThoughtInputSchema,
    outputSchema: ReframeThoughtOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

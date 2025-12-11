'use server';
/**
 * @fileOverview Summarizes a user's progress and mood trends for a nutritionist.
 *
 * - summarizeProgressForNutritionist - A function that summarizes the user's progress and mood trends.
 * - SummarizeProgressInput - The input type for the summarizeProgressForNutritionist function.
 * - SummarizeProgressOutput - The return type for the summarizeProgressForNutritionist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProgressInputSchema = z.object({
  userId: z.string().describe('The ID of the user to summarize progress for.'),
  startDate: z.string().describe('The start date for the summary period (ISO format).'),
  endDate: z.string().describe('The end date for the summary period (ISO format).'),
  moodData: z.array(z.object({
    date: z.string(),
    mood: z.string(),
    notes: z.string().optional(),
  })).describe('Array of mood data with date, mood and optional notes.'),
  foodIntakeData: z.array(z.object({
    date: z.string(),
    food: z.string(),
    notes: z.string().optional(),
  })).describe('Array of food intake data with date, food and optional notes.'),
});
export type SummarizeProgressInput = z.infer<typeof SummarizeProgressInputSchema>;

const SummarizeProgressOutputSchema = z.object({
  summary: z.string().describe('A summary of the user\'s progress and mood trends over the past week.'),
});
export type SummarizeProgressOutput = z.infer<typeof SummarizeProgressOutputSchema>;

export async function summarizeProgressForNutritionist(input: SummarizeProgressInput): Promise<SummarizeProgressOutput> {
  return summarizeProgressFlow(input);
}

const summarizeProgressPrompt = ai.definePrompt({
  name: 'summarizeProgressPrompt',
  input: {schema: SummarizeProgressInputSchema},
  output: {schema: SummarizeProgressOutputSchema},
  prompt: `You are an AI assistant helping a nutritionist understand their patient\'s recent progress.

  Summarize the following information about the user\'s mood and food intake over the past week, from {{startDate}} to {{endDate}}.

  Mood Data:
  {{#each moodData}}
  - Date: {{date}}, Mood: {{mood}}, Notes: {{notes}}
  {{/each}}

  Food Intake Data:
  {{#each foodIntakeData}}
  - Date: {{date}}, Food: {{food}}, Notes: {{notes}}
  {{/each}}

  Provide a concise summary of the user\'s overall progress and any notable mood trends or dietary changes.
  Focus on identifying potential issues or areas where the nutritionist may need to adjust their advice.
  `,
});

const summarizeProgressFlow = ai.defineFlow(
  {
    name: 'summarizeProgressFlow',
    inputSchema: SummarizeProgressInputSchema,
    outputSchema: SummarizeProgressOutputSchema,
  },
  async input => {
    const {output} = await summarizeProgressPrompt(input);
    return output!;
  }
);

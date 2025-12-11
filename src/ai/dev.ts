import { config } from 'dotenv';
config();

import '@/ai/flows/generate-initial-meal-plan.ts';
import '@/ai/flows/summarize-progress-for-nutritionist.ts';
import '@/ai/flows/adjust-meal-recommendations.ts';
import '@/ai/flows/generate-meal-photo.ts';
import '@/ai/flows/generate-recipe.ts';

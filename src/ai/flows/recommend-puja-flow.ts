'use server';
/**
 * @fileOverview An AI flow to recommend a Hindu puja based on a user's situation.
 *
 * - recommendPuja - A function that handles the puja recommendation process.
 * - PujaRecommendation - The return type for the recommendPuja function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const PujaRecommendationSchema = z.object({
  pujaName: z.string().describe('The name of the recommended Hindu puja.'),
  reasoning: z.string().describe('A brief explanation of why this puja is recommended for the user\'s situation.'),
  benefits: z.array(z.string()).describe('A list of key benefits associated with performing this puja.'),
});
export type PujaRecommendation = z.infer<typeof PujaRecommendationSchema>;

export async function recommendPuja(situation: string): Promise<PujaRecommendation> {
  return recommendPujaFlow(situation);
}

const prompt = ai.definePrompt({
  name: 'recommendPujaPrompt',
  input: { schema: z.string() },
  output: { schema: PujaRecommendationSchema },
  prompt: `You are an expert on Hindu rituals and pujas. A user will describe their situation or goal. Based on their input, recommend the single most appropriate Hindu puja.

Provide the name of the puja, a concise reason for the recommendation, and a list of its key benefits.

User's situation: {{{input}}}`,
});

const recommendPujaFlow = ai.defineFlow(
  {
    name: 'recommendPujaFlow',
    inputSchema: z.string(),
    outputSchema: PujaRecommendationSchema,
  },
  async (situation) => {
    const { output } = await prompt(situation);
    return output!;
  }
);

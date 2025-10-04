'use server';

/**
 * @fileOverview An AI agent to analyze educational content difficulty.
 *
 * - analyzeEducationalContent - A function that handles the content analysis process.
 * - AnalyzeEducationalContentInput - The input type for the analyzeEducationalContent function.
 * - AnalyzeEducationalContentOutput - The return type for the analyzeEducationalContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeEducationalContentInputSchema = z.object({
  text: z.string().describe('The transcript or course description text to analyze.'),
  creator: z.string().describe('The name of the content creator.'),
});
export type AnalyzeEducationalContentInput = z.infer<typeof AnalyzeEducationalContentInputSchema>;

const AnalyzeEducationalContentOutputSchema = z.object({
  level: z
    .enum(['Beginner', 'Intermediate', 'Advanced'])
    .describe('The difficulty level of the content.'),
  confidence: z
    .number()
    .min(0)
    .max(100)
    .describe('The confidence percentage of the difficulty level classification.'),
});
export type AnalyzeEducationalContentOutput = z.infer<typeof AnalyzeEducationalContentOutputSchema>;

export async function analyzeEducationalContent(
  input: AnalyzeEducationalContentInput
): Promise<AnalyzeEducationalContentOutput> {
  return analyzeEducationalContentFlow(input);
}

const analyzeEducationalContentPrompt = ai.definePrompt({
  name: 'analyzeEducationalContentPrompt',
  input: {schema: AnalyzeEducationalContentInputSchema},
  output: {schema: AnalyzeEducationalContentOutputSchema},
  prompt: `You are an AI expert in classifying the difficulty level of educational content.

  Analyze the following text and determine its difficulty level (Beginner, Intermediate, or Advanced).
  Also, provide a confidence percentage for your classification.

  Text: {{{text}}}
  Creator: {{{creator}}}

  Respond with a JSON object that contains the \"level\" (Beginner, Intermediate, Advanced) and \"confidence\" (0-100) fields.  The \"level\" field should be the difficulty level of the content, and the \"confidence\" field should be the confidence percentage of your classification.
  `,
});

const analyzeEducationalContentFlow = ai.defineFlow(
  {
    name: 'analyzeEducationalContentFlow',
    inputSchema: AnalyzeEducationalContentInputSchema,
    outputSchema: AnalyzeEducationalContentOutputSchema,
  },
  async input => {
    const {output} = await analyzeEducationalContentPrompt(input);
    return output!;
  }
);

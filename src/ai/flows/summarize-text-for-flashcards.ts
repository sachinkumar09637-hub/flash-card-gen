'use server';
/**
 * @fileOverview Summarizes text for flashcard generation.
 *
 * - summarizeTextForFlashcards - A function that summarizes text to be used for flashcard generation.
 * - SummarizeTextForFlashcardsInput - The input type for the summarizeTextForFlashcards function.
 * - SummarizeTextForFlashcardsOutput - The return type for the summarizeTextForFlashcards function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTextForFlashcardsInputSchema = z.object({
  text: z.string().describe('The text to summarize for flashcard generation.'),
});
export type SummarizeTextForFlashcardsInput = z.infer<
  typeof SummarizeTextForFlashcardsInputSchema
>;

const SummarizeTextForFlashcardsOutputSchema = z.object({
  summary: z.string().describe('The summarized text.'),
});
export type SummarizeTextForFlashcardsOutput = z.infer<
  typeof SummarizeTextForFlashcardsOutputSchema
>;

export async function summarizeTextForFlashcards(
  input: SummarizeTextForFlashcardsInput
): Promise<SummarizeTextForFlashcardsOutput> {
  return summarizeTextForFlashcardsFlow(input);
}

const summarizeTextForFlashcardsPrompt = ai.definePrompt({
  name: 'summarizeTextForFlashcardsPrompt',
  input: {schema: SummarizeTextForFlashcardsInputSchema},
  output: {schema: SummarizeTextForFlashcardsOutputSchema},
  prompt: `Summarize the following text, focusing on the most important information for creating flashcards:\n\n{{text}}`,
});

const summarizeTextForFlashcardsFlow = ai.defineFlow(
  {
    name: 'summarizeTextForFlashcardsFlow',
    inputSchema: SummarizeTextForFlashcardsInputSchema,
    outputSchema: SummarizeTextForFlashcardsOutputSchema,
  },
  async input => {
    const {output} = await summarizeTextForFlashcardsPrompt(input);
    return output!;
  }
);

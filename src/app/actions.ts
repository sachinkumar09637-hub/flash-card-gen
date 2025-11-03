'use server';

import { z } from 'zod';
import { generateFlashcards, GenerateFlashcardsOutput } from '@/ai/flows/generate-flashcards-from-text';

const schema = z.object({
  text: z.string().min(50, { message: "Please provide at least 50 characters of text." }),
  numberOfFlashcards: z.coerce.number().min(4).max(10),
});

type State = {
  flashcards: GenerateFlashcardsOutput['flashcards'] | null;
  error: string | null;
};

export async function handleGenerateFlashcards(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = schema.safeParse({
    text: formData.get('text'),
    numberOfFlashcards: formData.get('numberOfFlashcards'),
  });

  if (!validatedFields.success) {
    const fieldErrors = validatedFields.error.flatten().fieldErrors;
    const errorMessage = fieldErrors.text?.[0] || fieldErrors.numberOfFlashcards?.[0] || 'Invalid input.';
    return {
      flashcards: null,
      error: errorMessage,
    };
  }

  try {
    const { text, numberOfFlashcards } = validatedFields.data;
    const result = await generateFlashcards({ text, numberOfFlashcards });
    if (result.flashcards && result.flashcards.length > 0) {
      return { flashcards: result.flashcards, error: null };
    }
    return { flashcards: null, error: 'Could not generate flashcards from the provided text. Please try again with different content.' };
  } catch (e) {
    console.error(e);
    return { flashcards: null, error: 'An unexpected error occurred. Please try again later.' };
  }
}

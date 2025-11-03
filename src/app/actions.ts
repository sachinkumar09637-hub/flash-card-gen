'use server';

import { z } from 'zod';
import { generateFlashcards, GenerateFlashcardsOutput } from '@/ai/flows/generate-flashcards-from-text';

const schema = z.object({
  text: z.string().min(50, { message: "Please provide at least 50 characters of text." }),
});

type State = {
  flashcards: GenerateFlashcardsOutput['flashcards'] | null;
  error: string | null;
};

export async function handleGenerateFlashcards(prevState: State, formData: FormData): Promise<State> {
  const validatedFields = schema.safeParse({
    text: formData.get('text'),
  });

  if (!validatedFields.success) {
    return {
      flashcards: null,
      error: validatedFields.error.flatten().fieldErrors.text?.[0] || 'Invalid input.',
    };
  }

  try {
    const result = await generateFlashcards({ text: validatedFields.data.text });
    if (result.flashcards && result.flashcards.length > 0) {
      return { flashcards: result.flashcards, error: null };
    }
    return { flashcards: null, error: 'Could not generate flashcards from the provided text. Please try again with different content.' };
  } catch (e) {
    console.error(e);
    return { flashcards: null, error: 'An unexpected error occurred. Please try again later.' };
  }
}

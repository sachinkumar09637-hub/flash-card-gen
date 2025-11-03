
'use client';

import { useEffect, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { handleGenerateFlashcards } from '@/app/actions';
import FlashcardGrid from './flashcard-grid';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Sparkles } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from './ui/label';

const initialState = {
  flashcards: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} className="w-full md:w-auto font-bold">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Flashcards
        </>
      )}
    </Button>
  );
}


export default function FlashcardGenerator() {
  const [state, formAction] = useActionState(handleGenerateFlashcards, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  return (
    <div className="max-w-4xl mx-auto">
      <form action={formAction} className="space-y-6">
        <Textarea
          name="text"
          placeholder="Paste your text here (minimum 50 characters)..."
          className="min-h-[200px] text-base p-4 shadow-inner"
          required
        />
        <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <div className="grid w-full max-w-sm items-center gap-1.5">
                <Label htmlFor="numberOfFlashcards">Number of Flashcards</Label>
                <Select name="numberOfFlashcards" defaultValue="6">
                    <SelectTrigger id="numberOfFlashcards" className="w-full md:w-[180px]">
                        <SelectValue placeholder="Number of flashcards" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="4">4</SelectItem>
                        <SelectItem value="6">6</SelectItem>
                        <SelectItem value="8">8</SelectItem>
                        <SelectItem value="10">10</SelectItem>
                    </SelectContent>
                </Select>
            </div>
            <div className="flex justify-center w-full">
                <SubmitButton />
            </div>
        </div>
      </form>

      {state.flashcards && state.flashcards.length > 0 && (
        <div className="mt-12">
          <h3 className="text-2xl font-bold text-center mb-6 font-headline">Your Flashcards are Ready!</h3>
          <FlashcardGrid flashcards={state.flashcards} />
        </div>
      )}
    </div>
  );
}

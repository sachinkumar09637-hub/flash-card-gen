
'use client';

import { Flashcard } from "./flashcard";

interface FlashcardData {
  question: string;
  answer: string;
}

interface FlashcardGridProps {
  flashcards: FlashcardData[];
}

export default function FlashcardGrid({ flashcards }: FlashcardGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {flashcards.map((card, index) => (
        <Flashcard key={index} question={card.question} answer={card.answer} />
      ))}
    </div>
  );
}

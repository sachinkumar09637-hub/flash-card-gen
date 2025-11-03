'use client';

import { useState } from 'react';
import { Flashcard } from "./flashcard";

interface FlashcardData {
  question: string;
  answer: string;
}

interface FlashcardGridProps {
  flashcards: FlashcardData[];
}

export default function FlashcardGrid({ flashcards }: FlashcardGridProps) {
  const [flippedCardIndex, setFlippedCardIndex] = useState<number | null>(null);

  const handleCardClick = (index: number) => {
    if (index === flippedCardIndex) {
      setFlippedCardIndex(null); // Flip back if the same card is clicked
    } else {
      setFlippedCardIndex(index); // Flip the new card
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {flashcards.map((card, index) => (
        <Flashcard
          key={index}
          question={card.question}
          answer={card.answer}
          isFlipped={flippedCardIndex === index}
          onFlip={() => handleCardClick(index)}
        />
      ))}
    </div>
  );
}

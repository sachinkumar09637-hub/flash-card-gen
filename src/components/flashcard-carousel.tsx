'use client';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Flashcard } from "./flashcard";

interface FlashcardData {
  question: string;
  answer: string;
}

interface FlashcardCarouselProps {
  flashcards: FlashcardData[];
}

export default function FlashcardCarousel({ flashcards }: FlashcardCarouselProps) {
  return (
    <Carousel
      opts={{
        align: "start",
        loop: true,
      }}
      className="w-full max-w-xl mx-auto"
    >
      <CarouselContent>
        {flashcards.map((card, index) => (
          <CarouselItem key={index}>
            <div className="p-1">
              <Flashcard question={card.question} answer={card.answer} />
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}

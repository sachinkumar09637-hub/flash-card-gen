'use client';

import { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from './ui/button';
import { RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FlashcardProps {
  question: string;
  answer: string;
}

export function Flashcard({ question, answer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div
      className={cn(
        "group h-80 w-full [perspective:1000px] cursor-pointer",
        isFlipped ? '[transform:rotateY(180deg)]' : ''
      )}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div
        className="relative h-full w-full rounded-xl shadow-xl transition-all duration-500 [transform-style:preserve-3d]"
        style={{ transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)' }}
      >
        {/* Front of card */}
        <Card className="absolute inset-0 [backface-visibility:hidden]">
          <CardContent className="flex flex-col h-full items-center justify-center p-6 text-center">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Question</p>
            <p className="text-xl font-semibold">{question}</p>
          </CardContent>
        </Card>
        {/* Back of card */}
        <Card className="absolute inset-0 [transform:rotateY(180deg)] [backface-visibility:hidden]">
          <CardContent className="flex flex-col h-full items-center justify-center p-6 text-center">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">Answer</p>
            <p className="text-xl font-medium">{answer}</p>
          </CardContent>
        </Card>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex justify-center items-center w-full">
         <div className='flex items-center gap-2 text-muted-foreground text-sm'>
            <RotateCcw className="h-4 w-4" />
            Click to flip
         </div>
      </div>
    </div>
  );
}

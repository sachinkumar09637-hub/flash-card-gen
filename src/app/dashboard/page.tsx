'use client';

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import FlashcardGenerator from "@/components/flashcard-generator";

export default function Dashboard() {
  return (
    <>
      <Header />
      <main className="flex-grow pt-16">
        <section id="generator" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Create Your Flashcards</h2>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Paste your content below and let our AI work its magic.</p>
            </div>
            <FlashcardGenerator />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

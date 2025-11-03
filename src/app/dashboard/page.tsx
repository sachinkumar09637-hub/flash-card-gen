'use client';

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import FlashcardGenerator from "@/components/flashcard-generator";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import Image from "next/image";

export default function Dashboard() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero');

  return (
    <>
      <Header />
      <main className="flex-grow pt-16">
        <section id="home" className="relative text-center py-20 md:py-32 lg:py-40 bg-card">
           {heroImage && (
             <Image 
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
             />
           )}
           <div className="absolute inset-0 bg-black/50"></div>
           <div className="relative container mx-auto px-4 z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-extrabold text-white">
                Generate Flashcards Instantly
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-primary-foreground/80">
                Turn any text into a set of flashcards with a single click. Studying has never been easier.
            </p>
            <Button asChild size="lg" className="mt-8 font-bold">
                <Link href="#generator">Get Started</Link>
            </Button>
           </div>
        </section>

        <section id="about" className="py-16 md:py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-headline font-bold">How It Works</h2>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Three simple steps to smarter studying.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 text-center">
                <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">1</div>
                    <h3 className="text-xl font-semibold mb-2">Paste Your Text</h3>
                    <p className="text-muted-foreground">Copy any text, article, or notes into the generator.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">2</div>
                    <h3 className="text-xl font-semibold mb-2">AI Magic</h3>
                    <p className="text-muted-foreground">Our AI analyzes your content and creates question/answer pairs.</p>
                </div>
                <div className="flex flex-col items-center">
                    <div className="flex items-center justify-center h-16 w-16 rounded-full bg-primary text-primary-foreground text-2xl font-bold mb-4">3</div>
                    <h3 className="text-xl font-semibold mb-2">Start Studying</h3>
                    <p className="text-muted-foreground">Flip through your new digital flashcards and master the material.</p>
                </div>
            </div>
          </div>
        </section>

        <section id="generator" className="py-16 md:py-24 bg-card">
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

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import FlashcardGenerator from "@/components/flashcard-generator";
import { BrainCircuit, ClipboardPaste, GraduationCap, Info, ChevronRight } from "lucide-react";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const pasteTextImage = PlaceHolderImages.find(p => p.id === 'pasteText');
  const aiMagicImage = PlaceHolderImages.find(p => p.id === 'aiMagic');
  const studyFlashcardsImage = PlaceHolderImages.find(p => p.id === 'studyFlashcards');

  const howItWorksSteps = [
    {
      icon: <ClipboardPaste className="h-10 w-10 text-primary" />,
      title: "1. Paste Your Text",
      description: "Simply copy and paste any text, from articles and notes to book chapters, into the text field.",
      image: pasteTextImage,
    },
    {
      icon: <BrainCircuit className="h-10 w-10 text-primary" />,
      title: "2. Generate with AI",
      description: "Our AI analyzes your text to identify key concepts and automatically creates question-and-answer flashcards.",
      image: aiMagicImage,
    },
    {
      icon: <GraduationCap className="h-10 w-10 text-primary" />,
      title: "3. Study & Master",
      description: "Review your new flashcards, test your knowledge, and solidify your learning. It's that simple!",
      image: studyFlashcardsImage,
    },
  ];

  return (
    <>
      <Header />
      <main className="flex-grow">
        <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center justify-center text-center text-white overflow-hidden">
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
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 p-4 max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-headline font-bold tracking-tight mb-4 shadow-lg">
              Unlock Knowledge, Instantly.
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto mb-8">
              Transform any text into interactive flashcards with FlashGenius. Your smart study partner for efficient learning.
            </p>
            <a href="#generator">
              <Button size="lg" className="font-bold text-lg">
                Get Started <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </a>
          </div>
        </section>

        <section id="how-it-works" className="py-16 md:py-24 bg-accent">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">How It Works</h2>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Three simple steps to smarter studying.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {howItWorksSteps.map((step, index) => (
                <Card key={index} className="flex flex-col overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 shadow-lg">
                  {step.image && (
                     <div className="w-full h-48 relative">
                      <Image
                        src={step.image.imageUrl}
                        alt={step.image.description}
                        fill
                        className="object-cover"
                        data-ai-hint={step.image.imageHint}
                      />
                     </div>
                  )}
                  <CardHeader className="flex flex-row items-center gap-4 pt-6">
                    {step.icon}
                    <CardTitle className="font-headline text-xl">{step.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{step.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="generator" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-headline font-bold">Create Your Flashcards</h2>
              <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Paste your content below and let our AI work its magic.</p>
            </div>
            <FlashcardGenerator />
          </div>
        </section>

        <section id="about" className="py-16 md:py-24 bg-accent">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <div className="flex justify-center mb-4">
                <Info className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-3xl md:text-4xl font-headline font-bold">About FlashGenius</h2>
              <p className="text-muted-foreground mt-4 text-lg">
                FlashGenius was born from a simple idea: learning should be efficient and accessible. We believe in the power of active recall, and flashcards are a time-tested method for achieving it. By leveraging cutting-edge AI, we've automated the tedious process of creating flashcards, allowing you to focus on what truly matters—mastering new knowledge. Our mission is to provide students, professionals, and lifelong learners with a tool that makes studying smarter, not harder.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

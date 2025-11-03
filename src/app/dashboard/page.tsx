'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import FlashcardGenerator from "@/components/flashcard-generator";
import { BrainCircuit, ClipboardPaste, GraduationCap, ChevronRight, Loader2 } from "lucide-react";
import { useUser } from '@/firebase';

export default function Dashboard() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push('/');
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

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

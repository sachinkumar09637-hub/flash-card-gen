'use client';

import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Header() {
  return (
    <header
      className="bg-primary text-primary-foreground"
      suppressHydrationWarning
    >
      <div
        className="container mx-auto flex h-16 items-center justify-between px-4"
        suppressHydrationWarning
      >
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-white" />
          <span className="text-xl font-bold font-headline">FlashGenius</span>
        </Link>
        <nav className="hidden md:flex gap-6">
          <Link href="#home" className="text-sm font-medium hover:underline underline-offset-4">Home</Link>
          <Link href="#about" className="text-sm font-medium hover:underline underline-offset-4">About</Link>
          <Link href="#generator" className="text-sm font-medium hover:underline underline-offset-4">Get Started</Link>
        </nav>
      </div>
    </header>
  );
}

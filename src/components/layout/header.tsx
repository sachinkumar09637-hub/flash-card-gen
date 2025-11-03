'use client';

import Link from "next/link";
import { Sparkles } from "lucide-react";

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-primary text-primary-foreground">
      <div
        className="container mx-auto flex h-16 items-center justify-center px-4"
        suppressHydrationWarning
      >
        <Link href="/" className="flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-white" />
          <span className="text-xl font-bold font-headline">FlashGenius</span>
        </Link>
      </div>
    </header>
  );
}

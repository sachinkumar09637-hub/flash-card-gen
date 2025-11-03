'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Mail, KeyRound, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useFirebase } from '@/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';

export default function AuthPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { auth } = useFirebase();
  const { toast } = useToast();

  const bgImage = PlaceHolderImages.find(p => p.id === 'auth-background');

  const handleAuth = async (isSignUp: boolean) => {
    if (!auth) return;
    setIsLoading(true);
    try {
      if (isSignUp) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Authentication Error',
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleGoogleSignIn = async () => {
    if (!auth) return;
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Google Sign-In Error',
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <div className="relative min-h-screen w-full">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover"
          data-ai-hint={bgImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-black/60" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="mb-8 flex flex-col items-center text-center">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-10 w-10 text-primary" />
              <h1 className="text-5xl font-bold font-headline text-white">
                FlashGenius
              </h1>
            </div>
            <p className="text-lg text-primary-foreground/80">
              Your smart study partner for efficient learning.
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur-lg">
            <div className="space-y-4">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-transparent"
                  disabled={isLoading}
                />
              </div>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 bg-transparent"
                  disabled={isLoading}
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              <Button onClick={() => handleAuth(false)} disabled={isLoading} size="lg">
                {isLoading ? <Loader2 className="animate-spin" /> : 'Login'}
              </Button>
              <Button onClick={() => handleAuth(true)} disabled={isLoading} variant="secondary" size="lg">
                {isLoading ? <Loader2 className="animate-spin" /> : 'Sign Up'}
              </Button>
            </div>
            
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/20" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background/50 px-2 text-muted-foreground backdrop-blur-sm">
                  Or continue with
                </span>
              </div>
            </div>

            <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isLoading} size="lg">
              {isLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <svg role="img" viewBox="0 0 24 24" className="mr-2 h-4 w-4">
                    <path
                      fill="currentColor"
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.85 3.18-1.73 4.1-1.05 1.05-2.58 3.03-5.63 3.03-4.5 0-8.15-3.65-8.15-8.15s3.65-8.15 8.15-8.15c2.5 0 4.13 1.02 5.08 1.9l2.6-2.6C18.4.9 15.7.0 12.48.0 5.83.0.02 5.83.02 12.5s5.8 12.5 12.45 12.5c7.05 0 12.1-4.92 12.1-12.34 0-.83-.09-1.65-.25-2.44z"
                    ></path>
                  </svg>
                  Google
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";

import Spinner from "./Spinner";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      fill="currentColor"
      d="M12 2A10 10 0 0 0 2 12a10 10 0 0 0 6.8 9.5c.5 0 .7-.2.7-.5v-1.7C6.7 20 6.1 18 6.1 18c-.4-1.2-1-1.5-1-1.5-1-.6 0-.6 0-.6 1 0 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.8.9 0-.7.3-1.1.6-1.4-2.2-.2-4.6-1.1-4.6-4.9 0-1.1.4-2 1-2.7 0-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.6 4.9.3.3.6.9.6 1.6v2.2c0 .3.2.6.7.5A10 10 0 0 0 22 12 10 10 0 0 0 12 2z"
    />
  </svg>
);

const GoogleIcon = (props) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path
      fill="#4285F4"
      d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3c-1 .7-2.4 1.1-4 1.1-3.1 0-5.7-2-6.6-4.8h-4v3.1A12 12 0 0 0 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.4 14.4a7.2 7.2 0 0 1 0-4.6v-3h-4a12 12 0 0 0 0 10.7l4-3.1Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.4 6.7l4 3.1C6.3 6.8 8.9 4.8 12 4.8Z"
    />
  </svg>
);

const PROVIDERS = [
  { id: "github", label: "Continue with GitHub", Icon: GithubIcon },
  { id: "google", label: "Continue with Google", Icon: GoogleIcon },
];

export default function SignInDialog() {
  const [pendingProvider, setPendingProvider] = useState(null);
  const { toast } = useToast();

  const handleSignIn = async (provider) => {
    setPendingProvider(provider.id);

    try {
      await signIn(provider.id, {
        callbackUrl: window.location.href,
        redirect: true,
      });
    } catch (error) {
      console.error(`${provider.id} sign-in error:`, error);
      toast({
        title: "Sign in failed",
        description: `We couldn't sign you in with ${provider.id}. Please try again.`,
        variant: "destructive",
      });
      setPendingProvider(null);
    }
  };

  return (
    <Dialog>
      <DialogTrigger className="btn-brand inline-flex items-center px-5 py-2.5">
        Sign In
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>
            Welcome to <span className="text-primary">Life</span>Post
          </DialogTitle>
          <DialogDescription>
            Sign in to submit posts, track views, and manage your profile.
          </DialogDescription>
        </DialogHeader>

        <div className="flex flex-col gap-3">
          {PROVIDERS.map((provider) => {
            const isPending = pendingProvider === provider.id;

            return (
              <button
                key={provider.id}
                type="button"
                onClick={() => handleSignIn(provider)}
                disabled={pendingProvider !== null}
                className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-full border-[3px] border-black bg-white text-base font-bold shadow-nb nb-press transition-colors hover:bg-white-100 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? (
                  <Spinner label={`Signing in with ${provider.id}`} />
                ) : (
                  <provider.Icon className="size-5" />
                )}
                {isPending ? "Redirecting…" : provider.label}
              </button>
            );
          })}
        </div>

        <p className="text-center text-xs text-black-300">
          By continuing you agree to keep the community kind and spam-free.
        </p>
      </DialogContent>
    </Dialog>
  );
}

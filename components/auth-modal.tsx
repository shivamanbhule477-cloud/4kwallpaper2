"use client";

import { FormEvent, useState } from "react";
import { X } from "lucide-react";
import { supabase } from "@/lib/supabase";

export type AuthMode = "login" | "signup";

type AuthModalProps = {
  mode: AuthMode;
  open: boolean;
  onClose: () => void;
  onModeChange: (mode: AuthMode) => void;
};

export function AuthModal({
  mode,
  open,
  onClose,
  onModeChange
}: AuthModalProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!open) {
    return null;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setStatus(null);

    const response =
      mode === "signup"
        ? await supabase.auth.signUp({
            email,
            password,
            options: {
              data: {
                full_name: fullName
              }
            }
          })
        : await supabase.auth.signInWithPassword({
            email,
            password
          });

    setIsSubmitting(false);

    if (response.error) {
      setStatus(response.error.message);
      return;
    }

    setStatus(
      mode === "signup"
        ? "Check your email to confirm your account."
        : "You are signed in."
    );
  }

  return (
    <div
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-surface-dark/50 px-lg py-xxl"
      role="dialog"
    >
      <div className="relative w-full max-w-[480px] rounded-lg bg-canvas p-xxl text-ink shadow-modal">
        <button
          aria-label="Close authentication modal"
          className="focus-ring absolute right-lg top-lg flex h-[40px] w-[40px] items-center justify-center rounded-full bg-surface-card text-ink"
          onClick={onClose}
          type="button"
        >
          <X aria-hidden="true" size={18} strokeWidth={2.4} />
        </button>

        <div className="pr-xxl">
          <p className="text-heading-lg text-ink">
            {mode === "signup" ? "Welcome to Pinterest" : "Log in"}
          </p>
          <p className="mt-sm text-body-md text-body">
            {mode === "signup"
              ? "Create an account to save ideas you love."
              : "Continue with your email and password."}
          </p>
        </div>

        <form className="mt-xxl flex flex-col gap-lg" onSubmit={handleSubmit}>
          {mode === "signup" ? (
            <label className="flex flex-col gap-sm text-body-sm-strong text-ink">
              Full name
              <input
                className="h-[44px] rounded-md border border-ash bg-canvas px-lg text-body-md text-ink outline-none placeholder:text-ash focus:border-ink focus:ring-4 focus:ring-focus-outer"
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Jane Appleseed"
                type="text"
                value={fullName}
              />
            </label>
          ) : null}

          <label className="flex flex-col gap-sm text-body-sm-strong text-ink">
            Email
            <input
              className="h-[44px] rounded-md border border-ash bg-canvas px-lg text-body-md text-ink outline-none placeholder:text-ash focus:border-ink focus:ring-4 focus:ring-focus-outer"
              onChange={(event) => setEmail(event.target.value)}
              placeholder="you@example.com"
              required
              type="email"
              value={email}
            />
          </label>

          <label className="flex flex-col gap-sm text-body-sm-strong text-ink">
            Password
            <input
              className="h-[44px] rounded-md border border-ash bg-canvas px-lg text-body-md text-ink outline-none placeholder:text-ash focus:border-ink focus:ring-4 focus:ring-focus-outer"
              minLength={6}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="At least 6 characters"
              required
              type="password"
              value={password}
            />
          </label>

          <button
            className="focus-ring h-[44px] rounded-md bg-primary px-lg text-button-md text-on-primary disabled:bg-surface-card disabled:text-ash"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting
              ? "Please wait"
              : mode === "signup"
                ? "Continue"
                : "Log in"}
          </button>
        </form>

        {status ? (
          <p
            className={
              status.includes("Check") || status.includes("signed")
                ? "mt-lg text-body-sm text-success-deep"
                : "mt-lg text-body-sm text-error"
            }
          >
            {status}
          </p>
        ) : null}

        <button
          className="focus-ring mt-xl rounded-md text-link-md text-ink-soft"
          onClick={() => onModeChange(mode === "signup" ? "login" : "signup")}
          type="button"
        >
          {mode === "signup"
            ? "Already a member? Log in"
            : "New here? Sign up"}
        </button>
      </div>
    </div>
  );
}

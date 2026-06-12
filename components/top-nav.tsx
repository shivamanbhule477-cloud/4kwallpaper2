"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search } from "lucide-react";
import { AuthModal, type AuthMode } from "@/components/auth-modal";

export function TopNav() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<AuthMode>("signup");

  function openAuth(mode: AuthMode) {
    setAuthMode(mode);
    setAuthOpen(true);
  }

  return (
    <>
      <header className="sticky top-0 z-40 h-[64px] bg-canvas/95 backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1440px] items-center gap-md px-lg sm:px-xl">
          <button
            aria-label="Open menu"
            className="focus-ring flex h-[40px] w-[40px] items-center justify-center rounded-full bg-surface-card text-ink md:hidden"
            type="button"
          >
            <Menu aria-hidden="true" size={20} strokeWidth={2.4} />
          </button>

          <Link
            aria-label="Pinterest-style home"
            className="focus-ring flex items-center gap-sm rounded-md text-body-strong text-primary"
            href="/"
          >
            <span className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-primary text-body-sm-strong text-on-primary">
              P
            </span>
            <span className="hidden sm:inline">Pinterest</span>
          </Link>

          <form
            className="mx-md hidden h-[48px] flex-1 items-center gap-sm rounded-full bg-surface-card px-lg text-body-md text-ink focus-within:bg-canvas focus-within:ring-1 focus-within:ring-ash sm:flex"
            onSubmit={(event) => event.preventDefault()}
            role="search"
          >
            <Search aria-hidden="true" className="text-mute" size={20} />
            <input
              aria-label="Search"
              className="h-full min-w-0 flex-1 bg-transparent text-body-md text-ink outline-none placeholder:text-ash"
              placeholder="Search for ideas, fashion, recipes"
              type="search"
            />
          </form>

          <button
            aria-label="Search"
            className="focus-ring ml-auto flex h-[40px] w-[40px] items-center justify-center rounded-full bg-surface-card text-ink sm:hidden"
            type="button"
          >
            <Search aria-hidden="true" size={20} strokeWidth={2.4} />
          </button>

          <nav
            aria-label="Account actions"
            className="flex items-center gap-sm text-button-md"
          >
            <button
              className="focus-ring hidden h-[40px] rounded-md bg-secondary-bg px-lg text-on-secondary sm:inline-flex sm:items-center"
              onClick={() => openAuth("login")}
              type="button"
            >
              Log in
            </button>
            <button
              className="focus-ring h-[40px] rounded-md bg-primary px-lg text-on-primary active:bg-primary-pressed"
              onClick={() => openAuth("signup")}
              type="button"
            >
              Sign up
            </button>
          </nav>
        </div>
      </header>

      <AuthModal
        mode={authMode}
        onClose={() => setAuthOpen(false)}
        onModeChange={setAuthMode}
        open={authOpen}
      />
    </>
  );
}

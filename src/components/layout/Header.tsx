"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { profile } from "@/lib/data";
import { cn } from "@/lib/cn";

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled ? "py-3" : "py-6"
      )}
    >
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 transition-all duration-500 md:px-7",
          scrolled
            ? "max-w-3xl glass-strong h-12"
            : "max-w-7xl bg-transparent h-14"
        )}
      >
        <Link
          href="/"
          className="font-mono text-sm font-bold tracking-tight text-foreground"
          aria-label="Home"
        >
          {profile.shortName}
          <span className="text-accent">.</span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 text-sm text-foreground-muted md:flex"
        >
          <Link href="/work" className="transition-colors hover:text-foreground">
            Work
          </Link>
          <Link href="/blog" className="transition-colors hover:text-foreground">
            Writing
          </Link>
          <Link href="/#experience" className="transition-colors hover:text-foreground">
            Experience
          </Link>
          <Link href="/#stack" className="transition-colors hover:text-foreground">
            Stack
          </Link>
          <Link href="/#contact" className="transition-colors hover:text-foreground">
            Contact
          </Link>
        </nav>

        <a
          href={`mailto:${profile.email}`}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-sm font-medium text-background transition-colors hover:bg-accent-glow"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-background animate-pulse-slow" />
          Get in touch
        </a>
      </div>
    </header>
  );
}

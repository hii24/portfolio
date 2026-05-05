"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/lib/data";
import { MagneticButton } from "@/components/ui/MagneticButton";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-contact-reveal]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "expo.out",
            delay: i * 0.08,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative isolate overflow-hidden px-6 py-32 md:px-10 md:py-48"
    >
      {/* Soft accent glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[80vh] w-[80vh] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,247,255,0.10) 0%, rgba(0,247,255,0.03) 40%, transparent 70%)",
          filter: "blur(70px)",
        }}
      />

      <div className="mx-auto max-w-5xl text-center">
        <div
          data-contact-reveal
          className="mx-auto mb-6 inline-flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle"
        >
          <span className="h-px w-8 bg-foreground-subtle/40" />
          <span>Get in touch</span>
          <span className="h-px w-8 bg-foreground-subtle/40" />
        </div>

        <h2
          data-contact-reveal
          className="text-balance text-[clamp(2.5rem,8vw,7rem)] font-bold leading-[0.95] tracking-tight"
        >
          Let&apos;s build something{" "}
          <span className="gradient-text italic">remarkable.</span>
        </h2>

        <p
          data-contact-reveal
          className="mx-auto mt-8 max-w-2xl text-pretty text-lg text-foreground-muted md:text-xl"
        >
          Open to{" "}
          <span className="text-foreground">Senior Frontend roles</span>,{" "}
          contract work, and AI-augmented engineering collaborations. Based in{" "}
          {profile.location}, available for remote and relocation.
        </p>

        <div data-contact-reveal className="mt-12 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton
            href={`mailto:${profile.email}`}
            className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 font-medium text-background transition-colors hover:bg-accent-glow"
            strength={0.25}
          >
            <span className="flex items-center gap-3">
              <span>Email me</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className="transition-transform group-hover:translate-x-1"
              >
                <path
                  d="M5 12h14m-6-6 6 6-6 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </MagneticButton>

          <MagneticButton
            href={profile.links.linkedin}
            className="inline-flex items-center gap-3 rounded-full border border-border bg-surface-elevated/40 px-7 py-4 font-medium text-foreground transition-colors hover:bg-surface-elevated"
            strength={0.2}
          >
            <span>LinkedIn</span>
          </MagneticButton>
        </div>

        <div
          data-contact-reveal
          className="mt-16 inline-flex flex-col items-center gap-3"
        >
          <div className="text-[10px] font-mono uppercase tracking-[0.3em] text-foreground-subtle">
            Or directly
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="inline-block text-2xl font-medium text-foreground transition-colors hover:text-accent md:text-3xl"
          >
            {profile.email}
          </a>
        </div>
      </div>
    </section>
  );
}

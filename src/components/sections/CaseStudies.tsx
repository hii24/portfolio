"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { caseStudies } from "@/lib/data";
import { SplitText } from "@/components/ui/SplitText";
import { AnimatedNumber } from "@/components/ui/AnimatedNumber";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const accentMap = {
  warm: "#FF6B35",
  accent: "#00F7FF",
  success: "#22C55E",
} as const;

export function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-case]").forEach((card) => {
        gsap.fromTo(
          card.querySelectorAll("[data-reveal]"),
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "expo.out",
            stagger: 0.08,
            scrollTrigger: {
              trigger: card,
              start: "top 75%",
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
      id="work"
      className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-48"
    >
      <div className="mb-20 max-w-3xl">
        <div className="mb-4 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle">
          <span className="h-px w-8 bg-foreground-subtle/40" />
          <span>Selected work</span>
        </div>
        <SplitText
          as="h2"
          className="block text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight"
          stagger={0.02}
          scrollTrigger
        >
          Three numbers I&apos;m proud of.
        </SplitText>
        <p className="mt-6 max-w-xl text-pretty text-lg text-foreground-muted">
          Each case study below is a real production engagement with measured impact —
          performance, architecture, or shipping velocity. No fluff numbers.
        </p>
      </div>

      <div className="space-y-32 md:space-y-48">
        {caseStudies.map((cs) => {
          const accent = accentMap[cs.accent as keyof typeof accentMap];
          return (
            <article
              key={cs.id}
              data-case
              className="grid gap-10 md:grid-cols-12 md:gap-12"
            >
              {/* Left: number + title */}
              <div className="md:col-span-5">
                <div
                  data-reveal
                  className="font-mono text-sm tracking-[0.18em] text-foreground-subtle"
                  style={{ color: accent }}
                >
                  {cs.id} · {cs.subtitle} · {cs.period}
                </div>
                <h3
                  data-reveal
                  className="mt-4 text-[clamp(2rem,5vw,3.5rem)] font-bold leading-[1.05] tracking-tight text-balance"
                >
                  {cs.title}
                </h3>
                <div data-reveal className="mt-8 grid grid-cols-3 gap-4">
                  {cs.outcome.map((o, i) => (
                    <div
                      key={i}
                      className="glass rounded-xl p-4 transition-colors hover:bg-white/5"
                    >
                      <div
                        className="text-2xl font-bold tracking-tight md:text-3xl"
                        style={{ color: accent }}
                      >
                        <AnimatedNumber value={o.metric} />
                      </div>
                      <div className="mt-1 text-xs leading-snug text-foreground-subtle">
                        {o.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right: prose + stack */}
              <div className="md:col-span-7 md:pl-8 md:border-l md:border-border/50">
                <div data-reveal>
                  <div className="text-xs font-mono uppercase tracking-[0.18em] text-foreground-subtle">
                    The problem
                  </div>
                  <p className="mt-2 text-pretty text-lg leading-relaxed text-foreground-muted">
                    {cs.problem}
                  </p>
                </div>
                <div data-reveal className="mt-8">
                  <div className="text-xs font-mono uppercase tracking-[0.18em] text-foreground-subtle">
                    My approach
                  </div>
                  <p className="mt-2 text-pretty text-lg leading-relaxed text-foreground-muted">
                    {cs.approach}
                  </p>
                </div>
                <div data-reveal className="mt-10">
                  <div className="text-xs font-mono uppercase tracking-[0.18em] text-foreground-subtle">
                    Stack
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {cs.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-border/60 bg-surface-elevated/40 px-3 py-1 text-xs font-mono text-foreground-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div data-reveal className="mt-8">
                  <Link
                    href={`/work/${cs.slug}`}
                    className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground"
                    style={{ color: accent }}
                  >
                    Read the full story
                    <svg
                      width="16"
                      height="16"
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
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-20 flex justify-center md:mt-32">
        <Link
          href="/work"
          className="group inline-flex items-center gap-3 rounded-full border border-border bg-surface-elevated/40 px-6 py-3 text-sm font-medium text-foreground-muted transition-colors hover:border-accent/40 hover:bg-surface-elevated hover:text-foreground"
        >
          See all work — production + open-source
          <svg
            width="16"
            height="16"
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
        </Link>
      </div>
    </section>
  );
}

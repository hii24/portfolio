"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { techStack } from "@/lib/data";
import { SplitText } from "@/components/ui/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function Stack() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-stack-card]").forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "expo.out",
            delay: (i % 4) * 0.05,
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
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
      id="stack"
      className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-48"
    >
      <div className="mb-20 max-w-3xl">
        <div className="mb-4 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle">
          <span className="h-px w-8 bg-foreground-subtle/40" />
          <span>Stack</span>
        </div>
        <SplitText
          as="h2"
          className="block text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight"
          stagger={0.02}
          scrollTrigger
        >
          What I reach for.
        </SplitText>
        <p className="mt-6 max-w-xl text-pretty text-lg text-foreground-muted">
          The tools that make it onto every project. Hover to see the details.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {techStack.map((cat) => (
          <div
            key={cat.category}
            data-stack-card
            className="group relative h-44 [perspective:1200px]"
          >
            <div className="relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
              {/* Front */}
              <div className="glass absolute inset-0 flex flex-col justify-between rounded-2xl p-5 [backface-visibility:hidden]">
                <div className="font-mono text-xs uppercase tracking-[0.18em] text-foreground-subtle">
                  {cat.items.length} tools
                </div>
                <div>
                  <div className="text-xl font-semibold leading-tight tracking-tight md:text-2xl">
                    {cat.category}
                  </div>
                  <div className="mt-2 flex items-center gap-2 text-xs text-foreground-subtle">
                    <span>Hover to view</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      className="transition-transform group-hover:translate-x-1"
                      aria-hidden
                    >
                      <path
                        d="M5 12h14m-6-6 6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Back */}
              <div
                className="glass-strong absolute inset-0 flex flex-col rounded-2xl p-5 [backface-visibility:hidden] [transform:rotateY(180deg)]"
                style={{
                  borderColor: "rgba(0,247,255,0.18)",
                }}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent">
                  {cat.category}
                </div>
                <ul className="mt-2 flex flex-wrap gap-x-2 gap-y-1 text-sm text-foreground-muted">
                  {cat.items.map((item) => (
                    <li key={item} className="leading-snug">
                      {item}
                      <span className="text-foreground-subtle/60"> · </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

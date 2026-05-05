"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { timeline } from "@/lib/data";
import { SplitText } from "@/components/ui/SplitText";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // Animate the vertical line drawing as user scrolls
      if (lineRef.current && !reduce) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: "top" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 60%",
              end: "bottom 40%",
              scrub: 0.5,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-tl-item]").forEach((item) => {
        gsap.fromTo(
          item,
          { x: -30, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: {
              trigger: item,
              start: "top 80%",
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
      id="experience"
      className="relative mx-auto max-w-7xl px-6 py-32 md:px-10 md:py-48"
    >
      <div className="mb-20 max-w-3xl">
        <div className="mb-4 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle">
          <span className="h-px w-8 bg-foreground-subtle/40" />
          <span>Experience</span>
        </div>
        <SplitText
          as="h2"
          className="block text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[0.95] tracking-tight"
          stagger={0.02}
          scrollTrigger
        >
          The path so far.
        </SplitText>
      </div>

      <div className="relative">
        {/* Vertical line */}
        <div
          ref={lineRef}
          aria-hidden
          className="absolute left-3 top-2 h-full w-px md:left-4"
          style={{
            background:
              "linear-gradient(to bottom, var(--color-accent) 0%, var(--color-warm) 50%, transparent 100%)",
          }}
        />

        <ol className="space-y-16 md:space-y-20">
          {timeline.map((entry, i) => (
            <li
              key={i}
              data-tl-item
              className="relative pl-12 md:pl-16"
            >
              {/* Dot */}
              <span
                aria-hidden
                className="absolute left-1 top-2 flex h-5 w-5 items-center justify-center md:left-2"
              >
                <span className="absolute inset-0 animate-pulse-slow rounded-full bg-accent/30" />
                <span className="absolute h-2 w-2 rounded-full bg-accent" />
              </span>

              <div className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground-subtle">
                {entry.period} · {entry.location}
              </div>
              <div className="mb-1 text-2xl font-semibold text-foreground md:text-3xl">
                {entry.role}
              </div>
              <div className="mb-6 text-lg text-foreground-muted">
                @ <span className="text-foreground">{entry.company}</span>
              </div>

              <ul className="space-y-3">
                {entry.highlights.map((h, hi) => (
                  <li key={hi} className="flex gap-3 text-foreground-muted">
                    <span className="mt-2 inline-block h-px w-4 shrink-0 bg-foreground-subtle/40" />
                    <span className="text-pretty">{h}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

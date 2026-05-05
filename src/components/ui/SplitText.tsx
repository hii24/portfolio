"use client";

import { useEffect, useRef, type ReactElement } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/cn";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Tag = "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";

interface SplitTextProps {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
  scrollTrigger?: boolean;
  as?: Tag;
}

/**
 * Splits text into per-word + per-char spans for kinetic typography reveals.
 * On mount (or scroll into view), animates each char/word in.
 */
export function SplitText({
  children,
  className,
  delay = 0,
  stagger = 0.02,
  scrollTrigger = false,
  as = "h2",
}: SplitTextProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chars = el.querySelectorAll<HTMLElement>("[data-char]");

    if (reduce) {
      gsap.set(chars, { yPercent: 0, opacity: 1 });
      return;
    }

    gsap.set(chars, { yPercent: 110, opacity: 0 });

    const animation = gsap.to(chars, {
      yPercent: 0,
      opacity: 1,
      duration: 0.9,
      ease: "expo.out",
      stagger,
      delay,
      paused: scrollTrigger,
    });

    let trigger: ScrollTrigger | undefined;
    if (scrollTrigger) {
      trigger = ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => animation.play(),
      });
    }

    return () => {
      animation.kill();
      trigger?.kill();
    };
  }, [delay, stagger, scrollTrigger]);

  const words = children.split(" ");

  const inner = (
    <>
      {words.map((word, wi) => (
        <span
          key={wi}
          className="inline-block overflow-hidden whitespace-nowrap"
          aria-hidden="true"
        >
          {word.split("").map((ch, ci) => (
            <span
              key={ci}
              data-char
              className="inline-block will-change-transform"
            >
              {ch}
            </span>
          ))}
          {wi < words.length - 1 ? (
            <span className="inline-block">&nbsp;</span>
          ) : null}
        </span>
      ))}
      <span className="sr-only">{children}</span>
    </>
  );

  const sharedClass = cn("inline-block", className);

  // Avoid `createElement` + ref-prop pattern (lint complains about ref-during-render).
  // Instead branch on the discriminated union — each branch attaches the ref via JSX.
  const tagMap: Record<Tag, ReactElement> = {
    h1: (
      <h1
        ref={containerRef as React.RefObject<HTMLHeadingElement>}
        className={sharedClass}
      >
        {inner}
      </h1>
    ),
    h2: (
      <h2
        ref={containerRef as React.RefObject<HTMLHeadingElement>}
        className={sharedClass}
      >
        {inner}
      </h2>
    ),
    h3: (
      <h3
        ref={containerRef as React.RefObject<HTMLHeadingElement>}
        className={sharedClass}
      >
        {inner}
      </h3>
    ),
    h4: (
      <h4
        ref={containerRef as React.RefObject<HTMLHeadingElement>}
        className={sharedClass}
      >
        {inner}
      </h4>
    ),
    p: (
      <p
        ref={containerRef as React.RefObject<HTMLParagraphElement>}
        className={sharedClass}
      >
        {inner}
      </p>
    ),
    span: (
      <span
        ref={containerRef as React.RefObject<HTMLSpanElement>}
        className={sharedClass}
      >
        {inner}
      </span>
    ),
    div: (
      <div
        ref={containerRef as React.RefObject<HTMLDivElement>}
        className={sharedClass}
      >
        {inner}
      </div>
    ),
  };

  return tagMap[as];
}

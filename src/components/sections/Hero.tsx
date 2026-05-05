"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { SplitText } from "@/components/ui/SplitText";
import { profile } from "@/lib/data";

const ParticleField = dynamic(
  () => import("@/components/scenes/ParticleField").then((m) => m.ParticleField),
  { ssr: false }
);

export function Hero() {
  const arrowRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLParagraphElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (taglineRef.current) {
      gsap.fromTo(
        taglineRef.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", delay: reduce ? 0 : 0.6 }
      );
    }
    if (metaRef.current) {
      gsap.fromTo(
        metaRef.current.children,
        { y: 12, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "expo.out",
          stagger: 0.08,
          delay: reduce ? 0 : 1.0,
        }
      );
    }
    if (arrowRef.current) {
      gsap.to(arrowRef.current, {
        y: 8,
        repeat: -1,
        yoyo: true,
        duration: 1.6,
        ease: "sine.inOut",
        delay: reduce ? 0 : 1.4,
      });
    }
  }, []);

  return (
    <section className="relative isolate flex min-h-screen w-full items-center justify-center overflow-hidden">
      {/* Soft radial glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-1/4 left-1/2 -z-10 h-[120vh] w-[120vh] -translate-x-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(0,247,255,0.10) 0%, rgba(0,247,255,0.04) 30%, transparent 60%)",
          filter: "blur(60px)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-0 -z-10 h-[80vh] w-[80vh] translate-x-1/4 translate-y-1/4 rounded-full"
        style={{
          background:
            "radial-gradient(circle at center, rgba(255,107,53,0.08) 0%, rgba(255,107,53,0.03) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* 3D particle field */}
      <div className="absolute inset-0 -z-10">
        <ParticleField />
      </div>

      {/* Noise overlay for film grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)' opacity='0.6'/></svg>\")",
          opacity: 0.05,
          mixBlendMode: "overlay",
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-6 py-20 text-center md:px-10">
        <div ref={metaRef} className="mb-6 flex justify-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle">
          <span className="opacity-0">[ {profile.location} ]</span>
          <span aria-hidden className="opacity-0">·</span>
          <span className="flex items-center gap-2 opacity-0">
            <span className="relative inline-block h-2 w-2">
              <span className="absolute inset-0 animate-pulse-slow rounded-full bg-success" />
              <span className="absolute inset-0 rounded-full bg-success" />
            </span>
            {profile.status}
          </span>
        </div>

        <SplitText
          as="h1"
          className="block text-[clamp(3rem,12vw,11rem)] font-bold leading-[0.9] tracking-[-0.04em] text-balance"
          stagger={0.025}
          delay={0.1}
        >
          {profile.name}
        </SplitText>

        <p
          ref={taglineRef}
          className="mx-auto mt-8 max-w-2xl text-pretty text-lg text-foreground-muted md:text-xl"
        >
          {profile.role} based in {profile.location}.{" "}
          <span className="text-foreground">{profile.experience}</span> shipping{" "}
          <span className="gradient-text font-medium">React</span>,{" "}
          <span className="gradient-text font-medium">TypeScript</span>, and{" "}
          <span className="gradient-text font-medium">React Native</span> across FinTech,
          HealthTech & SaaS.
        </p>

        <div
          ref={arrowRef}
          className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-2 text-foreground-subtle"
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.3em]">scroll</span>
          <svg
            width="14"
            height="22"
            viewBox="0 0 14 22"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
          >
            <path
              d="M7 1V21M7 21L1 15M7 21L13 15"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}

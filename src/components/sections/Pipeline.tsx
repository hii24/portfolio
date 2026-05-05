"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { pipelinePhases } from "@/lib/data";
import type { PipelineSceneHandle } from "@/components/scenes/PipelineScene";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const PipelineScene = dynamic(
  () =>
    import("@/components/scenes/PipelineScene").then((m) => m.PipelineScene),
  { ssr: false }
);

export function Pipeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<PipelineSceneHandle>(null);
  const phaseRefs = useRef<Array<HTMLDivElement | null>>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: "top top",
          end: "bottom bottom",
          scrub: reduce ? false : 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            // Drive R3F scene phase
            const phase = self.progress * (pipelinePhases.length - 1);
            sceneRef.current?.setPhase(phase);
          },
        },
      });

      // Animate each text panel in/out as scroll progresses
      phaseRefs.current.forEach((el, i) => {
        if (!el) return;
        const start = i / pipelinePhases.length;
        const peak = (i + 0.5) / pipelinePhases.length;
        const end = (i + 1) / pipelinePhases.length;

        tl.to(el, { opacity: 1, y: 0, duration: peak - start }, start);
        if (i < pipelinePhases.length - 1) {
          tl.to(el, { opacity: 0, y: -40, duration: end - peak }, peak);
        }
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative"
      style={{ height: `${pipelinePhases.length * 100}vh` }}
      aria-label="My AI-augmented engineering workflow"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col overflow-hidden">
        {/* Background scene */}
        <div className="absolute inset-0 z-0">
          <PipelineScene ref={sceneRef} />
        </div>

        {/* Soft gradient overlays for legibility */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 0%, rgba(10,10,11,0.55) 70%, rgba(10,10,11,0.85) 100%)",
          }}
        />

        {/* Header */}
        <div className="relative z-20 mx-auto w-full max-w-6xl px-6 pt-24 md:px-10 md:pt-32">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle">
            <span className="h-px w-8 bg-foreground-subtle/40" />
            <span>The pipeline</span>
          </div>
          <h2 className="mt-3 max-w-3xl text-balance text-[clamp(1.5rem,4vw,3rem)] font-bold leading-tight tracking-tight">
            Code with AI in the loop —{" "}
            <span className="text-foreground-muted">
              not as a crutch, as a colleague.
            </span>
          </h2>
        </div>

        {/* Phase text panels */}
        <div className="relative z-20 flex flex-1 items-center">
          <div className="mx-auto w-full max-w-6xl px-6 md:px-10">
            <div className="relative h-[300px] md:h-[260px]">
              {pipelinePhases.map((phase, i) => (
                <div
                  key={phase.id}
                  ref={(el) => {
                    phaseRefs.current[i] = el;
                  }}
                  className="absolute inset-0 flex flex-col items-start justify-center"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  <div
                    className="mb-3 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-mono uppercase tracking-[0.18em]"
                    style={{
                      borderColor: phase.color + "55",
                      color: phase.color,
                      background: phase.color + "12",
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: phase.color }}
                    />
                    {String(i + 1).padStart(2, "0")} · {phase.title}
                  </div>
                  <h3 className="text-[clamp(2rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-tight">
                    {phase.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-pretty text-base text-foreground-muted md:text-lg">
                    {phase.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Phase indicator dots */}
        <div className="relative z-20 mx-auto mb-12 flex max-w-6xl items-center gap-3 px-6 md:px-10">
          {pipelinePhases.map((phase, i) => (
            <div key={phase.id} className="flex items-center gap-3">
              <div
                className="h-1 w-12 rounded-full bg-foreground-subtle/15 md:w-20"
                style={
                  {
                    "--accent": phase.color,
                  } as React.CSSProperties
                }
              />
              {i < pipelinePhases.length - 1 ? (
                <span className="h-px w-3 bg-foreground-subtle/20" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

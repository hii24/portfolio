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
      // Drive scene phase + text panel opacity from scroll progress.
      // No GSAP timeline — direct progress-to-opacity math gives smoother transitions
      // without the timeline-tween + scrub interaction that was causing micro-stalls.
      const N = pipelinePhases.length;
      // Last 18% of scroll holds at the final phase so user can read it
      const HOLD_FRACTION = 0.18;
      // Crossfade window — fraction of each phase zone where the next phase fades in
      const CROSSFADE = 0.18;

      const trigger = ScrollTrigger.create({
        trigger: container,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          // Map scroll progress → phase, holding at last phase for the final HOLD_FRACTION
          const phase =
            p < 1 - HOLD_FRACTION
              ? (p / (1 - HOLD_FRACTION)) * (N - 1)
              : N - 1;

          sceneRef.current?.setPhase(phase);

          // Active phase index + intra-phase position (0..1 within current phase)
          const activeIdx = Math.min(Math.floor(phase + 1e-6), N - 1);
          const intra = phase - activeIdx;

          phaseRefs.current.forEach((el, i) => {
            if (!el) return;
            let opacity = 0;
            let y = 0;

            if (i === activeIdx) {
              // Outgoing — fade out only in the LAST CROSSFADE of this phase zone
              if (intra > 1 - CROSSFADE) {
                const t = (intra - (1 - CROSSFADE)) / CROSSFADE; // 0..1
                opacity = 1 - t;
                y = -t * 24;
              } else {
                opacity = 1;
                y = 0;
              }
            } else if (i === activeIdx + 1) {
              // Incoming — fade in during the LAST CROSSFADE of previous zone
              if (intra > 1 - CROSSFADE) {
                const t = (intra - (1 - CROSSFADE)) / CROSSFADE;
                opacity = t;
                y = (1 - t) * 24;
              }
            }

            el.style.opacity = String(opacity);
            el.style.transform = `translate3d(0, ${y}px, 0)`;
          });
        },
      });

      // Initialize state for SSR
      phaseRefs.current.forEach((el, i) => {
        if (!el) return;
        el.style.opacity = i === 0 ? "1" : "0";
        el.style.transform = "translate3d(0, 0, 0)";
      });

      return () => trigger.kill();
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative"
      style={{ height: `${pipelinePhases.length * 70}vh` }}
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

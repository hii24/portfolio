"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canHover = window.matchMedia("(pointer: fine)").matches;
    if (!canHover) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    const xTo = gsap.quickTo(cursor, "x", { duration: reduce ? 0 : 0.45, ease: "expo.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: reduce ? 0 : 0.45, ease: "expo.out" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0, ease: "none" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0, ease: "none" });

    let visible = false;

    const onMove = (e: MouseEvent) => {
      if (!visible) {
        gsap.to([cursor, dot], { autoAlpha: 1, duration: 0.2 });
        visible = true;
      }
      xTo(e.clientX);
      yTo(e.clientY);
      xDot(e.clientX);
      yDot(e.clientY);
    };

    const onLeave = () => {
      gsap.to([cursor, dot], { autoAlpha: 0, duration: 0.2 });
      visible = false;
    };

    const onEnterInteractive = () => {
      gsap.to(cursor, { scale: 2.4, backgroundColor: "rgba(0,247,255,0.12)", borderColor: "rgba(0,247,255,0.6)", duration: 0.25 });
      gsap.to(dot, { scale: 0, duration: 0.2 });
    };

    const onLeaveInteractive = () => {
      gsap.to(cursor, { scale: 1, backgroundColor: "rgba(255,255,255,0)", borderColor: "rgba(245,245,245,0.5)", duration: 0.25 });
      gsap.to(dot, { scale: 1, duration: 0.2 });
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    const interactives = document.querySelectorAll<HTMLElement>(
      "a, button, [role='button'], input, textarea, [data-cursor='hover']"
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", onEnterInteractive);
      el.addEventListener("mouseleave", onLeaveInteractive);
    });

    // Re-attach when DOM changes (sections mount later)
    const observer = new MutationObserver(() => {
      const fresh = document.querySelectorAll<HTMLElement>(
        "a, button, [role='button'], input, textarea, [data-cursor='hover']"
      );
      fresh.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterInteractive);
        el.removeEventListener("mouseleave", onLeaveInteractive);
        el.addEventListener("mouseenter", onEnterInteractive);
        el.addEventListener("mouseleave", onLeaveInteractive);
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      interactives.forEach((el) => {
        el.removeEventListener("mouseenter", onEnterInteractive);
        el.removeEventListener("mouseleave", onLeaveInteractive);
      });
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-8 w-8 rounded-full border opacity-0 mix-blend-difference"
        style={{
          transform: "translate3d(-50%, -50%, 0)",
          borderColor: "rgba(245,245,245,0.5)",
          willChange: "transform",
        }}
      />
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-1 w-1 rounded-full bg-white opacity-0 mix-blend-difference"
        style={{
          transform: "translate3d(-50%, -50%, 0)",
          willChange: "transform",
        }}
      />
    </>
  );
}

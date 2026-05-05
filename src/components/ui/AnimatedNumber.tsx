"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

interface AnimatedNumberProps {
  value: string;
  className?: string;
}

/**
 * Counts up to the numeric portion of `value` on scroll-into-view.
 * Preserves prefix (-, +, ~) and suffix (%, x, min, etc) literally.
 */
export function AnimatedNumber({ value, className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const match = value.match(/^([^\d.-]*)(-?\d+(?:\.\d+)?)(.*)$/);
    if (!match) {
      el.textContent = value;
      return;
    }
    const [, prefix, num, suffix] = match;
    const target = parseFloat(num);

    if (reduce) {
      el.textContent = value;
      return;
    }

    el.textContent = prefix + "0" + suffix;
    const obj = { n: 0 };
    const tl = gsap.to(obj, {
      n: target,
      duration: 1.6,
      ease: "expo.out",
      onUpdate: () => {
        const formatted =
          target % 1 === 0 ? Math.round(obj.n).toString() : obj.n.toFixed(1);
        el.textContent = prefix + formatted + suffix;
      },
      paused: true,
    });

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 85%",
      once: true,
      onEnter: () => tl.play(),
    });

    return () => {
      tl.kill();
      trigger.kill();
    };
  }, [value]);

  return <span ref={ref} className={className}>{value}</span>;
}

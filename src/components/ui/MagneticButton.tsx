"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { cn } from "@/lib/cn";

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  as?: "button" | "a";
}

export function MagneticButton({
  children,
  href,
  onClick,
  className,
  strength = 0.35,
  as,
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement>(null);
  const innerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current as HTMLElement | null;
    const inner = innerRef.current;
    if (!el || !inner) return;
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.5, ease: "expo.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.5, ease: "expo.out" });
    const xInner = gsap.quickTo(inner, "x", { duration: 0.6, ease: "expo.out" });
    const yInner = gsap.quickTo(inner, "y", { duration: 0.6, ease: "expo.out" });

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      xTo(x * strength);
      yTo(y * strength);
      xInner(x * strength * 0.6);
      yInner(y * strength * 0.6);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
      xInner(0);
      yInner(0);
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [strength]);

  const Tag = as ?? (href ? "a" : "button");
  const props =
    Tag === "a"
      ? { href, ref: ref as React.RefObject<HTMLAnchorElement> }
      : { onClick, ref: ref as React.RefObject<HTMLButtonElement>, type: "button" as const };

  return (
    <Tag
      {...(props as object)}
      className={cn("inline-block will-change-transform", className)}
    >
      <span ref={innerRef} className="inline-block will-change-transform">
        {children}
      </span>
    </Tag>
  );
}

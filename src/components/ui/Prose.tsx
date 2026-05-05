import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

export function Prose({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "prose-block",
        "max-w-2xl text-pretty text-[17px] leading-[1.75] text-foreground-muted",
        "[&_h2]:mt-14 [&_h2]:mb-5 [&_h2]:text-foreground [&_h2]:text-[clamp(1.5rem,3vw,2rem)] [&_h2]:font-semibold [&_h2]:tracking-tight",
        "[&_h3]:mt-10 [&_h3]:mb-3 [&_h3]:text-foreground [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:tracking-tight",
        "[&_p]:mb-5",
        "[&_p>strong]:text-foreground [&_p>strong]:font-semibold",
        "[&_a]:text-accent [&_a]:underline [&_a]:underline-offset-4 [&_a]:decoration-accent/40 hover:[&_a]:decoration-accent",
        "[&_ul]:my-5 [&_ul]:space-y-2 [&_ul]:pl-0 [&_ul]:list-none",
        "[&_ul>li]:relative [&_ul>li]:pl-6",
        "[&_ul>li:before]:absolute [&_ul>li:before]:left-0 [&_ul>li:before]:top-3 [&_ul>li:before]:block [&_ul>li:before]:h-px [&_ul>li:before]:w-3.5 [&_ul>li:before]:bg-accent/60",
        "[&_ol]:my-5 [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol]:list-decimal [&_ol]:marker:text-accent",
        "[&_blockquote]:my-8 [&_blockquote]:border-l-2 [&_blockquote]:border-accent/60 [&_blockquote]:pl-5 [&_blockquote]:text-foreground/90 [&_blockquote]:italic",
        "[&_code]:rounded [&_code]:bg-surface-elevated [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-[0.9em] [&_code]:text-accent",
        "[&_pre]:my-6 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:border [&_pre]:border-border/50 [&_pre]:bg-surface-elevated/60 [&_pre]:p-5",
        "[&_pre_code]:bg-transparent [&_pre_code]:text-foreground [&_pre_code]:p-0 [&_pre_code]:text-sm [&_pre_code]:leading-relaxed",
        "[&_hr]:my-12 [&_hr]:border-border/40",
        className
      )}
    >
      {children}
    </div>
  );
}

export function Pullquote({ children }: { children: ReactNode }) {
  return (
    <div className="my-12 border-y border-border/40 py-8">
      <p className="text-pretty text-[clamp(1.4rem,3vw,2rem)] font-semibold leading-tight tracking-tight text-foreground">
        {children}
      </p>
    </div>
  );
}

export function Callout({
  children,
  variant = "info",
}: {
  children: ReactNode;
  variant?: "info" | "warn" | "success";
}) {
  const colors = {
    info: { border: "border-accent/40", bg: "bg-accent/5", text: "text-accent" },
    warn: { border: "border-warm/40", bg: "bg-warm/5", text: "text-warm" },
    success: {
      border: "border-success/40",
      bg: "bg-success/5",
      text: "text-success",
    },
  }[variant];
  const labels = {
    info: "Note",
    warn: "Heads up",
    success: "Win",
  } as const;

  return (
    <div className={cn("my-8 rounded-xl border p-5", colors.border, colors.bg)}>
      <div
        className={cn(
          "mb-2 font-mono text-[10px] uppercase tracking-[0.2em]",
          colors.text
        )}
      >
        {labels[variant]}
      </div>
      <div className="text-foreground/90">{children}</div>
    </div>
  );
}

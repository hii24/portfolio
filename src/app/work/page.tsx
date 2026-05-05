import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { caseStudies } from "@/content/case-studies";
import { petProjects } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Production case studies and open-source projects by Serhii Valko — React, React Native, AI-augmented engineering.",
  openGraph: {
    title: "Work · Serhii Valko",
    description:
      "Production case studies and open-source projects by Serhii Valko — React, React Native, AI-augmented engineering.",
    type: "website",
  },
};

const accentMap = {
  warm: "#FF6B35",
  accent: "#00F7FF",
  success: "#22C55E",
} as const;

const categoryLabel = {
  tool: "Tool",
  lab: "Lab",
  game: "Game",
} as const;

export default function WorkPage() {
  return (
    <>
      <Header />
      <main id="top" className="pt-32 md:pt-40">
        <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10 md:pb-24">
          <div className="mb-4 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle">
            <span className="h-px w-8 bg-foreground-subtle/40" />
            <span>Work</span>
          </div>
          <h1 className="text-balance text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.95] tracking-tight">
            What I&apos;ve shipped — and how.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg text-foreground-muted md:text-xl">
            Three production case studies with measured impact, plus the
            open-source projects and labs I keep tinkering with.
          </p>
        </section>

        {/* Production case studies */}
        <section className="mx-auto max-w-7xl px-6 pb-32 md:px-10 md:pb-48">
          <div className="mb-10 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle">
            <span className="h-px w-8 bg-foreground-subtle/40" />
            <span>Production case studies</span>
          </div>

          <div className="space-y-6">
            {caseStudies.map(({ meta }) => {
              const accent = accentMap[meta.accent];
              return (
                <Link
                  key={meta.slug}
                  href={`/work/${meta.slug}`}
                  className="group relative block overflow-hidden rounded-2xl border border-border/50 bg-surface-elevated/30 p-6 transition-colors hover:border-border hover:bg-surface-elevated/60 md:p-10"
                >
                  {/* Side accent bar */}
                  <span
                    aria-hidden
                    className="absolute left-0 top-0 h-full w-px transition-all group-hover:w-1"
                    style={{ background: accent }}
                  />

                  <div className="grid gap-6 md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-7">
                      <div
                        className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em]"
                        style={{ color: accent }}
                      >
                        <span>{meta.subtitle}</span>
                        <span className="h-px w-4 bg-foreground-subtle/40" />
                        <span>{meta.period}</span>
                      </div>
                      <h2 className="text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight transition-colors group-hover:text-foreground">
                        {meta.title}
                      </h2>
                      <p className="mt-4 max-w-xl text-pretty text-foreground-muted">
                        {meta.hero}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {meta.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs font-mono text-foreground-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 md:col-span-5 md:gap-3">
                      {meta.metrics.map((m, i) => (
                        <div
                          key={i}
                          className="glass rounded-xl p-4"
                        >
                          <div
                            className="text-2xl font-bold tracking-tight md:text-3xl"
                            style={{ color: accent }}
                          >
                            {m.value}
                          </div>
                          <div className="mt-1 text-[11px] leading-snug text-foreground-subtle">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-foreground-muted transition-colors group-hover:text-foreground md:mt-8"
                  >
                    Read the full story
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden
                      className="transition-transform group-hover:translate-x-1"
                    >
                      <path
                        d="M5 12h14m-6-6 6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Open-source / labs grid */}
        <section className="mx-auto max-w-7xl px-6 pb-32 md:px-10 md:pb-48">
          <div className="mb-10 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle">
            <span className="h-px w-8 bg-foreground-subtle/40" />
            <span>Open-source &amp; labs</span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {petProjects.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-xl border border-border/50 bg-surface-elevated/30 p-5 transition-colors hover:border-accent/40 hover:bg-surface-elevated/60"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl" aria-hidden>
                      {p.emoji}
                    </span>
                    <span className="font-mono text-base font-semibold tracking-tight text-foreground">
                      {p.name}
                    </span>
                  </div>
                  <span className="rounded-full border border-border/60 bg-background/40 px-2 py-0.5 text-[10px] font-mono uppercase tracking-[0.15em] text-foreground-subtle">
                    {categoryLabel[p.category]}
                  </span>
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-foreground-muted">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="rounded-full bg-background/40 px-2 py-0.5 text-[10px] font-mono text-foreground-subtle"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-4 inline-flex items-center gap-2 text-xs text-foreground-subtle transition-colors group-hover:text-accent">
                  View on GitHub
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    <path
                      d="M7 17 17 7M9 7h8v8"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

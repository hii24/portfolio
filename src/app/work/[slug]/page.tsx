import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Prose } from "@/components/ui/Prose";
import { caseStudies, caseStudySlugs, getCaseStudy } from "@/content/case-studies";

const accentMap = {
  warm: "#FF6B35",
  accent: "#00F7FF",
  success: "#22C55E",
} as const;

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) return {};
  return {
    title: cs.meta.title,
    description: cs.meta.hero,
    openGraph: {
      title: `${cs.meta.title} · Serhii Valko`,
      description: cs.meta.hero,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = getCaseStudy(slug);
  if (!cs) notFound();

  const { meta, Content } = cs;
  const accent = accentMap[meta.accent];

  // Find next/prev for footer nav
  const idx = caseStudies.findIndex((c) => c.meta.slug === slug);
  const next = caseStudies[(idx + 1) % caseStudies.length];

  return (
    <>
      <Header />
      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-6 pt-32 pb-16 md:px-10 md:pt-44 md:pb-24">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full"
            style={{
              background: `radial-gradient(circle at center, ${accent}1a 0%, ${accent}05 40%, transparent 70%)`,
              filter: "blur(70px)",
            }}
          />

          <div className="mx-auto max-w-4xl">
            <Link
              href="/work"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-foreground-subtle transition-colors hover:text-foreground"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
              >
                <path
                  d="M19 12H5m6-6-6 6 6 6"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Back to work
            </Link>

            <div
              className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em]"
              style={{ color: accent }}
            >
              <span>{meta.subtitle}</span>
              <span className="h-px w-4 bg-foreground-subtle/40" />
              <span>{meta.period}</span>
              <span className="h-px w-4 bg-foreground-subtle/40" />
              <span>{meta.role}</span>
            </div>

            <h1 className="mt-4 text-balance text-[clamp(2.25rem,6vw,4.5rem)] font-bold leading-[0.95] tracking-tight">
              {meta.title}
            </h1>

            <p className="mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-foreground-muted md:text-xl">
              {meta.hero}
            </p>

            {/* Metrics */}
            <div className="mt-10 grid grid-cols-3 gap-4 md:gap-6">
              {meta.metrics.map((m, i) => (
                <div
                  key={i}
                  className="glass rounded-xl p-5"
                >
                  <div
                    className="text-3xl font-bold tracking-tight md:text-4xl"
                    style={{ color: accent }}
                  >
                    {m.value}
                  </div>
                  <div className="mt-1.5 text-xs leading-snug text-foreground-subtle">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Stack */}
            <div className="mt-10 flex flex-wrap gap-2">
              {meta.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border/60 bg-surface-elevated/40 px-3 py-1 text-xs font-mono text-foreground-muted"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Body */}
        <article className="mx-auto max-w-4xl px-6 pb-32 md:px-10 md:pb-48">
          <Prose>
            <Content />
          </Prose>
        </article>

        {/* Next case study */}
        <section className="mx-auto max-w-4xl border-t border-border/40 px-6 py-20 md:px-10 md:py-32">
          <div className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-foreground-subtle">
            Next case study
          </div>
          <Link
            href={`/work/${next.meta.slug}`}
            className="group flex items-center justify-between gap-6"
          >
            <div>
              <h3 className="text-balance text-[clamp(1.5rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent">
                {next.meta.title}
              </h3>
              <p
                className="mt-2 font-mono text-xs uppercase tracking-[0.18em]"
                style={{ color: accentMap[next.meta.accent] }}
              >
                {next.meta.subtitle} · {next.meta.period}
              </p>
            </div>
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden
              className="shrink-0 transition-transform group-hover:translate-x-1"
            >
              <path
                d="M5 12h14m-6-6 6 6-6 6"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}

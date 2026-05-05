import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { sortedPosts } from "@/content/posts";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Notes from the AI-augmented engineering trenches by Serhii Valko — Claude Code workflows, MCP servers, performance, and the stuff that doesn't fit on a portfolio card.",
  openGraph: {
    title: "Writing · Serhii Valko",
    description:
      "Notes from the AI-augmented engineering trenches by Serhii Valko — Claude Code workflows, MCP servers, performance.",
    type: "website",
  },
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function BlogPage() {
  return (
    <>
      <Header />
      <main id="top" className="pt-32 md:pt-40">
        <section className="mx-auto max-w-7xl px-6 pb-16 md:px-10 md:pb-24">
          <div className="mb-4 flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-foreground-subtle">
            <span className="h-px w-8 bg-foreground-subtle/40" />
            <span>Writing</span>
          </div>
          <h1 className="text-balance text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[0.95] tracking-tight">
            Notes from the AI-augmented trenches.
          </h1>
          <p className="mt-6 max-w-2xl text-pretty text-lg text-foreground-muted md:text-xl">
            Things I&apos;m learning while building. Claude Code workflows, MCP
            experiments, performance debugging, and the stuff that doesn&apos;t
            fit on a portfolio card.
          </p>
        </section>

        <section className="mx-auto max-w-4xl px-6 pb-32 md:px-10 md:pb-48">
          <ul className="divide-y divide-border/40">
            {sortedPosts.map(({ meta }) => (
              <li key={meta.slug}>
                <Link
                  href={`/blog/${meta.slug}`}
                  className="group flex flex-col gap-3 py-8 transition-colors md:flex-row md:items-baseline md:justify-between md:gap-8 md:py-10"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-foreground-subtle">
                      <time dateTime={meta.date}>{formatDate(meta.date)}</time>
                      <span className="h-px w-4 bg-foreground-subtle/40" />
                      <span>{meta.readingMinutes} min read</span>
                      <span className="h-px w-4 bg-foreground-subtle/40" />
                      <span className="flex items-center gap-2">
                        {meta.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="text-accent/80"
                          >
                            {t}
                          </span>
                        ))}
                      </span>
                    </div>
                    <h2 className="mt-3 text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent">
                      {meta.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-foreground-muted">
                      {meta.excerpt}
                    </p>
                  </div>

                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden
                    className="hidden shrink-0 self-center text-foreground-subtle transition-transform group-hover:translate-x-1 group-hover:text-accent md:block"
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
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Prose } from "@/components/ui/Prose";
import { getPost, postSlugs, sortedPosts } from "@/content/posts";

export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.meta.title,
    description: post.meta.excerpt,
    openGraph: {
      title: `${post.meta.title} · Serhii Valko`,
      description: post.meta.excerpt,
      type: "article",
      publishedTime: post.meta.date,
      tags: [...post.meta.tags],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { meta, Content } = post;
  const idx = sortedPosts.findIndex((p) => p.meta.slug === slug);
  const next = sortedPosts[(idx + 1) % sortedPosts.length];

  return (
    <>
      <Header />
      <main id="top">
        {/* Hero */}
        <section className="relative isolate overflow-hidden px-6 pt-32 pb-16 md:px-10 md:pt-44 md:pb-20">
          <div
            aria-hidden
            className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-[50vh] w-[50vh] -translate-x-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle at center, rgba(0,247,255,0.10) 0%, rgba(0,247,255,0.03) 40%, transparent 70%)",
              filter: "blur(70px)",
            }}
          />

          <div className="mx-auto max-w-4xl">
            <Link
              href="/blog"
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
              All writing
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-foreground-subtle">
              <time dateTime={meta.date}>{formatDate(meta.date)}</time>
              <span className="h-px w-4 bg-foreground-subtle/40" />
              <span>{meta.readingMinutes} min read</span>
            </div>

            <h1 className="mt-4 text-balance text-[clamp(2rem,5.5vw,4rem)] font-bold leading-[1.05] tracking-tight">
              {meta.title}
            </h1>

            <div className="mt-6 flex flex-wrap gap-2">
              {meta.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border/60 bg-surface-elevated/40 px-3 py-1 text-xs font-mono text-accent/90"
                >
                  {tag}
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

        {/* Next post */}
        <section className="mx-auto max-w-4xl border-t border-border/40 px-6 py-20 md:px-10 md:py-32">
          <div className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-foreground-subtle">
            Read next
          </div>
          <Link
            href={`/blog/${next.meta.slug}`}
            className="group flex items-center justify-between gap-6"
          >
            <div>
              <h3 className="text-balance text-[clamp(1.5rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight transition-colors group-hover:text-accent">
                {next.meta.title}
              </h3>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-foreground-subtle">
                {formatDate(next.meta.date)} · {next.meta.readingMinutes} min read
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

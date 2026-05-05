import { Callout, Pullquote } from "@/components/ui/Prose";

export const meta = {
  slug: "cicd-pipeline-rebuild",
  title: "CI/CD: 15 min → under 5 min",
  subtitle: "SaaS · SolidWay",
  period: "2023 — Present",
  domain: "SaaS",
  role: "React Developer · Pipeline lead",
  hero: "A four-engineer squad was hitting a 15+ minute deploy ceiling. I rebuilt the pipeline around per-package caching and parallel test shards. Deploys now finish in under five minutes, and the review cycle dropped 50% on top.",
  metrics: [
    { value: "<5 min", label: "deploy time (was 15+)" },
    { value: "−50%", label: "review cycle time" },
    { value: "4 → 8", label: "PRs/day shipped" },
  ],
  stack: ["GitHub Actions", "Vercel", "Docker", "pnpm", "Turborepo"],
  accent: "accent" as const,
};

export function Content() {
  return (
    <>
      <h2>The problem</h2>
      <p>
        Four engineers, one merge queue, 15-minute deploys. Math: even at
        perfect coordination, the team could ship max ~32 deploys per work day.
        In practice it was closer to 6, because the pipeline was so slow people
        batched changes — which then made bisecting failures harder.
      </p>
      <p>
        Symptoms anyone shipping in 2026 will recognise:
      </p>
      <ul>
        <li>Cold pnpm install on every job (~3 minutes)</li>
        <li>All tests ran serially in a single Node process (~5 minutes)</li>
        <li>Deploy to Vercel after every merge to main, even doc-only changes</li>
        <li>No CODEOWNERS, no branch protection beyond &quot;1 approval&quot;</li>
        <li>PR descriptions were a free-form mess</li>
      </ul>

      <h2>What I changed (in order of impact)</h2>

      <h3>1. Per-package install cache</h3>
      <p>
        Switching to pnpm with an{" "}
        <code>actions/cache</code> step keyed on the pnpm-lock hash brought cold
        installs from 3 minutes to ~25 seconds for cache hits. This alone got us
        most of the way to the under-5-minute target.
      </p>

      <h3>2. Parallel test shards</h3>
      <p>
        I split the test suite into 4 shards using GitHub Actions matrix
        strategy and Jest&apos;s built-in <code>--shard</code> flag. Each shard
        runs in parallel on its own runner. Wall-clock for tests:{" "}
        <strong>5 minutes → 1 minute 20 seconds</strong>.
      </p>

      <Callout variant="warn">
        Sharding only saves time if your test suite has minimal cross-shard
        flakiness. We had two flaky tests that depended on shared filesystem
        state — those had to be fixed before sharding actually helped.
      </Callout>

      <h3>3. Conditional builds via Turborepo</h3>
      <p>
        Migrated the monorepo to Turborepo with task-level caching. Now if
        you change a doc file in the <code>marketing</code> package, the{" "}
        <code>app</code> build is cached and skipped entirely. Deploys for
        non-app changes finish in under 90 seconds.
      </p>

      <h3>4. Deploy-on-tag, not deploy-on-merge</h3>
      <p>
        Every merge to main no longer triggers production deploy. Instead, a{" "}
        <code>release</code> workflow on a tagged commit kicks off the deploy
        pipeline. This decouples &quot;merging is safe&quot; from &quot;going
        live&quot; — the team merges fearlessly, releases happen daily by
        explicit decision.
      </p>

      <h3>5. Review velocity, not just CI</h3>
      <p>
        CI speed matters less than human review speed. I added:
      </p>
      <ul>
        <li>
          <strong>CODEOWNERS</strong> — auto-assigns the right reviewer per
          path; no more &quot;hey can someone review this?&quot; in Slack
        </li>
        <li>
          <strong>PR template</strong> with required sections: <em>What</em>,{" "}
          <em>Why</em>, <em>How tested</em>, and a screenshot for UI changes
        </li>
        <li>
          <strong>Auto-merge on green</strong> for trivial PRs (deps bumps,
          typos, doc changes) gated by labels
        </li>
        <li>
          <strong>Branch hygiene bot</strong> — stale branches deleted after 14
          days; closed PRs cleaned up nightly
        </li>
      </ul>

      <Pullquote>
        Half the &quot;CI is slow&quot; complaint was &quot;reviews are
        slow&quot; in disguise. Fix the human loop and you don&apos;t need
        another gigabyte of cache.
      </Pullquote>

      <h2>The result</h2>
      <ul>
        <li>
          <strong>Deploy time</strong>: 15 minutes → 4:30 average (best case
          under 90 seconds for cached builds)
        </li>
        <li>
          <strong>Review cycle</strong>: PR-open to PR-merged dropped from ~7
          hours to ~3.5 hours (−50%)
        </li>
        <li>
          <strong>Throughput</strong>: ~4 PRs/day team-wide → ~8 PRs/day
          sustained
        </li>
        <li>
          <strong>Confidence</strong>: zero cross-team Slack threads asking
          &quot;is the pipeline ok?&quot; in the 6 weeks after rollout
        </li>
      </ul>

      <h2>What I&apos;d do differently</h2>
      <p>
        I&apos;d set up the deployment dashboard <em>first</em>. We rebuilt the
        pipeline blind for the first two weeks — no shared visibility into
        per-job duration. Once I added a Vercel Analytics + GitHub Actions
        durations widget to a shared Notion doc, the rest of the team started
        flagging slow steps proactively. Should have done that in week one.
      </p>
      <p>
        I&apos;d also enable the auto-merge label sooner. The first month was
        too cautious — we manually merged trivial PRs out of habit, eating
        review time on changes that didn&apos;t need a human eye.
      </p>
    </>
  );
}

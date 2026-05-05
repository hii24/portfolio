import { Callout, Pullquote } from "@/components/ui/Prose";

export const meta = {
  slug: "ai-pr-reviewer-50pct",
  title: "I cut PR review cycle 50% with Claude — here's the actual setup",
  date: "2026-04-12",
  excerpt:
    "An n8n workflow + Claude Sonnet 4.6 + a tuned reviewer prompt now drafts inline review comments on every PR within 30 seconds of opening. Humans focus on judgment, not null checks.",
  tags: ["AI", "Claude", "n8n", "DX"],
  readingMinutes: 7,
};

export function Content() {
  return (
    <>
      <p>
        I lead code reviews on a 4-engineer team. For most of 2024-2025, our
        cycle time was eating into shipping velocity. The pattern was always
        the same: open a PR, wait 4 hours for someone to glance at it, get back
        five comments — three of which were &quot;you forgot a null check&quot;
        type nits that any senior would catch in 30 seconds.
      </p>
      <p>
        In Q1 2026 I rebuilt our review pipeline around Claude. Cycle time
        dropped 50%. Here&apos;s the exact setup, and the parts that surprised
        me.
      </p>

      <h2>What &quot;AI code review&quot; actually does (and doesn&apos;t)</h2>
      <p>
        Before describing the system, important framing: an AI reviewer is
        useful for catching <strong>mechanical issues</strong>. Missing null
        checks. Race conditions in async code. Forgotten error handling. Dead
        imports. Type-safety gaps where someone reached for <code>any</code>{" "}
        because they were tired.
      </p>
      <p>
        It is <em>not</em> useful for architectural judgment, naming choices, or
        product trade-offs. Those still need humans. But mechanical issues
        account for ~70% of review comments in our team — and they&apos;re the
        ones that bounce a PR back twice before merge.
      </p>

      <Pullquote>
        Claude doesn&apos;t replace senior review. It replaces the part of
        review that wasn&apos;t senior to begin with.
      </Pullquote>

      <h2>The architecture</h2>
      <p>
        Three pieces, wired in sequence:
      </p>
      <ol>
        <li>
          <strong>GitHub webhook</strong> fires on{" "}
          <code>pull_request.opened</code>,
          <code> synchronize</code>, and <code>reopened</code>
        </li>
        <li>
          <strong>n8n workflow</strong> catches the webhook, fetches the diff +
          file context via the GitHub API
        </li>
        <li>
          <strong>Claude Sonnet 4.6</strong> reviews the diff with a tuned
          system prompt, returns inline comments + risk score (0-10)
        </li>
        <li>
          n8n posts the review back to GitHub via the{" "}
          <code>POST /pulls/:number/reviews</code> endpoint
        </li>
      </ol>

      <p>
        Total time from PR open to first review comment: <strong>~30 seconds</strong>.
      </p>

      <h2>The reviewer prompt (the part that matters)</h2>
      <p>
        Most of the work was in the system prompt. Two principles shaped it:
      </p>

      <h3>Principle 1: Be specific or shut up</h3>
      <p>
        I explicitly tell Claude not to make general comments. Every issue must
        cite a line number and a concrete fix. If it can&apos;t name where, it
        doesn&apos;t comment.
      </p>

      <pre><code>{`# Output format
For each issue:
### Line N (path/to/file.ts)
[One sentence describing the issue and suggested fix.]

If the PR is solid, say so. Don't manufacture issues.`}</code></pre>

      <h3>Principle 2: Skip nits</h3>
      <p>
        I tell Claude to ignore formatting, naming, and stylistic preferences —
        we have linters for that. The signal-to-noise ratio of reviews is
        directly tied to <em>not</em> commenting on stuff that doesn&apos;t
        matter.
      </p>

      <h2>Risk scoring</h2>
      <p>
        Each review ends with a 0-10 risk score:
      </p>
      <ul>
        <li><strong>0-3</strong>: ship it. Comments are nice-to-haves.</li>
        <li><strong>4-6</strong>: minor concerns, address before merge.</li>
        <li><strong>7-10</strong>: <em>blocking</em>. Auto-requests changes via the GitHub review API.</li>
      </ul>

      <p>
        The 7-10 case is the most powerful one. If Claude detects a likely
        production-breaking issue (security, race condition, data loss), the PR
        is blocked even if the human reviewer rubber-stamps it. We&apos;ve had
        this catch two real incidents before merge.
      </p>

      <Callout variant="warn">
        Claude can hallucinate &quot;potential&quot; issues. Without strict
        prompting, it tends to flag every untyped variable as &quot;possibly
        unsafe&quot;. The prompt explicitly says: only flag <em>actual</em>{" "}
        problems, not theoretical ones.
      </Callout>

      <h2>Cost</h2>
      <p>
        Sonnet 4.6 with prompt caching costs us about <strong>$0.04 per PR
        review</strong>. At ~20 PRs/day team-wide, that&apos;s ~$24/month. The
        previous version (GPT-4 via direct webhooks, no caching) was ~$0.20/PR.
        The 5x reduction came from two things:
      </p>
      <ul>
        <li>
          <strong>Prompt caching</strong> on the reviewer system prompt (4KB) —
          saves the prompt compute on every call
        </li>
        <li>
          <strong>Claude Sonnet</strong> handles diff review at lower cost than
          GPT-4 with comparable quality on our eval set
        </li>
      </ul>

      <h2>What broke that I didn&apos;t expect</h2>
      <p>
        <strong>Webhook signature verification.</strong> GitHub signs webhooks
        with HMAC-SHA256. n8n&apos;s built-in webhook node didn&apos;t verify
        signatures by default — we were getting test reviews from Internet
        scanners hitting our endpoint. I added an HMAC verification step before
        n8n forwarded to Claude.
      </p>
      <p>
        <strong>Diff size.</strong> Claude has plenty of context, but a 5,000-line
        refactor PR returned a useless review (&quot;LGTM, mostly mechanical&quot;).
        I now chunk PRs over 1,000 lines into per-file reviews and aggregate
        the summary.
      </p>
      <p>
        <strong>Branch protection.</strong> If the auto-review request-changes
        is the <em>first</em> review on a PR, it can block the PR&apos;s author
        from doing anything. Add a setting that allows the author to dismiss
        bot reviews.
      </p>

      <h2>The human team change</h2>
      <p>
        The actual win wasn&apos;t the AI catching bugs. It was that human
        reviewers stopped being the bottleneck for mechanical feedback. By the
        time they opened a PR, Claude had already drafted 3-5 comments, and the
        human only had to add the architectural questions.
      </p>
      <p>
        Time-to-first-human-review didn&apos;t improve much. Time-to-merge
        dropped from ~7 hours to ~3.5 hours, because a single human pass was
        usually enough — Claude had already filtered the easy stuff.
      </p>

      <h2>Code is on GitHub</h2>
      <p>
        The repo with the n8n workflow, prompts, and webhook handler is at{" "}
        <a href="https://github.com/hii24/ai-pr-reviewer">
          github.com/hii24/ai-pr-reviewer
        </a>
        . MIT-licensed, takes about 15 minutes to set up against your own GitHub
        org.
      </p>
      <p>
        If you try it and your team&apos;s review cycle doesn&apos;t budge in
        the first week, the issue is almost always the prompt — tune it for
        your codebase&apos;s norms before assuming the approach is wrong.
      </p>
    </>
  );
}

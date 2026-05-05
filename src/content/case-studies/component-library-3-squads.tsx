import { Callout, Pullquote } from "@/components/ui/Prose";

export const meta = {
  slug: "component-library-3-squads",
  title: "A component library three squads adopted",
  subtitle: "SaaS · SolidWay",
  period: "2024 — Present",
  domain: "SaaS",
  role: "React Developer · Library architect",
  hero: "Three product squads were rebuilding the same Button, Modal, Input, and Table over and over. I architected an internal library with token-driven theming, per-component tree-shaking, and Storybook + Chromatic visual regression. All three squads adopted in two quarters.",
  metrics: [
    { value: "−30%", label: "UI duplication" },
    { value: "+40%", label: "Time-to-Interactive" },
    { value: "3", label: "squads adopted (in 2 quarters)" },
  ],
  stack: ["React 18", "TypeScript", "Vite", "Storybook", "Chromatic"],
  accent: "success" as const,
};

export function Content() {
  return (
    <>
      <h2>The problem</h2>
      <p>
        At SolidWay, three product squads were building related-but-distinct
        SaaS surfaces on the same React stack. Each had its own UI primitives:
        three Button components, three Modal implementations, three different{" "}
        <code>Input</code> APIs. Design QA was burning ~30% of cycle time
        chasing inconsistencies between squads.
      </p>
      <p>
        The team had tried &quot;everyone use the same npm package&quot; once
        and it failed in three months because:
      </p>
      <ul>
        <li>The package shipped one giant bundle (no tree-shaking)</li>
        <li>Theming was hard-coded; squads needed slightly different brands</li>
        <li>No visual regression — breaking changes shipped silently</li>
        <li>API surface was opinionated in ways that didn&apos;t match new use cases</li>
      </ul>
      <p>
        So when I proposed taking another swing at it, scepticism was earned.
      </p>

      <h2>The architectural decisions that mattered</h2>

      <h3>1. Tokens are CSS custom properties, not JS</h3>
      <p>
        Every component reads from CSS variables — never from a JS theme
        object. <code>--color-primary</code>, <code>--space-3</code>,{" "}
        <code>--radius-md</code>. No <code>ThemeProvider</code> wrapper, no
        runtime cost, and squads can override per-route by setting variables on
        a parent element.
      </p>
      <p>
        This sounds boring but it&apos;s the single biggest unlock: dark mode is
        free, brand variants are a 4-line CSS override, and the bundle has zero
        theme-related JS code.
      </p>

      <h3>2. Per-component imports as the public API</h3>
      <p>
        Instead of <code>import {`{Button}`} from &apos;@app/ui&apos;</code>,
        the public API is{" "}
        <code>import {`{Button}`} from &apos;@app/ui/Button&apos;</code>. Each
        component is published as its own subpath export with its own CSS file.
        Tree-shaking just works, and the bundle cost of the library starts at
        ~2KB per component.
      </p>

      <h3>3. Storybook stories <em>are</em> the visual regression suite</h3>
      <p>
        Every story in Storybook is auto-snapshotted by Chromatic on each PR.
        Visual diffs block the merge until reviewed. This eliminated the
        &quot;something tiny shifted, nobody noticed for two weeks&quot; class
        of bug that killed library v1.
      </p>

      <Callout variant="info">
        We don&apos;t require 100% visual regression coverage — just stories
        for primary states, sizes, and dark mode. About 70% coverage catches
        99% of accidental regressions in our experience.
      </Callout>

      <h3>4. Adoption strategy: opt-in, not mandated</h3>
      <p>
        I didn&apos;t announce &quot;all squads must use this&quot;. Instead I
        picked the squad with the worst duplication pain (Settings) and shipped
        a migration with them as the pilot. Two months later, the other two
        squads asked to migrate themselves — because the Settings team was
        shipping faster.
      </p>

      <Pullquote>
        Mandates create resistance. Pilots create demand. The library got
        adopted because squads <em>wanted</em> it, not because they had to.
      </Pullquote>

      <h2>The component design rules I enforced</h2>
      <ol>
        <li>
          <strong>No business logic.</strong> A <code>{`<DataTable>`}</code>{" "}
          component doesn&apos;t fetch data. It accepts rows. Period.
        </li>
        <li>
          <strong>One required prop per component, max.</strong> Everything
          else has sensible defaults. <code>{`<Button>{children}</Button>`}</code>{" "}
          works.
        </li>
        <li>
          <strong>Forward refs by default.</strong> Every interactive primitive
          uses <code>forwardRef</code>. Required for focus management,
          measurement, and scroll APIs.
        </li>
        <li>
          <strong>Keyboard parity with mouse.</strong> Every interactive
          surface tested with keyboard-only navigation in CI.
        </li>
        <li>
          <strong>Dark mode = same code, different vars.</strong> No{" "}
          <code>{`isDark`}</code> branches in components.
        </li>
      </ol>

      <h2>The result</h2>
      <ul>
        <li>
          <strong>UI duplication</strong>: dropped 30% measured by
          AST-similarity scan across the 3 squads&apos; codebases
        </li>
        <li>
          <strong>Time-to-Interactive</strong>: +40% on the heaviest squad,
          partly from per-component tree-shaking removing ~120KB of unused UI
          code
        </li>
        <li>
          <strong>Adoption</strong>: 3/3 squads in 2 quarters, voluntary
          migration after the Settings pilot
        </li>
        <li>
          <strong>Design QA</strong>: cycle time dropped from ~30% of sprint
          time to ~10%
        </li>
      </ul>

      <h2>What I&apos;d do differently</h2>
      <p>
        I&apos;d publish the library to a private npm registry from week one.
        We started with monorepo workspaces, which worked but made it
        impossible to A/B-test versions across squads. A real semver flow with
        changesets would have unlocked &quot;Settings is on 2.4, Accounts is
        still on 2.2&quot; — useful when one squad needed to delay a breaking
        change.
      </p>
      <p>
        I&apos;d also write a public migration guide before the pilot, not
        after. The Settings team was the migration guide; the next two squads
        had to reverse-engineer it. Six hours of writing would have saved each
        of them a day.
      </p>
    </>
  );
}

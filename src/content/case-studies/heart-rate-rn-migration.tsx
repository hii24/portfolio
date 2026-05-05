import { Callout, Pullquote } from "@/components/ui/Prose";

export const meta = {
  slug: "heart-rate-rn-migration",
  title: "RN cold-start −25% on a HealthTech app",
  subtitle: "HealthTech · TenThousand",
  period: "2022 — 2023",
  domain: "HealthTech",
  role: "React Native Developer",
  hero: "A medically compliant heart-rate tracking app where the first reading needed to land within a strict TTI budget. We brought cold-start from 1.8s to 1.35s and cut state boilerplate by 40% on the way.",
  metrics: [
    { value: "−25%", label: "cold-start TTI" },
    { value: "−40%", label: "state boilerplate" },
    { value: "10+", label: "screens on extracted hook lib" },
  ],
  stack: ["React Native", "TypeScript", "MobX", "Hermes", "Metro"],
  accent: "warm" as const,
};

export function Content() {
  return (
    <>
      <h2>The problem</h2>
      <p>
        The product was a heart-rate tracking app for a HealthTech company.
        Medical-grade UX has a non-negotiable rule: the first sensor reading must
        appear within a tight TTI budget after launch — otherwise users{" "}
        <strong>literally distrust the device</strong> and uninstall.
      </p>
      <p>
        On the legacy build, cold-start from a fully-killed state averaged{" "}
        <strong>1.8s on mid-range Android</strong> and ~1.4s on iOS. Drop-off
        before the first reading screen rendered was measurable. Worse, the team
        had accumulated 100+ deprecation warnings across two RN minor versions
        without migrating, and Hermes wasn&apos;t enabled on the Android build.
      </p>

      <h2>What I looked at first</h2>
      <p>
        Before touching any code, I traced one cold launch end-to-end with{" "}
        <code>Systrace</code> on Android and Instruments on iOS. The breakdown
        was eye-opening:
      </p>
      <ul>
        <li>Native init: 320ms</li>
        <li>JS bundle parse (JSC, no Hermes): <strong>540ms</strong> ← biggest single block</li>
        <li>Bridge init + module registration: 280ms</li>
        <li>JS execute → root render: 460ms</li>
        <li>Heart-rate service init: 200ms (blocking the render!)</li>
      </ul>
      <p>
        Two clear targets jumped out: enable Hermes (kills the parse cost), and
        defer the heart-rate service init off the critical path.
      </p>

      <h2>The migration</h2>
      <p>
        We were two RN minors behind. Skipping a version just to cherry-pick
        Hermes wasn&apos;t safe — the dependency tree had broken peer ranges.
        I planned the migration as three sequential, testable steps:
      </p>
      <ol>
        <li>
          <strong>Bump RN minor 1</strong> with all Android/iOS native code
          regen, fix deprecations in <code>RCTBridge</code> usage and old{" "}
          <code>useNativeDriver</code> patterns.
        </li>
        <li>
          <strong>Bump RN minor 2</strong> alongside enabling Hermes on Android.
          This forced fixes in 4 third-party libs that were calling
          JSC-specific globals.
        </li>
        <li>
          <strong>Defer non-critical native modules</strong> — analytics, crash
          reporting, deep-link handler — to register{" "}
          <em>after</em> the first paint via a
          <code>InteractionManager.runAfterInteractions</code> wrapper.
        </li>
      </ol>

      <Callout variant="warn">
        Hermes broke our existing <code>console.log</code>-based perf assertions
        because it formats numbers slightly differently in stringified objects.
        Tests had to be rewritten with a real comparison harness — which was a
        good thing in retrospect.
      </Callout>

      <h2>Redux → MobX, and what it actually saved</h2>
      <p>
        Mid-migration we discovered the heart-rate stream was driving a Redux
        store with ~30 actions per second during a measurement. Each action
        cycled through middleware, sagas, and a deep <code>combineReducers</code>{" "}
        tree. The store wasn&apos;t the bottleneck for cold-start specifically,
        but it was a death-by-a-thousand-cuts problem for measurement screens.
      </p>
      <p>
        I moved the streaming domain to <strong>MobX observables</strong>. The
        heart-rate service writes directly to observable atoms; React components
        read via <code>observer()</code> and re-render granularly without going
        through any global dispatch.
      </p>
      <p>
        The cleanup was real: <strong>−40% lines</strong> across the affected
        modules, mostly action creators, action types, reducer cases, and saga
        plumbing that didn&apos;t need to exist.
      </p>

      <Pullquote>
        The win wasn&apos;t MobX-vs-Redux. It was that streaming domain logic
        belongs near the source of truth, not in a global pipeline.
      </Pullquote>

      <h2>Hook library extraction</h2>
      <p>
        While moving screens to MobX, I noticed the same five primitives kept
        showing up: <code>useDebounced</code>, <code>useInterval</code> with
        background-pause, <code>useFocusedTimer</code>,{" "}
        <code>useFormValidation</code>, and a typed{" "}
        <code>useMeasurement</code> for the heart-rate service.
      </p>
      <p>
        I extracted them into an internal <code>@app/hooks</code> package with
        full type-safety and unit tests. By the end of the project, that package
        was used across <strong>10+ screens</strong>, and per-feature dev time
        on new sensor screens dropped noticeably.
      </p>

      <h2>The result</h2>
      <ul>
        <li>
          <strong>Cold-start TTI</strong>: 1.8s → 1.35s on the 50th-percentile
          Android device (−25%)
        </li>
        <li>
          <strong>State boilerplate</strong>: −40% across the streaming domain,
          measured by lines-of-code-removed minus added
        </li>
        <li>
          <strong>Hook library</strong> reused on 10+ screens, became the
          template pattern for the next two sensor integrations
        </li>
        <li>
          <strong>0 deprecation warnings</strong> after migration, with a CI
          guard preventing regressions
        </li>
      </ul>

      <h2>What I&apos;d do differently</h2>
      <p>
        I&apos;d run the Hermes flag-flip in production behind a remote config
        for the first 48 hours. We rolled it out global-on-merge and caught one
        crash in a third-party lib that only manifested on Android 8 — a
        rollback would&apos;ve been faster than a hotfix.
      </p>
      <p>
        I&apos;d also have written the perf assertions <em>before</em> the
        migration, not during. The temptation to start coding immediately is
        always strongest when the metric is obvious.
      </p>
    </>
  );
}

import { Callout, Pullquote } from "@/components/ui/Prose";

export const meta = {
  slug: "mcp-react-devtools",
  title: "Why I built an MCP server that lets Claude see my React app",
  date: "2026-02-28",
  excerpt:
    "Stop screenshotting your component tree to debug bugs. An MCP server + in-app agent gives Claude direct access to your running React app's fiber tree, props, hooks, and store state.",
  tags: ["MCP", "Claude", "React", "DX"],
  readingMinutes: 6,
};

export function Content() {
  return (
    <>
      <p>
        Picture the UI debugging loop most of us run, every single day:
      </p>
      <ol>
        <li>Notice a bug. (&quot;Why isn&apos;t this dropdown closing?&quot;)</li>
        <li>Open Claude.</li>
        <li>Paste the component code. Forget the parent. Paste the parent.</li>
        <li>Forget the state. Paste the state.</li>
        <li>Claude asks 3 follow-up questions you could have answered if Claude could just <em>look</em>.</li>
        <li>Five minutes in, you give up and use <code>console.log</code>.</li>
      </ol>

      <p>
        I lived this loop for about 18 months. In late 2024 I started building
        what fixes it: <strong>an MCP server</strong> that lets Claude Code
        query your running React app directly — component tree, props, state,
        hook values — without you copy-pasting anything.
      </p>

      <h2>What MCP is, in one paragraph</h2>
      <p>
        Model Context Protocol is Anthropic&apos;s open standard for exposing
        tools to LLMs. You write a server that publishes a list of tools (with
        names, schemas, and what they do); Claude Code lists them as
        callable functions. When Claude &quot;wants&quot; to use a tool, it
        calls the server, which returns structured data. Claude reasons over
        the result and either uses another tool or responds.
      </p>
      <p>
        Crucially: MCP is just stdio. The server runs locally, talks JSON-RPC
        over stdin/stdout. No network, no authentication theater for local dev.
      </p>

      <h2>The setup</h2>
      <p>
        Two pieces:
      </p>
      <ol>
        <li>
          <strong>An in-app agent</strong> — a tiny browser script
          (<code>installAgent({`{port: 9474}`})</code>) that exposes React
          fiber data over a localhost WebSocket.
        </li>
        <li>
          <strong>The MCP server</strong> — runs as <code>npx mcp-react-devtools</code>,
          connects to the in-app agent via WebSocket, exposes tools to Claude.
        </li>
      </ol>

      <p>
        Claude Code → MCP stdio → MCP server → WebSocket → in-app agent →
        React fiber → result trickles all the way back.
      </p>

      <h2>The five tools that matter</h2>
      <ul>
        <li>
          <code>react_tree</code> — full component tree of the running app
        </li>
        <li>
          <code>react_inspect_component</code> — props, state, hooks for any
          component by selector
        </li>
        <li>
          <code>react_listen_render</code> — subscribe to render events for N
          milliseconds
        </li>
        <li>
          <code>react_get_state</code> — read live state from Redux, Zustand,
          or MobX stores
        </li>
        <li>
          <code>react_diff_state</code> — compare app state at two timestamps
        </li>
      </ul>

      <h2>What it actually feels like to use</h2>
      <p>
        Real conversation from last week. I had a checkout form where the
        Submit button was stuck disabled even after the user filled all fields.
      </p>

      <Pullquote>
        Me: &quot;Submit stays disabled. Filled all required fields.&quot;
        <br />
        Claude: <em>calling react_inspect_component</em>
        <br />
        Claude: &quot;SubmitButton reads <code>isValid</code> from a stale closure
        of the form context. Form&apos;s isValid is true; button still sees
        false. Replace the destructured const with{" "}
        <code>formContext.formState.isValid</code>.&quot;
      </Pullquote>

      <p>
        I would have spent 20 minutes finding that bug. Claude found it in
        about 3 seconds because it could <em>see</em> the component state.
      </p>

      <h2>Production safety</h2>
      <p>
        The agent script refuses to install if:
      </p>
      <ul>
        <li><code>process.env.NODE_ENV === &quot;production&quot;</code></li>
        <li>The host isn&apos;t <code>localhost</code> or <code>127.0.0.1</code></li>
        <li>The port is exposed to non-loopback interfaces</li>
      </ul>
      <p>
        It&apos;s strictly a dev tool. The risk model is: anyone with terminal
        access can already see your app&apos;s state — this just makes it
        scriptable for Claude.
      </p>

      <Callout variant="warn">
        Even with all the safety checks, don&apos;t install on shared dev
        machines or in cloud IDEs without thinking. Localhost-only is necessary
        but not sufficient if other processes can connect to your loopback
        interface.
      </Callout>

      <h2>What I learned building it</h2>
      <p>
        <strong>React fiber introspection is more tame than you&apos;d think.</strong>{" "}
        The fiber root is exposed via <code>__REACT_DEVTOOLS_GLOBAL_HOOK__</code>{" "}
        — the same API React DevTools uses. Walking it is straightforward; the
        fiddly part is matching CSS selectors to fiber nodes. I cribbed the
        approach from React DevTools&apos;s source.
      </p>
      <p>
        <strong>Strict Mode double-renders broke my re-render counter</strong>{" "}
        for two weeks. I was counting fiber updates and reporting{" "}
        <code>{`<Component>`}</code> rendered 92 times in 3 seconds. It was
        actually 46 — Strict Mode runs render twice in dev. Fix: detect Strict
        Mode and divide.
      </p>
      <p>
        <strong>Time-travel state diffs are the killer feature.</strong>{" "}
        Snapshot the store at <code>t1</code>, do a thing, snapshot at{" "}
        <code>t2</code>, ask Claude what changed. It&apos;s like reverse Redux
        DevTools — except the LLM does the analysis.
      </p>

      <h2>Try it</h2>
      <p>
        Repo:{" "}
        <a href="https://github.com/hii24/mcp-react-devtools">
          github.com/hii24/mcp-react-devtools
        </a>
        . Install in your dev build, add to your{" "}
        <code>~/.config/claude/mcp.json</code>, restart Claude Code.
      </p>
      <p>
        It&apos;s rough — v0.4 covers the basics. Issues and PRs welcome,
        especially if you&apos;ve got patterns for instrumenting Solid, Vue, or
        Svelte. Same architecture, different fiber walker.
      </p>
    </>
  );
}

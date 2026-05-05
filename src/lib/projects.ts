export interface PetProject {
  name: string;
  description: string;
  url: string;
  stack: string[];
  emoji: string;
  category: "tool" | "lab" | "game";
}

export const petProjects: PetProject[] = [
  {
    name: "ai-pr-reviewer",
    description:
      "Webhook-driven n8n + Claude Sonnet 4.6 PR reviewer with risk scoring (0–10). Cuts review cycle 50%.",
    url: "https://github.com/hii24/ai-pr-reviewer",
    stack: ["Claude", "n8n", "Node.js", "GitHub API"],
    emoji: "🤖",
    category: "tool",
  },
  {
    name: "mcp-react-devtools",
    description:
      "MCP server exposing React fiber (component tree, props, hooks) to Claude Code. Debug React apps via chat.",
    url: "https://github.com/hii24/mcp-react-devtools",
    stack: ["MCP", "TypeScript", "React 19", "WebSocket"],
    emoji: "🪞",
    category: "tool",
  },
  {
    name: "rn-perf-toolkit",
    description:
      "RN performance CLI: cold-start tracer, heap-diff leak detector, Metro bundle analyzer. Built from real production scars.",
    url: "https://github.com/hii24/rn-perf-toolkit",
    stack: ["React Native", "Hermes", "TypeScript", "CLI"],
    emoji: "⚡",
    category: "tool",
  },
  {
    name: "design-system-starter",
    description:
      "Production-grade DS template — Vite + Storybook 8 + Chromatic + per-component tree-shaking + token-driven theming.",
    url: "https://github.com/hii24/design-system-starter",
    stack: ["React", "Vite", "Storybook", "Chromatic"],
    emoji: "🎨",
    category: "tool",
  },
  {
    name: "MindMap",
    description:
      "Visual idea-mapping with custom SVG renderer. Performance lab where I tuned scroll virtualization and re-render strategy.",
    url: "https://github.com/hii24/MindMap",
    stack: ["React 18", "TypeScript", "SVG", "Jest"],
    emoji: "🧠",
    category: "lab",
  },
  {
    name: "HeliumSoft",
    description:
      "RN architecture lab — Redux Toolkit + Reanimated 3 + react-native-svg. Gesture-driven UX patterns.",
    url: "https://github.com/hii24/HeliumSoft",
    stack: ["React Native", "Redux Toolkit", "Reanimated 3"],
    emoji: "⚙️",
    category: "lab",
  },
  {
    name: "conway-life",
    description:
      "Game of Life with bit-packed grid (1 bit per cell, 8x memory reduction). 60fps at 100k cells.",
    url: "https://github.com/hii24/conway-life",
    stack: ["React 18", "TypeScript", "Canvas", "Vite"],
    emoji: "🦠",
    category: "lab",
  },
  {
    name: "next-mdx-blog",
    description:
      "Zero-config Next.js + MDX blog template. Build-time syntax highlighting, RSS, OG images per post.",
    url: "https://github.com/hii24/next-mdx-blog",
    stack: ["Next.js 13", "MDX 2", "Shiki"],
    emoji: "📝",
    category: "lab",
  },
  {
    name: "react-todo-pro",
    description:
      "First serious React + TS project — drag-drop, offline-first IDB, undo/redo, full a11y.",
    url: "https://github.com/hii24/react-todo-pro",
    stack: ["React 17", "TypeScript", "PWA", "IndexedDB"],
    emoji: "✅",
    category: "lab",
  },
  {
    name: "crypto-portfolio",
    description:
      "FinTech-flavored holdings tracker — CoinGecko API, Decimal.js for currency math, RTK Query caching.",
    url: "https://github.com/hii24/crypto-portfolio",
    stack: ["React", "Redux Toolkit", "Decimal.js", "Recharts"],
    emoji: "💸",
    category: "lab",
  },
  {
    name: "rn-workout-companion",
    description:
      "RN fitness tracker — background-safe rest timers, 1RM estimators (Epley/Brzycki blend), Redux + persist.",
    url: "https://github.com/hii24/rn-workout-companion",
    stack: ["React Native", "Redux", "AsyncStorage"],
    emoji: "💪",
    category: "lab",
  },
  {
    name: "snake-game",
    description:
      "Classic Snake. HTML5 Canvas, vanilla JS, no build tools — just open index.html. Old-school by design.",
    url: "https://github.com/hii24/snake-game",
    stack: ["JavaScript", "Canvas"],
    emoji: "🐍",
    category: "game",
  },
  {
    name: "tic-tac-toe",
    description:
      "2-player or vs unbeatable minimax AI. Built in a weekend to drill React state patterns.",
    url: "https://github.com/hii24/tic-tac-toe",
    stack: ["React 17", "TypeScript", "Minimax"],
    emoji: "🎯",
    category: "game",
  },
  {
    name: "wordle-clone",
    description:
      "Wordle clone built when it was viral in 2022. Daily word from 200-list, full duplicate-letter logic.",
    url: "https://github.com/hii24/wordle-clone",
    stack: ["React 17", "TypeScript"],
    emoji: "🟩",
    category: "game",
  },
  {
    name: "cli-pomodoro",
    description:
      "Terminal pomodoro timer with TUI (ink + React), OS notifications, session stats in lowdb.",
    url: "https://github.com/hii24/cli-pomodoro",
    stack: ["Node.js", "ink", "lowdb"],
    emoji: "🍅",
    category: "tool",
  },
];

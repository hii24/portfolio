export const profile = {
  name: "Serhii Valko",
  shortName: "Serhii",
  role: "Frontend Engineer",
  tagline: "React · TypeScript · React Native · AI-augmented workflows",
  location: "Germany",
  status: "Open to work",
  email: "valkoserhii@gmail.com",
  links: {
    github: "https://github.com/hii24",
    linkedin: "https://linkedin.com/in/serhii-valko-4b25021b5",
    telegram: "https://t.me/valko_s",
  },
  experience: "5+ years",
  spokenLanguages: ["Ukrainian (Native)", "English (B1)", "German (B1)"],
};

export const pipelinePhases = [
  {
    id: "claude",
    title: "Claude Code",
    description:
      "I plan, draft, and refactor inside an AI-paired editor. Specs become PRs without context-switching.",
    color: "#D97757",
  },
  {
    id: "mcp",
    title: "MCP Servers",
    description:
      "Custom Model Context Protocol servers wire my tools — React devtools, GitHub, and design systems — into the agent loop.",
    color: "#FF6B35",
  },
  {
    id: "n8n",
    title: "n8n Automation",
    description:
      "Webhook-triggered flows handle PR review, deploys, and content syndication. The boring parts run themselves.",
    color: "#EA4B71",
  },
  {
    id: "react",
    title: "React / RN",
    description:
      "Production interfaces for FinTech, HealthTech, and SaaS. TypeScript-strict, performance-tuned, accessibility-first.",
    color: "#61DAFB",
  },
  {
    id: "ship",
    title: "Production",
    description:
      "Apps used by 10K+ daily users. Cold-start −25%, deploy time 15min → <5min, review cycle −50%.",
    color: "#00F7FF",
  },
];

export const caseStudies = [
  {
    id: "01",
    slug: "heart-rate-rn-migration",
    title: "React Native cold-start −25%",
    subtitle: "HealthTech · TenThousand",
    period: "2022 — 2023",
    problem:
      "Heart-rate tracking app shipped with a 1.8s cold-start that violated the team's medical-grade UX SLA. Users dropped off before the first measurement screen rendered.",
    approach:
      "Audited the JS bundle and native init phase. Migrated React Native two minor versions, removed 100+ deprecation warnings, deferred non-critical native modules, and preloaded the heart-rate service before the JS bundle parsed.",
    outcome: [
      { metric: "−25%", label: "cold-start TTI" },
      { metric: "−40%", label: "state boilerplate (Redux → MobX)" },
      { metric: "10+", label: "screens on extracted hook lib" },
    ],
    stack: ["React Native", "TypeScript", "MobX", "Hermes", "Metro"],
    accent: "warm",
  },
  {
    id: "02",
    slug: "cicd-pipeline-rebuild",
    title: "CI/CD: 15 min → <5 min",
    subtitle: "SaaS · SolidWay",
    period: "2023 — Present",
    problem:
      "Deploy pipeline took 15+ minutes per merge, blocking 4 engineers from shipping in parallel. Caching was misconfigured; tests ran serially.",
    approach:
      "Reworked the pipeline: per-package install caching, parallel test shards, conditional builds for changed packages only, and deploy-on-tag workflow. Established PR-template + CODEOWNERS for review velocity.",
    outcome: [
      { metric: "<5 min", label: "deploy time" },
      { metric: "−50%", label: "review cycle time" },
      { metric: "4 → 8", label: "PRs/day shipped" },
    ],
    stack: ["GitHub Actions", "Vercel", "Docker", "pnpm", "Turborepo"],
    accent: "accent",
  },
  {
    id: "03",
    slug: "component-library-3-squads",
    title: "Component library across 3 squads",
    subtitle: "SaaS · SolidWay",
    period: "2024 — Present",
    problem:
      "Three product squads were each rebuilding the same primitives (Button, Modal, Input, Table). UI duplication ate review time and design QA budget.",
    approach:
      "Architected a token-driven internal library with per-component tree-shaking, dark-mode without FOUC, and Storybook + Chromatic visual regression. Adopted as the default by all 3 squads in 2 quarters.",
    outcome: [
      { metric: "−30%", label: "UI duplication" },
      { metric: "+40%", label: "Time-to-Interactive" },
      { metric: "3 squads", label: "shared adoption" },
    ],
    stack: ["React 18", "TypeScript", "Vite", "Storybook", "Chromatic"],
    accent: "success",
  },
];

export const timeline = [
  {
    period: "2023 — Present",
    role: "React Developer",
    company: "SolidWay",
    location: "Remote",
    highlights: [
      "Architected component library adopted across 3 squads — −30% UI duplication",
      "Memoization + lazy loading + code splitting → Time-to-Interactive +40%",
      "Led PR standards for 4 engineers → review cycle −50%",
      "CI/CD rework → deploy time 15min → <5min",
    ],
  },
  {
    period: "2022 — 2023",
    role: "React Native Developer",
    company: "TenThousand",
    location: "Kyiv, Ukraine",
    highlights: [
      "Built medically compliant heart-rate tracking app",
      "RN version migration → cold-start −25%",
      "Redux → MobX refactor → state boilerplate −40%",
      "Extracted hook library reused across 10+ screens",
    ],
  },
  {
    period: "2021 — 2022",
    role: "React Native Developer",
    company: "Jauntsoft",
    location: "Kyiv, Ukraine",
    highlights: [
      "Real-time chat app with messaging SDK + push notifications · 10K+ DAU",
      "Interactive data visualization dashboard for enterprise clients",
      "Software cost estimation platform adopted by 50+ companies",
    ],
  },
];

export const techStack = [
  {
    category: "Languages",
    items: ["TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Sass", "LESS"],
  },
  {
    category: "Frontend",
    items: [
      "React",
      "React Native",
      "Next.js",
      "Redux",
      "Redux Saga",
      "MobX",
      "Zustand",
      "React Hook Form",
      "Formik",
    ],
  },
  {
    category: "UI / Styling",
    items: [
      "Tailwind CSS",
      "MUI",
      "Styled Components",
      "Framer Motion",
      "GSAP",
      "Three.js / R3F",
    ],
  },
  {
    category: "Data / API",
    items: [
      "REST",
      "GraphQL",
      "Apollo Client",
      "Axios",
      "TanStack Query",
      "WebSockets",
      "Socket.io",
    ],
  },
  {
    category: "Backend / DB",
    items: [
      "Node.js",
      "Express",
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "Firebase",
    ],
  },
  {
    category: "Testing / QA",
    items: ["Jest", "RTL", "Cypress", "Playwright", "Storybook", "ESLint"],
  },
  {
    category: "DevOps / Tools",
    items: [
      "Git",
      "Docker",
      "GitHub Actions",
      "Vercel",
      "Webpack",
      "Vite",
      "Turborepo",
    ],
  },
  {
    category: "AI / Automation",
    items: [
      "Claude Code",
      "OpenAI Codex",
      "Cursor",
      "GitHub Copilot",
      "MCP",
      "n8n",
      "AI Agents",
    ],
  },
];

# Serhii Valko · Portfolio

Personal portfolio site — premium dark-mode aesthetic with R3F particle hero, GSAP scroll-driven AI Pipeline scene, and full case-study sections.

## Stack

- **Next.js 16** (App Router) + React 19 + TypeScript
- **Tailwind CSS v4** (theme tokens via `@theme inline`)
- **GSAP + ScrollTrigger** for scroll-driven animations
- **Framer Motion** for component transitions
- **Lenis** for smooth scroll
- **React Three Fiber + Three.js** for 3D scenes (custom GLSL shaders)
- **Geist** sans + mono (free, by Vercel)

## Sections

```
Hero          — R3F particle field, kinetic typography, soft cyan glow
Pipeline      — 300vh sticky GSAP scroll-driven AI workflow scene
Case Studies  — 3 production case studies with animated metrics
Timeline      — Vertical scroll-pinned career timeline
Stack         — Hover-flip cards by category
Contact       — Magnetic CTA buttons + kinetic email
```

## Develop

```bash
pnpm install
pnpm dev          # http://localhost:3000
pnpm build        # production build
pnpm start        # serve production
```

## Performance & a11y

- Server-rendered metadata + OG tags
- prefers-reduced-motion respected throughout
- Custom cursor only on pointer:fine devices
- Semantic HTML, ARIA labels, keyboard nav
- Lazy-loaded 3D scenes via next/dynamic
- Sitemap.xml + robots.txt auto-generated

## Deploy

Push to git remote, connect on Vercel, done.

## License

MIT

# Zandy — portfolio

Personal site for **Zander Mullins** (Zandy) — Zo Computer Ambassador.

Next.js + React Three Fiber. Real-time refractive glass, a domain-warped aurora
shader, and an interactive skill constellation.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Editing the content

**Everything you'd want to change lives in one file: [`src/content/site.ts`](src/content/site.ts).**
Name, tagline, links, projects, skills, the Zo Computer copy, the mentor pitch,
and contact cards are all plain data there. You should not need to touch a
component to update the site.

- **Projects** — add or delete entries in the `projects` array; the grid reflows.
  Give a project a `href` and the whole card becomes a link. `colors` drives that
  card's glow and wash.
- **Skills** — `skills` entries take a `level` (0–1). Level controls both the dot
  size and how close the skill orbits the core. Positions are computed and
  relaxed automatically, so nothing collides no matter what you add.
- **Placeholders** — `Project Two` through `Project Six` are stubs. `ANIMA Drive`
  is filled in from the one-pager in this repo.

## Sections

| Section | Source |
| --- | --- |
| Hero | `src/components/sections/Hero.tsx` |
| About + skill constellation | `sections/About.tsx`, `sections/SkillConstellation.tsx` |
| Zo Computer | `sections/Zo.tsx` + `three/ZoMonolith.tsx` |
| Work | `sections/Projects.tsx` |
| Mentor call | `sections/Mentor.tsx` |
| Contact | `sections/Contact.tsx` |

## The 3D layer

- `three/Scene.tsx` — the fixed hero canvas: dispersive glass knot, iridescent
  satellites, bloom + chromatic aberration.
- `three/AuroraBackdrop.tsx` — GLSL domain-warped fbm. This is what the glass
  refracts; without something colourful behind it, transmission renders grey.
- `three/ZoMonolith.tsx` — the Zo section's glass slab, on its own canvas that
  only renders while it's on screen.

Lighting is built from `<Lightformer>` rigs rather than an HDRI preset, so
nothing is fetched from a CDN at runtime.

### Performance and accessibility

Quality is seeded from device hints (cores, memory, viewport) and then tuned live
by `PerformanceMonitor` — transmission samples, resolution, DPR and the effect
stack all step down on weaker hardware. `prefers-reduced-motion` disables
post-processing, smooth scrolling, the custom cursor, and all entrance
animations.

## Deploying

Zero-config on Vercel — import the repo and deploy. `npm run build` also works
for any Node host.

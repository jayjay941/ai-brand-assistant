# VANTA ARENA — Premium Gaming Website

A cinematic, dark, motion-heavy gaming/esports brand website prototype.
Built with **React 19 + TypeScript + Tailwind CSS v4 + Framer Motion + Lucide React** (Vite).

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # type-check + production bundle
```

## Structure

```
src/
  data/content.ts            # all copy, games, leaderboard, store items — edit content here
  components/ui/             # reusable primitives (Button, TiltCard, Reveal, Particles,
                             #   AnimatedCounter, SectionHeading, MediaPlaceholder)
  components/sections/       # Navbar, Hero, FeaturedGames, TrailerShowcase,
                             #   Esports, Store, FinalCTA, Footer
  index.css                  # Tailwind v4 @theme tokens, glass/noise/grid utilities
```

## Replacing placeholder media

Every video/image slot renders a labeled `MediaPlaceholder` (e.g. `HERO_BG_VIDEO`).
See **[ASSETS.md](./ASSETS.md)** for the full slot map, specs, and ready-to-use
AI generation prompts (Higgsfield / Seedance / Sora / Nano Banana).

## Design system

- Surfaces: `void #05060a` · `abyss #0a0e1a` · `panel #0d1322` (glass)
- Accents: `pulse` cyan `#22d3ee` (primary) · `arc` violet `#a78bfa` · `ember` amber `#fbbf24` (rarity/rewards only)
- Type: Space Grotesk (display) + Inter (body)
- Motion respects `prefers-reduced-motion`.

# VANTA ARENA — AI Asset Plan

Every media slot on the site renders a `MediaPlaceholder` with a visible **slot ID**.
To replace one: find the slot ID below, generate the asset with the prompt, drop the
file into `public/media/`, then swap the `<MediaPlaceholder slot="..."/>` for a
`<video>` / `<img>` tag in the listed component.

Suggested tools: **Higgsfield / Seedance / Sora** for video, **Nano Banana** for stills.

---

## Slot map

| Slot ID | Component | Spec |
|---|---|---|
| `HERO_BG_VIDEO` | `src/components/sections/Hero.tsx` | 16:9, 1920×1080+, 8–12s seamless loop, muted, dark enough for white text |
| `TRAILER_MAIN` | `src/components/sections/TrailerShowcase.tsx` | 16:9, 4K ideally, 15–30s cinematic |
| `GAME_THUMB_01…05` | `src/components/sections/FeaturedGames.tsx` (data in `src/data/content.ts`) | 16:9, short 3–5s hover loop or still |
| `BATTLEPASS_KEY_ART` | `src/components/sections/Store.tsx` | wide key art / character render, dark bg |
| `STORE_THUMB_01…03` | `src/components/sections/Store.tsx` | 1:1, item render on dark gradient |
| `CTA_MOTION_BG` (optional) | `src/components/sections/FinalCTA.tsx` | abstract 6–8s loop, very low contrast |

Replacement example (hero):

```tsx
// in Hero.tsx — replace the MediaPlaceholder line with:
<video src="/media/hero-bg.mp4" autoPlay muted loop playsInline
       className="size-full object-cover" />
```

---

## Prompts

### 1. `HERO_BG_VIDEO` — hero background loop (Higgsfield / Seedance)

> Cinematic slow dolly shot through a dark futuristic arena interior at night, deep
> black and navy atmosphere, volumetric haze, thin cyan light strips along brutalist
> architecture, faint violet rim light in the distance, floating dust particles
> catching light, no people, no text, ultra premium sci-fi mood, shallow depth of
> field, slow graceful camera movement, seamless loop, 4K, moody low-key lighting,
> film grain.

Negative/avoid: bright colors, lens flares overload, text, logos, daylight, crowds.

### 2. `TRAILER_MAIN` — game trailer cinematic (Sora / Seedance)

> Cinematic game trailer shot: a lone armored operative walks through rain-soaked
> neon-lit blackout city street at night, cyan holographic HUD fragments flicker
> around them, slow motion, dramatic rim lighting, deep shadows, anamorphic lens,
> high-end game cinematic quality like a AAA reveal trailer, dark navy and black
> palette with electric cyan accents, atmospheric rain and mist, 24fps filmic motion.

### 3. Character / mascot (Nano Banana still, or image-to-video)

> Full-body character render of a sleek futuristic arena champion in matte black
> tactical armor with subtle glowing cyan seam lights, dark violet energy wisps,
> standing in a dark void studio with soft top light, premium AAA game key art
> style, hyper-detailed materials, dramatic but clean lighting, dark background,
> no text.

### 4. Gaming environment (Nano Banana / Seedance)

> Vast dark futuristic esports colosseum seen from above, rings of dim cyan and
> violet light tiers descending into darkness, holographic scoreboard glow in haze,
> epic scale, cinematic concept-art quality, near-black palette, volumetric fog,
> no text, no UI.

### 5. `GAME_THUMB_01…05` — game card thumbnails (Nano Banana)

Use one base prompt, varying the subject per game:

> Dark cinematic key art for a [SUBJECT], near-black background with [ACCENT] glow
> accents, dramatic low-key lighting, volumetric haze, premium AAA cover-art
> composition with empty space at top, hyper-detailed, no text, no logo, 16:9.

| Slot | SUBJECT | ACCENT |
|---|---|---|
| 01 — Eclipse Protocol | tactical FPS operative aiming in a midnight city | electric cyan |
| 02 — Ashfall | lone knight walking through falling ash and embers | warm amber |
| 03 — Neon Drift Zero | anti-gravity racer speeding through megacity canyon | violet |
| 04 — Voidborne | warrior descending into a living biomechanical dungeon | electric cyan |
| 05 — Iron Choir | cathedral-class mech silhouetted against an orbital station | violet |

### 6. Short motion backgrounds (`CTA_MOTION_BG`, section ambience)

> Abstract dark motion background: slow drifting smoke and ink in deep black space,
> faint cyan and violet light bleeding through, extremely subtle movement, elegant
> and minimal, seamless 8 second loop, no shapes, no text, near-black overall
> luminance, premium brand-film feel.

### 7. `STORE_THUMB_01…03` — store item renders (Nano Banana)

> Premium video game item render of a [ITEM] floating on a dark gradient pedestal,
> single [ACCENT] rim light, studio product-shot quality, subtle particle sparks,
> near-black background, centered composition, 1:1, no text.

Items: 01 — black wraith character skin (amber) · 02 — glowing cyan katana (cyan) ·
03 — bundle of three holographic items (violet).

### 8. `BATTLEPASS_KEY_ART`

> Wide cinematic key art for "Season 09 — Blackout": armored champion silhouette
> holding a glowing amber artifact, dark stormy void behind, gold-amber rim light
> against near-black navy, AAA battle pass splash-art quality, space for UI text on
> the left, no actual text, 21:9.

---

## Consistency rules (apply to every generation)

- Palette lock: backgrounds ≈ `#05060a–#0a0e1a`; accents cyan `#22d3ee`, violet `#a78bfa`, amber `#fbbf24` (one accent per asset, never all three).
- Always: low-key lighting, volumetric haze, film grain, no text/logos/watermarks.
- Video loops must start and end on matching frames (ask for "seamless loop").
- Keep average luminance low — white UI text sits on top of these assets.

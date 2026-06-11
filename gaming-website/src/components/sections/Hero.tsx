import { motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Crosshair, Play, Radio, Trophy, Zap } from 'lucide-react'
import { BRAND } from '../../data/content'
import { Button } from '../ui/Button'
import { MediaPlaceholder } from '../ui/MediaPlaceholder'
import { Particles } from '../ui/Particles'

const entrance = {
  hidden: { opacity: 0, y: 32 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: 0.35 + i * 0.14, ease: [0.21, 0.47, 0.32, 0.98] as const },
  }),
}

/** Floating glass HUD card that loops a slow vertical drift. */
function HudCard({
  children,
  className,
  duration,
  delay = 0,
}: {
  children: React.ReactNode
  className: string
  duration: number
  delay?: number
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 1.1 + delay, ease: 'easeOut' }}
      className={`absolute z-20 hidden lg:block ${className}`}
    >
      <motion.div
        animate={reduce ? undefined : { y: [0, -12, 0] }}
        transition={{ duration, repeat: Infinity, ease: 'easeInOut', delay }}
        className="glass rounded-xl px-4 py-3 shadow-[0_16px_48px_-16px_rgba(0,0,0,0.9)]"
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

export function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      {/* === HERO_BG_VIDEO slot — replace MediaPlaceholder with a muted looping <video> === */}
      <div className="absolute inset-0">
        <MediaPlaceholder slot="HERO_BG_VIDEO" kind="video" label="Cinematic looping background — see ASSETS.md" />
        {/* readability scrim + ambient color washes */}
        <div className="absolute inset-0 bg-gradient-to-b from-void/70 via-void/40 to-void" />
        <div className="absolute -top-1/4 -left-1/4 size-[60%] animate-drift rounded-full bg-pulse/8 blur-[120px]" />
        <div className="absolute -right-1/4 -bottom-1/4 size-[55%] animate-drift-slow rounded-full bg-arc-deep/12 blur-[120px]" />
      </div>

      <Particles count={42} className="z-10" />

      {/* Floating gaming HUD cards */}
      <HudCard className="top-[24%] left-[7%]" duration={5.5}>
        <div className="flex items-center gap-3">
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-60" />
            <span className="relative inline-flex size-2.5 rounded-full bg-red-500" />
          </span>
          <div>
            <p className="font-display text-[10px] tracking-[0.25em] text-zinc-400 uppercase">Live now</p>
            <p className="text-sm font-semibold">Vanta Masters Final</p>
          </div>
          <Radio className="size-4 text-pulse" />
        </div>
      </HudCard>

      <HudCard className="top-[58%] left-[11%]" duration={6.5} delay={0.4}>
        <div className="flex items-center gap-3">
          <Crosshair className="size-5 text-pulse" strokeWidth={1.6} />
          <div>
            <p className="font-display text-[10px] tracking-[0.25em] text-zinc-400 uppercase">K/D Ratio</p>
            <p className="font-display text-lg font-bold text-pulse">3.42</p>
          </div>
        </div>
      </HudCard>

      <HudCard className="top-[28%] right-[8%]" duration={6} delay={0.2}>
        <div className="flex items-center gap-3">
          <Trophy className="size-5 text-ember" strokeWidth={1.6} />
          <div>
            <p className="font-display text-[10px] tracking-[0.25em] text-zinc-400 uppercase">Rank</p>
            <p className="font-display text-sm font-bold">Mythic — Top 0.1%</p>
          </div>
        </div>
      </HudCard>

      <HudCard className="top-[62%] right-[12%]" duration={5} delay={0.6}>
        <div className="flex items-center gap-3">
          <Zap className="size-5 text-arc" strokeWidth={1.6} />
          <div>
            <p className="font-display text-[10px] tracking-[0.25em] text-zinc-400 uppercase">XP Streak</p>
            <div className="mt-1 h-1.5 w-28 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '78%' }}
                transition={{ duration: 1.6, delay: 1.8, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-arc-deep to-arc"
              />
            </div>
          </div>
        </div>
      </HudCard>

      {/* Headline block */}
      <div className="relative z-20 mx-auto max-w-5xl px-5 pt-28 pb-20 text-center sm:px-8">
        <motion.p
          variants={entrance}
          initial="hidden"
          animate="show"
          custom={0}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-pulse/25 bg-pulse/5 px-4 py-1.5 font-display text-[10px] font-semibold tracking-[0.2em] text-pulse uppercase sm:text-xs sm:tracking-[0.3em]"
        >
          <Zap className="size-3.5" />
          Season 09 — Blackout is live
        </motion.p>

        <motion.h1
          variants={entrance}
          initial="hidden"
          animate="show"
          custom={1}
          className="font-display text-5xl leading-[1.04] font-bold tracking-tight text-balance sm:text-7xl lg:text-8xl"
        >
          Enter the arena.
          <br />
          <span className="text-glow-gradient">Own the dark.</span>
        </motion.h1>

        <motion.p
          variants={entrance}
          initial="hidden"
          animate="show"
          custom={2}
          className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg"
        >
          {BRAND.tagline} Next-gen titles, global tournaments and a community of
          2.4 million players — one platform built for the way you compete.
        </motion.p>

        <motion.div
          variants={entrance}
          initial="hidden"
          animate="show"
          custom={3}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Button>
            <Play className="size-4 fill-current" />
            Start Playing
          </Button>
          <Button variant="ghost">Watch the Trailer</Button>
        </motion.div>
      </div>

      {/* scroll cue */}
      <motion.a
        href="#games"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-20 -translate-x-1/2 text-zinc-500 transition-colors hover:text-pulse"
        aria-label="Scroll to games"
      >
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown className="size-6" />
        </motion.div>
      </motion.a>
    </section>
  )
}

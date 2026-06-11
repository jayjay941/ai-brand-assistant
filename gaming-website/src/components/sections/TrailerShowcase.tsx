import { motion } from 'framer-motion'
import { Play, Volume2 } from 'lucide-react'
import { MediaPlaceholder } from '../ui/MediaPlaceholder'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function TrailerShowcase() {
  return (
    <section id="trailer" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      {/* ambient wash behind the frame */}
      <div className="absolute top-1/2 left-1/2 size-[80%] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-arc-deep/10 blur-[140px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          align="center"
          eyebrow="Official trailer"
          title="Every frame is a weapon"
          highlight="weapon"
          sub="Eclipse Protocol — Season 09 cinematic. Captured in-engine. No cutscenes, no mercy."
        />

        {/* === TRAILER_MAIN slot — drop a Higgsfield / Seedance / Sora render here === */}
        <Reveal delay={0.15} y={40} className="mt-14">
          <div className="group relative">
            {/* glow frame */}
            <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-pulse/40 via-transparent to-arc/40 opacity-60 blur-[2px] transition-opacity duration-500 group-hover:opacity-100" />

            <div className="relative aspect-video overflow-hidden rounded-3xl border border-white/10">
              <MediaPlaceholder slot="TRAILER_MAIN" kind="video" label="16:9 cinematic trailer — see ASSETS.md" accent="arc" />

              {/* center play button with pulsing rings */}
              <div className="absolute inset-0 flex items-center justify-center bg-void/30">
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative flex size-20 cursor-pointer items-center justify-center rounded-full bg-pulse text-void shadow-[0_0_60px_-8px_var(--color-pulse)] sm:size-24"
                  aria-label="Play trailer"
                >
                  <motion.span
                    animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full border border-pulse"
                  />
                  <motion.span
                    animate={{ scale: [1, 1.55], opacity: [0.5, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeOut', delay: 0.7 }}
                    className="absolute inset-0 rounded-full border border-pulse"
                  />
                  <Play className="ml-1 size-7 fill-current sm:size-8" />
                </motion.button>
              </div>

              {/* bottom HUD bar */}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-void/90 to-transparent px-5 py-4 sm:px-7">
                <div>
                  <p className="font-display text-[10px] font-semibold tracking-[0.3em] text-pulse uppercase">Now showing</p>
                  <p className="font-display text-sm font-bold sm:text-base">Eclipse Protocol — Blackout Cinematic</p>
                </div>
                <div className="flex items-center gap-3 text-zinc-400">
                  <Volume2 className="size-4" />
                  <span className="hidden font-display text-xs tracking-widest sm:block">02:17 / 4K</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

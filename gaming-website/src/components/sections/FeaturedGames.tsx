import { motion } from 'framer-motion'
import { ArrowUpRight, Play, Star } from 'lucide-react'
import { GAMES, type Game } from '../../data/content'
import { MediaPlaceholder } from '../ui/MediaPlaceholder'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'

const ACCENT_TEXT: Record<Game['accent'], string> = {
  pulse: 'text-pulse',
  arc: 'text-arc',
  ember: 'text-ember',
}

function GameCard({ game, index }: { game: Game; index: number }) {
  return (
    <Reveal delay={index * 0.08}>
      <TiltCard className="h-full">
        <article className="glass flex h-full flex-col overflow-hidden rounded-2xl transition-colors duration-300 group-hover:border-pulse/30">
          {/* trailer thumbnail slot */}
          <div className="relative aspect-video overflow-hidden">
            <div className="size-full transition-transform duration-700 ease-out group-hover:scale-105">
              <MediaPlaceholder slot={game.thumbSlot} kind="video" accent={game.accent} />
            </div>
            {/* play overlay on hover */}
            <div className="absolute inset-0 flex items-center justify-center bg-void/40 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <motion.span
                whileHover={{ scale: 1.1 }}
                className="flex size-14 items-center justify-center rounded-full bg-pulse text-void shadow-[0_0_32px_-4px_var(--color-pulse)]"
              >
                <Play className="ml-0.5 size-5 fill-current" />
              </motion.span>
            </div>
            <span className={`absolute top-3 left-3 rounded-md bg-void/70 px-2.5 py-1 font-display text-[10px] font-bold tracking-[0.2em] uppercase backdrop-blur-sm ${ACCENT_TEXT[game.accent]}`}>
              {game.genre}
            </span>
          </div>

          <div className="flex flex-1 flex-col p-5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-xl font-bold tracking-tight">{game.title}</h3>
              <span className="flex shrink-0 items-center gap-1 text-sm font-semibold text-ember">
                <Star className="size-3.5 fill-current" />
                {game.rating}
              </span>
            </div>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-zinc-400">{game.description}</p>

            <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
              <div className="flex gap-1.5">
                {game.platforms.map((p) => (
                  <span key={p} className="rounded border border-white/10 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-zinc-500">
                    {p}
                  </span>
                ))}
              </div>
              <span className="flex items-center gap-1 font-display text-xs font-semibold tracking-widest text-zinc-400 uppercase transition-colors group-hover:text-pulse">
                View
                <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  )
}

export function FeaturedGames() {
  return (
    <section id="games" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_40%,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Featured titles"
            title="Built for the next generation"
            highlight="next generation"
            sub="Five flagship worlds, one account. Every title tuned for competitive play and cinematic immersion."
          />
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GAMES.map((game, i) => (
            <GameCard key={game.id} game={game} index={i} />
          ))}

          {/* coming-soon teaser card to balance the 5-item grid */}
          <Reveal delay={0.4}>
            <div className="glass relative flex h-full min-h-72 flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border-dashed text-center">
              <div className="absolute -inset-12 animate-drift bg-pulse/4 blur-3xl" />
              <p className="font-display text-3xl font-bold tracking-[0.3em] text-zinc-700">??????</p>
              <p className="font-display text-xs font-semibold tracking-[0.3em] text-pulse uppercase">Title 06 — Revealed at Vanta Fest</p>
              <p className="text-sm text-zinc-500">Something is waking up.</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

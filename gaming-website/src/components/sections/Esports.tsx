import { Radio, Shield, TrendingDown, TrendingUp, Users } from 'lucide-react'
import { LEADERBOARD, LIVE_MATCH, STATS } from '../../data/content'
import { AnimatedCounter } from '../ui/AnimatedCounter'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

function LiveMatchCard() {
  return (
    <div className="glass relative overflow-hidden rounded-2xl p-6 sm:p-8">
      <div className="absolute -top-16 -right-16 size-48 rounded-full bg-pulse/10 blur-3xl" />
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 rounded-full border border-red-500/30 bg-red-500/10 px-3 py-1 text-xs font-semibold text-red-400">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500 opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-red-500" />
          </span>
          LIVE
        </span>
        <span className="flex items-center gap-1.5 text-xs text-zinc-400">
          <Users className="size-3.5" />
          {LIVE_MATCH.viewers} watching
        </span>
      </div>

      <p className="mt-5 font-display text-[10px] font-semibold tracking-[0.3em] text-zinc-500 uppercase">{LIVE_MATCH.tournament}</p>

      <div className="mt-4 flex items-center justify-between gap-4">
        <div className="flex-1 text-center">
          <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-xl bg-pulse/10 ring-1 ring-pulse/30">
            <Shield className="size-6 text-pulse" strokeWidth={1.6} />
          </div>
          <p className="font-display text-sm font-bold">{LIVE_MATCH.teamA.name}</p>
        </div>
        <div className="text-center">
          <p className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            <span className="text-pulse">{LIVE_MATCH.teamA.score}</span>
            <span className="mx-2 text-zinc-600">:</span>
            <span>{LIVE_MATCH.teamB.score}</span>
          </p>
          <p className="mt-1 text-[11px] text-zinc-500">{LIVE_MATCH.map}</p>
        </div>
        <div className="flex-1 text-center">
          <div className="mx-auto mb-2 flex size-12 items-center justify-center rounded-xl bg-arc/10 ring-1 ring-arc/30">
            <Shield className="size-6 text-arc" strokeWidth={1.6} />
          </div>
          <p className="font-display text-sm font-bold">{LIVE_MATCH.teamB.name}</p>
        </div>
      </div>

      <button className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-pulse/30 bg-pulse/5 py-3 font-display text-xs font-semibold tracking-[0.2em] text-pulse uppercase transition-colors hover:bg-pulse/15">
        <Radio className="size-4" />
        Watch the stream
      </button>
    </div>
  )
}

function Leaderboard() {
  return (
    <div className="glass overflow-hidden rounded-2xl">
      <div className="flex items-center justify-between border-b border-white/5 px-6 py-4">
        <h3 className="font-display text-sm font-bold tracking-[0.2em] uppercase">Global leaderboard</h3>
        <span className="text-[11px] text-zinc-500">Season 09</span>
      </div>
      <ul>
        {LEADERBOARD.map((row) => (
          <li
            key={row.rank}
            className="flex items-center gap-4 border-b border-white/5 px-6 py-3.5 transition-colors last:border-0 hover:bg-white/3"
          >
            <span
              className={`w-6 text-center font-display text-sm font-bold ${
                row.rank === 1 ? 'text-ember' : row.rank <= 3 ? 'text-pulse' : 'text-zinc-500'
              }`}
            >
              {row.rank}
            </span>
            <div className="flex-1">
              <p className="text-sm font-semibold">{row.player}</p>
              <p className="text-[11px] text-zinc-500">{row.squad}</p>
            </div>
            <span className="font-display text-sm font-bold text-zinc-300">{row.points.toLocaleString('en-US')}</span>
            {row.trend === 'up' ? (
              <TrendingUp className="size-4 text-emerald-400" />
            ) : (
              <TrendingDown className="size-4 text-red-400" />
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Esports() {
  return (
    <section id="esports" className="relative scroll-mt-20 bg-abyss/50 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Esports & community"
          title="Compete where it counts"
          highlight="counts"
          sub="Ranked ladders, squad finders, and broadcast-grade tournaments every weekend."
        />

        {/* animated stat counters */}
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STATS.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="glass rounded-2xl px-6 py-7 text-center">
                <p className="font-display text-3xl font-bold text-pulse sm:text-4xl">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-xs tracking-wide text-zinc-400 uppercase">{stat.label}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.1}>
            <LiveMatchCard />
          </Reveal>
          <Reveal delay={0.2}>
            <Leaderboard />
          </Reveal>
        </div>
      </div>
    </section>
  )
}

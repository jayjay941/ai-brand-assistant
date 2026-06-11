import { ArrowRight, Gamepad2 } from 'lucide-react'
import { BRAND } from '../../data/content'
import { Button } from '../ui/Button'
import { Particles } from '../ui/Particles'
import { Reveal } from '../ui/Reveal'

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-28 sm:py-40">
      {/* === CTA_MOTION_BG slot — short abstract motion loop behind this section === */}
      <div className="absolute inset-0 bg-gradient-to-b from-void via-abyss to-void" />
      <div className="absolute top-1/2 left-1/2 size-[70%] -translate-x-1/2 -translate-y-1/2 animate-drift rounded-full bg-pulse/8 blur-[140px]" />
      <div className="absolute top-1/3 left-1/4 size-[40%] animate-drift-slow rounded-full bg-arc-deep/12 blur-[120px]" />
      <Particles count={28} />

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <span className="mx-auto mb-8 flex size-16 items-center justify-center rounded-2xl bg-pulse/10 ring-1 ring-pulse/40">
            <Gamepad2 className="size-8 text-pulse" strokeWidth={1.6} />
          </span>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-display text-4xl leading-tight font-bold tracking-tight text-balance sm:text-6xl">
            The arena is open.
            <br />
            <span className="text-glow-gradient">Your move.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-md text-base leading-relaxed text-zinc-400 sm:text-lg">
            Create your free {BRAND.name} {BRAND.suffix} account and queue into your first match in under two minutes.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button>
              Join the Arena
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
            <Button variant="ghost">Browse Tournaments</Button>
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="mt-8 text-xs tracking-wide text-zinc-600">Free to play · Cross-platform · No pay-to-win</p>
        </Reveal>
      </div>
    </section>
  )
}

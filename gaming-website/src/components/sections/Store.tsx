import { Check, Crown, Sparkles } from 'lucide-react'
import { BATTLE_PASS, STORE_ITEMS, type StoreItem } from '../../data/content'
import { Button } from '../ui/Button'
import { MediaPlaceholder } from '../ui/MediaPlaceholder'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'
import { TiltCard } from '../ui/TiltCard'

const RARITY_STYLES: Record<StoreItem['rarity'], string> = {
  Legendary: 'border-ember/40 bg-ember/10 text-ember',
  Epic: 'border-arc/40 bg-arc/10 text-arc',
  Rare: 'border-pulse/40 bg-pulse/10 text-pulse',
}

function BattlePassCard() {
  return (
    <div className="glass relative flex h-full flex-col overflow-hidden rounded-2xl">
      <div className="absolute -top-20 -left-20 size-56 animate-drift rounded-full bg-ember/10 blur-3xl" />
      <div className="relative aspect-21/9 overflow-hidden lg:aspect-auto lg:flex-1">
        <MediaPlaceholder slot="BATTLEPASS_KEY_ART" label="Season key art / mascot render" accent="ember" />
        <span className="absolute top-4 left-4 flex items-center gap-1.5 rounded-md border border-ember/40 bg-void/70 px-3 py-1.5 font-display text-[10px] font-bold tracking-[0.25em] text-ember uppercase backdrop-blur-sm">
          <Crown className="size-3.5" />
          Battle Pass
        </span>
      </div>
      <div className="relative p-6 sm:p-8">
        <h3 className="font-display text-2xl font-bold tracking-tight">{BATTLE_PASS.season}</h3>
        <p className="mt-1 text-sm text-zinc-400">
          {BATTLE_PASS.tiers} tiers of rewards · {BATTLE_PASS.endsIn}
        </p>
        <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5">
          {BATTLE_PASS.rewardsPreview.map((reward) => (
            <li key={reward} className="flex items-center gap-2 text-sm text-zinc-300">
              <Check className="size-4 shrink-0 text-ember" />
              {reward}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex items-center justify-between gap-4">
          <p className="font-display text-xl font-bold text-ember">{BATTLE_PASS.price}</p>
          <Button>Unlock Pass</Button>
        </div>
      </div>
    </div>
  )
}

function ItemCard({ item, index }: { item: StoreItem; index: number }) {
  return (
    <Reveal delay={0.1 + index * 0.08}>
      <TiltCard intensity={5}>
        <article className="glass flex items-center gap-5 overflow-hidden rounded-2xl p-4 transition-colors duration-300 group-hover:border-white/20">
          <div className="relative size-24 shrink-0 overflow-hidden rounded-xl sm:size-28">
            <MediaPlaceholder slot={item.thumbSlot} accent={item.accent} />
          </div>
          <div className="min-w-0 flex-1">
            <span className={`inline-block rounded border px-2 py-0.5 text-[10px] font-bold tracking-[0.15em] uppercase ${RARITY_STYLES[item.rarity]}`}>
              {item.rarity}
            </span>
            <h4 className="mt-2 truncate font-display text-base font-bold">{item.name}</h4>
            <p className="text-xs text-zinc-500">{item.category}</p>
            <div className="mt-2.5 flex items-center justify-between gap-2">
              <p className="flex items-center gap-1 font-display text-sm font-bold text-pulse">
                <Sparkles className="size-3.5" />
                {item.price}
              </p>
              <button className="cursor-pointer rounded-md border border-white/10 px-3 py-1.5 font-display text-[10px] font-semibold tracking-[0.2em] text-zinc-300 uppercase transition-colors hover:border-pulse/50 hover:text-pulse">
                Add
              </button>
            </div>
          </div>
        </article>
      </TiltCard>
    </Reveal>
  )
}

export function Store() {
  return (
    <section id="store" className="relative scroll-mt-20 py-24 sm:py-32">
      <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,black,transparent)]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Store & rewards"
          title="Gear worth the grind"
          highlight="grind"
          sub="Seasonal drops, mythic skins, and the Blackout battle pass — earn it or own it."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal delay={0.05} className="h-full">
            <BattlePassCard />
          </Reveal>
          <div className="flex flex-col gap-5">
            {STORE_ITEMS.map((item, i) => (
              <ItemCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

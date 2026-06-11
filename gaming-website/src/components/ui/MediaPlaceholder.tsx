import { Clapperboard, ImageIcon } from 'lucide-react'

type MediaPlaceholderProps = {
  /** Asset slot ID — matches an entry + prompt in ASSETS.md */
  slot: string
  kind?: 'video' | 'image'
  label?: string
  className?: string
  /** Accent tint for the placeholder gradient */
  accent?: 'pulse' | 'arc' | 'ember'
}

const ACCENT_GRADIENTS: Record<string, string> = {
  pulse: 'from-cyan-950/80 via-abyss to-void',
  arc: 'from-violet-950/80 via-abyss to-void',
  ember: 'from-amber-950/60 via-abyss to-void',
}

/**
 * Visual placeholder for every media slot on the site.
 * Replace by swapping this component for a <video> / <img> pointing at the
 * generated asset — slot IDs map to prompts in ASSETS.md.
 */
export function MediaPlaceholder({ slot, kind = 'image', label, className = '', accent = 'pulse' }: MediaPlaceholderProps) {
  const Icon = kind === 'video' ? Clapperboard : ImageIcon
  return (
    <div
      className={`relative flex size-full items-center justify-center overflow-hidden bg-gradient-to-br ${ACCENT_GRADIENTS[accent]} ${className}`}
    >
      <div className="grid-lines absolute inset-0 opacity-60" />
      {/* slow scanline pass to make placeholders feel alive */}
      <div className="absolute inset-x-0 h-1/4 animate-scan bg-gradient-to-b from-transparent via-white/4 to-transparent" />
      <div className="relative flex flex-col items-center gap-2 px-4 text-center">
        <Icon className="size-6 text-zinc-600" strokeWidth={1.5} />
        <span className="font-display text-[10px] font-semibold tracking-[0.25em] text-zinc-600 uppercase">{slot}</span>
        {label && <span className="text-[11px] text-zinc-700">{label}</span>}
      </div>
    </div>
  )
}

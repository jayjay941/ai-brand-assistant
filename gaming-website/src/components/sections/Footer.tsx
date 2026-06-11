import { Gamepad2, MessageCircle, Tv, Video } from 'lucide-react'
import { BRAND } from '../../data/content'

const COLUMNS = [
  { title: 'Platform', links: ['Games', 'Esports', 'Store', 'Battle Pass'] },
  { title: 'Community', links: ['Squads', 'Tournaments', 'Leaderboards', 'Creators'] },
  { title: 'Support', links: ['Help Center', 'Server Status', 'Terms', 'Privacy'] },
]

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-void">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <a href="#" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-lg bg-pulse/10 ring-1 ring-pulse/40">
                <Gamepad2 className="size-5 text-pulse" strokeWidth={1.8} />
              </span>
              <span className="font-display text-lg font-bold tracking-[0.18em]">
                {BRAND.name}
                <span className="text-pulse">{BRAND.suffix}</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500">{BRAND.tagline}</p>
            <div className="mt-6 flex gap-3">
              {[Tv, Video, MessageCircle].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex size-9 items-center justify-center rounded-lg border border-white/10 text-zinc-400 transition-colors hover:border-pulse/40 hover:text-pulse"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-xs font-bold tracking-[0.25em] text-zinc-300 uppercase">{col.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-zinc-500 transition-colors hover:text-pulse">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-7 sm:flex-row">
          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} {BRAND.name} {BRAND.suffix}. All rights reserved.
          </p>
          <p className="font-display text-[10px] tracking-[0.3em] text-zinc-700 uppercase">Play in the dark</p>
        </div>
      </div>
    </footer>
  )
}

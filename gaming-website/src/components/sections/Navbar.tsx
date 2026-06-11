import { AnimatePresence, motion, useScroll } from 'framer-motion'
import { Gamepad2, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { BRAND } from '../../data/content'
import { Button } from '../ui/Button'

const LINKS = [
  { label: 'Games', href: '#games' },
  { label: 'Trailer', href: '#trailer' },
  { label: 'Esports', href: '#esports' },
  { label: 'Store', href: '#store' },
]

export function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => scrollY.on('change', (v) => setScrolled(v > 24)), [scrollY])

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98], delay: 0.2 }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-[0_8px_32px_-12px_rgba(0,0,0,0.8)]' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex size-9 items-center justify-center rounded-lg bg-pulse/10 ring-1 ring-pulse/40">
            <Gamepad2 className="size-5 text-pulse" strokeWidth={1.8} />
          </span>
          <span className="font-display text-lg font-bold tracking-[0.18em]">
            {BRAND.name}
            <span className="text-pulse">{BRAND.suffix}</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="group relative font-display text-xs font-semibold tracking-[0.2em] text-zinc-400 uppercase transition-colors hover:text-white"
              >
                {link.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-pulse transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button className="!px-5 !py-2.5">Play Now</Button>
        </div>

        <button
          className="flex size-10 items-center justify-center rounded-lg text-zinc-300 md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="glass overflow-hidden md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-3 font-display text-sm font-semibold tracking-[0.2em] text-zinc-300 uppercase hover:bg-white/5 hover:text-pulse"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="px-3 pt-3 pb-2">
                <Button className="w-full">Play Now</Button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

import { motion } from 'framer-motion'
import type { ReactNode } from 'react'

type ButtonProps = {
  children: ReactNode
  variant?: 'primary' | 'ghost'
  className?: string
  onClick?: () => void
}

export function Button({ children, variant = 'primary', className = '', onClick }: ButtonProps) {
  const base =
    'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg px-7 py-3.5 font-display text-sm font-semibold tracking-wide uppercase transition-colors duration-300 cursor-pointer'

  const styles =
    variant === 'primary'
      ? 'bg-pulse text-void hover:bg-cyan-300 shadow-[0_0_28px_-6px_var(--color-pulse)]'
      : 'glass text-zinc-100 hover:border-pulse/40 hover:text-pulse'

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
      className={`${base} ${styles} ${className}`}
      onClick={onClick}
    >
      {/* sheen sweep on hover */}
      <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full" />
      {children}
    </motion.button>
  )
}

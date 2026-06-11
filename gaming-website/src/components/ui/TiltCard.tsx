import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import type { ReactNode, PointerEvent } from 'react'

type TiltCardProps = {
  children: ReactNode
  className?: string
  /** Max tilt in degrees */
  intensity?: number
}

/** Pointer-tracking 3D tilt with a glow spot that follows the cursor. */
export function TiltCard({ children, className = '', intensity = 7 }: TiltCardProps) {
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)

  const rotateX = useSpring(useTransform(py, [0, 1], [intensity, -intensity]), { stiffness: 180, damping: 20 })
  const rotateY = useSpring(useTransform(px, [0, 1], [-intensity, intensity]), { stiffness: 180, damping: 20 })
  const glowX = useTransform(px, (v) => `${v * 100}%`)
  const glowY = useTransform(py, (v) => `${v * 100}%`)

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - rect.left) / rect.width)
    py.set((e.clientY - rect.top) / rect.height)
  }

  function onPointerLeave() {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 900 }}
      className={`group relative ${className}`}
    >
      {/* cursor-tracking glow */}
      <motion.div
        aria-hidden
        style={{ left: glowX, top: glowY }}
        className="pointer-events-none absolute z-10 size-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-pulse/15 blur-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      {children}
    </motion.div>
  )
}

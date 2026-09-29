import type { Variants } from 'framer-motion'

/** Smooth, cinematic ease-out curve. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const viewportOnce = { once: true, margin: '-12% 0px' } as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } },
}

export const stagger = (delay = 0.1, start = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: delay, delayChildren: start } },
})

export const lineReveal: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.9, ease: EASE } },
}

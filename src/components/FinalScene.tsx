import { lazy, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import SceneCanvas from './SceneCanvas'
import { site } from '../config/site'

const FinalCore = lazy(() => import('./3d/FinalCore'))

const fade = (p: MotionValue<number>, a: number, b: number) => useTransform(p, [a, b], [0, 1])

/**
 * Closing scene. The learning core from the hero returns and brightens
 * as the visitor scrolls, then the closing lines appear one by one.
 */
export default function FinalScene() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ['start start', 'end end'] })

  const brightnessScroll = useTransform(p, [0, 0.6], [0.05, 1])
  const brightnessStatic = useMotionValue(1)
  const brightness = reduce ? brightnessStatic : brightnessScroll

  const nameO = fade(p, 0.25, 0.4)
  const l1 = fade(p, 0.45, 0.55)
  const l2 = fade(p, 0.55, 0.65)
  const l3 = fade(p, 0.65, 0.75)
  const roleO = fade(p, 0.8, 0.9)
  const outro = useTransform(p, [0.92, 1], [1, 0.25])

  const o = (v: MotionValue<number>) => (reduce ? 1 : v)

  return (
    <section ref={ref} aria-label="Closing" className={`relative ${reduce ? 'min-h-screen' : 'h-[210vh]'}`}>
      <div className="sticky top-0 h-screen overflow-hidden">
        <SceneCanvas
          className="absolute inset-0"
          label="The glowing digital learning core returns and slowly brightens."
          caption="Learn. Build. Grow."
          cameraPosition={[0, 0, 8]}
          fov={45}
        >
          {(env) => <FinalCore {...env} brightness={brightness} />}
        </SceneCanvas>

        <motion.div style={{ opacity: reduce ? 1 : outro }} className="pointer-events-none absolute inset-x-0 bottom-[7vh] px-6 text-center">
          <motion.p style={{ opacity: o(nameO) }} className="font-display text-lg tracking-[0.3em] text-white sm:text-2xl">
            TALACHUTLA HASINI
          </motion.p>
          <p className="display mt-4 text-[clamp(2.6rem,9vw,7rem)]">
            <motion.span style={{ opacity: o(l1) }} className="inline-block">LEARN.</motion.span>{' '}
            <motion.span style={{ opacity: o(l2) }} className="inline-block">BUILD.</motion.span>{' '}
            <motion.span style={{ opacity: o(l3) }} className="inline-block bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">GROW.</motion.span>
          </p>
          <motion.p style={{ opacity: o(roleO) }} className="mt-4 text-sm text-zinc-400">{site.role}</motion.p>
        </motion.div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-ink-950" />
      </div>
    </section>
  )
}

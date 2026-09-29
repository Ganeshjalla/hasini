import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { useState } from 'react'

const STAGES = ['Particle', 'Circuit', 'Code', 'Network', 'Computer', 'Knowledge', 'Career'] as const

/**
 * Scroll-driven transformation tracker (desktop only):
 * Particle → Circuit → Code → Network → Computer → Knowledge → Career.
 */
export default function JourneyRail() {
  const { scrollYProgress } = useScroll()
  const [stage, setStage] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStage(Math.min(STAGES.length - 1, Math.floor(v * STAGES.length))))

  return (
    <aside aria-label="Scroll journey" className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:block">
      <div className="relative flex flex-col items-end gap-5">
        <div className="absolute bottom-1 right-[3px] top-1 w-px bg-white/10" />
        <motion.div style={{ scaleY: scrollYProgress, transformOrigin: 'top' }} className="absolute bottom-1 right-[3px] top-1 w-px bg-gradient-to-b from-cyan to-violet" />
        {STAGES.map((s, i) => (
          <div key={s} className="relative flex items-center gap-3">
            <span className={`font-display text-[10px] uppercase tracking-[0.25em] transition-all duration-500 ${i === stage ? 'translate-x-0 text-white opacity-100' : 'translate-x-2 text-zinc-500 opacity-0'}`}>
              {s}
            </span>
            <span className={`h-[7px] w-[7px] rounded-full transition-all duration-500 ${i <= stage ? 'bg-cyan shadow-[0_0_10px_2px_rgba(34,211,238,0.6)]' : 'bg-zinc-700'}`} />
          </div>
        ))}
      </div>
    </aside>
  )
}

import { motion } from 'framer-motion'
import { useEffect } from 'react'

const FACES = ['rotateY(0deg)', 'rotateY(90deg)', 'rotateY(180deg)', 'rotateY(270deg)', 'rotateX(90deg)', 'rotateX(-90deg)']

/**
 * ~2.5s cinematic opening: particle → expanding glow → orbiting particles → core → title.
 * Never blocks the site: it auto-dismisses and has a Skip button.
 */
export default function Intro({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 2500)
    return () => window.clearTimeout(t)
  }, [onDone])

  return (
    <motion.div
      className="fixed inset-0 z-[300] grid place-items-center bg-ink-950"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.45 } }}
    >
      <button
        type="button"
        onClick={onDone}
        className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium tracking-wide text-zinc-200 backdrop-blur transition hover:border-cyan/50 hover:bg-white/10"
      >
        Skip Intro
      </button>

      <div className="relative flex flex-col items-center">
        {/* particle + expanding glow */}
        <div className="relative grid h-56 w-56 place-items-center">
          <motion.span
            className="absolute h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_18px_6px_rgba(255,255,255,0.7)]"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
          />
          <motion.span
            className="absolute h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.35),rgba(34,211,238,0.12)_45%,transparent_70%)]"
            initial={{ opacity: 0, scale: 0.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* orbiting particles */}
          {Array.from({ length: 8 }, (_, i) => (
            <motion.span
              key={i}
              className="absolute left-1/2 top-1/2 h-0 w-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, rotate: 360 }}
              transition={{
                opacity: { delay: 0.7, duration: 0.4 },
                rotate: { duration: 3 + i * 0.5, repeat: Infinity, ease: 'linear' },
              }}
            >
              <span
                className="absolute rounded-full bg-cyan/80"
                style={{ left: 50 + (i % 4) * 18, top: 0, width: 2 + (i % 3), height: 2 + (i % 3) }}
              />
            </motion.span>
          ))}

          {/* wireframe core */}
          <motion.div
            className="absolute h-16 w-16 [perspective:600px]"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative h-full w-full animate-spin3d [transform-style:preserve-3d]">
              {FACES.map((f) => (
                <span key={f} className="absolute inset-0 border border-cyan/60 bg-cyan/[0.05]" style={{ transform: `${f} translateZ(32px)` }} />
              ))}
            </div>
          </motion.div>
        </div>

        <motion.h1
          className="mt-4 text-center font-display text-3xl font-bold tracking-[0.12em] text-white sm:text-5xl"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.6 }}
        >
          TALACHUTLA HASINI
        </motion.h1>
        <motion.p
          className="mt-3 px-4 text-center font-display text-[11px] tracking-[0.3em] text-zinc-400 sm:text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 0.5 }}
        >
          COMPUTER SCIENCE ENGINEERING STUDENT
        </motion.p>
        <motion.p
          className="mt-4 text-center font-display text-xs tracking-[0.4em] text-cyan/90"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.75, duration: 0.5 }}
        >
          LEARNING • BUILDING • EXPLORING
        </motion.p>
      </div>
    </motion.div>
  )
}

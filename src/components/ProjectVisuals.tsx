import { motion, useReducedMotion } from 'framer-motion'
import { BarChart3, Database, HeartPulse, Link2, Lock } from 'lucide-react'

/** 3D-floating browser window with animated packets: URL → Request → Content → Reader. */
export function UrlReaderVisual() {
  const reduce = useReducedMotion()
  const steps = ['URL', 'Request', 'Content', 'Reader']
  return (
    <div className="absolute inset-0 grid place-items-center [transform-style:preserve-3d]" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(34,211,238,0.14),transparent_65%)]" />
      <motion.div
        animate={reduce ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="relative w-[82%] [transform-style:preserve-3d]"
        style={{ transform: 'translateZ(40px) rotateX(6deg)' }}
      >
        <div className="glass overflow-hidden rounded-xl">
          <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
            <span className="flex gap-1">
              <i className="h-2 w-2 rounded-full bg-blush/70" />
              <i className="h-2 w-2 rounded-full bg-violet/70" />
              <i className="h-2 w-2 rounded-full bg-cyan/70" />
            </span>
            <span className="flex flex-1 items-center gap-1.5 rounded-md bg-black/40 px-2 py-1 font-mono text-[10px] text-zinc-400">
              <Link2 size={10} /> https://example.com
            </span>
          </div>
          <div className="space-y-2 p-4">
            <i className="block h-2 w-2/3 rounded bg-white/15" />
            <i className="block h-2 w-full rounded bg-white/10" />
            <i className="block h-2 w-5/6 rounded bg-white/10" />
            <i className="block h-2 w-1/2 rounded bg-cyan/30" />
          </div>
        </div>
      </motion.div>

      {/* packet path */}
      <div className="absolute bottom-6 left-[9%] right-[9%]" style={{ transform: 'translateZ(20px)' }}>
        <div className="relative flex items-center justify-between">
          <span className="absolute left-2 right-2 top-1/2 h-px bg-white/15" />
          {!reduce && (
            <motion.span
              className="absolute top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_10px_3px_rgba(34,211,238,0.7)]"
              animate={{ left: ['2%', '96%'] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
            />
          )}
          {steps.map((s) => (
            <span key={s} className="relative rounded-full border border-white/15 bg-ink-900 px-2.5 py-1 text-[10px] text-zinc-300">{s}</span>
          ))}
        </div>
      </div>
    </div>
  )
}

/** Calm, non-medical conceptual interface with data points, indicators, secure storage and analytics. */
export function MentalHealthVisual() {
  const reduce = useReducedMotion()
  return (
    <div className="absolute inset-0 grid place-items-center [transform-style:preserve-3d]" aria-hidden="true">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.18),rgba(244,114,182,0.05)_45%,transparent_70%)]" />
      <div className="relative h-44 w-44" style={{ transform: 'translateZ(30px)' }}>
        <div className={`absolute inset-0 rounded-full bg-gradient-to-br from-violet/40 via-electric/20 to-blush/20 blur-md ${reduce ? '' : 'animate-breathe'}`} />
        <div className="glass absolute inset-4 grid place-items-center rounded-full">
          <HeartPulse size={34} className="text-blush/90" strokeWidth={1.4} />
        </div>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-cyan/80"
            style={{ left: `${50 + 58 * Math.cos((i / 6) * Math.PI * 2)}%`, top: `${50 + 58 * Math.sin((i / 6) * Math.PI * 2)}%` }}
          />
        ))}
      </div>

      <div className="glass absolute left-[7%] top-[14%] flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] text-zinc-300" style={{ transform: 'translateZ(60px)' }}>
        <Lock size={11} className="text-cyan" /> Secure data
      </div>
      <div className="glass absolute right-[7%] top-[20%] flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[10px] text-zinc-300" style={{ transform: 'translateZ(50px)' }}>
        <Database size={11} className="text-violet" /> Records
      </div>
      <div className="glass absolute bottom-[12%] right-[10%] flex items-end gap-1 rounded-lg px-2.5 py-2" style={{ transform: 'translateZ(70px)' }}>
        <BarChart3 size={11} className="mr-1 text-blush" />
        {[10, 16, 12, 20, 14].map((h, i) => (
          <i key={i} className="w-1.5 rounded-sm bg-gradient-to-t from-violet/60 to-cyan/70" style={{ height: h }} />
        ))}
      </div>
      <p className="absolute bottom-3 left-4 text-[10px] tracking-wide text-zinc-500">Conceptual visual</p>
    </div>
  )
}

import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useCapabilities } from '../hooks/useCapabilities'

type Mode = 'default' | 'button' | 'link' | '3d'

/** Subtle ring + dot. The native cursor stays visible, so nothing is hidden or blocked. */
export default function Cursor() {
  const { finePointer, reducedMotion, mobile } = useCapabilities()
  const enabled = finePointer && !reducedMotion && !mobile
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 380, damping: 32, mass: 0.4 })
  const ry = useSpring(y, { stiffness: 380, damping: 32, mass: 0.4 })
  const [mode, setMode] = useState<Mode>('default')
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      setVisible(true)
      const t = e.target as Element | null
      if (t?.closest?.('[data-cursor="3d"]')) setMode('3d')
      else if (t?.closest?.('button,[role="button"],input,textarea,select,summary')) setMode('button')
      else if (t?.closest?.('a')) setMode('link')
      else setMode('default')
    }
    const leave = () => setVisible(false)
    window.addEventListener('pointermove', move, { passive: true })
    document.documentElement.addEventListener('mouseleave', leave)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('mouseleave', leave)
    }
  }, [enabled, x, y])

  if (!enabled) return null

  const scale = mode === 'button' ? 1.8 : mode === '3d' ? 1.45 : mode === 'link' ? 1.25 : 1

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[200]" style={{ opacity: visible ? 1 : 0, transition: 'opacity .3s' }}>
      <motion.div style={{ x: rx, y: ry }} className="absolute left-0 top-0">
        <motion.div
          animate={{ scale }}
          transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          className={`-ml-4 -mt-4 h-8 w-8 rounded-full border backdrop-blur-[1px] ${
            mode === '3d'
              ? 'border-dashed border-cyan/70 bg-cyan/5'
              : mode === 'link'
                ? 'border-cyan/60 bg-white/5 shadow-[0_0_14px_rgba(34,211,238,0.5)]'
                : 'border-white/35 bg-white/[0.06]'
          }`}
        />
      </motion.div>
      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <div className="-ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-white" />
      </motion.div>
    </div>
  )
}

import { useEffect, useRef } from 'react'
import { useCapabilities } from '../hooks/useCapabilities'

/** Very light 2D particle field (desktop, motion-allowed only). */
function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    let raf = 0
    let w = 0
    let h = 0
    const dots = Array.from({ length: 42 }, (_, i) => ({
      x: ((i * 97) % 100) / 100,
      y: ((i * 53) % 100) / 100,
      r: 0.6 + ((i * 7) % 10) / 10,
      vx: (((i * 13) % 10) - 5) / 30000,
      vy: (((i * 17) % 10) - 5) / 30000,
    }))
    const resize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    const tick = () => {
      ctx.clearRect(0, 0, w, h)
      for (const d of dots) {
        d.x = (d.x + d.vx + 1) % 1
        d.y = (d.y + d.vy + 1) % 1
        ctx.beginPath()
        ctx.arc(d.x * w, d.y * h, d.r, 0, Math.PI * 2)
        ctx.fillStyle = 'rgba(180, 190, 255, 0.35)'
        ctx.fill()
      }
      raf = requestAnimationFrame(tick)
    }
    const onVis = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) raf = requestAnimationFrame(tick)
    }
    resize()
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 h-full w-full opacity-40" />
}

/** Persistent cinematic backdrop. Every layer is very low opacity to protect readability. */
export default function Background() {
  const { mobile, reducedMotion } = useCapabilities()
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(139,92,246,0.10),transparent_55%),radial-gradient(ellipse_at_85%_35%,rgba(34,211,238,0.06),transparent_50%),linear-gradient(180deg,#0A0A0A,#050505_40%,#0A0A0A)]" />
      <div className="bg-grid absolute inset-0" />
      <div className="bg-circuit absolute inset-0" />
      {/* soft light rays */}
      <div className="absolute -top-1/3 left-[8%] h-[140%] w-40 rotate-[18deg] bg-gradient-to-b from-violet/10 via-transparent to-transparent blur-3xl" />
      <div className="absolute -top-1/3 left-[62%] h-[140%] w-32 rotate-[-14deg] bg-gradient-to-b from-cyan/[0.07] via-transparent to-transparent blur-3xl" />
      {!mobile && !reducedMotion && <ParticleField />}
      <div className="bg-noise absolute inset-0" />
    </div>
  )
}

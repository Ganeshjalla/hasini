import { useCapabilities } from '../../hooks/useCapabilities'

/**
 * Lightweight, pure-CSS stand-in for the 3D scenes.
 * Shown while a scene loads, on low-end devices, and when WebGL is unavailable.
 */
export function Fallback2D({ caption = 'Digital learning core' }: { caption?: string }) {
  const { reducedMotion } = useCapabilities()
  const spin = reducedMotion ? '' : 'animate-spin3d'
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden">
      <div className="absolute h-2/3 w-2/3 rounded-full bg-[radial-gradient(circle,rgba(139,92,246,0.28),rgba(34,211,238,0.08)_45%,transparent_70%)] blur-xl" />
      <div className="relative h-40 w-40 [perspective:800px]">
        <div className={`relative h-full w-full [transform-style:preserve-3d] ${spin}`} style={{ transform: 'rotateX(-22deg) rotateY(30deg)' }}>
          {[
            'rotateY(0deg)',
            'rotateY(90deg)',
            'rotateY(180deg)',
            'rotateY(270deg)',
            'rotateX(90deg)',
            'rotateX(-90deg)',
          ].map((t) => (
            <span
              key={t}
              className="absolute inset-0 border border-cyan/40 bg-cyan/[0.04]"
              style={{ transform: `${t} translateZ(80px)` }}
            />
          ))}
          <span className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan shadow-[0_0_30px_10px_rgba(34,211,238,0.45)]" />
        </div>
      </div>
      <p className="absolute bottom-4 left-0 right-0 text-center font-display text-xs uppercase tracking-[0.3em] text-zinc-500">
        {caption}
      </p>
    </div>
  )
}

import { lazy, Suspense, useRef, type ReactNode } from 'react'
import { useCapabilities } from '../hooks/useCapabilities'
import { useInView } from '../hooks/useInView'
import { ErrorBoundary } from './ui/ErrorBoundary'
import { Fallback2D } from './ui/Fallback2D'

// The whole three.js / R3F stack lives behind this lazy import.
const CanvasHost = lazy(() => import('./3d/CanvasHost'))

/** Environment info handed to scenes (React context does not cross the R3F boundary). */
export interface SceneEnv {
  mobile: boolean
  still: boolean
}

interface Props {
  children: (env: SceneEnv) => ReactNode
  label: string
  caption?: string
  className?: string
  cameraPosition?: [number, number, number]
  fov?: number
}

export default function SceneCanvas({
  children,
  label,
  caption,
  className = '',
  cameraPosition = [0, 0, 8],
  fov = 45,
}: Props) {
  const caps = useCapabilities()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, '150px')
  const fallback = <Fallback2D caption={caption} />

  // No WebGL, or a low-end device → static 2D fallback (never a broken canvas).
  if (!caps.webgl || caps.lowEnd) {
    return (
      <div className={className} role="img" aria-label={label}>
        {fallback}
      </div>
    )
  }

  const env: SceneEnv = { mobile: caps.mobile, still: caps.reducedMotion }

  return (
    <div ref={ref} className={className} data-cursor="3d" role="img" aria-label={label}>
      <ErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <CanvasHost
            active={inView}
            still={env.still}
            mobile={env.mobile}
            cameraPosition={cameraPosition}
            fov={fov}
          >
            {children(env)}
          </CanvasHost>
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

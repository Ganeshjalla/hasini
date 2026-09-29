import { Suspense, type ReactNode } from 'react'
import { Canvas } from '@react-three/fiber'

interface Props {
  children: ReactNode
  active: boolean
  still: boolean
  mobile: boolean
  cameraPosition: [number, number, number]
  fov: number
}

/**
 * Performance-tuned canvas:
 *  - DPR capped (lower on mobile)
 *  - renders only while on screen; renders on demand when motion is reduced
 *  - touch-action: pan-y so the page still scrolls on phones
 */
export default function CanvasHost({ children, active, still, mobile, cameraPosition, fov }: Props) {
  return (
    <Canvas
      dpr={[1, mobile ? 1.25 : 1.75]}
      frameloop={active && !still ? 'always' : 'demand'}
      camera={{ position: cameraPosition, fov }}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      style={{ touchAction: 'pan-y' }}
    >
      <Suspense fallback={null}>{children}</Suspense>
    </Canvas>
  )
}

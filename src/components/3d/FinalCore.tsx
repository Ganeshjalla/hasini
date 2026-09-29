import type { MotionValue } from 'framer-motion'
import ComputerCore from './ComputerCore'
import FloatingParticles from './FloatingParticles'
import type { SceneEnv } from '../SceneCanvas'

/** The hero's learning core returns at the end and brightens as the visitor scrolls. */
export default function FinalCore({ mobile, still, brightness }: SceneEnv & { brightness?: MotionValue<number> }) {
  return (
    <group position={[0, mobile ? 1.5 : 1.1, 0]}>
      <ComputerCore still={still} mobile={mobile} brightness={brightness} scale={mobile ? 0.8 : 1} />
      <FloatingParticles count={mobile ? 60 : 130} radius={4.2} still={still} color="#c4b5fd" />
    </group>
  )
}

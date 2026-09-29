import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { AdditiveBlending, type Group } from 'three'

interface Props {
  count?: number
  radius?: number
  still?: boolean
  color?: string
}

/** Small deterministic PRNG so particle layouts never re-randomise on re-render. */
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const LAYERS = [
  { size: 0.025, speed: 0.05, share: 0.55 },
  { size: 0.045, speed: -0.035, share: 0.3 },
  { size: 0.08, speed: 0.022, share: 0.15 },
]

/** Three particle layers of different sizes orbiting the centre at different speeds. */
export default function FloatingParticles({ count = 160, radius = 4.2, still = false, color = '#a5b4fc' }: Props) {
  const groups = useRef<Array<Group | null>>([])

  const layers = useMemo(() => {
    const rand = mulberry32(42)
    return LAYERS.map((l) => {
      const n = Math.max(6, Math.round(count * l.share))
      const arr = new Float32Array(n * 3)
      for (let i = 0; i < n; i++) {
        const r = radius * (0.45 + rand() * 0.75)
        const theta = rand() * Math.PI * 2
        const phi = Math.acos(2 * rand() - 1)
        arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
        arr[i * 3 + 1] = r * Math.cos(phi) * 0.7
        arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta)
      }
      return { ...l, arr, n }
    })
  }, [count, radius])

  useFrame((_, delta) => {
    if (still) return
    layers.forEach((l, i) => {
      const g = groups.current[i]
      if (g) g.rotation.y += delta * l.speed * 2
    })
  })

  return (
    <>
      {layers.map((l, i) => (
        <group key={i} ref={(el) => (groups.current[i] = el)}>
          <points>
            <bufferGeometry>
              <bufferAttribute attach="attributes-position" args={[l.arr, 3]} />
            </bufferGeometry>
            <pointsMaterial
              size={l.size}
              color={i === 2 ? '#22d3ee' : color}
              transparent
              opacity={i === 0 ? 0.55 : 0.8}
              depthWrite={false}
              blending={AdditiveBlending}
              sizeAttenuation
            />
          </points>
        </group>
      ))}
    </>
  )
}

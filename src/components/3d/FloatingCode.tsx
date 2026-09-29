import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Html } from '@react-three/drei'
import type { Group } from 'three'

const SYMBOLS = ['{ }', '</>', '01', '1010', '∑', 'π', 'λ', '=>', '[ ]', '&&', '0x1F', '∞']

interface Props {
  count?: number
  radius?: number
  still?: boolean
}

/** Code symbols, binary and maths floating inside the core. */
export default function FloatingCode({ count = 10, radius = 1.5, still = false }: Props) {
  const ref = useRef<Group>(null)

  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count)
        const theta = Math.PI * (1 + Math.sqrt(5)) * i
        const r = radius * (0.72 + (((i * 37) % 10) / 10) * 0.28)
        return {
          symbol: SYMBOLS[i % SYMBOLS.length],
          position: [
            r * Math.sin(phi) * Math.cos(theta),
            r * Math.cos(phi),
            r * Math.sin(phi) * Math.sin(theta),
          ] as [number, number, number],
        }
      }),
    [count, radius],
  )

  useFrame((_, delta) => {
    if (ref.current && !still) ref.current.rotation.y -= delta * 0.12
  })

  return (
    <group ref={ref}>
      {items.map((item, i) => (
        <Float key={i} position={item.position} speed={still ? 0 : 1.2} floatIntensity={0.5} rotationIntensity={0}>
          <Html center distanceFactor={10} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
            <span className="select-none whitespace-nowrap font-mono text-[11px] text-cyan-200/70">{item.symbol}</span>
          </Html>
        </Float>
      ))}
    </group>
  )
}

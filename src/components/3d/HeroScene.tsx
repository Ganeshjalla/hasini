import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import type { Group } from 'three'
import ComputerCore from './ComputerCore'
import FloatingParticles from './FloatingParticles'
import { orbitTech } from '../../data/skills'
import type { SceneEnv } from '../SceneCanvas'

const COLORS = ['#22d3ee', '#8b5cf6', '#3b82f6', '#f472b6']

function TechNode({ label, desc, position, color }: { label: string; desc: string; position: [number, number, number]; color: string }) {
  const [hot, setHot] = useState(false)
  return (
    <group position={position}>
      <mesh
        scale={hot ? 1.6 : 1}
        onPointerOver={(e) => {
          e.stopPropagation()
          setHot(true)
        }}
        onPointerOut={() => setHot(false)}
        onClick={(e) => {
          e.stopPropagation()
          setHot((v) => !v)
        }}
      >
        <octahedronGeometry args={[0.2, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={hot ? 1.6 : 0.7} />
      </mesh>
      <Html center position={[0, 0.42, 0]} distanceFactor={9} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
        <div className="select-none whitespace-nowrap rounded-full border border-white/15 bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
          {label}
        </div>
      </Html>
      {hot && (
        <Html center position={[0, -0.5, 0]} distanceFactor={9} zIndexRange={[6, 0]} style={{ pointerEvents: 'none' }}>
          <div className="select-none whitespace-nowrap rounded-md border border-cyan/30 bg-ink-900/90 px-2.5 py-1 text-[11px] text-cyan-100">
            {desc}
          </div>
        </Html>
      )}
    </group>
  )
}

function OrbitNodes({ still, mobile }: SceneEnv) {
  const ref = useRef<Group>(null)
  useFrame((_, delta) => {
    if (ref.current && !still) ref.current.rotation.y += delta * 0.1
  })
  const list = mobile ? orbitTech.slice(0, 8) : orbitTech
  return (
    <group ref={ref} rotation={[0.25, 0, 0.08]}>
      {list.map((t, i) => {
        const a = (i / list.length) * Math.PI * 2
        const r = 3.2 + (i % 2) * 0.45
        return (
          <TechNode
            key={t.label}
            label={t.label}
            desc={t.desc}
            color={COLORS[i % COLORS.length]}
            position={[Math.cos(a) * r, Math.sin(a * 2) * 0.55, Math.sin(a) * r]}
          />
        )
      })}
    </group>
  )
}

export default function HeroScene({ mobile, still }: SceneEnv) {
  const rig = useRef<Group>(null)

  // Gentle cursor parallax.
  useFrame((state, delta) => {
    if (!rig.current || still) return
    const k = Math.min(1, delta * 2)
    rig.current.rotation.y += (state.pointer.x * 0.35 - rig.current.rotation.y) * k
    rig.current.rotation.x += (-state.pointer.y * 0.2 - rig.current.rotation.x) * k
  })

  return (
    <group ref={rig}>
      <ComputerCore still={still} mobile={mobile} />
      <OrbitNodes still={still} mobile={mobile} />
      <FloatingParticles count={mobile ? 70 : 170} radius={4.6} still={still} />
    </group>
  )
}

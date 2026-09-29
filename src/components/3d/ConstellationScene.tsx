import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, Line, OrbitControls } from '@react-three/drei'
import type { Group, Mesh } from 'three'
import type { Skill } from '../../data/skills'
import type { SceneEnv } from '../SceneCanvas'

interface Props extends SceneEnv {
  nodes: Skill[]
  hovered: string | null
  selected: string | null
  onHover: (id: string | null) => void
  onSelect: (id: string | null) => void
}

type V3 = [number, number, number]

function fibonacciSphere(n: number, radius: number): V3[] {
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / n
    const r = Math.sqrt(1 - y * y)
    const theta = Math.PI * (1 + Math.sqrt(5)) * i
    return [Math.cos(theta) * r * radius, y * radius * 0.8, Math.sin(theta) * r * radius] as V3
  })
}

function Star({
  skill, position, active, still, onHover, onSelect,
}: {
  skill: Skill
  position: V3
  active: boolean
  still: boolean
  onHover: (id: string | null) => void
  onSelect: (id: string | null) => void
}) {
  const mesh = useRef<Mesh>(null)

  useFrame((_, delta) => {
    if (!mesh.current || still) return
    const target = active ? 1.9 : 1
    const s = mesh.current.scale.x
    mesh.current.scale.setScalar(s + (target - s) * Math.min(1, delta * 10))
  })

  return (
    <group position={position}>
      <mesh
        ref={mesh}
        {...(still ? { scale: active ? 1.9 : 1 } : {})}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHover(skill.id)
        }}
        onPointerOut={() => onHover(null)}
        onClick={(e) => {
          e.stopPropagation()
          onSelect(skill.id)
        }}
      >
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial
          color={active ? '#22d3ee' : '#8b5cf6'}
          emissive={active ? '#22d3ee' : '#6d5bd0'}
          emissiveIntensity={active ? 1.4 : 0.6}
        />
      </mesh>
      <Html center position={[0, 0.5, 0]} distanceFactor={9} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
        <div className="select-none whitespace-nowrap rounded-full border border-white/15 bg-black/60 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
          {skill.name}
        </div>
      </Html>
      {active && (
        <Html center position={[0, -0.65, 0]} distanceFactor={9} zIndexRange={[6, 0]} style={{ pointerEvents: 'none' }}>
          <div className="w-44 select-none rounded-md border border-cyan/30 bg-ink-900/95 px-2.5 py-1.5 text-center text-[10px] leading-snug text-cyan-100">
            {skill.description}
          </div>
        </Html>
      )}
    </group>
  )
}

export default function ConstellationScene({ nodes, hovered, selected, onHover, onSelect, mobile, still }: Props) {
  const positions = useMemo(() => fibonacciSphere(nodes.length, 3.1), [nodes.length])
  const rig = useRef<Group>(null)

  // Mobile has no OrbitControls (so touch scrolling works): rotate the group gently instead.
  useFrame((_, delta) => {
    if (mobile && !still && !hovered && rig.current) rig.current.rotation.y += delta * 0.12
  })

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[4, 4, 5]} intensity={40} color="#8b5cf6" />
      <pointLight position={[-4, -3, 4]} intensity={25} color="#22d3ee" />

      <group ref={rig}>
        {/* centre */}
        <mesh>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.9} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[0.85, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.2} />
        </mesh>
        <Html center position={[0, -1.15, 0]} distanceFactor={9} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
          <span className="select-none whitespace-nowrap font-display text-[11px] font-semibold tracking-[0.25em] text-white">
            COMPUTER SCIENCE
          </span>
        </Html>

        {nodes.map((n, i) => {
          const active = hovered === n.id || selected === n.id
          return (
            <group key={n.id}>
              <Line
                points={[[0, 0, 0], positions[i]]}
                color={active ? '#22d3ee' : '#6d5bd0'}
                lineWidth={active ? 1.8 : 0.7}
                transparent
                opacity={active ? 0.95 : 0.3}
              />
              <Star skill={n} position={positions[i]} active={active} still={still} onHover={onHover} onSelect={onSelect} />
            </group>
          )
        })}
      </group>

      {!mobile && !still && (
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={0.5}
          autoRotate={!hovered && !selected}
          autoRotateSpeed={0.6}
        />
      )}
    </>
  )
}

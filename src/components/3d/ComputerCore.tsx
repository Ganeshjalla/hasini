import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import { BackSide, Vector3, type Group, type MeshStandardMaterial, type PointLight } from 'three'
import type { MotionValue } from 'framer-motion'
import FloatingCode from './FloatingCode'
import { DatabaseModel, LaptopModel, LineSegmentsFromPairs } from './shapes'

interface Props {
  still?: boolean
  mobile?: boolean
  /** 0 → dim, 1 → fully lit. Used by the final scene to "wake up" the core on scroll. */
  brightness?: MotionValue<number>
  scale?: number
}

/**
 * The "Digital Learning Core": a transparent glowing shell containing a laptop,
 * a database, a small network graph, floating code and orbiting rings.
 */
export default function ComputerCore({ still = false, mobile = false, brightness, scale = 1 }: Props) {
  const spin = useRef<Group>(null)
  const coreMat = useRef<MeshStandardMaterial>(null)
  const light = useRef<PointLight>(null)

  const nodes = useMemo(
    () => [
      new Vector3(-0.5, 0.95, 0.1),
      new Vector3(0.1, 1.15, -0.3),
      new Vector3(0.6, 0.85, 0.2),
      new Vector3(0.0, 0.7, 0.5),
      new Vector3(-0.2, 1.3, 0.35),
    ],
    [],
  )
  const pairs = useMemo<Array<[Vector3, Vector3]>>(
    () => [
      [nodes[0], nodes[1]],
      [nodes[1], nodes[2]],
      [nodes[2], nodes[3]],
      [nodes[3], nodes[0]],
      [nodes[1], nodes[4]],
      [nodes[4], nodes[0]],
    ],
    [nodes],
  )

  useFrame((state, delta) => {
    if (spin.current && !still) {
      spin.current.rotation.y += delta * 0.18
    }
    const b = brightness ? brightness.get() : 0.8
    if (coreMat.current) coreMat.current.emissiveIntensity = 0.35 + b * 2.2
    if (light.current) light.current.intensity = 4 + b * 26
    if (spin.current && !still) spin.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.1
  })

  return (
    <group scale={scale}>
      <ambientLight intensity={0.35} />
      <pointLight ref={light} position={[0, 0, 0]} color="#22d3ee" distance={9} />
      <pointLight position={[4, 3, 4]} intensity={30} color="#8b5cf6" />
      <pointLight position={[-4, -2, 3]} intensity={18} color="#3b82f6" />

      <group ref={spin}>
        {/* glass shell + faint wireframe + soft halo */}
        <mesh>
          <icosahedronGeometry args={[1.9, 1]} />
          <meshPhysicalMaterial color="#8b5cf6" transparent opacity={0.09} roughness={0.15} depthWrite={false} />
        </mesh>
        <mesh>
          <icosahedronGeometry args={[1.92, 1]} />
          <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.16} />
        </mesh>
        <mesh scale={1.22}>
          <sphereGeometry args={[1.9, 24, 24]} />
          <meshBasicMaterial color="#6d5bf0" transparent opacity={0.045} side={BackSide} depthWrite={false} />
        </mesh>

        {/* glowing centre */}
        <mesh position={[0, 0.15, 0]}>
          <icosahedronGeometry args={[0.32, 1]} />
          <meshStandardMaterial ref={coreMat} color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.2} />
        </mesh>

        {/* laptop-like geometry, database cylinder, network nodes */}
        <group position={[-0.45, -0.85, 0.2]} rotation={[0, 0.5, 0]} scale={0.85}>
          <LaptopModel />
        </group>
        <group position={[0.85, -0.95, 0.0]} scale={0.8}>
          <DatabaseModel />
        </group>
        <group position={[0, -0.25, 0]}>
          <LineSegmentsFromPairs pairs={pairs} />
          {nodes.map((n, i) => (
            <mesh key={i} position={n}>
              <sphereGeometry args={[0.05, 10, 10]} />
              <meshBasicMaterial color={i % 2 ? '#f472b6' : '#22d3ee'} />
            </mesh>
          ))}
        </group>

        {/* orbiting rings */}
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[1.35, 0.008, 8, 96]} />
          <meshBasicMaterial color="#8b5cf6" transparent opacity={0.6} />
        </mesh>
        <mesh rotation={[Math.PI / 2, -0.5, 0.6]}>
          <torusGeometry args={[1.6, 0.006, 8, 96]} />
          <meshBasicMaterial color="#22d3ee" transparent opacity={0.4} />
        </mesh>

        {!mobile && (
          <Float speed={still ? 0 : 1} floatIntensity={0.3} rotationIntensity={0}>
            <FloatingCode count={9} radius={1.45} still={still} />
          </Float>
        )}
      </group>
    </group>
  )
}

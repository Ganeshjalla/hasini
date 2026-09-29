import { useMemo } from 'react'
import { Float, Html } from '@react-three/drei'
import { Vector3 } from 'three'
import { BooksModel, CapModel, CircuitBoardModel, LaptopModel, LineSegmentsFromPairs } from './shapes'
import FloatingCode from './FloatingCode'
import { learningPath } from '../../data/education'
import type { SceneEnv } from '../SceneCanvas'

/** Small floating study environment: books, laptop, cap, circuit board and the learning path. */
export default function EducationScene({ mobile, still }: SceneEnv) {
  const speed = still ? 0 : 1
  const path = useMemo(
    () => learningPath.map((_, i) => new Vector3(-2.4 + i * 1.6, -2.3 + Math.sin(i * 0.9) * 0.2 + i * 0.12, 0)),
    [],
  )
  const pairs = useMemo<Array<[Vector3, Vector3]>>(
    () => path.slice(0, -1).map((p, i) => [p, path[i + 1]]),
    [path],
  )

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[3, 4, 4]} intensity={45} color="#8b5cf6" />
      <pointLight position={[-4, -1, 3]} intensity={28} color="#22d3ee" />

      <Float speed={speed} floatIntensity={0.6} rotationIntensity={0.25}>
        <group position={[-1.9, 0.5, 0]} rotation={[0.3, 0.5, 0]}>
          <BooksModel />
        </group>
      </Float>
      <Float speed={speed * 1.2} floatIntensity={0.5} rotationIntensity={0.2}>
        <group position={[0.1, 0.1, 0.4]} rotation={[0.35, -0.35, 0]} scale={1.15}>
          <LaptopModel glow={0.7} />
        </group>
      </Float>
      <Float speed={speed * 0.9} floatIntensity={0.7} rotationIntensity={0.3}>
        <group position={[-0.5, 1.9, -0.3]} rotation={[0.2, 0.3, 0.1]}>
          <CapModel />
        </group>
      </Float>
      <Float speed={speed} floatIntensity={0.5} rotationIntensity={0.25}>
        <group position={[2.1, 0.55, -0.2]} rotation={[0.55, -0.4, 0.1]}>
          <CircuitBoardModel />
        </group>
      </Float>

      {!mobile && (
        <group position={[0, 0.5, -0.5]}>
          <FloatingCode count={8} radius={3} still={still} />
        </group>
      )}

      {/* Learning → Practice → Projects → Career */}
      <LineSegmentsFromPairs pairs={pairs} opacity={0.55} />
      {path.map((p, i) => (
        <group key={learningPath[i]} position={p}>
          <mesh>
            <sphereGeometry args={[0.09, 12, 12]} />
            <meshBasicMaterial color={i === path.length - 1 ? '#f472b6' : '#22d3ee'} />
          </mesh>
          <Html center position={[0, -0.32, 0]} distanceFactor={10} zIndexRange={[5, 0]} style={{ pointerEvents: 'none' }}>
            <span className="select-none whitespace-nowrap font-display text-[11px] tracking-wide text-zinc-200">
              {learningPath[i]}
            </span>
          </Html>
        </group>
      ))}
    </>
  )
}

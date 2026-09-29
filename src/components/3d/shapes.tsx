import { useMemo } from 'react'
import { BufferGeometry, Vector3 } from 'three'

/** Small reusable low-poly models shared by the hero core and the education scene. */

export function LaptopModel({ glow = 0.5 }: { glow?: number }) {
  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[1.1, 0.05, 0.75]} />
        <meshStandardMaterial color="#171717" metalness={0.6} roughness={0.35} />
      </mesh>
      <group position={[0, 0.03, -0.37]} rotation={[-0.3, 0, 0]}>
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[1.1, 0.68, 0.035]} />
          <meshStandardMaterial color="#0a0a0a" metalness={0.6} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.34, 0.02]}>
          <planeGeometry args={[1, 0.58]} />
          <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={glow} />
        </mesh>
      </group>
    </group>
  )
}

export function DatabaseModel({ color = '#8b5cf6' }: { color?: string }) {
  return (
    <group>
      {[0, 0.2, 0.4].map((y) => (
        <mesh key={y} position={[0, y, 0]}>
          <cylinderGeometry args={[0.3, 0.3, 0.16, 20]} />
          <meshStandardMaterial color="#171717" emissive={color} emissiveIntensity={0.35} metalness={0.5} roughness={0.4} />
        </mesh>
      ))}
    </group>
  )
}

export function BooksModel() {
  const books = [
    { y: 0, w: 1.1, c: '#8b5cf6', r: 0 },
    { y: 0.17, w: 0.95, c: '#3b82f6', r: 0.18 },
    { y: 0.34, w: 1.0, c: '#f472b6', r: -0.12 },
  ]
  return (
    <group>
      {books.map((b) => (
        <mesh key={b.c} position={[0, b.y, 0]} rotation={[0, b.r, 0]}>
          <boxGeometry args={[b.w, 0.14, 0.75]} />
          <meshStandardMaterial color="#141414" emissive={b.c} emissiveIntensity={0.35} roughness={0.5} />
        </mesh>
      ))}
    </group>
  )
}

export function CapModel() {
  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.46, 0.24, 6]} />
        <meshStandardMaterial color="#141414" emissive="#8b5cf6" emissiveIntensity={0.25} roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.16, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[1.25, 0.05, 1.25]} />
        <meshStandardMaterial color="#1c1c1c" emissive="#22d3ee" emissiveIntensity={0.18} roughness={0.4} />
      </mesh>
      <mesh position={[0.55, 0.0, 0.55]}>
        <cylinderGeometry args={[0.012, 0.012, 0.35, 6]} />
        <meshStandardMaterial color="#f472b6" emissive="#f472b6" emissiveIntensity={0.6} />
      </mesh>
    </group>
  )
}

export function CircuitBoardModel() {
  const traces: Array<[number, number, number, number]> = [
    [-0.4, -0.3, 0.9, 0.02],
    [0.1, 0.05, 0.02, 0.6],
    [0.3, 0.3, 0.7, 0.02],
    [-0.5, 0.25, 0.02, 0.5],
  ]
  return (
    <group>
      <mesh>
        <boxGeometry args={[1.7, 0.04, 1.2]} />
        <meshStandardMaterial color="#0c1422" roughness={0.6} metalness={0.3} />
      </mesh>
      {traces.map(([x, z, w, d], i) => (
        <mesh key={i} position={[x, 0.03, z]}>
          <boxGeometry args={[w, 0.012, d]} />
          <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={0.8} />
        </mesh>
      ))}
      {[
        [-0.5, -0.05],
        [0.5, -0.2],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.07, z]}>
          <boxGeometry args={[0.32, 0.07, 0.32]} />
          <meshStandardMaterial color="#111" metalness={0.7} roughness={0.3} />
        </mesh>
      ))}
    </group>
  )
}

/** Thin connecting lines between a set of points. */
export function LineSegmentsFromPairs({ pairs, color = '#22d3ee', opacity = 0.4 }: { pairs: Array<[Vector3, Vector3]>; color?: string; opacity?: number }) {
  const geo = useMemo(() => {
    const pts: Vector3[] = []
    pairs.forEach(([a, b]) => pts.push(a, b))
    return new BufferGeometry().setFromPoints(pts)
  }, [pairs])
  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial color={color} transparent opacity={opacity} />
    </lineSegments>
  )
}

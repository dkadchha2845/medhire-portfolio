'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { RoundedBox } from '@react-three/drei'
import * as THREE from 'three'
import type { Pose } from './poses'

const deg = THREE.MathUtils.degToRad
const damp = THREE.MathUtils.damp

/**
 * Motorized ICU bed built from primitives (no GLB needed): base with castors, two lift
 * columns, a tilting platform, ABS head/foot panels, side rails and a four-section mattress
 * (backrest, seat, thigh, calf). `target` is read every frame and eased toward, so callers
 * can change it from scroll without re-rendering React.
 */
export function Bed({ target }: { target: React.RefObject<Pose> }) {
  const lift = useRef<THREE.Group>(null)
  const columns = useRef<THREE.Group>(null)
  const tilt = useRef<THREE.Group>(null)
  const back = useRef<THREE.Group>(null)
  const thigh = useRef<THREE.Group>(null)
  const calf = useRef<THREE.Group>(null)
  const pose = useRef<Pose>({ ...target.current })

  const m = useMemo(
    () => ({
      abs: new THREE.MeshStandardMaterial({ color: '#f3f4ef', roughness: 0.38, metalness: 0 }),
      absDark: new THREE.MeshStandardMaterial({ color: '#dfe3dc', roughness: 0.45 }),
      metal: new THREE.MeshStandardMaterial({ color: '#b8bdb6', roughness: 0.32, metalness: 0.75 }),
      mattress: new THREE.MeshStandardMaterial({ color: '#1d6a43', roughness: 0.62 }),
      green: new THREE.MeshStandardMaterial({ color: '#136239', roughness: 0.4 }),
      rubber: new THREE.MeshStandardMaterial({ color: '#1f2824', roughness: 0.7 }),
    }),
    [],
  )
  useEffect(() => () => Object.values(m).forEach((mat) => mat.dispose()), [m])

  useFrame((_, dt) => {
    const t = target.current
    const p = pose.current
    const k = 4.2
    p.back = damp(p.back, t.back, k, dt)
    p.knee = damp(p.knee, t.knee, k, dt)
    p.lift = damp(p.lift, t.lift, k * 0.8, dt)
    p.tilt = damp(p.tilt, t.tilt, k * 0.8, dt)

    const h = 0.485 + p.lift * 0.225 // platform height in metres (spec 485–710 mm)
    if (lift.current) lift.current.position.y = h
    if (columns.current) columns.current.scale.y = (h - 0.2) / 0.3
    if (tilt.current) tilt.current.rotation.z = deg(p.tilt)
    if (back.current) back.current.rotation.z = -deg(p.back)
    if (thigh.current) thigh.current.rotation.z = deg(p.knee)
    if (calf.current) calf.current.rotation.z = -deg(p.knee * 1.35)
  })

  const castors = [
    [-0.78, 0.34],
    [-0.78, -0.34],
    [0.78, 0.34],
    [0.78, -0.34],
  ] as const

  return (
    <group>
      {/* Base: chassis, cover and castors */}
      <mesh material={m.metal} position={[0, 0.15, 0]}>
        <boxGeometry args={[1.7, 0.05, 0.72]} />
      </mesh>
      <RoundedBox args={[1.42, 0.09, 0.58]} radius={0.035} smoothness={3} position={[0, 0.2, 0]} material={m.abs} />
      {castors.map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh material={m.metal} position={[0, 0.11, 0]}>
            <boxGeometry args={[0.05, 0.06, 0.05]} />
          </mesh>
          <mesh material={m.rubber} position={[0, 0.0625, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.0625, 0.0625, 0.045, 24]} />
          </mesh>
        </group>
      ))}

      {/* Lift columns: scaled to meet the platform */}
      <group ref={columns} position={[0, 0.2, 0]}>
        {[-0.46, 0.46].map((x) => (
          <mesh key={x} material={m.absDark} position={[x, 0.15, 0]}>
            <boxGeometry args={[0.13, 0.3, 0.34]} />
          </mesh>
        ))}
      </group>

      {/* Platform (lifts and tilts) */}
      <group ref={lift} position={[0, 0.54, 0]}>
        <group ref={tilt}>
          <mesh material={m.metal} position={[0, -0.03, 0]}>
            <boxGeometry args={[2.0, 0.05, 0.86]} />
          </mesh>

          {/* Head panel (head end is -X) */}
          <RoundedBox args={[0.06, 0.64, 0.97]} radius={0.028} smoothness={3} position={[-1.05, 0.2, 0]} material={m.abs} />
          <mesh material={m.green} position={[-1.017, 0.39, 0]}>
            <boxGeometry args={[0.012, 0.05, 0.62]} />
          </mesh>
          {/* Foot panel */}
          <RoundedBox args={[0.06, 0.5, 0.97]} radius={0.028} smoothness={3} position={[1.05, 0.13, 0]} material={m.abs} />
          <mesh material={m.green} position={[1.017, 0.25, 0]}>
            <boxGeometry args={[0.012, 0.04, 0.5]} />
          </mesh>

          {/* Foot-end side rails (fixed to the frame) */}
          {[0.47, -0.47].map((z) => (
            <RoundedBox key={z} args={[0.66, 0.16, 0.026]} radius={0.012} smoothness={2} position={[0.5, 0.2, z]} material={m.abs} />
          ))}

          {/* Seat section */}
          <RoundedBox args={[0.3, 0.13, 0.84]} radius={0.04} smoothness={3} position={[-0.1, 0.065, 0]} material={m.mattress} />

          {/* Backrest: pivots at the seat, carries the head-end side rails */}
          <group ref={back} position={[-0.25, 0.0, 0]}>
            <RoundedBox args={[0.76, 0.13, 0.84]} radius={0.045} smoothness={3} position={[-0.38, 0.065, 0]} material={m.mattress} />
            <mesh material={m.metal} position={[-0.38, -0.01, 0]}>
              <boxGeometry args={[0.76, 0.02, 0.8]} />
            </mesh>
            {[0.47, -0.47].map((z) => (
              <RoundedBox key={z} args={[0.6, 0.17, 0.026]} radius={0.012} smoothness={2} position={[-0.42, 0.22, z]} material={m.abs} />
            ))}
          </group>

          {/* Thigh + calf sections (knee break) */}
          <group ref={thigh} position={[0.05, 0.0, 0]}>
            <RoundedBox args={[0.42, 0.13, 0.84]} radius={0.04} smoothness={3} position={[0.21, 0.065, 0]} material={m.mattress} />
            <group ref={calf} position={[0.42, 0, 0]}>
              <RoundedBox args={[0.53, 0.13, 0.84]} radius={0.045} smoothness={3} position={[0.265, 0.065, 0]} material={m.mattress} />
            </group>
          </group>
        </group>
      </group>
    </group>
  )
}

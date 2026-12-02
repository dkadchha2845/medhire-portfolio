'use client'

import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { ContactShadows, Environment, Lightformer } from '@react-three/drei'
import * as THREE from 'three'
import { Bed } from './Bed'
import { HERO_POSE, NEUTRAL, STEP_POSES, type Pose } from './poses'

const damp = THREE.MathUtils.damp

// Camera framing per function step (bed head end is -X, length along X).
const CAMS: { pos: [number, number, number]; look: [number, number, number] }[] = [
  { pos: [2.5, 1.7, 3.5], look: [-0.15, 0.62, 0] }, // backrest
  { pos: [1.5, 1.35, 3.9], look: [0.2, 0.6, 0] }, // knee rest
  { pos: [0.35, 0.85, 4.3], look: [0, 0.55, 0] }, // height
  { pos: [0.0, 1.05, 4.5], look: [0, 0.6, 0] }, // Trendelenburg
  { pos: [-0.5, 1.05, 4.45], look: [0, 0.6, 0] }, // reverse
]
const CAM_NEUTRAL = { pos: [3.1, 1.85, 3.6] as [number, number, number], look: [0, 0.55, 0] as [number, number, number] }

// Window-level pointer (the hero bed tilts toward the cursor anywhere on screen).
const pointer = { x: 0, y: 0 }
if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1
    },
    { passive: true },
  )
}

function Rig({ mode, step, onReady }: { mode: 'hero' | 'functions'; step?: React.RefObject<number>; onReady?: () => void }) {
  const camera = useThree((s) => s.camera)
  const turntable = useRef<THREE.Group>(null)
  const look = useRef(new THREE.Vector3(...(mode === 'hero' ? ([0.05, 0.42, 0] as const) : CAM_NEUTRAL.look)))
  const target = useRef<Pose>({ ...(mode === 'hero' ? HERO_POSE : NEUTRAL) })
  const frames = useRef(0)

  useFrame((state, dt) => {
    dt = Math.min(dt, 0.05)
    if (frames.current < 3 && ++frames.current === 3) onReady?.()

    if (mode === 'hero') {
      const t = state.clock.elapsedTime
      const g = turntable.current
      if (g) {
        g.rotation.y = damp(g.rotation.y, Math.sin(t * 0.18) * 0.32 + pointer.x * 0.28, 2.2, dt)
        g.rotation.x = damp(g.rotation.x, pointer.y * 0.05, 2.2, dt)
      }
      return
    }

    const s = step?.current ?? -1
    const cam = s >= 0 ? CAMS[s] : CAM_NEUTRAL
    Object.assign(target.current, s >= 0 ? STEP_POSES[s] : NEUTRAL)
    const p = camera.position
    p.x = damp(p.x, cam.pos[0], 2.4, dt)
    p.y = damp(p.y, cam.pos[1], 2.4, dt)
    p.z = damp(p.z, cam.pos[2], 2.4, dt)
    look.current.x = damp(look.current.x, cam.look[0], 2.4, dt)
    look.current.y = damp(look.current.y, cam.look[1], 2.4, dt)
    look.current.z = damp(look.current.z, cam.look[2], 2.4, dt)
    camera.lookAt(look.current)
  })

  useEffect(() => {
    camera.lookAt(look.current)
  }, [camera])

  return (
    <group ref={turntable}>
      <Bed target={target} />
    </group>
  )
}

/** Soft radial blob used instead of ContactShadows on mobile. */
function BlobShadow() {
  const tex = useMemo(() => {
    const c = document.createElement('canvas')
    c.width = c.height = 128
    const g = c.getContext('2d')!
    const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64)
    grd.addColorStop(0, 'rgba(12,43,29,0.42)')
    grd.addColorStop(1, 'rgba(12,43,29,0)')
    g.fillStyle = grd
    g.fillRect(0, 0, 128, 128)
    return new THREE.CanvasTexture(c)
  }, [])
  useEffect(() => () => tex.dispose(), [tex])
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 0]} scale={[2.9, 1.5, 1]}>
      <planeGeometry />
      <meshBasicMaterial map={tex} transparent depthWrite={false} />
    </mesh>
  )
}

export default function BedCanvas({
  mode,
  step,
  active,
  mobile,
  onReady,
}: {
  mode: 'hero' | 'functions'
  step?: React.RefObject<number>
  active: boolean
  mobile: boolean
  onReady?: () => void
}) {
  const start = mode === 'hero' ? { pos: [3.35, 1.75, 3.95] as [number, number, number] } : CAM_NEUTRAL
  return (
    <Canvas
      frameloop={active ? 'always' : 'never'}
      dpr={mobile ? 1 : [1, 1.5]}
      gl={{ antialias: !mobile, alpha: true, powerPreference: 'high-performance' }}
      camera={{ position: start.pos, fov: mode === 'hero' ? 30 : 32, near: 0.1, far: 40 }}
      style={{ position: 'absolute', inset: 0 }}
      aria-hidden="true"
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[3, 5, 2.5]} intensity={1.3} />
      <directionalLight position={[-4, 2, -3]} intensity={0.35} />
      <Environment resolution={mobile ? 64 : 256} frames={1}>
        <Lightformer form="rect" intensity={2.2} position={[0, 4, 1]} rotation-x={Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form="rect" intensity={1.2} position={[-4, 1.5, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} />
        <Lightformer form="rect" intensity={0.8} color="#dfeee4" position={[4, 1, -2]} rotation-y={-Math.PI / 2} scale={[6, 2, 1]} />
      </Environment>
      <Rig mode={mode} step={step} onReady={onReady} />
      {mobile ? (
        <BlobShadow />
      ) : (
        <ContactShadows position={[0, 0.001, 0]} scale={4.2} blur={2.4} far={1.4} opacity={0.42} resolution={512} color="#0c2b1d" />
      )}
    </Canvas>
  )
}

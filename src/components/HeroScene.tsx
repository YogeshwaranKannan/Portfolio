import { useEffect, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { IcosahedronGeometry, type Mesh } from 'three'

function Shape() {
  const mesh = useRef<Mesh>(null)
  const p = useRef({ x: 0, y: 0 })
  const geo = useMemo(() => new IcosahedronGeometry(1, 2), [])
  const base = useMemo(() => Float32Array.from(geo.attributes.position.array as ArrayLike<number>), [geo])
  const color = useMemo(() => getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#c6ff3d', [])

  useEffect(() => {
    const move = (e: PointerEvent) => {
      p.current.x = (e.clientX / innerWidth) * 2 - 1
      p.current.y = -((e.clientY / innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', move)
    return () => { window.removeEventListener('pointermove', move); geo.dispose() }
  }, [geo])

  useFrame(({ clock }, dt) => {
    const m = mesh.current
    if (!m) return
    const k = Math.min(1, dt * 3) // eased cursor follow
    m.position.x += (p.current.x * 1.4 - m.position.x) * k
    m.position.y += (p.current.y * 0.9 - m.position.y) * k
    m.rotation.x += (-p.current.y * 0.8 - m.rotation.x) * k
    m.rotation.y += dt * 0.25
    const t = clock.elapsedTime
    const pos = geo.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2]
      const s = 1 + Math.sin(x * 2.2 + t * 1.4) * Math.cos(y * 2.2 + t * 1.1) * 0.18
      pos.setXYZ(i, x * s, y * s, z * s)
    }
    pos.needsUpdate = true
  })

  return (
    <mesh ref={mesh} scale={2.1} geometry={geo}>
      <meshBasicMaterial wireframe color={color} />
    </mesh>
  )
}

export default function HeroScene({ active }: { active: boolean }) {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6], fov: 45 }}
      frameloop={active ? 'always' : 'never'} gl={{ antialias: false, powerPreference: 'low-power' }}>
      <Shape />
    </Canvas>
  )
}

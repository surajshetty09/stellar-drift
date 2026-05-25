import { useRef, useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT = 8000
const BRANCHES = 5
const SPIN = 1.5
const RANDOMNESS = 0.38
const RANDOMNESS_POW = 3
const RADIUS = 5

export default function Galaxy() {
  const points = useRef()

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry()
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)

    const inner = new THREE.Color('#ff6a00')
    const outer = new THREE.Color('#2d1b8e')

    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3
      const r = Math.random() * RADIUS
      const branch = ((i % BRANCHES) / BRANCHES) * Math.PI * 2
      const spin = r * SPIN
      const rnd = () =>
        Math.pow(Math.random(), RANDOMNESS_POW) * (Math.random() < 0.5 ? 1 : -1)

      positions[i3]     = Math.cos(branch + spin) * r + rnd() * RANDOMNESS * r
      positions[i3 + 1] = rnd() * RANDOMNESS * r * 0.4
      positions[i3 + 2] = Math.sin(branch + spin) * r + rnd() * RANDOMNESS * r

      const c = inner.clone().lerp(outer, r / RADIUS)
      colors[i3]     = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3))
    return geo
  }, [])

  useFrame((_, dt) => {
    if (points.current) points.current.rotation.y += dt * 0.04
  })

  return (
    <points ref={points} geometry={geometry} rotation={[0.25, 0, 0]}>
      <pointsMaterial
        size={0.018}
        sizeAttenuation
        depthWrite={false}
        vertexColors
        blending={THREE.AdditiveBlending}
        transparent
        opacity={0.95}
      />
    </points>
  )
}

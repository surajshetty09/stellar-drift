import { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'

function GlowIco({ position, color, speed = 1, scale = 1 }) {
  const mesh = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((_, dt) => {
    if (mesh.current) {
      mesh.current.rotation.x += dt * 0.4
      mesh.current.rotation.z += dt * 0.25
    }
  })

  return (
    <Float speed={speed} rotationIntensity={1.5} floatIntensity={1.2}>
      <mesh
        ref={mesh}
        position={position}
        scale={hovered ? scale * 1.25 : scale}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
      >
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={color}
          roughness={0.05}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={hovered ? 3 : 1}
          wireframe={false}
        />
      </mesh>
      <mesh position={position} scale={hovered ? scale * 1.35 : scale * 1.1}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={color}
          transparent
          opacity={0.08}
          side={THREE.BackSide}
          emissive={color}
          emissiveIntensity={2}
          depthWrite={false}
        />
      </mesh>
    </Float>
  )
}

function TorusKnot({ position }) {
  const mesh = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((_, dt) => {
    if (mesh.current) {
      mesh.current.rotation.x += dt * 0.28
      mesh.current.rotation.y += dt * 0.18
    }
  })

  return (
    <Float speed={1.2} rotationIntensity={0.4} floatIntensity={1.5}>
      <mesh
        ref={mesh}
        position={position}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
      >
        <torusKnotGeometry args={[0.55, 0.18, 128, 16, 2, 3]} />
        <meshStandardMaterial
          color="#f472b6"
          roughness={0}
          metalness={1}
          emissive="#f472b6"
          emissiveIntensity={hovered ? 3.5 : 1.2}
        />
      </mesh>
    </Float>
  )
}

function Ring({ position, color, rotSpeed = 0.5, tilt = 0 }) {
  const mesh = useRef()

  useFrame((_, dt) => {
    if (mesh.current) mesh.current.rotation.x += dt * rotSpeed
  })

  return (
    <Float speed={0.7} floatIntensity={0.8}>
      <mesh ref={mesh} position={position} rotation={[tilt, 0, 0]}>
        <torusGeometry args={[0.75, 0.04, 16, 120]} />
        <meshStandardMaterial
          color={color}
          roughness={0}
          metalness={1}
          emissive={color}
          emissiveIntensity={1.8}
        />
      </mesh>
    </Float>
  )
}

function OctaObj({ position }) {
  const mesh = useRef()
  const [hovered, setHovered] = useState(false)

  useFrame((_, dt) => {
    if (mesh.current) {
      mesh.current.rotation.y += dt * 0.5
      mesh.current.rotation.z += dt * 0.3
    }
  })

  return (
    <Float speed={1.8} rotationIntensity={2} floatIntensity={2}>
      <mesh
        ref={mesh}
        position={position}
        scale={hovered ? 0.65 : 0.5}
        onPointerOver={() => { setHovered(true); document.body.style.cursor = 'pointer' }}
        onPointerOut={() => { setHovered(false); document.body.style.cursor = 'default' }}
      >
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#fbbf24"
          roughness={0}
          metalness={1}
          emissive="#fbbf24"
          emissiveIntensity={hovered ? 4 : 1.5}
        />
      </mesh>
    </Float>
  )
}

export default function FloatingObjects() {
  return (
    <group>
      <GlowIco position={[3.8, 1.2, -0.5]} color="#a855f7" speed={1.0} scale={0.55} />
      <GlowIco position={[-3.4, 0.8, 0.8]} color="#22d3ee" speed={0.9} scale={0.48} />
      <TorusKnot position={[2.8, -1.2, 1]} />
      <Ring position={[-2.8, 1.8, -0.8]} color="#818cf8" rotSpeed={0.6} tilt={0.5} />
      <Ring position={[1.2, 2.2, -2.5]} color="#34d399" rotSpeed={0.35} tilt={1.0} />
      <OctaObj position={[-1.5, -2, 1.5]} />
    </group>
  )
}

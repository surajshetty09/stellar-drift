import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import Galaxy from './components/Galaxy'
import FloatingObjects from './components/FloatingObjects'
import UI from './components/UI'

export default function App() {
  return (
    <div style={{ width: '100vw', height: '100vh', background: '#020008' }}>
      <Canvas
        camera={{ position: [0, 2.5, 8], fov: 60 }}
        gl={{ antialias: true }}
        dpr={[1, 2]}
      >
        <color attach="background" args={['#020008']} />

        <ambientLight intensity={0.2} />
        <pointLight position={[4, 4, 4]} intensity={8} color="#c084fc" />
        <pointLight position={[-4, -2, 3]} intensity={8} color="#22d3ee" />
        <pointLight position={[0, -4, -2]} intensity={4} color="#f472b6" />

        <Stars radius={100} depth={60} count={6000} factor={4} fade speed={0.4} />
        <Galaxy />
        <FloatingObjects />

        <OrbitControls
          enablePan={false}
          enableZoom
          minDistance={3}
          maxDistance={14}
          autoRotate
          autoRotateSpeed={0.4}
          makeDefault
        />

        <EffectComposer>
          <Bloom
            intensity={1.8}
            luminanceThreshold={0.05}
            luminanceSmoothing={0.9}
            mipmapBlur
          />
        </EffectComposer>
      </Canvas>

      <UI />
    </div>
  )
}

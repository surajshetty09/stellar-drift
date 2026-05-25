import { motion } from 'framer-motion'

const fade = (delay = 0) => ({
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 1.2, delay },
})

const slideUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay },
})

export default function UI() {
  return (
    <div className="fixed inset-0 pointer-events-none select-none font-mono">

      {/* Top-left title */}
      <motion.div className="absolute top-7 left-8" {...slideUp(0.4)}>
        <p className="text-[10px] tracking-[0.45em] text-purple-400/50 mb-1 uppercase">
          Interactive 3D · WebGL
        </p>
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter text-white leading-none">
          STELLAR
        </h1>
        <h1 className="text-5xl md:text-6xl font-black tracking-tighter leading-none
          text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400">
          DRIFT
        </h1>
      </motion.div>

      {/* Top-right status */}
      <motion.div className="absolute top-7 right-8 text-right" {...fade(1.2)}>
        <div className="text-[10px] tracking-widest text-white/25 uppercase mb-1">System</div>
        <div className="flex items-center justify-end gap-1.5">
          <span className="text-[11px] text-white/35">Online</span>
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse" />
        </div>
        <div className="text-[10px] text-white/20 mt-2 space-y-0.5">
          <div>THREE.JS r184</div>
          <div>REACT THREE FIBER</div>
        </div>
      </motion.div>

      {/* Bottom center instructions */}
      <motion.div
        className="absolute bottom-7 left-1/2 -translate-x-1/2 text-center"
        {...slideUp(2)}
      >
        <div className="flex items-center gap-4 text-[11px] tracking-[0.3em] text-white/30 uppercase">
          <span className="w-6 h-px bg-white/15" />
          Drag · Scroll to zoom · Hover objects
          <span className="w-6 h-px bg-white/15" />
        </div>
      </motion.div>

      {/* Bottom-left stats */}
      <motion.div className="absolute bottom-7 left-8" {...fade(2.2)}>
        <div className="space-y-1 text-[10px] tracking-widest uppercase">
          <div className="text-white/20">
            Particles <span className="text-purple-400/60">8,000</span>
          </div>
          <div className="text-white/20">
            Branches <span className="text-cyan-400/60">5</span>
          </div>
          <div className="text-white/20">
            Objects <span className="text-pink-400/60">6</span>
          </div>
        </div>
      </motion.div>

      {/* Bottom-right label */}
      <motion.div className="absolute bottom-7 right-8 text-right" {...fade(2.2)}>
        <div className="text-[10px] tracking-widest text-white/20 uppercase">
          Built with
        </div>
        <div className="text-[11px] text-white/30 mt-0.5">React · Three.js · Framer</div>
      </motion.div>

      {/* Decorative corner lines */}
      <motion.div className="absolute top-0 left-0 w-16 h-16" {...fade(0.2)}>
        <div className="absolute top-4 left-4 w-4 h-px bg-purple-400/30" />
        <div className="absolute top-4 left-4 w-px h-4 bg-purple-400/30" />
      </motion.div>
      <motion.div className="absolute top-0 right-0 w-16 h-16" {...fade(0.2)}>
        <div className="absolute top-4 right-4 w-4 h-px bg-cyan-400/30" />
        <div className="absolute top-4 right-4 w-px h-4 bg-cyan-400/30" />
      </motion.div>
      <motion.div className="absolute bottom-0 left-0 w-16 h-16" {...fade(0.2)}>
        <div className="absolute bottom-4 left-4 w-4 h-px bg-pink-400/30" />
        <div className="absolute bottom-4 left-4 w-px h-4 bg-pink-400/30" />
      </motion.div>
      <motion.div className="absolute bottom-0 right-0 w-16 h-16" {...fade(0.2)}>
        <div className="absolute bottom-4 right-4 w-4 h-px bg-purple-400/30" />
        <div className="absolute bottom-4 right-4 w-px h-4 bg-purple-400/30" />
      </motion.div>
    </div>
  )
}

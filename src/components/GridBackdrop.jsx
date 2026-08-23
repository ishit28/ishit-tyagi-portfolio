import { motion } from 'framer-motion'

function Blob({ className, colorFrom, duration, delay = 0 }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      style={{
        background: `radial-gradient(circle, ${colorFrom} 0%, transparent 70%)`,
      }}
      animate={{
        x: [0, 40, -20, 0],
        y: [0, -30, 20, 0],
        scale: [1, 1.15, 0.95, 1],
      }}
      transition={{ duration, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  )
}

const PARTICLES = Array.from({ length: 26 }).map((_, i) => ({
  id: i,
  left: (i * 37) % 100,
  top: (i * 53) % 100,
  size: 1 + (i % 3),
  duration: 8 + (i % 6) * 2,
  delay: (i % 5) * 0.6,
}))

export default function GridBackdrop() {
  return (
    <div className="fixed inset-0 -z-10 bg-navy overflow-hidden">
      <div className="absolute inset-0 bp-grid" />

      <Blob
        className="w-[36rem] h-[36rem] -top-40 -left-32 opacity-40"
        colorFrom="rgba(111,203,232,0.35)"
        duration={22}
      />
      <Blob
        className="w-[30rem] h-[30rem] top-1/3 -right-24 opacity-30"
        colorFrom="rgba(255,180,84,0.22)"
        duration={26}
        delay={2}
      />
      <Blob
        className="w-[26rem] h-[26rem] bottom-0 left-1/4 opacity-25"
        colorFrom="rgba(111,203,232,0.28)"
        duration={30}
        delay={4}
      />

      <div className="absolute inset-0 hidden md:block">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-cyan"
            style={{
              left: `${p.left}%`,
              top: `${p.top}%`,
              width: p.size,
              height: p.size,
              opacity: 0.25,
            }}
            animate={{ opacity: [0.1, 0.5, 0.1], y: [0, -14, 0] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(111,203,232,0.10), transparent 60%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, transparent 0%, #0A1B2E 96%)',
        }}
      />
    </div>
  )
}

import { useEffect, useState, useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { ArrowDown, Mail, Database, Code2, Shield } from 'lucide-react'
import { profile } from '../data'

const ROLES = [profile.role, profile.subrole, 'Problem Solver']

function useTypedCycle(words, typeSpeed = 55, pause = 1400) {
  const [text, setText] = useState('')
  const [wordIndex, setWordIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIndex % words.length]
    let timeout

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed)
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause)
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), typeSpeed / 1.6)
    } else if (deleting && text.length === 0) {
      setDeleting(false)
      setWordIndex((i) => i + 1)
    }
    return () => clearTimeout(timeout)
  }, [text, deleting, wordIndex, words, typeSpeed, pause])

  return text
}

function MagneticButton({ children, className, href }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 14 })
  const sy = useSpring(y, { stiffness: 200, damping: 14 })

  const onMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left - rect.width / 2) * 0.25)
    y.set((e.clientY - rect.top - rect.height / 2) * 0.4)
  }
  const onMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ x: sx, y: sy }}
      whileTap={{ scale: 0.95 }}
      className={className}
    >
      {children}
    </motion.a>
  )
}

const ORBIT_ICONS = [
  { Icon: Code2, angle: 20 },
  { Icon: Database, angle: 150 },
  { Icon: Shield, angle: 270 },
]

export default function Hero() {
  const typed = useTypedCycle(ROLES)

  return (
    <section
      id="top"
      className="bp-frame relative min-h-screen flex flex-col justify-center px-6 pt-28 pb-16 max-w-6xl mx-auto"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs tracking-[0.3em] text-cyan/70 mb-6"
      >
        FIG. 00 — INDEX
      </motion.p>

      <div className="grid lg:grid-cols-[1fr_260px] gap-10 items-center">
        <div>
          <div className="relative">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.02]"
            >
              <span className="bg-gradient-to-br from-paper via-paper to-cyanBright bg-clip-text text-transparent text-glow">
                {profile.name}
              </span>
            </motion.h1>

            <svg
              className="absolute -bottom-2 left-0 w-full h-4 pointer-events-none"
              viewBox="0 0 600 16"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M2 8 L598 8"
                stroke="#FFB454"
                strokeWidth="2"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.1, delay: 0.5, ease: 'easeOut' }}
              />
            </svg>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 h-7 flex items-center"
          >
            <span className="font-mono text-base md:text-lg text-cyanBright">
              {typed}
              <span className="inline-block w-[2px] h-5 bg-amber ml-1 align-middle animate-blink" />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="mt-6 inline-flex w-fit items-center gap-2 border border-amber/30 bg-amber/5 px-3 py-1.5 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-amber animate-blink" />
            </span>
            <span className="font-mono text-[11px] tracking-widest text-amber">
              STATUS: {profile.status.toUpperCase()}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="mt-8 max-w-2xl text-muted leading-relaxed text-base md:text-lg"
          >
            {profile.summary}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.3 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <MagneticButton
              href="#projects"
              className="font-mono text-xs tracking-widest px-7 py-4 bg-cyan text-navy hover:bg-cyanBright transition-colors shadow-[0_0_30px_rgba(111,203,232,0.35)] inline-block"
            >
              VIEW PROJECTS
            </MagneticButton>
            <MagneticButton
              href={`mailto:${profile.email}`}
              className="font-mono text-xs tracking-widest px-7 py-4 border border-cyan/40 text-cyanBright hover:bg-cyan/10 transition-colors inline-flex items-center gap-2"
            >
              <Mail size={14} /> CONTACT — ONE CLICK
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="relative hidden lg:block w-64 h-64 mx-auto"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-cyan/20"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-6 rounded-full border border-dashed border-cyan/15"
          />
          <div className="absolute inset-16 rounded-full bg-panel/60 border border-cyan/30 backdrop-blur-sm flex items-center justify-center">
            <span className="font-display text-3xl text-cyanBright text-glow">IT</span>
          </div>

          {ORBIT_ICONS.map(({ Icon, angle }, i) => {
            const rad = (angle * Math.PI) / 180
            const r = 118
            const cx = 128 + r * Math.cos(rad)
            const cy = 128 + r * Math.sin(rad)
            return (
              <motion.div
                key={i}
                className="absolute w-10 h-10 -ml-5 -mt-5 rounded-full bg-navy border border-cyan/40 flex items-center justify-center"
                style={{ left: cx, top: cy }}
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
              >
                <Icon size={16} className="text-cyan" />
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.6 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 text-cyan/50 hover:text-cyan"
        aria-label="Scroll to About section"
      >
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="block"
        >
          <ArrowDown size={18} />
        </motion.span>
      </motion.a>
    </section>
  )
}

import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { projects } from '../data'

function TiltCard({ children }) {
  const ref = useRef(null)
  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)
  const rotateX = useSpring(useTransform(y, [0, 1], [8, -8]), { stiffness: 200, damping: 20 })
  const rotateY = useSpring(useTransform(x, [0, 1], [-8, 8]), { stiffness: 200, damping: 20 })
  const glowX = useTransform(x, [0, 1], ['0%', '100%'])
  const glowY = useTransform(y, [0, 1], ['0%', '100%'])

  const onMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width)
    y.set((e.clientY - rect.top) / rect.height)
  }
  const onMouseLeave = () => {
    x.set(0.5)
    y.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformPerspective: 800 }}
      className="group relative border border-cyan/20 p-6 h-full flex flex-col hover:border-cyan/60 transition-colors bg-panel/20"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([gx, gy]) => `radial-gradient(220px circle at ${gx} ${gy}, rgba(111,203,232,0.15), transparent 70%)`
          ),
        }}
      />
      {children}
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="bp-frame max-w-6xl mx-auto px-6 py-32">
      <SectionLabel index="04" title="Projects" />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.1}>
            <TiltCard>
              <div className="relative flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] tracking-widest text-amber">
                  CASE FILE / {p.id}
                </span>
                <span className="font-mono text-[11px] text-muted">{p.period}</span>
              </div>

              <h3 className="relative font-display text-xl text-paper mb-3 group-hover:text-cyanBright transition-colors">
                {p.title}
              </h3>
              <p className="relative text-sm text-muted leading-relaxed flex-1">{p.description}</p>

              <div className="relative mt-5 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span
                    key={t}
                    className="font-mono text-[10px] tracking-wide border border-cyan/20 text-cyan/80 px-2 py-1 group-hover:border-cyan/50 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {(p.link || p.repo) && (
                <div className="relative mt-5 flex gap-4 pt-4 border-t border-cyan/10">
                  {p.link && (
                    <a
                      href={p.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-cyanBright hover:text-amber"
                    >
                      <ExternalLink size={13} /> LIVE
                    </a>
                  )}
                  {p.repo && (
                    <a
                      href={p.repo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-cyanBright hover:text-amber"
                    >
                      <Github size={13} /> REPO
                    </a>
                  )}
                </div>
              )}
            </TiltCard>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

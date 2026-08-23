import { motion } from 'framer-motion'
import { BadgeCheck } from 'lucide-react'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { certifications } from '../data'

export default function Certifications() {
  return (
    <section id="certifications" className="bp-frame max-w-6xl mx-auto px-6 py-32">
      <SectionLabel index="05" title="Certifications" />

      <div className="grid sm:grid-cols-2 gap-6">
        {certifications.map((c, i) => (
          <Reveal key={c.title} delay={i * 0.1}>
            <motion.div
              whileHover={{ y: -4, boxShadow: '0 0 30px rgba(111,203,232,0.15)' }}
              className="flex gap-4 border border-cyan/20 bg-panel/20 backdrop-blur-sm p-6 h-full hover:border-cyan/50 transition-colors"
            >
              <BadgeCheck className="text-amber flex-shrink-0" size={22} />
              <div>
                <h3 className="font-display text-base text-paper">{c.title}</h3>
                <p className="font-mono text-xs text-cyan/70 mt-1">
                  {c.issuer} · {c.period}
                </p>
                <p className="text-sm text-muted mt-2 leading-relaxed">{c.detail}</p>
              </div>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

import { motion } from 'framer-motion'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { skills } from '../data'

function LevelBars({ level }) {
  return (
    <div className="flex gap-1" role="img" aria-label={`Proficiency ${level} out of 5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <motion.span
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.3, delay: i * 0.05 }}
          className={`h-3 w-2 origin-bottom ${i < level ? 'bg-cyan' : 'bg-cyan/15'}`}
        />
      ))}
    </div>
  )
}

export default function SkillsMatrix() {
  return (
    <section id="skills" className="bp-frame max-w-6xl mx-auto px-6 py-32">
      <SectionLabel index="02" title="Skills Matrix" />

      <Reveal>
        <div className="font-mono text-xs text-cyan/70 mb-3">
          <span className="text-amber">SELECT</span> field, category, proficiency{' '}
          <span className="text-amber">FROM</span> skills;
        </div>
      </Reveal>

      <div className="border border-cyan/20 overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_auto] bg-panel font-mono text-[11px] tracking-widest text-cyan/70 px-4 py-3 border-b border-cyan/20">
          <span>FIELD</span>
          <span className="hidden sm:block w-32 text-right pr-6">CATEGORY</span>
          <span className="w-24 text-right">LEVEL</span>
        </div>

        {skills.map((s, i) => (
          <Reveal key={s.field} delay={i * 0.04}>
            <div
              className={`grid grid-cols-[1fr_auto_auto] items-center px-4 py-3 ${
                i % 2 === 0 ? 'bg-navy' : 'bg-panel/40'
              } hover:bg-cyan/5 transition-colors`}
            >
              <span className="font-display text-sm text-paper">{s.field}</span>
              <span className="hidden sm:block w-32 text-right pr-6 font-mono text-xs text-muted">
                {s.category}
              </span>
              <span className="w-24 flex justify-end">
                <LevelBars level={s.level} />
              </span>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { experience } from '../data'

export default function Experience() {
  return (
    <section id="experience" className="bp-frame max-w-6xl mx-auto px-6 py-32">
      <SectionLabel index="03" title="Experience" />

      <div className="relative pl-8">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-cyan/20" />

        {experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 0.1} className="relative mb-14 last:mb-0">
            <span className="absolute -left-8 top-1.5 w-3.5 h-3.5 border-2 border-cyan bg-navy rounded-full shadow-[0_0_12px_rgba(111,203,232,0.6)]" />

            <div className="flex flex-wrap items-baseline justify-between gap-x-4 mb-2">
              <h3 className="font-display text-lg md:text-xl text-paper">{job.role}</h3>
              <span className="font-mono text-xs text-amber tracking-wide">{job.period}</span>
            </div>
            <p className="font-mono text-xs text-cyan/70 mb-4">{job.company}</p>

            <ul className="space-y-2">
              {job.points.map((pt) => (
                <li key={pt} className="flex gap-3 text-sm text-muted leading-relaxed">
                  <span className="text-cyan/50 mt-1.5 flex-shrink-0">▸</span>
                  {pt}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

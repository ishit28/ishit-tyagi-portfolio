import { MapPin, GraduationCap } from 'lucide-react'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { profile, education } from '../data'

export default function About() {
  return (
    <section id="about" className="bp-frame max-w-6xl mx-auto px-6 py-32">
      <SectionLabel index="01" title="About" />

      <div className="max-w-3xl">
        <Reveal>
          <p className="text-paper leading-relaxed text-lg">{profile.summary}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-2">
              <MapPin size={14} className="text-cyan" /> {profile.location}
            </span>
          </div>
        </Reveal>

        <Reveal delay={0.25}>
          <div className="mt-10 space-y-4">
            <p className="font-mono text-xs tracking-widest text-cyan/70 flex items-center gap-2">
              <GraduationCap size={14} /> EDUCATION
            </p>
            {education.map((ed) => (
              <div
                key={ed.school}
                className="border-l border-cyan/20 pl-4 py-1 hover:border-cyan/60 transition-colors"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <h3 className="font-display text-base text-paper">{ed.school}</h3>
                  <span className="font-mono text-[11px] text-muted">{ed.period}</span>
                </div>
                <p className="text-sm text-muted">{ed.degree}</p>
                <p className="text-xs text-muted/70 mt-1">{ed.detail}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

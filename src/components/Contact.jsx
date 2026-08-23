import { useState } from 'react'
import { Mail, Phone, Linkedin, Github, Copy, Check } from 'lucide-react'
import SectionLabel from './SectionLabel'
import Reveal from './Reveal'
import { profile } from '../data'

function CopyField({ icon: Icon, label, value, href }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      // Clipboard API unavailable — the visible value can still be copied by hand.
    }
  }

  return (
    <div className="flex items-center justify-between gap-3 border border-cyan/20 px-4 py-3 hover:border-cyan/40 transition-colors">
      <a
        href={href}
        target={href?.startsWith('http') ? '_blank' : undefined}
        rel="noreferrer"
        className="flex items-center gap-3 min-w-0"
      >
        <Icon size={16} className="text-cyan flex-shrink-0" />
        <span className="min-w-0">
          <span className="block font-mono text-[10px] tracking-widest text-muted">{label}</span>
          <span className="block text-sm text-paper truncate">{value}</span>
        </span>
      </a>
      <button
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="flex-shrink-0 text-muted hover:text-amber transition-colors"
      >
        {copied ? <Check size={16} className="text-amber" /> : <Copy size={16} />}
      </button>
    </div>
  )
}

export default function Contact() {
  const mailtoHref = `mailto:${profile.email}?subject=${encodeURIComponent(
    'Let\'s work together'
  )}&body=${encodeURIComponent('Hi Ishit,\n\n')}`

  return (
    <section id="contact" className="bp-frame max-w-6xl mx-auto px-6 py-32">
      <SectionLabel index="06" title="Contact" />

      <div className="grid md:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div className="border border-cyan/30 p-8 text-center md:text-left relative overflow-hidden shadow-[0_0_60px_rgba(111,203,232,0.12)]">
            <div className="absolute inset-0 bp-grid opacity-30 pointer-events-none" />
            <p className="font-mono text-xs tracking-widest text-cyan/70 mb-3 relative">
              &gt; TRANSMISSION_READY
            </p>
            <h3 className="font-display text-2xl md:text-3xl text-paper mb-4 relative">
              Have a project in mind?
            </h3>
            <p className="text-muted mb-6 relative">
              Click below and your email app opens with my address pre-filled — one click,
              nothing to type.
            </p>
            <a
              href={mailtoHref}
              className="relative inline-flex items-center gap-2 font-mono text-xs tracking-widest px-6 py-3.5 bg-amber text-navy hover:bg-cyanBright transition-colors"
            >
              <Mail size={16} /> MESSAGE ME — ONE CLICK
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="space-y-3">
            <CopyField icon={Mail} label="EMAIL" value={profile.email} href={`mailto:${profile.email}`} />
            <CopyField icon={Phone} label="PHONE" value={profile.phone} href={`tel:${profile.phone.replace(/\s+/g, '')}`} />
            <CopyField icon={Linkedin} label="LINKEDIN" value="linkedin.com/in/ishittyagi" href={profile.linkedin} />
            <CopyField icon={Github} label="GITHUB" value={profile.github} href={profile.github} />
          </div>
        </Reveal>
      </div>
    </section>
  )
}

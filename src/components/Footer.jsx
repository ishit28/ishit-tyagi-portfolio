import { Linkedin, Github, Mail } from 'lucide-react'
import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="max-w-6xl mx-auto px-6 pb-10 pt-6">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-cyan/10 pt-6">
        <p className="font-mono text-[11px] text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with React &amp; Tailwind.
        </p>
        <div className="flex items-center gap-5">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted hover:text-cyanBright">
            <Linkedin size={17} />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted hover:text-cyanBright">
            <Github size={17} />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-muted hover:text-cyanBright">
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  )
}

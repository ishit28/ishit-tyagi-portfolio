import { motion } from 'framer-motion'
import useVisitorTelemetry from '../hooks/useVisitorTelemetry'

export default function VisitorLog() {
  const { count, location, status } = useVisitorTelemetry()

  const lines = [
    { label: 'connection', value: status === 'offline' ? 'local (offline)' : 'established' },
    {
      label: 'visitor_id',
      value: count != null ? `#${count.toLocaleString()}` : status === 'offline' ? 'n/a' : 'counting…',
    },
    {
      label: 'origin',
      value: location ?? (status === 'offline' ? 'unavailable' : 'resolving…'),
    },
    { label: 'session', value: new Date().toLocaleTimeString() },
  ]

  return (
    <div className="bp-frame max-w-6xl mx-auto px-6 pb-4">
      <div className="border border-cyan/20 bg-panel/40 px-5 py-4 font-mono text-xs">
        <div className="flex items-center gap-2 mb-3 text-cyan/60">
          <span className="w-2 h-2 rounded-full bg-amber animate-blink" />
          VISITOR_LOG.SYS
        </div>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
          {lines.map((l, i) => (
            <motion.div
              key={l.label}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
              className="flex justify-between gap-4 text-muted"
            >
              <span className="text-cyan/50">&gt; {l.label}</span>
              <span className="text-paper font-tabular truncate">{l.value}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

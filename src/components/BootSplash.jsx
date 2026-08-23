import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const LINES = [
  'INITIALIZING SYSTEM…',
  'LOADING SCHEMA: ishit_tyagi.dev',
  'RENDERING INTERFACE…',
]

export default function BootSplash() {
  const [visible, setVisible] = useState(true)
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(false)
      return
    }
    const lineTimer = setInterval(() => {
      setLineIndex((i) => Math.min(i + 1, LINES.length - 1))
    }, 380)
    const exitTimer = setTimeout(() => setVisible(false), 1500)
    return () => {
      clearInterval(lineTimer)
      clearTimeout(exitTimer)
    }
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] bg-navy flex flex-col items-center justify-center"
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <div className="absolute inset-0 bp-grid opacity-40" />
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative font-mono text-center"
          >
            <div className="text-2xl md:text-3xl tracking-[0.4em] text-cyanBright text-glow mb-6">
              IT
            </div>
            {LINES.map((l, i) => (
              <p
                key={l}
                className={`text-xs tracking-widest transition-opacity duration-300 ${
                  i <= lineIndex ? 'opacity-100 text-cyan/70' : 'opacity-0'
                }`}
              >
                &gt; {l}
              </p>
            ))}
            <div className="mt-5 h-px w-40 mx-auto bg-cyan/10 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan to-amber"
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.4, ease: 'easeInOut' }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

import { useEffect, useState } from 'react'

// Uses two free, keyless public APIs, both called from the VISITOR's browser
// (not from your server), so there's nothing to configure or pay for:
//
//   1. countapi.xyz  -> a simple hit counter, one increment per page load
//   2. ipapi.co      -> approximate city/country from IP address (no exact address)
//
// Both are best-effort: ad blockers, offline mode, or the free-tier rate limit
// can make either call fail. When that happens we fall back to neutral copy
// instead of showing an error.

const NAMESPACE = 'ishit-tyagi-portfolio-8f2c'
const COUNTER_KEY = 'visits'

export default function useVisitorTelemetry() {
  const [count, setCount] = useState(null)
  const [location, setLocation] = useState(null)
  const [status, setStatus] = useState('connecting') // connecting | ready | offline

  useEffect(() => {
    let cancelled = false

    async function run() {
      const results = await Promise.allSettled([
        fetch(`https://api.countapi.xyz/hit/${NAMESPACE}/${COUNTER_KEY}`).then((r) => r.json()),
        fetch('https://ipapi.co/json/').then((r) => r.json()),
      ])

      if (cancelled) return

      const [counterResult, geoResult] = results

      if (counterResult.status === 'fulfilled' && typeof counterResult.value?.value === 'number') {
        setCount(counterResult.value.value)
      }

      if (geoResult.status === 'fulfilled' && geoResult.value?.city) {
        const g = geoResult.value
        setLocation([g.city, g.country_name].filter(Boolean).join(', '))
      }

      const bothFailed = counterResult.status === 'rejected' && geoResult.status === 'rejected'
      setStatus(bothFailed ? 'offline' : 'ready')
    }

    run()
    return () => {
      cancelled = true
    }
  }, [])

  return { count, location, status }
}

import { useEffect } from 'react'

// Sends a custom GA4 event with the visitor's time-on-page (in seconds) when
// they leave or switch tabs. GA4 already tracks "engagement time" and session
// duration on its own — this adds a clean, explicit number you can see per
// visitor in GA4's Realtime/Engagement reports, and in scheduled emails.
export default function useTimeOnPageTracking() {
  useEffect(() => {
    const start = Date.now()

    const sendDuration = () => {
      const seconds = Math.round((Date.now() - start) / 1000)
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'time_on_page', {
          seconds,
          page_path: window.location.pathname,
        })
      }
    }

    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') sendDuration()
    }

    window.addEventListener('beforeunload', sendDuration)
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.removeEventListener('beforeunload', sendDuration)
      document.removeEventListener('visibilitychange', onVisibilityChange)
    }
  }, [])
}

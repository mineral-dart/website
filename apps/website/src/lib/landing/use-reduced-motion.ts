import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/** False on the first render (server and client) so hydration matches; the real value lands in an effect. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(QUERY)
    setReduced(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return reduced
}

'use client'

import { useState, useEffect } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/**
 * useReducedMotion — SSR-safe hook that tracks the user's
 * prefers-reduced-motion media query.
 *
 * Returns false on the server and during hydration, then
 * resolves to the actual preference on the client.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return

    const mql = window.matchMedia(QUERY)
    setReduced(mql.matches)

    function onChange(e: MediaQueryListEvent) {
      setReduced(e.matches)
    }

    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return reduced
}

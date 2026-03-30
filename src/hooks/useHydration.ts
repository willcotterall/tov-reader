'use client'

import { useState, useEffect } from 'react'

/**
 * useHydration — returns false during SSR and the first client render
 * (hydration), then true after mount.
 *
 * Use this to defer reading from persisted Zustand state so the initial
 * client render matches the server HTML (which only sees store defaults).
 */
export function useHydration(): boolean {
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    setHydrated(true)
  }, [])

  return hydrated
}

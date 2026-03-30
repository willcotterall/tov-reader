'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useReaderStore } from '@/hooks/useReaderStore'

const FADE_DELAY = 3000

export default function TovThemeToggle() {
  const theme = useReaderStore((s) => s.theme)
  const cycleTheme = useReaderStore((s) => s.cycleTheme)

  const [faded, setFaded] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const resetFadeTimer = useCallback(() => {
    setFaded(false)
    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => setFaded(true), FADE_DELAY)
  }, [])

  useEffect(() => {
    resetFadeTimer()
    window.addEventListener('scroll', resetFadeTimer, { passive: true })
    window.addEventListener('mousemove', resetFadeTimer, { passive: true })
    return () => {
      window.removeEventListener('scroll', resetFadeTimer)
      window.removeEventListener('mousemove', resetFadeTimer)
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [resetFadeTimer])

  return (
    <button
      className={`tov-theme-toggle${faded ? ' tov-theme-toggle--faded' : ''}`}
      onClick={cycleTheme}
      aria-label={`Theme: ${theme}. Click to cycle.`}
    >
      {theme === 'vesper' ? (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M12 8.5A5.5 5.5 0 1 1 5.5 2c.3 0 .5.02.8.06A4 4 0 0 0 12 8.5Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      ) : theme === 'candlelight' ? (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M7 2C7 2 4 5.5 4 8a3 3 0 0 0 6 0c0-2.5-3-6-3-6Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
        </svg>
      ) : (
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <circle cx="7" cy="7" r="3" stroke="currentColor" strokeWidth="1.2" />
          <line x1="7" y1="1" x2="7" y2="3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="7" y1="11" x2="7" y2="13" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="1" y1="7" x2="3" y2="7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          <line x1="11" y1="7" x2="13" y2="7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )}
      <span className="tov-theme-toggle__label">{theme}</span>
    </button>
  )
}

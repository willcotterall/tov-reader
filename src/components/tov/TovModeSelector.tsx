'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { useReaderStore } from '@/hooks/useReaderStore'
import type { ReadingMode } from '@/types/tov'

const MODES: { key: ReadingMode; label: string }[] = [
  { key: 'read', label: 'Read' },
  { key: 'study', label: 'Study' },
  { key: 'lectio', label: 'Lectio' },
]

const FADE_DELAY = 3000

export default function TovModeSelector() {
  const mode = useReaderStore((s) => s.mode)
  const setMode = useReaderStore((s) => s.setMode)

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
    <div
      className={`tov-mode-labels${faded ? ' tov-mode-labels--faded' : ''}`}
      role="radiogroup"
      aria-label="Reading mode"
    >
      {MODES.map((m) => (
        <button
          key={m.key}
          className={`tov-mode-labels__btn${mode === m.key ? ' tov-mode-labels__btn--active' : ''}`}
          onClick={() => setMode(m.key)}
          role="radio"
          aria-checked={mode === m.key}
          aria-label={`${m.label} mode`}
        >
          {m.label}
        </button>
      ))}
    </div>
  )
}

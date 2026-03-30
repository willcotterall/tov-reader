'use client'

import { useEffect, useCallback } from 'react'
import { useReaderStore } from './useReaderStore'

export function useLectioMode(totalVerses: number) {
  const mode = useReaderStore((s) => s.mode)
  const focusIndex = useReaderStore((s) => s.lectioFocusIndex)
  const setFocus = useReaderStore((s) => s.setLectioFocus)

  const isLectio = mode === 'lectio'

  const advance = useCallback(() => {
    if (!isLectio) return
    setFocus(Math.min(focusIndex + 1, totalVerses - 1))
  }, [isLectio, focusIndex, totalVerses, setFocus])

  const retreat = useCallback(() => {
    if (!isLectio) return
    setFocus(Math.max(focusIndex - 1, 0))
  }, [isLectio, focusIndex, setFocus])

  // Keyboard navigation
  useEffect(() => {
    if (!isLectio) return

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        advance()
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        retreat()
      } else if (e.key === 'Escape') {
        useReaderStore.getState().setMode('read')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isLectio, advance, retreat])

  // Scroll focused verse into view
  useEffect(() => {
    if (!isLectio) return
    const el = document.querySelector(`[data-verse-index="${focusIndex}"]`)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [isLectio, focusIndex])

  return { isLectio, focusIndex, advance, retreat }
}

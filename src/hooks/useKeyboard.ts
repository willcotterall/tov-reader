'use client'

import { useEffect } from 'react'
import type { ReadingMode, WordAnnotation } from '@/types/tov'
import type { StudyTab } from './useReaderStore'

const TABS: StudyTab[] = ['overview', 'variants', 'scholars', 'changelog']

interface KeyboardOpts {
  mode: ReadingMode
  annotations: WordAnnotation[]
  activeAnnotation: WordAnnotation | null
  setActiveAnnotation: (a: WordAnnotation | null) => void
  studyTab: StudyTab
  setStudyTab: (t: StudyTab) => void
  toggleXray: () => void
  setCommandPaletteOpen: (open: boolean) => void
}

/**
 * useKeyboard — unified keyboard navigation for Study mode.
 *
 * Bindings:
 *   j / k         Navigate to next / prev annotated word
 *   1 / 2 / 3 / 4 Switch panel tab (overview / variants / scholars / changelog)
 *   x             Toggle X-ray interlinear
 *   ?             Dispatch 'tov:toggle-help' custom event
 *   Escape        Close active annotation panel
 *   Cmd+K / Ctrl+K Open command palette
 *
 * All bindings are suppressed when focus is inside an input or textarea,
 * and the entire hook is inert outside Study mode.
 */
export function useKeyboard(opts: KeyboardOpts) {
  const {
    mode,
    annotations,
    activeAnnotation,
    setActiveAnnotation,
    studyTab,
    setStudyTab,
    toggleXray,
    setCommandPaletteOpen,
  } = opts

  useEffect(() => {
    if (mode !== 'study') return

    function handleKeyDown(e: KeyboardEvent) {
      // Don't capture keys when focus is in an input or textarea
      const target = e.target as HTMLElement
      if (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable
      ) {
        return
      }

      // Cmd+K / Ctrl+K — command palette
      if (e.key === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setCommandPaletteOpen(true)
        return
      }

      // Single-key bindings (no modifiers)
      if (e.metaKey || e.ctrlKey || e.altKey) return

      switch (e.key) {
        case 'j': {
          // Next annotated word
          e.preventDefault()
          if (annotations.length === 0) return
          if (!activeAnnotation) {
            setActiveAnnotation(annotations[0])
            return
          }
          const currentIdx = annotations.findIndex(
            (a) => a.word_id === activeAnnotation.word_id
          )
          const nextIdx = Math.min(currentIdx + 1, annotations.length - 1)
          setActiveAnnotation(annotations[nextIdx])
          break
        }

        case 'k': {
          // Previous annotated word
          e.preventDefault()
          if (annotations.length === 0) return
          if (!activeAnnotation) {
            setActiveAnnotation(annotations[annotations.length - 1])
            return
          }
          const currentIdx = annotations.findIndex(
            (a) => a.word_id === activeAnnotation.word_id
          )
          const prevIdx = Math.max(currentIdx - 1, 0)
          setActiveAnnotation(annotations[prevIdx])
          break
        }

        case '1':
        case '2':
        case '3':
        case '4': {
          e.preventDefault()
          const tabIndex = parseInt(e.key, 10) - 1
          setStudyTab(TABS[tabIndex])
          break
        }

        case 'x': {
          e.preventDefault()
          toggleXray()
          break
        }

        case '?': {
          e.preventDefault()
          window.dispatchEvent(new CustomEvent('tov:toggle-help'))
          break
        }

        case 'Escape': {
          e.preventDefault()
          setActiveAnnotation(null)
          break
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    mode,
    annotations,
    activeAnnotation,
    setActiveAnnotation,
    studyTab,
    setStudyTab,
    toggleXray,
    setCommandPaletteOpen,
  ])
}

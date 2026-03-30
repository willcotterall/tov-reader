'use client'

import { useEffect, useCallback, useRef, useState } from 'react'
import { useReaderStore } from '@/hooks/useReaderStore'
import type { StudyTab } from '@/hooks/useReaderStore'
import type { Chapter, Verse } from '@/types/tov'
import TovOverviewTab from './TovOverviewTab'
import TovVariantsTab from './TovVariantsTab'
import TovScholarsTab from './TovScholarsTab'
import TovChangelogTab from './TovChangelogTab'
import TovLexiconOverview from './TovLexiconOverview'

interface Props {
  chapter: Chapter
}

const TABS: { key: StudyTab; label: string }[] = [
  { key: 'overview', label: 'Overview' },
  { key: 'variants', label: 'Variants' },
  { key: 'scholars', label: 'Scholars' },
  { key: 'changelog', label: 'Changelog' },
]

export default function TovEvidencePanel({ chapter }: Props) {
  const panelOpen = useReaderStore((s) => s.panelOpen)
  const setPanelOpen = useReaderStore((s) => s.setPanelOpen)
  const activeAnnotation = useReaderStore((s) => s.activeAnnotation)
  const activeLexiconEntry = useReaderStore((s) => s.activeLexiconEntry)
  const activeVerseId = useReaderStore((s) => s.activeVerseId)
  const studyTab = useReaderStore((s) => s.studyTab)
  const setStudyTab = useReaderStore((s) => s.setStudyTab)

  const panelRef = useRef<HTMLDivElement>(null)

  // Find the verse from chapter data
  const verse: Verse | null = activeVerseId
    ? chapter.verses.find((v) => v.id === activeVerseId) ?? null
    : null

  // Determine panel mode: annotation (scholarly), lexicon, or editorial
  const isLexiconMode = !activeAnnotation && !!activeLexiconEntry
  const isEditorial = !activeAnnotation && !activeLexiconEntry

  // Track the element that was focused before panel opened, to restore later
  const previousFocusRef = useRef<HTMLElement | null>(null)

  // Close on Escape + focus trap
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && panelOpen) {
        setPanelOpen(false)
        return
      }

      // Focus trap: keep Tab within the panel
      if (e.key === 'Tab' && panelOpen && panelRef.current) {
        const focusable = panelRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        )
        if (focusable.length === 0) return

        const first = focusable[0]
        const last = focusable[focusable.length - 1]

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    },
    [panelOpen, setPanelOpen]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  // Move focus into panel when it opens, restore when it closes
  useEffect(() => {
    if (panelOpen && panelRef.current) {
      previousFocusRef.current = document.activeElement as HTMLElement
      // Focus the close button as a sensible default
      const closeBtn = panelRef.current.querySelector<HTMLElement>('.tov-panel__close')
      if (closeBtn) {
        requestAnimationFrame(() => closeBtn.focus())
      }
    } else if (!panelOpen && previousFocusRef.current) {
      previousFocusRef.current.focus()
      previousFocusRef.current = null
    }
  }, [panelOpen])

  // Close on click outside (for both desktop and mobile)
  const handleBackdropClick = useCallback(() => {
    setPanelOpen(false)
  }, [setPanelOpen])

  // Build header text
  let headerTitle = ''
  let headerSubtitle = ''
  if (activeAnnotation) {
    headerTitle = `"${activeAnnotation.word}"`
    headerSubtitle = `${activeAnnotation.source_word} (${activeAnnotation.transliteration})`
  } else if (activeLexiconEntry) {
    headerTitle = `"${activeLexiconEntry.word}"`
    headerSubtitle = `${activeLexiconEntry.source_word} (${activeLexiconEntry.transliteration})`
  } else if (verse) {
    const verseNum = verse.verse
    headerTitle = `Verse ${verseNum}`
    headerSubtitle = `${chapter.book_display} ${chapter.chapter}:${verseNum}`
  }

  // Render the active tab content
  function renderTabContent() {
    // Lexicon mode: show lexicon overview instead of tabs
    if (isLexiconMode && activeLexiconEntry) {
      return <TovLexiconOverview entry={activeLexiconEntry} />
    }

    switch (studyTab) {
      case 'overview':
        return <TovOverviewTab annotation={activeAnnotation} verse={verse} />
      case 'variants':
        if (!activeAnnotation) return null
        return <TovVariantsTab annotation={activeAnnotation} />
      case 'scholars':
        if (!activeAnnotation) return null
        return <TovScholarsTab annotation={activeAnnotation} />
      case 'changelog':
        if (!verse) return null
        return <TovChangelogTab annotation={activeAnnotation} verse={verse} />
      default:
        return null
    }
  }

  // Show tab bar only for annotation (scholarly) mode — not editorial or lexicon
  const showTabs = !!activeAnnotation

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={`tov-panel__backdrop${panelOpen ? ' tov-panel__backdrop--visible' : ''}`}
        onClick={handleBackdropClick}
      />

      {/* Panel */}
      <div
        ref={panelRef}
        className={`tov-panel${panelOpen ? ' tov-panel--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Evidence panel"
      >
        {/* Mobile drag handle */}
        <div className="tov-panel__drag-handle" aria-hidden="true">
          <div className="tov-panel__drag-bar" />
        </div>

        {/* Header */}
        <div className="tov-panel__header">
          <div className="tov-panel__header-info">
            <div className="tov-panel__title">
              {headerTitle}
            </div>
            {headerSubtitle && (
              <div className="tov-panel__subtitle">
                {headerSubtitle}
              </div>
            )}
          </div>
          {/* Close button */}
          <button
            className="tov-panel__close"
            onClick={() => setPanelOpen(false)}
            aria-label="Close panel"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Tab bar — only for annotation mode */}
        {showTabs && (
          <div
            className="tov-panel__tabs"
            role="tablist"
          >
            {TABS.map((tab) => {
              const isActive = studyTab === tab.key
              return (
                <button
                  key={tab.key}
                  className={`tov-panel__tab${isActive ? ' tov-panel__tab--active' : ''}`}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setStudyTab(tab.key)}
                >
                  {tab.label}
                </button>
              )
            })}
          </div>
        )}

        {/* Tab content (scrollable) */}
        <div className="tov-panel__content">
          {panelOpen && renderTabContent()}
        </div>
      </div>
    </>
  )
}

'use client'

import { useRef, useMemo, useEffect, useLayoutEffect } from 'react'
import '@/styles/tov.css'
import { useReaderStore } from '@/hooks/useReaderStore'
import { useHydration } from '@/hooks/useHydration'
import { useReadingProgress } from '@/hooks/useReadingProgress'
import { useLectioMode } from '@/hooks/useLectioMode'
import { useKeyboard } from '@/hooks/useKeyboard'
import { useScrollAnimations } from '@/hooks/useScrollAnimations'
import type { Chapter, Verse, PassageSection } from '@/types/tov'
import TovChapterHero from './TovChapterHero'
import TovVerse from './TovVerse'
import TovSectionBreak from './TovSectionBreak'
import TovModeSelector from './TovModeSelector'
import TovTopBar from './TovTopBar'
import TovEvidencePanel from './TovEvidencePanel'
import TovLectio from './TovLectio'
import TovJourney from './TovJourney'
import TovCommandPalette from './TovCommandPalette'
import TovThemeToggle from './TovThemeToggle'

interface TovReaderProps {
  chapter: Chapter
}

/**
 * Groups verses into sections for rendering.
 * Each group has a section (if available) and its verses.
 */
function groupVersesBySections(
  verses: Verse[],
  sections: PassageSection[]
): Array<{ section: PassageSection | null; verses: Verse[] }> {
  if (!sections.length) {
    return [{ section: null, verses }]
  }

  const groups: Array<{ section: PassageSection | null; verses: Verse[] }> = []
  const sectionMap = new Map<string, PassageSection>()
  for (const s of sections) {
    sectionMap.set(s.id, s)
  }

  // Create ordered section groups
  const sectionOrder = sections.map((s) => s.id)
  const sectionGroups = new Map<string, Verse[]>()
  const ungrouped: Verse[] = []

  for (const s of sections) {
    sectionGroups.set(s.id, [])
  }

  for (const v of verses) {
    if (v.section_id && sectionGroups.has(v.section_id)) {
      sectionGroups.get(v.section_id)!.push(v)
    } else {
      // Try to find by verse number range
      let placed = false
      for (const s of sections) {
        if (v.verse >= s.verse_start && v.verse <= s.verse_end) {
          sectionGroups.get(s.id)!.push(v)
          placed = true
          break
        }
      }
      if (!placed) {
        ungrouped.push(v)
      }
    }
  }

  // Prepend ungrouped verses if any exist before first section
  if (ungrouped.length > 0) {
    groups.push({ section: null, verses: ungrouped })
  }

  for (const sId of sectionOrder) {
    const sectionVerses = sectionGroups.get(sId) || []
    if (sectionVerses.length > 0) {
      groups.push({
        section: sectionMap.get(sId)!,
        verses: sectionVerses,
      })
    }
  }

  return groups
}

export default function TovReader({ chapter }: TovReaderProps) {
  const hydrated = useHydration()
  const storeMode = useReaderStore((s) => s.mode)
  const storeFontSize = useReaderStore((s) => s.fontSize)
  const storeTheme = useReaderStore((s) => s.theme)
  const storeLayout = useReaderStore((s) => s.layout)
  const panelOpen = useReaderStore((s) => s.panelOpen)
  // Use store defaults during SSR/hydration so HTML matches, then swap to persisted values
  const mode = hydrated ? storeMode : 'read'
  const fontSize = hydrated ? storeFontSize : 20
  const theme = hydrated ? storeTheme : 'parchment'
  const layout = hydrated ? storeLayout : 'verse'
  const commandPaletteOpen = useReaderStore((s) => s.commandPaletteOpen)
  const activeAnnotation = useReaderStore((s) => s.activeAnnotation)
  const setActiveAnnotation = useReaderStore((s) => s.setActiveAnnotation)
  const studyTab = useReaderStore((s) => s.studyTab)
  const setStudyTab = useReaderStore((s) => s.setStudyTab)
  const toggleXray = useReaderStore((s) => s.toggleXray)
  const setCommandPaletteOpen = useReaderStore((s) => s.setCommandPaletteOpen)

  const mainRef = useRef<HTMLDivElement>(null)
  const progress = useReadingProgress()
  const { focusIndex } = useLectioMode(chapter.verses.length)

  // Collect all annotations for keyboard navigation
  const allAnnotations = useMemo(
    () => chapter.verses.flatMap((v) => v.annotations),
    [chapter.verses]
  )

  // Study mode keyboard shortcuts (j/k, 1-4, x, ?, Escape, Cmd+K)
  useKeyboard({
    mode,
    annotations: allAnnotations,
    activeAnnotation,
    setActiveAnnotation,
    studyTab,
    setStudyTab,
    toggleXray,
    setCommandPaletteOpen,
  })

  // GSAP scroll entrance animations (Read mode only)
  useScrollAnimations(mainRef, mode === 'read' && layout !== 'prose', theme)

  // Preserve scroll position when switching modes.
  // Study mode adds padding/borders which shifts layout height.
  // We record the anchor verse + its viewport offset BEFORE the
  // mode change, then restore it AFTER layout recalculates.
  const anchorRef = useRef<{ el: Element; offsetTop: number } | null>(null)
  const prevModeRef = useRef(mode)

  // Capture anchor before React commits the mode change to DOM
  useEffect(() => {
    // This runs after render but we capture on the NEXT mode change
    // by storing a pre-capture function
  }, [])

  // On every render, if mode is about to change, capture the anchor
  if (prevModeRef.current !== mode) {
    const container = mainRef.current
    if (container) {
      const verses = container.querySelectorAll('.tov-verse')
      let closestEl: Element | null = null
      let closestDist = Infinity

      verses.forEach((el) => {
        const rect = el.getBoundingClientRect()
        const dist = Math.abs(rect.top)
        if (dist < closestDist) {
          closestDist = dist
          closestEl = el
        }
      })

      if (closestEl !== null) {
        anchorRef.current = {
          el: closestEl,
          offsetTop: (closestEl as Element).getBoundingClientRect().top,
        }
      }
    }
  }

  useLayoutEffect(() => {
    if (prevModeRef.current === mode) return
    prevModeRef.current = mode

    const anchor = anchorRef.current
    if (!anchor) return

    // After layout: restore the anchor verse to its original viewport position
    const newRect = anchor.el.getBoundingClientRect()
    const drift = newRect.top - anchor.offsetTop
    if (Math.abs(drift) > 2) {
      window.scrollBy({ top: drift, behavior: 'instant' })
    }
    anchorRef.current = null
  }, [mode])

  const groups = useMemo(
    () => groupVersesBySections(chapter.verses, chapter.sections),
    [chapter.verses, chapter.sections]
  )

  // Track verse index across groups for lectio focus
  let globalVerseIndex = 0

  return (
    <div
      className="tov-root"
      data-mode={mode}
      data-variant="folio"
      data-theme={theme}
      data-layout={layout}
      style={{ fontSize: fontSize + 'px' }}
    >
      {/* Unified top bar — always rendered, morphs per mode */}
      <TovTopBar chapter={chapter} mode={mode} />

      {/* Reading progress indicator */}
      <div
        className="tov-progress"
        style={{ width: `${progress}%` }}
      />

      {/* Main reading area */}
      <main
        ref={mainRef}
        className="tov-main"
      >
        {/* Chapter hero — the entrance moment */}
        <TovChapterHero chapter={chapter} />

        {groups.map((group, gi) => {
          const startIndex = globalVerseIndex
          const renderedGroup = (
            <div key={group.section?.id ?? `ungrouped-${gi}`}>
              {group.section && layout !== 'prose' && (
                <TovSectionBreak
                  section={group.section}
                  isFirst={gi === 0}
                />
              )}
              {group.verses.map((verse, vi) => {
                const verseGlobalIndex = startIndex + vi
                return (
                  <TovVerse
                    key={verse.id}
                    verse={verse}
                    mode={mode}
                    verseIndex={verseGlobalIndex}
                    isLectioFocus={
                      mode === 'lectio' && verseGlobalIndex === focusIndex
                    }
                  />
                )
              })}
            </div>
          )
          globalVerseIndex += group.verses.length
          return renderedGroup
        })}

        {/* End-of-chapter journey summary */}
        <TovJourney chapter={chapter} />
      </main>

      {/* Evidence panel (always rendered for slide transitions) */}
      <TovEvidencePanel chapter={chapter} />

      {/* Lectio overlay */}
      {mode === 'lectio' && (
        <TovLectio verses={chapter.verses} focusIndex={focusIndex} />
      )}

      {/* Mode labels — bottom left */}
      <TovModeSelector />

      {/* Theme toggle — bottom right */}
      <TovThemeToggle />

      {/* Command palette */}
      {commandPaletteOpen && <TovCommandPalette chapter={chapter} />}
    </div>
  )
}

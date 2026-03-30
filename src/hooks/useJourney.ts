'use client'

import { useEffect, useMemo, useCallback } from 'react'
import { useReaderStore } from './useReaderStore'

/**
 * useJourney — gamification tracking for a single chapter.
 *
 * Calls updateStreak() on mount so that opening any chapter counts as
 * a reading day. Derives curiosity score (explored / total annotations)
 * and chapter-complete state from the persisted journey store.
 */
export function useJourney(chapterId: string, totalAnnotations: number) {
  const wordsExploredAll = useReaderStore((s) => s.journey.wordsExplored)
  const lectioVersesRaw = useReaderStore((s) => s.journey.lectioVerses)
  const lectioVersesAll = lectioVersesRaw ?? []
  const chaptersRead = useReaderStore((s) => s.journey.chaptersRead)
  const currentStreak = useReaderStore((s) => s.journey.currentStreak)
  const updateStreak = useReaderStore((s) => s.updateStreak)
  const recordChapterRead = useReaderStore((s) => s.recordChapterRead)

  // Count today as a reading day
  useEffect(() => {
    updateStreak()
  }, [updateStreak])

  // Extract the book prefix from the chapterId (e.g. "john-1" -> "john-1-")
  // so we can filter words belonging to this chapter only.
  const chapterPrefix = `${chapterId}-`

  const wordsExplored = useMemo(
    () => wordsExploredAll.filter((id) => id.startsWith(chapterPrefix)),
    [wordsExploredAll, chapterPrefix]
  )

  const lectioVerses = useMemo(
    () => lectioVersesAll.filter((id) => id.startsWith(chapterPrefix)),
    [lectioVersesAll, chapterPrefix]
  )

  const curiosityScore = useMemo(() => {
    if (totalAnnotations === 0) return 0
    return Math.round((wordsExplored.length / totalAnnotations) * 100)
  }, [wordsExplored.length, totalAnnotations])

  const isChapterComplete = chaptersRead.includes(chapterId)

  const markChapterComplete = useCallback(() => {
    recordChapterRead(chapterId)
  }, [recordChapterRead, chapterId])

  return {
    wordsExplored: wordsExplored.length,
    lectioVerses: lectioVerses.length,
    curiosityScore,
    chaptersRead,
    currentStreak,
    isChapterComplete,
    markChapterComplete,
  }
}

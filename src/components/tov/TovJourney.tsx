'use client'

import { useState, useEffect, useMemo, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useJourney } from '@/hooks/useJourney'
import { useReadingProgress } from '@/hooks/useReadingProgress'
import type { Chapter } from '@/types/tov'

// Max chapters per book — extend as more books are added
const MAX_CHAPTERS: Record<string, number> = { john: 21 }

interface TovJourneyProps {
  chapter: Chapter
}

const SCROLL_THRESHOLD = 85

/**
 * TovJourney — end-of-chapter gamification card.
 *
 * Appears after the reader scrolls past 85% of the page.
 * Shows words explored, curiosity score, reading streak,
 * and a warm acknowledgment. Designed to be quiet, not
 * celebratory -- a gentle nod of encouragement.
 */
export default function TovJourney({ chapter }: TovJourneyProps) {
  const router = useRouter()
  const progress = useReadingProgress()
  const [visible, setVisible] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  const maxCh = MAX_CHAPTERS[chapter.book] ?? 1
  const hasNextChapter = chapter.chapter < maxCh
  const nextChapterUrl = `/read/${chapter.book}/${chapter.chapter + 1}`

  const chapterId = `${chapter.book}-${chapter.chapter}`

  const totalAnnotations = useMemo(
    () => chapter.verses.reduce((sum, v) => sum + v.annotations.length, 0),
    [chapter.verses]
  )

  const {
    wordsExplored,
    lectioVerses,
    curiosityScore,
    currentStreak,
    isChapterComplete,
    markChapterComplete,
  } = useJourney(chapterId, totalAnnotations)

  const totalVerses = chapter.verses.length

  // Show once threshold is crossed
  useEffect(() => {
    if (progress >= SCROLL_THRESHOLD && !dismissed) {
      setVisible(true)
      markChapterComplete()
    }
  }, [progress, dismissed, markChapterComplete])

  if (!visible || dismissed) return null

  const isDeepReader = curiosityScore >= 100

  // Build stats array — only show non-zero stats
  const stats: { value: string; label: string }[] = []

  if (currentStreak > 0) {
    stats.push({
      value: String(currentStreak),
      label: currentStreak === 1 ? 'day streak' : 'day streak',
    })
  }

  if (wordsExplored > 0) {
    stats.push({
      value: `${wordsExplored}/${totalAnnotations}`,
      label: 'words studied',
    })
  }

  if (lectioVerses > 0) {
    stats.push({
      value: `${lectioVerses}/${totalVerses}`,
      label: 'verses meditated',
    })
  }

  return (
    <div className="tov-journey" role="status" aria-label="Chapter completion">
      <div className="tov-journey__rule" aria-hidden="true" />

      <p className="tov-journey__label">Chapter {chapter.chapter}</p>
      <h3 className="tov-journey__heading">Reading Complete</h3>

      {stats.length > 0 && (
        <div className="tov-journey__stats">
          {stats.map((stat, i) => (
            <div key={stat.label} className="tov-journey__stat-group">
              {i > 0 && <div className="tov-journey__stat-divider" />}
              <div className="tov-journey__stat">
                <span className="tov-journey__stat-value">{stat.value}</span>
                <span className="tov-journey__stat-label">{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {isDeepReader && (
        <p className="tov-journey__badge">Deep Reader</p>
      )}

      {hasNextChapter ? (
        <button
          className="tov-journey__continue"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
            setTimeout(() => router.push(nextChapterUrl), 400)
          }}
        >
          Next Chapter
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" style={{ marginLeft: 6 }}>
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : (
        <button
          className="tov-journey__continue"
          onClick={() => setDismissed(true)}
        >
          Finished
        </button>
      )}

      <div className="tov-journey__rule" aria-hidden="true" />
    </div>
  )
}

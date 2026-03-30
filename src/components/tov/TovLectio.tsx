'use client'

import { useEffect, useRef, useCallback, useState } from 'react'
import { useLectioMode } from '@/hooks/useLectioMode'
import { useReaderStore } from '@/hooks/useReaderStore'
import { useAmbientAudio } from '@/hooks/useAmbientAudio'
import type { Verse } from '@/types/tov'

interface TovLectioProps {
  verses: Verse[]
  focusIndex: number
}

const CONTROLS_FADE_DELAY = 5000
const ENTRANCE_DELAY_MS = 800
const BLACKOUT_HOLD_MS = 2000
const BLACKOUT_FADE_MS = 800
const BLACKOUT_PAUSE_MS = 400

/**
 * Compute a natural reading delay for each word.
 * Short words fly by; long words linger; punctuation breathes.
 */
function getWordDelay(word: string): number {
  const base = 300
  const lengthBonus = Math.min(word.length * 18, 120)
  let punctPause = 0
  if (/[.!?]$/.test(word)) punctPause = 400
  else if (/[;:]$/.test(word)) punctPause = 280
  else if (/[,]$/.test(word)) punctPause = 160
  else if (/[—–]$/.test(word)) punctPause = 200

  return base + lengthBonus + punctPause
}

type LectioPhase = 'reading' | 'hold' | 'blackout' | 'prompt'

/**
 * TovLectio — contemplative focused reading.
 *
 * Blackout Beat: after last word, hold 2s → fade verse out 0.8s →
 * 0.4s pause in darkness → "tap to read again" fades in (same position).
 */
export default function TovLectio({ verses, focusIndex }: TovLectioProps) {
  const mode = useReaderStore((s) => s.mode)
  const isActive = mode === 'lectio'
  const { advance, retreat, isLectio } = useLectioMode(verses.length)
  const { muted: ambientMuted, toggle: toggleAmbient } = useAmbientAudio(isActive)

  const [controlsVisible, setControlsVisible] = useState(true)
  const [entered, setEntered] = useState(false)
  const controlsTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [activeWordIndex, setActiveWordIndex] = useState(-1)
  const [phase, setPhase] = useState<LectioPhase>('reading')
  const wordTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const phaseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const currentVerse = verses[focusIndex]
  const shouldRender = !!currentVerse && isLectio && isActive

  const bookDisplay = currentVerse
    ? currentVerse.book.charAt(0).toUpperCase() + currentVerse.book.slice(1)
    : ''
  const verseRef = currentVerse
    ? `${bookDisplay} ${currentVerse.chapter}:${currentVerse.verse}`
    : ''

  const words = currentVerse ? currentVerse.text.split(/\s+/) : []
  const finished = phase === 'hold' || phase === 'blackout' || phase === 'prompt'
  const progress = activeWordIndex >= 0 && words.length > 0
    ? ((activeWordIndex + 1) / words.length) * 100
    : finished ? 100 : 0

  // Cleanup helper
  const clearAllTimers = useCallback(() => {
    if (wordTimerRef.current) clearTimeout(wordTimerRef.current)
    if (phaseTimerRef.current) clearTimeout(phaseTimerRef.current)
  }, [])

  // Entrance animation
  useEffect(() => {
    if (!shouldRender) {
      setEntered(false)
      setPhase('reading')
      return
    }
    const t = setTimeout(() => setEntered(true), 100)
    return () => clearTimeout(t)
  }, [shouldRender])

  // Auto-fade controls
  const resetControlsFade = useCallback(() => {
    setControlsVisible(true)
    if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current)
    controlsTimerRef.current = setTimeout(() => {
      setControlsVisible(false)
    }, CONTROLS_FADE_DELAY)
  }, [])

  useEffect(() => {
    if (!shouldRender) return

    resetControlsFade()

    const handleInteraction = () => resetControlsFade()
    window.addEventListener('mousemove', handleInteraction, { passive: true })
    window.addEventListener('touchstart', handleInteraction, { passive: true })

    return () => {
      window.removeEventListener('mousemove', handleInteraction)
      window.removeEventListener('touchstart', handleInteraction)
      if (controlsTimerRef.current) clearTimeout(controlsTimerRef.current)
    }
  }, [shouldRender, resetControlsFade])

  // Blackout beat sequence
  const recordLectioVerse = useReaderStore((s) => s.recordLectioVerse)

  const startBlackoutBeat = useCallback(() => {
    setActiveWordIndex(-1)
    setPhase('hold')
    if (currentVerse) recordLectioVerse(currentVerse.id)

    // Hold: verse stays visible for 2s
    phaseTimerRef.current = setTimeout(() => {
      setPhase('blackout')

      // Blackout: verse fades out (CSS handles the 0.8s transition)
      phaseTimerRef.current = setTimeout(() => {
        // After fade + pause, show prompt
        setPhase('prompt')
      }, BLACKOUT_FADE_MS + BLACKOUT_PAUSE_MS)
    }, BLACKOUT_HOLD_MS)
  }, [])

  // Advance to the next word with adaptive timing
  const advanceWord = useCallback((currentIndex: number, wordList: string[]) => {
    const nextIndex = currentIndex + 1
    if (nextIndex >= wordList.length) {
      startBlackoutBeat()
      return
    }
    setActiveWordIndex(nextIndex)
    const delay = getWordDelay(wordList[nextIndex])
    wordTimerRef.current = setTimeout(() => {
      advanceWord(nextIndex, wordList)
    }, delay)
  }, [startBlackoutBeat])

  // Start the word-by-word sequence
  const startReading = useCallback(() => {
    if (words.length === 0) return
    setPhase('reading')
    setActiveWordIndex(0)
    const delay = getWordDelay(words[0])
    wordTimerRef.current = setTimeout(() => {
      advanceWord(0, words)
    }, delay)
  }, [words, advanceWord])

  // Kick off on mount / verse change
  useEffect(() => {
    if (!shouldRender || words.length === 0) {
      setActiveWordIndex(-1)
      setPhase('reading')
      return
    }

    const startDelay = setTimeout(() => {
      startReading()
    }, ENTRANCE_DELAY_MS)

    return () => {
      clearTimeout(startDelay)
      clearAllTimers()
      setActiveWordIndex(-1)
      setPhase('reading')
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shouldRender, currentVerse?.id])

  // Replay on tap when in prompt phase
  const handleReplay = useCallback(() => {
    if (phase !== 'prompt') return
    clearAllTimers()
    startReading()
  }, [phase, startReading, clearAllTimers])

  if (!shouldRender) return null

  // Verse text opacity based on phase
  const verseTextClass = [
    'tov-lectio__verse',
    entered ? 'tov-lectio__verse--entered' : '',
    phase === 'blackout' ? 'tov-lectio__verse--blackout' : '',
    phase === 'prompt' ? 'tov-lectio__verse--blackout tov-lectio__verse--prompt' : '',
  ].filter(Boolean).join(' ')

  return (
    <>
      {/* Ambient warm gradient background */}
      <div className="tov-lectio__ambient" aria-hidden="true" />

      {/* Verse display — always occupies the same space */}
      <div
        className={verseTextClass}
        aria-live="polite"
        onClick={handleReplay}
        style={phase === 'prompt' ? { cursor: 'pointer' } : undefined}
      >
        {/* The verse text and the replay hint share the same container,
            stacked via absolute positioning so there's no layout shift */}
        <div className="tov-lectio__verse-stack">
          <p className="tov-lectio__verse-text">
            {words.map((word, i) => (
              <span
                key={`${currentVerse.id}-${i}`}
                className={`tov-lectio__word${i === activeWordIndex ? ' tov-lectio__word--active' : ''}${activeWordIndex >= 0 && i < activeWordIndex ? ' tov-lectio__word--read' : ''}${phase === 'hold' ? ' tov-lectio__word--read' : ''}`}
              >
                {word}{' '}
              </span>
            ))}
          </p>

          {/* Replay hint — absolutely positioned in same spot, fades in during prompt phase */}
          <div className={`tov-lectio__replay-hint${phase === 'prompt' ? ' tov-lectio__replay-hint--visible' : ''}`}>
            tap to read again
          </div>
        </div>

        {/* Progress line */}
        <div className="tov-lectio__progress">
          <div
            className="tov-lectio__progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Verse reference */}
        <div className="tov-lectio__verse-ref">{verseRef}</div>
      </div>

      {/* Frosted glass controls — always visible during prompt phase */}
      <div
        className={`tov-lectio${controlsVisible || phase === 'prompt' ? '' : ' tov-lectio--faded'}`}
        role="complementary"
        aria-label="Lectio Divina controls"
      >
        <div className="tov-lectio__controls">
          <button
            className="tov-lectio__nav-btn"
            onClick={() => { retreat(); resetControlsFade() }}
            disabled={focusIndex <= 0}
            aria-label="Previous verse"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 12L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <span className="tov-lectio__counter">
            {focusIndex + 1} / {verses.length}
          </span>

          <button
            className="tov-lectio__nav-btn"
            onClick={() => { advance(); resetControlsFade() }}
            disabled={focusIndex >= verses.length - 1}
            aria-label="Next verse"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 4L10 8L6 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <button
            className={`tov-lectio__ambient-btn${!ambientMuted ? ' tov-lectio__ambient-btn--active' : ''}`}
            onClick={() => { toggleAmbient(); resetControlsFade() }}
            aria-label={ambientMuted ? 'Enable ambient audio' : 'Disable ambient audio'}
            title={ambientMuted ? 'Ambient sound' : 'Mute ambient'}
          >
            {ambientMuted ? (
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 3L4.5 6H2v4h2.5L8 13V3z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="12" y1="5" x2="12" y2="11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.3" />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 3L4.5 6H2v4h2.5L8 13V3z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="currentColor" fillOpacity="0.15" />
                <path d="M11 5.5c.8.8 1.2 1.8 1.2 2.5s-.4 1.7-1.2 2.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                <path d="M13 3.5c1.3 1.3 2 3 2 4.5s-.7 3.2-2 4.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </>
  )
}

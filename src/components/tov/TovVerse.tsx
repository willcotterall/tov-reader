'use client'

import { useMemo, useCallback, useState } from 'react'
import { useReaderStore } from '@/hooks/useReaderStore'
import { useLongPress } from '@/hooks/useLongPress'
import type { Verse, WordAnnotation, LexiconEntry, ReadingMode } from '@/types/tov'
import TovWord from './TovWord'
import TovLexiconWord from './TovLexiconWord'

interface TovVerseProps {
  verse: Verse
  mode: ReadingMode
  isLectioFocus?: boolean
  verseIndex?: number
}

interface TextSegment {
  type: 'plain' | 'annotated' | 'lexicon'
  text: string
  annotation?: WordAnnotation
  lexiconEntry?: LexiconEntry
}

/**
 * buildAnnotatedText
 *
 * Splits verse text into segments, marking spans that correspond to annotations.
 * Each annotation matches ALL unclaimed occurrences of its word in the text,
 * so repeated words like "Word...Word...Word" all become clickable.
 */
function buildAnnotatedText(
  text: string,
  annotations: WordAnnotation[]
): TextSegment[] {
  if (!annotations.length) {
    return [{ type: 'plain', text }]
  }

  type MatchEntry = {
    start: number
    end: number
    annotation: WordAnnotation
  }

  const matches: MatchEntry[] = []
  const usedRanges: Array<[number, number]> = []

  for (const ann of annotations) {
    const word = ann.word
    if (!word) continue

    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = new RegExp(`(?<![\\w-])${escaped}(?![\\w-])`, 'g')
    let match: RegExpExecArray | null

    while ((match = regex.exec(text)) !== null) {
      const start = match.index
      const end = start + word.length

      const overlaps = usedRanges.some(
        ([us, ue]) => start < ue && end > us
      )
      if (!overlaps) {
        matches.push({ start, end, annotation: ann })
        usedRanges.push([start, end])
        // Don't break — match ALL occurrences of this word
      }
    }
  }

  matches.sort((a, b) => a.start - b.start)

  const segments: TextSegment[] = []
  let cursor = 0

  for (const m of matches) {
    if (m.start > cursor) {
      segments.push({
        type: 'plain',
        text: text.slice(cursor, m.start),
      })
    }
    segments.push({
      type: 'annotated',
      text: text.slice(m.start, m.end),
      annotation: m.annotation,
    })
    cursor = m.end
  }

  if (cursor < text.length) {
    segments.push({
      type: 'plain',
      text: text.slice(cursor),
    })
  }

  return segments
}

/**
 * matchLexiconWords
 *
 * Takes a plain text string and an array of lexicon entries,
 * and splits the text into plain and lexicon segments.
 */
function matchLexiconWords(
  text: string,
  entries: LexiconEntry[]
): TextSegment[] {
  if (!entries.length) return [{ type: 'plain', text }]

  type MatchEntry = {
    start: number
    end: number
    entry: LexiconEntry
  }

  const matches: MatchEntry[] = []
  const usedRanges: Array<[number, number]> = []

  for (const entry of entries) {
    const word = entry.word
    if (!word) continue

    const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    // Case-insensitive matching to handle words at start of sentences
    const regex = new RegExp(`(?<![\\w-])${escaped}(?![\\w-])`, 'gi')
    let match: RegExpExecArray | null

    while ((match = regex.exec(text)) !== null) {
      const start = match.index
      const end = start + match[0].length

      const overlaps = usedRanges.some(
        ([us, ue]) => start < ue && end > us
      )
      if (!overlaps) {
        matches.push({ start, end, entry })
        usedRanges.push([start, end])
        break // Only first unclaimed occurrence
      }
    }
  }

  matches.sort((a, b) => a.start - b.start)

  const segments: TextSegment[] = []
  let cursor = 0

  for (const m of matches) {
    if (m.start > cursor) {
      segments.push({ type: 'plain', text: text.slice(cursor, m.start) })
    }
    segments.push({
      type: 'lexicon',
      text: text.slice(m.start, m.end),
      lexiconEntry: m.entry,
    })
    cursor = m.end
  }

  if (cursor < text.length) {
    segments.push({ type: 'plain', text: text.slice(cursor) })
  }

  return segments
}

/**
 * applyLexiconEntries
 *
 * Takes the segments from buildAnnotatedText and further splits
 * 'plain' segments by matching lexicon entries, producing 'lexicon' type segments.
 */
function applyLexiconEntries(
  segments: TextSegment[],
  entries: LexiconEntry[]
): TextSegment[] {
  if (!entries.length) return segments

  const result: TextSegment[] = []
  for (const seg of segments) {
    if (seg.type !== 'plain') {
      result.push(seg)
      continue
    }
    const lexSegments = matchLexiconWords(seg.text, entries)
    result.push(...lexSegments)
  }
  return result
}

export default function TovVerse({
  verse,
  mode,
  isLectioFocus = false,
  verseIndex,
}: TovVerseProps) {
  const setActiveAnnotation = useReaderStore((s) => s.setActiveAnnotation)
  const setActiveVerseId = useReaderStore((s) => s.setActiveVerseId)
  const setPanelOpen = useReaderStore((s) => s.setPanelOpen)
  const enterLectioAtVerse = useReaderStore((s) => s.enterLectioAtVerse)
  const xrayEnabled = useReaderStore((s) => s.xrayEnabled)

  const { handlers: longPressHandlers, isHolding, holdProgress } = useLongPress({
    onLongPress: () => enterLectioAtVerse(verseIndex ?? 0),
    disabled: mode !== 'read',
  })

  const segments = useMemo(() => {
    let segs = buildAnnotatedText(verse.text, verse.annotations)
    if (mode === 'study' && verse.lexicon_entries?.length) {
      segs = applyLexiconEntries(segs, verse.lexicon_entries)
    }
    return segs
  }, [verse.text, verse.annotations, verse.lexicon_entries, mode])

  const hasAnnotations = verse.annotations.length > 0
  const hasLexiconEntries = (verse.lexicon_entries?.length ?? 0) > 0
  const hasEditorialNote = !!verse.editorial_note

  // In study mode, unannotated verses with editorial notes are tappable
  // (but not if they have lexicon entries — those handle their own clicks)
  const isStudyTappable =
    mode === 'study' && !hasAnnotations && !hasLexiconEntries && hasEditorialNote

  const handleVerseClick = useCallback(() => {
    if (!isStudyTappable) return
    setActiveAnnotation(null)
    setActiveVerseId(verse.id)
    setPanelOpen(true)
  }, [isStudyTappable, verse.id, setActiveAnnotation, setActiveVerseId, setPanelOpen])

  const isDimmed = mode === 'lectio' && !isLectioFocus

  return (
    <div
      className={`tov-verse ${isDimmed ? 'tov-verse--dimmed' : ''} ${isLectioFocus ? 'tov-verse--lectio-focus' : ''} ${isStudyTappable ? 'tov-verse--tappable' : ''} ${isHolding ? 'tov-verse--holding' : ''}`}
      style={isHolding ? { '--hold-progress': holdProgress } as React.CSSProperties : undefined}
      id={verse.id}
      data-verse-id={verse.id}
      data-verse-index={verseIndex}
      {...(mode === 'read' ? longPressHandlers : {})}
      onClick={isStudyTappable ? handleVerseClick : undefined}
      role={isStudyTappable ? 'button' : undefined}
      tabIndex={isStudyTappable ? 0 : undefined}
      onKeyDown={
        isStudyTappable
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handleVerseClick()
              }
            }
          : undefined
      }
    >
      <span className="tov-verse__text">
        <span className="tov-verse__number" aria-label={`Verse ${verse.verse}`}>
          {verse.verse}
        </span>
        {segments.map((seg, i) =>
          seg.type === 'annotated' && seg.annotation ? (
            <TovWord key={`${seg.annotation.word_id}-${i}`} annotation={seg.annotation} mode={mode} verseId={verse.id} />
          ) : seg.type === 'lexicon' && seg.lexiconEntry ? (
            <TovLexiconWord key={`${seg.lexiconEntry.word_id}-${i}`} entry={seg.lexiconEntry} />
          ) : mode === 'study' && xrayEnabled ? (
            <PlainXrayWords key={i} text={seg.text} />
          ) : (
            <span key={i}>{seg.text}</span>
          )
        )}
      </span>
    </div>
  )
}

/**
 * PlainXrayWords — renders plain (unannotated) text as interlinear x-ray blocks.
 * Each word shows a "—" dash for the source language slot, indicating the word
 * is implied in English but has no direct Greek/Hebrew equivalent. Clickable
 * to show an explanation.
 */
function PlainXrayWords({ text }: { text: string }) {
  const [activeWord, setActiveWord] = useState<string | null>(null)

  const parts = text.split(/(\s+)/)
  return (
    <>
      {parts.map((part, i) => {
        if (/^\s+$/.test(part) || part === '') {
          return <span key={i}>{part}</span>
        }
        // Skip punctuation-only tokens
        const stripped = part.replace(/[^a-zA-Z]/g, '')
        if (!stripped) {
          return <span key={i}>{part}</span>
        }
        const isActive = activeWord === `${i}-${part}`
        return (
          <span
            key={i}
            className={`tov-plain-xray tov-plain-xray--implied${isActive ? ' tov-plain-xray--active' : ''}`}
            role="button"
            tabIndex={0}
            aria-label={`${part}: implied in translation, no direct source word`}
            onClick={() => setActiveWord(isActive ? null : `${i}-${part}`)}
            onBlur={() => setActiveWord(null)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setActiveWord(isActive ? null : `${i}-${part}`)
              }
              if (e.key === 'Escape') setActiveWord(null)
            }}
          >
            <span className="tov-plain-xray__source">—</span>
            <span className="tov-plain-xray__english">{part}</span>
            {isActive && (
              <span className="tov-plain-xray__tooltip" role="tooltip">
                Implied in English — no direct {stripped.length <= 3 ? 'Greek particle' : 'source word'}. Added for natural English readability.
              </span>
            )}
          </span>
        )
      })}
    </>
  )
}

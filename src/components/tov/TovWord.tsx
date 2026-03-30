'use client'

import { useState, useCallback } from 'react'
import { useReaderStore } from '@/hooks/useReaderStore'
import type { WordAnnotation, ReadingMode } from '@/types/tov'

interface TovWordProps {
  annotation: WordAnnotation
  mode: ReadingMode
  verseId: string
}

export default function TovWord({ annotation, mode, verseId }: TovWordProps) {
  const setActiveAnnotation = useReaderStore((s) => s.setActiveAnnotation)
  const setActiveVerseId = useReaderStore((s) => s.setActiveVerseId)
  const recordWordExplored = useReaderStore((s) => s.recordWordExplored)
  const xrayEnabled = useReaderStore((s) => s.xrayEnabled)
  const panelOpen = useReaderStore((s) => s.panelOpen)
  const activeAnnotation = useReaderStore((s) => s.activeAnnotation)

  const [tooltipVisible, setTooltipVisible] = useState(false)
  const tooltipId = `tooltip-${annotation.word_id}`

  const isThisActive =
    activeAnnotation?.word_id === annotation.word_id && panelOpen

  const level = annotation.confidence_level

  const handleClick = useCallback(() => {
    if (mode === 'read') {
      if (tooltipVisible) {
        // Second click escalates to panel
        setActiveVerseId(verseId)
        setActiveAnnotation(annotation)
        recordWordExplored(annotation.word_id)
        setTooltipVisible(false)
      } else {
        // First click shows tooltip
        setTooltipVisible(true)
        recordWordExplored(annotation.word_id)
      }
    } else if (mode === 'study') {
      // Study mode: open panel immediately
      setActiveVerseId(verseId)
      setActiveAnnotation(annotation)
      recordWordExplored(annotation.word_id)
    }
  }, [
    mode,
    tooltipVisible,
    annotation,
    verseId,
    setActiveAnnotation,
    setActiveVerseId,
    recordWordExplored,
  ])

  const handleBlur = useCallback(() => {
    setTooltipVisible(false)
  }, [])

  const summaryText =
    annotation.plain_summary || annotation.translation_note

  // Parse abbreviation for x-ray
  const parsingAbbr = annotation.parsing
    ? [
        annotation.parsing.part_of_speech?.slice(0, 1)?.toUpperCase(),
        annotation.parsing.tense?.slice(0, 3),
        annotation.parsing.voice?.slice(0, 3),
        annotation.parsing.mood?.slice(0, 3),
      ]
        .filter(Boolean)
        .join('.')
    : ''

  // X-ray mode in study
  if (mode === 'study' && xrayEnabled) {
    const xrayConfidenceClass =
      level === 'high'
        ? 'tov-word--xray-high'
        : level === 'mid'
          ? 'tov-word--xray-mid'
          : 'tov-word--xray-low'

    const sourceClassName = `tov-word__xray-source${
      annotation.source_language === 'hebrew' ? ' tov-word__xray-source--rtl' : ''
    }`

    return (
      <span
        className={`tov-word tov-word--xray ${xrayConfidenceClass} ${isThisActive ? 'tov-word--active' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`${annotation.word}: ${annotation.source_word} (${annotation.transliteration}), confidence ${annotation.confidence}%`}
        onClick={handleClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            handleClick()
          }
        }}
      >
        <span className={sourceClassName}>
          {annotation.source_word}
        </span>
        <span className="tov-word__xray-english">
          {annotation.word}
        </span>
        {parsingAbbr && (
          <span className="tov-word__xray-parsing">
            {parsingAbbr}
          </span>
        )}
      </span>
    )
  }

  // Build class names for normal (read/study/lectio) mode
  const classes = ['tov-word', `tov-word--${mode}`, `tov-word--confidence-${level}`]

  if (mode === 'study') {
    classes.push('tov-word--study')
    classes.push(
      level === 'high'
        ? 'tov-word--study-high'
        : level === 'mid'
          ? 'tov-word--study-mid'
          : 'tov-word--study-low'
    )
  }

  if (mode === 'lectio') {
    classes.push('tov-word--lectio')
  }

  if (isThisActive) {
    classes.push('tov-word--active')
  }

  const tooltipDotClass =
    level === 'high'
      ? 'tov-word__tooltip-dot--high'
      : level === 'mid'
        ? 'tov-word__tooltip-dot--mid'
        : 'tov-word__tooltip-dot--low'

  return (
    <span
      className={classes.join(' ')}
      role="button"
      tabIndex={0}
      aria-label={`${annotation.word}: translated from ${annotation.source_language} "${annotation.source_word}", confidence ${annotation.confidence}%`}
      aria-describedby={tooltipVisible ? tooltipId : undefined}
      onClick={handleClick}
      onBlur={handleBlur}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleClick()
        }
        if (e.key === 'Escape') {
          setTooltipVisible(false)
        }
      }}
    >
      {annotation.word}

      {/* Read mode tooltip */}
      {mode === 'read' && tooltipVisible && (
        <span
          className="tov-word__tooltip"
          role="tooltip"
          id={tooltipId}
        >
          <span className="tov-word__tooltip-source">
            {annotation.source_word}
          </span>
          <span
            className={`tov-word__tooltip-dot ${tooltipDotClass}`}
            aria-hidden="true"
          />
          {summaryText && (
            <span className="tov-word__tooltip-text">
              {summaryText}
            </span>
          )}
        </span>
      )}
    </span>
  )
}

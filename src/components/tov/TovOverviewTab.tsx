'use client'

import { useState } from 'react'
import type { WordAnnotation, Verse } from '@/types/tov'

interface Props {
  annotation: WordAnnotation | null
  verse: Verse | null
}

export default function TovOverviewTab({ annotation, verse }: Props) {
  if (annotation) {
    return <ScholarlyOverview annotation={annotation} />
  }
  if (verse) {
    return <EditorialOverview verse={verse} />
  }
  return null
}

/* ------------------------------------------------------------------ */
/* A) Scholarly mode — annotation exists                               */
/* ------------------------------------------------------------------ */

function ScholarlyOverview({ annotation }: { annotation: WordAnnotation }) {
  const parsing = annotation.parsing

  // Collect non-null parsing fields
  const parsingFields: { label: string; value: string }[] = []
  if (parsing) {
    if (parsing.part_of_speech) parsingFields.push({ label: 'Part of Speech', value: parsing.part_of_speech })
    if (parsing.tense) parsingFields.push({ label: 'Tense', value: parsing.tense })
    if (parsing.voice) parsingFields.push({ label: 'Voice', value: parsing.voice })
    if (parsing.mood) parsingFields.push({ label: 'Mood', value: parsing.mood })
    if (parsing.person) parsingFields.push({ label: 'Person', value: parsing.person })
    if (parsing.number) parsingFields.push({ label: 'Number', value: parsing.number })
    if (parsing.gender) parsingFields.push({ label: 'Gender', value: parsing.gender })
    if (parsing.case_) parsingFields.push({ label: 'Case', value: parsing.case_ })
  }

  return (
    <div className="tov-overview">
      {/* Source word display */}
      <div className="tov-overview__source">
        <div className="tov-overview__source-word">
          {annotation.source_word}
        </div>
        <div className="tov-overview__source-translit">
          {annotation.transliteration}
        </div>
        <div className="tov-overview__source-strongs">
          {annotation.strongs_number}
        </div>
      </div>

      {/* Confidence bar */}
      <div className="tov-overview__section">
        <div className="tov-overview__confidence-header">
          <span className="tov-overview__label">Translation Confidence</span>
          <span className={`tov-overview__confidence-value tov-overview__confidence-value--${annotation.confidence_level}`}>
            {annotation.confidence}%
          </span>
        </div>
        <div className="tov-overview__confidence-track">
          <div
            className={`tov-overview__confidence-fill tov-overview__confidence-fill--${annotation.confidence_level}`}
            style={{ width: `${annotation.confidence}%` }}
          />
        </div>
      </div>

      {/* Translation note — collapsible */}
      <div className="tov-overview__section">
        <div className="tov-overview__label">Translation Note</div>
        <CollapsibleText text={annotation.translation_note} />
      </div>

      {/* Plain summary callout */}
      {annotation.plain_summary && (
        <div className="tov-overview__callout">
          <p className="tov-overview__callout-text">
            {annotation.plain_summary}
          </p>
        </div>
      )}

      {/* Alternatives */}
      {annotation.alternatives.length > 0 && (
        <div className="tov-overview__section">
          <div className="tov-overview__label">Alternative Renderings</div>
          <div className="tov-overview__alternatives">
            {annotation.alternatives.map((alt, i) => {
              const isPreferred = annotation.preferred_alternative === alt
              return (
                <span
                  key={i}
                  className={`tov-overview__alt-chip${isPreferred ? ' tov-overview__alt-chip--preferred' : ''}`}
                >
                  {alt}
                  {isPreferred && (
                    <span className="tov-overview__alt-badge">preferred</span>
                  )}
                </span>
              )
            })}
          </div>
        </div>
      )}

      {/* Parsing grid */}
      {parsingFields.length > 0 && (
        <div className="tov-overview__section">
          <div className="tov-overview__label">Parsing</div>
          <div className="tov-overview__parsing-grid">
            {parsingFields.map((field, i) => (
              <div
                key={i}
                className={`tov-overview__parsing-cell${i % 2 !== 0 ? ' tov-overview__parsing-cell--alt' : ''}`}
              >
                <div className="tov-overview__parsing-label">{field.label}</div>
                <div className="tov-overview__parsing-value">{field.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cross references */}
      {annotation.cross_references.length > 0 && (
        <div className="tov-overview__section">
          <div className="tov-overview__label">Cross References</div>
          <div className="tov-overview__refs">
            {annotation.cross_references.map((ref, i) => (
              <span key={i} className="tov-overview__ref-chip">
                {ref}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* B) Editorial mode — no annotation, show verse info                  */
/* ------------------------------------------------------------------ */

function EditorialOverview({ verse }: { verse: Verse }) {
  return (
    <div className="tov-overview tov-overview--editorial">
      {verse.editorial_note && (
        <div className="tov-overview__section">
          <div className="tov-overview__label">Editorial Note</div>
          <CollapsibleText text={verse.editorial_note} className="tov-overview__editorial-text" />
        </div>
      )}

      {verse.reading_question && (
        <div className="tov-overview__callout tov-overview__callout--question">
          <p className="tov-overview__callout-text tov-overview__callout-text--italic">
            {verse.reading_question}
          </p>
        </div>
      )}

      {!verse.editorial_note && !verse.reading_question && (
        <p className="tov-overview__empty">
          No editorial notes for this verse yet.
        </p>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Collapsible text component                                          */
/* ------------------------------------------------------------------ */

function CollapsibleText({ text, className }: { text: string; className?: string }) {
  const [expanded, setExpanded] = useState(false)
  const isLong = text.length > 120

  return (
    <div className={`tov-overview__collapsible${className ? ` ${className}` : ''}`}>
      <p className={`tov-overview__text${!expanded && isLong ? ' tov-overview__text--clamped' : ''}`}>
        {text}
      </p>
      {isLong && (
        <button
          className="tov-overview__expand-btn"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
        >
          {expanded ? 'Show less' : 'Read more'}
        </button>
      )}
    </div>
  )
}

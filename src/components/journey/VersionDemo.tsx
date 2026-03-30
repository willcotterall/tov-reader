import React from 'react'
import { journeyVerses } from '@/data/journey-verses'

interface VersionDemoProps {
  version: string
}

export default function VersionDemo({ version }: VersionDemoProps) {
  const showAnnotations = version === 'scholarly' || version === 'intelligence'

  return (
    <div className="version-demo" data-demo-version={version}>
      <div className="version-demo__ornament" aria-hidden="true">
        &#10022; &#10022; &#10022;
      </div>

      {journeyVerses.map((v) => (
        <div key={v.verse} className="version-demo__verse">
          <span className="version-demo__num">{v.verse}</span>
          <span className="version-demo__text">
            {showAnnotations ? renderAnnotated(v.text, v.annotations) : v.text}
          </span>
        </div>
      ))}

      {/* Lectio overlay (always in DOM, hidden by default) */}
      <div className="version-demo__lectio-overlay" aria-hidden="true">
        <span className="version-demo__lectio-label">Slow down. Read again.</span>
      </div>

      {/* Annotation callout (always in DOM) */}
      <div className="version-demo__callout" aria-hidden="true">
        <span className="version-demo__callout-greek">&lambda;&omicron;&gamma;&omicron;&sigmaf;</span>
        <span className="version-demo__callout-eng">
          logos &mdash; word, reason
        </span>
      </div>
    </div>
  )
}

/**
 * Renders verse text with annotated words wrapped in styled spans.
 * Handles multi-word annotations like "came into being".
 */
function renderAnnotated(
  text: string,
  annotations: { word: string; sourceWord: string; confidenceLevel: string }[]
) {
  if (annotations.length === 0) return text

  const parts: (string | React.ReactElement)[] = []
  let remaining = text
  let keyIndex = 0

  // Sort annotations by position in text (first occurrence)
  const sorted = [...annotations].sort(
    (a, b) => text.indexOf(a.word) - text.indexOf(b.word)
  )

  for (const ann of sorted) {
    const idx = remaining.indexOf(ann.word)
    if (idx === -1) continue

    // Text before the annotated word
    if (idx > 0) {
      parts.push(remaining.slice(0, idx))
    }

    // The annotated word
    parts.push(
      <span
        key={keyIndex++}
        className="version-demo__annotated"
        data-confidence={ann.confidenceLevel}
        data-source={ann.sourceWord}
      >
        {ann.word}
      </span>
    )

    remaining = remaining.slice(idx + ann.word.length)
  }

  // Remaining text after last annotation
  if (remaining) {
    parts.push(remaining)
  }

  return <>{parts}</>
}

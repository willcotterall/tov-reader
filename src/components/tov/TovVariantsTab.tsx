'use client'

import type { WordAnnotation, ManuscriptTradition } from '@/types/tov'

interface Props {
  annotation: WordAnnotation
}

const TRADITION_COLORS: Record<ManuscriptTradition, { bg: string; text: string; label: string }> = {
  alexandrian: { bg: 'rgba(59, 111, 160, 0.12)', text: '#3b6fa0', label: 'Alexandrian' },
  byzantine:   { bg: 'rgba(120, 70, 160, 0.12)', text: '#7846a0', label: 'Byzantine' },
  western:     { bg: 'rgba(184, 146, 42, 0.12)', text: '#8a6a1a', label: 'Western' },
  caesarean:   { bg: 'var(--tov-ink-ghost)', text: 'var(--tov-ink-secondary)', label: 'Caesarean' },
  mixed:       { bg: 'var(--tov-ink-ghost)', text: 'var(--tov-ink-secondary)', label: 'Mixed' },
  singular:    { bg: 'rgba(138, 42, 26, 0.12)', text: '#8a2a1a', label: 'Singular' },
}

export default function TovVariantsTab({ annotation }: Props) {
  const variants = annotation.textual_variants

  if (variants.length === 0) {
    return (
      <div
        className="tov-variants tov-variants--empty"
        style={{
          padding: 'var(--space-8) var(--space-4)',
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 14,
            color: 'var(--tov-ink-secondary)',
            fontStyle: 'italic',
          }}
        >
          No significant textual variants for this word.
        </p>
        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 12,
            color: 'var(--tov-ink-faint)',
            marginTop: 'var(--space-2)',
          }}
        >
          The manuscript tradition is unified on this reading.
        </p>
      </div>
    )
  }

  return (
    <div className="tov-variants" style={{ padding: 'var(--space-4) 0' }}>
      {/* Chosen reading */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          padding: 'var(--space-3) var(--space-4)',
          background: 'var(--confidence-high-bg)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid rgba(45, 106, 63, 0.15)',
          marginBottom: 'var(--space-4)',
        }}
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
          <circle cx="8" cy="8" r="8" fill="var(--confidence-high)" />
          <path d="M5 8l2 2 4-4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <div
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: 11,
              fontWeight: 600,
              color: 'var(--confidence-high)',
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              marginBottom: 2,
            }}
          >
            Chosen Reading
          </div>
          <span
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 18,
              fontStyle: 'italic',
              color: 'var(--tov-ink)',
            }}
          >
            {annotation.source_word}
          </span>
          <span
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: 13,
              color: 'var(--tov-ink-secondary)',
              marginLeft: 'var(--space-2)',
            }}
          >
            &ldquo;{annotation.word}&rdquo;
          </span>
        </div>
      </div>

      {/* Variant cards */}
      {variants.map((variant, i) => {
        const tradition = TRADITION_COLORS[variant.tradition]
        return (
          <div
            key={i}
            className="tov-variants__card"
            style={{
              padding: 'var(--space-4)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--tov-border)',
              marginBottom: 'var(--space-3)',
              background: 'var(--tov-surface)',
            }}
          >
            {/* Variant reading + tradition badge */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                justifyContent: 'space-between',
                gap: 'var(--space-2)',
                marginBottom: 'var(--space-3)',
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 18,
                    fontStyle: 'italic',
                    color: 'var(--tov-ink)',
                    lineHeight: 1.3,
                  }}
                >
                  {variant.reading}
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: 13,
                    color: 'var(--tov-ink-secondary)',
                    marginTop: 2,
                  }}
                >
                  &ldquo;{variant.reading_english}&rdquo;
                </div>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: 10,
                  fontWeight: 600,
                  padding: '3px 8px',
                  borderRadius: 'var(--radius-full)',
                  background: tradition.bg,
                  color: tradition.text,
                  textTransform: 'uppercase',
                  letterSpacing: '0.04em',
                  whiteSpace: 'nowrap',
                  flexShrink: 0,
                }}
              >
                {tradition.label}
              </span>
            </div>

            {/* Git diff style comparison */}
            <div
              style={{
                fontFamily: 'var(--font-mono)',
                fontSize: 12,
                lineHeight: 1.6,
                borderRadius: 'var(--radius-sm)',
                overflow: 'hidden',
                marginBottom: 'var(--space-3)',
                border: '1px solid var(--tov-border)',
              }}
            >
              <div
                style={{
                  padding: '4px 10px',
                  background: 'rgba(45, 106, 63, 0.06)',
                  color: 'var(--confidence-high)',
                }}
              >
                <span style={{ opacity: 0.5, marginRight: 6 }}>+</span>
                {annotation.source_word} &mdash; &ldquo;{annotation.word}&rdquo;
              </div>
              <div
                style={{
                  padding: '4px 10px',
                  background: 'rgba(138, 42, 26, 0.06)',
                  color: 'var(--confidence-low)',
                }}
              >
                <span style={{ opacity: 0.5, marginRight: 6 }}>&minus;</span>
                {variant.reading} &mdash; &ldquo;{variant.reading_english}&rdquo;
              </div>
            </div>

            {/* Manuscripts */}
            <div style={{ marginBottom: 'var(--space-3)' }}>
              <div style={miniLabel}>Manuscripts</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginTop: 4 }}>
                {variant.manuscripts.map((ms, j) => (
                  <span
                    key={j}
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 11,
                      padding: '2px 6px',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--tov-ink-ghost)',
                      color: 'var(--tov-ink-secondary)',
                    }}
                  >
                    {ms}
                  </span>
                ))}
              </div>
            </div>

            {/* Scholarly weight */}
            <div style={{ marginBottom: variant.date_range || variant.notes ? 'var(--space-3)' : 0 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 4,
                }}
              >
                <span style={miniLabel}>Scholarly Weight</span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--tov-ink-secondary)',
                  }}
                >
                  {variant.scholarly_weight}%
                </span>
              </div>
              <div
                style={{
                  height: 4,
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--tov-ink-ghost)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${variant.scholarly_weight}%`,
                    borderRadius: 'var(--radius-full)',
                    background: tradition.text,
                    transition: 'width var(--duration-normal) var(--ease-out)',
                  }}
                />
              </div>
            </div>

            {/* Date range */}
            {variant.date_range && (
              <div style={{ marginBottom: variant.notes ? 'var(--space-2)' : 0 }}>
                <span style={miniLabel}>Date Range: </span>
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--tov-ink-secondary)',
                  }}
                >
                  {variant.date_range}
                </span>
              </div>
            )}

            {/* Notes */}
            {variant.notes && (
              <p
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: 13,
                  lineHeight: 1.5,
                  color: 'var(--tov-ink-secondary)',
                  margin: 'var(--space-2) 0 0',
                }}
              >
                {variant.notes}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

const miniLabel: React.CSSProperties = {
  fontFamily: 'var(--font-ui)',
  fontSize: 10,
  fontWeight: 600,
  color: 'var(--tov-ink-faint)',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
}

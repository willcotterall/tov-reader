'use client'

import type { WordAnnotation, Verse, ChangeLogEntry } from '@/types/tov'

interface Props {
  annotation: WordAnnotation | null
  verse: Verse
}

export default function TovChangelogTab({ annotation, verse }: Props) {
  // Show entries relevant to the active annotation first, fall back to all verse entries
  const annotationEntries = annotation
    ? verse.change_log.filter(
        (e) =>
          e.words_affected.includes(annotation.word_id) ||
          e.words_affected.length === 0
      )
    : []
  const filtered = annotationEntries.length > 0 ? annotationEntries : verse.change_log

  // Build a merged, deduplicated timeline from verse changelog
  const entries = [...filtered].sort((a, b) => {
    // Newest first: compare by version descending, then by date descending
    const versionCompare = compareVersions(b.version, a.version)
    if (versionCompare !== 0) return versionCompare
    return new Date(b.date).getTime() - new Date(a.date).getTime()
  })

  const hasNoChanges = entries.length === 0

  // Determine the initial version to show
  const introducedVersion = annotation?.version_introduced ?? verse.version

  return (
    <div className="tov-changelog" style={{ padding: 'var(--space-4) 0' }}>
      {/* Annotation-level summary at top */}
      {annotation && (
        <div
          style={{
            padding: 'var(--space-3) var(--space-4)',
            background: 'var(--tov-ink-ghost)',
            borderRadius: 'var(--radius-md)',
            marginBottom: 'var(--space-4)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'var(--space-2)',
              marginBottom: 'var(--space-1)',
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: 13,
                fontWeight: 600,
                color: 'var(--tov-ink)',
              }}
            >
              &ldquo;{annotation.word}&rdquo;
            </span>
            <span style={versionBadgeStyle}>v{annotation.version_introduced}</span>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: 12,
              color: 'var(--tov-ink-secondary)',
              lineHeight: 1.4,
            }}
          >
            {annotation.last_changed ? (
              <>
                Last changed{' '}
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                  {formatDate(annotation.last_changed)}
                </span>
                {annotation.change_author && (
                  <> by {annotation.change_author}</>
                )}
              </>
            ) : (
              'No changes since introduction.'
            )}
          </div>
          {annotation.change_description && (
            <p
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: 13,
                color: 'var(--tov-ink)',
                lineHeight: 1.5,
                marginTop: 'var(--space-2)',
                marginBottom: 0,
              }}
            >
              {annotation.change_description}
            </p>
          )}
        </div>
      )}

      {/* Empty state */}
      {hasNoChanges && (
        <div
          style={{
            padding: 'var(--space-6) var(--space-4)',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              color: 'var(--tov-ink-secondary)',
              marginBottom: 'var(--space-2)',
            }}
          >
            First published in <span style={versionBadgeStyle}>v{introducedVersion}</span>
          </div>
          <p
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: 14,
              color: 'var(--tov-ink-faint)',
              fontStyle: 'italic',
              margin: 0,
            }}
          >
            No changes yet.
          </p>
        </div>
      )}

      {/* Timeline */}
      {entries.length > 0 && (
        <div className="tov-changelog__timeline" style={{ position: 'relative' }}>
          {/* Vertical line */}
          <div
            style={{
              position: 'absolute',
              left: 11,
              top: 8,
              bottom: 8,
              width: 2,
              background: 'var(--tov-border-strong)',
              borderRadius: 1,
            }}
          />

          {entries.map((entry, i) => (
            <TimelineNode key={`${entry.version}-${i}`} entry={entry} isFirst={i === 0} />
          ))}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Timeline node                                                       */
/* ------------------------------------------------------------------ */

function TimelineNode({ entry, isFirst }: { entry: ChangeLogEntry; isFirst: boolean }) {
  const hasDiff = entry.previous_rendering && entry.new_rendering

  return (
    <div
      className="tov-changelog__node"
      style={{
        position: 'relative',
        paddingLeft: 32,
        paddingBottom: 'var(--space-4)',
      }}
    >
      {/* Dot on timeline */}
      <div
        style={{
          position: 'absolute',
          left: 6,
          top: 4,
          width: 12,
          height: 12,
          borderRadius: '50%',
          background: isFirst ? 'var(--tov-accent)' : 'var(--tov-ink-faint)',
          border: '2px solid var(--tov-surface)',
          boxShadow: isFirst ? '0 0 0 2px var(--tov-accent-light)' : 'none',
          zIndex: 1,
        }}
      />

      {/* Content */}
      <div
        style={{
          padding: 'var(--space-3) var(--space-4)',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--tov-border)',
          background: 'var(--tov-surface)',
        }}
      >
        {/* Header row: version + date */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 'var(--space-2)',
            marginBottom: 'var(--space-2)',
          }}
        >
          <span style={versionBadgeStyle}>v{entry.version}</span>
          <span
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
              color: 'var(--tov-ink-faint)',
            }}
          >
            {formatDate(entry.date)}
          </span>
        </div>

        {/* Author */}
        <div
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 12,
            color: 'var(--tov-ink-secondary)',
            marginBottom: 'var(--space-2)',
          }}
        >
          {entry.author}
        </div>

        {/* Description */}
        <p
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 14,
            lineHeight: 1.6,
            color: 'var(--tov-ink)',
            margin: 0,
          }}
        >
          {entry.description}
        </p>

        {/* Git diff */}
        {hasDiff && (
          <div
            className="tov-changelog__diff"
            style={{
              marginTop: 'var(--space-3)',
              borderRadius: 'var(--radius-sm)',
              overflow: 'hidden',
              border: '1px solid var(--tov-border)',
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              lineHeight: 1.7,
            }}
          >
            {/* Diff header */}
            <div
              style={{
                padding: '4px 10px',
                background: 'var(--tov-ink-ghost)',
                borderBottom: '1px solid var(--tov-border)',
                fontSize: 10,
                color: 'var(--tov-ink-faint)',
                letterSpacing: '0.04em',
              }}
            >
              diff --tov a/{entry.words_affected[0] ?? 'word'} b/{entry.words_affected[0] ?? 'word'}
            </div>
            {/* Removed line */}
            <div
              style={{
                padding: '6px 10px',
                background: 'var(--confidence-low-bg)',
                color: 'var(--confidence-low)',
              }}
            >
              <span style={{ opacity: 0.5, userSelect: 'none' }}>- </span>
              {entry.previous_rendering}
            </div>
            {/* Added line */}
            <div
              style={{
                padding: '6px 10px',
                background: 'var(--confidence-high-bg)',
                color: 'var(--confidence-high)',
              }}
            >
              <span style={{ opacity: 0.5, userSelect: 'none' }}>+ </span>
              {entry.new_rendering}
            </div>
          </div>
        )}

        {/* Words affected chips */}
        {entry.words_affected.length > 0 && !hasDiff && (
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 4,
              marginTop: 'var(--space-2)',
            }}
          >
            {entry.words_affected.map((wid, j) => (
              <span
                key={j}
                style={{
                  fontFamily: 'var(--font-mono)',
                  fontSize: 10,
                  padding: '2px 6px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--tov-ink-ghost)',
                  color: 'var(--tov-ink-faint)',
                }}
              >
                {wid}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const versionBadgeStyle: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 11,
  fontWeight: 600,
  padding: '2px 8px',
  borderRadius: 'var(--radius-full)',
  background: 'var(--tov-ink-ghost)',
  color: 'var(--tov-ink)',
  letterSpacing: '0.02em',
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return iso
  }
}

function compareVersions(a: string, b: string): number {
  const pa = a.split('.').map(Number)
  const pb = b.split('.').map(Number)
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const na = pa[i] ?? 0
    const nb = pb[i] ?? 0
    if (na !== nb) return na - nb
  }
  return 0
}

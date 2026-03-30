'use client'

import { useState, useEffect, useRef, useMemo } from 'react'
import { useReaderStore } from '@/hooks/useReaderStore'
import type { Chapter, WordAnnotation } from '@/types/tov'

interface Props {
  chapter: Chapter
}

interface SearchResult {
  type: 'verse' | 'annotation' | 'source' | 'strongs'
  verseId: string
  verseRef: string        // "John 1:1"
  matchText: string       // the matched text snippet
  annotation: WordAnnotation | null
}

export default function TovCommandPalette({ chapter }: Props) {
  const commandPaletteOpen = useReaderStore((s) => s.commandPaletteOpen)
  const setCommandPaletteOpen = useReaderStore((s) => s.setCommandPaletteOpen)
  const selectVerse = useReaderStore((s) => s.selectVerse)
  const setActiveAnnotation = useReaderStore((s) => s.setActiveAnnotation)
  const setActiveVerseId = useReaderStore((s) => s.setActiveVerseId)
  const setPanelOpen = useReaderStore((s) => s.setPanelOpen)

  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const resultsRef = useRef<HTMLDivElement>(null)

  // Build search index
  const searchIndex = useMemo(() => {
    const items: SearchResult[] = []
    const bookDisplay = chapter.book.charAt(0).toUpperCase() + chapter.book.slice(1)

    for (const verse of chapter.verses) {
      const verseRef = `${bookDisplay} ${chapter.chapter}:${verse.verse}`

      // Index verse text
      items.push({
        type: 'verse',
        verseId: verse.id,
        verseRef,
        matchText: verse.text,
        annotation: null,
      })

      // Index each annotation
      for (const ann of verse.annotations) {
        items.push({
          type: 'annotation',
          verseId: verse.id,
          verseRef,
          matchText: ann.word,
          annotation: ann,
        })
        items.push({
          type: 'source',
          verseId: verse.id,
          verseRef,
          matchText: `${ann.source_word} (${ann.transliteration})`,
          annotation: ann,
        })
        items.push({
          type: 'strongs',
          verseId: verse.id,
          verseRef,
          matchText: ann.strongs_number,
          annotation: ann,
        })
      }
    }
    return items
  }, [chapter])

  // Filter results
  const results = useMemo(() => {
    if (!query.trim()) return []
    const q = query.toLowerCase().trim()
    const matched = searchIndex.filter((item) =>
      item.matchText.toLowerCase().includes(q) ||
      item.verseRef.toLowerCase().includes(q)
    )
    // Deduplicate by verseId+type+matchText, limit to 20
    const seen = new Set<string>()
    const deduped: SearchResult[] = []
    for (const item of matched) {
      const key = `${item.verseId}-${item.type}-${item.matchText}`
      if (!seen.has(key)) {
        seen.add(key)
        deduped.push(item)
      }
      if (deduped.length >= 20) break
    }
    return deduped
  }, [query, searchIndex])

  // Reset on open/close
  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('')
      setSelectedIndex(0)
      // Focus input after render
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [commandPaletteOpen])

  // Reset selected index when results change
  useEffect(() => {
    setSelectedIndex(0)
  }, [results.length])

  // Keyboard navigation
  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex((prev) => Math.min(prev + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex((prev) => Math.max(prev - 1, 0))
    } else if (e.key === 'Enter' && results.length > 0) {
      e.preventDefault()
      handleSelect(results[selectedIndex])
    } else if (e.key === 'Escape') {
      e.preventDefault()
      setCommandPaletteOpen(false)
    }
  }

  // Scroll selected item into view
  useEffect(() => {
    if (resultsRef.current) {
      const selected = resultsRef.current.children[selectedIndex] as HTMLElement
      if (selected) {
        selected.scrollIntoView({ block: 'nearest' })
      }
    }
  }, [selectedIndex])

  // Handle result selection
  function handleSelect(result: SearchResult) {
    selectVerse(result.verseId)
    setActiveVerseId(result.verseId)

    if (result.annotation) {
      setActiveAnnotation(result.annotation)
      setPanelOpen(true)
    }

    setCommandPaletteOpen(false)

    // Scroll to the verse element
    setTimeout(() => {
      const el = document.getElementById(result.verseId)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }
    }, 100)
  }

  // Global Cmd+K listener
  useEffect(() => {
    function handleGlobalKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        setCommandPaletteOpen(!commandPaletteOpen)
      }
      if (e.key === 'Escape' && commandPaletteOpen) {
        setCommandPaletteOpen(false)
      }
    }
    document.addEventListener('keydown', handleGlobalKey)
    return () => document.removeEventListener('keydown', handleGlobalKey)
  }, [commandPaletteOpen, setCommandPaletteOpen])

  if (!commandPaletteOpen) return null

  const TYPE_BADGES: Record<string, { label: string; color: string; bg: string }> = {
    verse:      { label: 'Verse', color: 'var(--tov-ink-secondary)', bg: 'var(--tov-ink-ghost)' },
    annotation: { label: 'Word', color: 'var(--tov-accent)', bg: 'var(--tov-accent-light)' },
    source:     { label: 'Source', color: 'var(--confidence-high)', bg: 'var(--confidence-high-bg)' },
    strongs:    { label: "Strong's", color: 'var(--tov-gold)', bg: 'var(--tov-gold-light)' },
  }

  return (
    <>
      {/* Backdrop */}
      <div
        className="tov-command-palette__backdrop"
        onClick={() => setCommandPaletteOpen(false)}
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(42, 36, 32, 0.5)',
          zIndex: 10000,
        }}
      />

      {/* Palette */}
      <div
        className="tov-command-palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        style={{
          position: 'fixed',
          top: '20%',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 10001,
          width: 520,
          maxWidth: '90vw',
          maxHeight: '60vh',
          background: 'var(--tov-surface)',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-lg)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          border: '1px solid var(--tov-border)',
        }}
      >
        {/* Search input */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-3)',
            padding: 'var(--space-3) var(--space-4)',
            borderBottom: '1px solid var(--tov-border)',
          }}
        >
          {/* Search icon */}
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0, color: 'var(--tov-ink-faint)' }}>
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
            <line x1="11" y1="11" x2="14" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search words, verses, annotations..."
            style={{
              flex: 1,
              background: 'none',
              border: 'none',
              outline: 'none',
              fontFamily: 'var(--font-ui)',
              fontSize: 15,
              color: 'var(--tov-ink)',
              padding: '4px 0',
            }}
          />
          {/* Esc badge */}
          <kbd
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 10,
              padding: '2px 6px',
              borderRadius: 'var(--radius-sm)',
              background: 'var(--tov-ink-ghost)',
              border: '1px solid var(--tov-border)',
              color: 'var(--tov-ink-faint)',
              flexShrink: 0,
            }}
          >
            esc
          </kbd>
        </div>

        {/* Results */}
        <div
          ref={resultsRef}
          className="tov-command-palette__results"
          style={{
            overflowY: 'auto',
            maxHeight: 'calc(60vh - 56px)',
            WebkitOverflowScrolling: 'touch',
          }}
        >
          {query.trim() && results.length === 0 && (
            <div
              style={{
                padding: 'var(--space-6) var(--space-4)',
                textAlign: 'center',
                fontFamily: 'var(--font-ui)',
                fontSize: 14,
                color: 'var(--tov-ink-faint)',
              }}
            >
              No results for &ldquo;{query}&rdquo;
            </div>
          )}

          {results.map((result, i) => {
            const badge = TYPE_BADGES[result.type]
            const isSelected = i === selectedIndex
            return (
              <button
                key={`${result.verseId}-${result.type}-${i}`}
                onClick={() => handleSelect(result)}
                onMouseEnter={() => setSelectedIndex(i)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                  padding: 'var(--space-3) var(--space-4)',
                  background: isSelected ? 'var(--tov-ink-ghost)' : 'transparent',
                  border: 'none',
                  borderBottom: '1px solid var(--tov-border)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'background var(--duration-fast) ease',
                }}
              >
                {/* Verse reference */}
                <span
                  style={{
                    fontFamily: 'var(--font-mono)',
                    fontSize: 11,
                    color: 'var(--tov-ink-faint)',
                    whiteSpace: 'nowrap',
                    minWidth: 60,
                  }}
                >
                  {result.verseRef}
                </span>

                {/* Match text */}
                <span
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: 13,
                    color: 'var(--tov-ink)',
                    flex: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {highlightMatch(result.matchText, query)}
                </span>

                {/* Type badge */}
                <span
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: 9,
                    fontWeight: 600,
                    padding: '2px 6px',
                    borderRadius: 'var(--radius-full)',
                    background: badge.bg,
                    color: badge.color,
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                    whiteSpace: 'nowrap',
                    flexShrink: 0,
                  }}
                >
                  {badge.label}
                </span>
              </button>
            )
          })}

          {!query.trim() && (
            <div
              style={{
                padding: 'var(--space-6) var(--space-4)',
                textAlign: 'center',
                fontFamily: 'var(--font-ui)',
                fontSize: 13,
                color: 'var(--tov-ink-faint)',
              }}
            >
              Start typing to search this chapter...
            </div>
          )}
        </div>
      </div>
    </>
  )
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function highlightMatch(text: string, query: string): React.ReactNode {
  if (!query.trim()) return text
  const q = query.toLowerCase()
  const lower = text.toLowerCase()
  const idx = lower.indexOf(q)
  if (idx === -1) return text

  const before = text.slice(0, idx)
  const match = text.slice(idx, idx + query.length)
  const after = text.slice(idx + query.length)

  // Truncate long text to show match in context
  const maxLen = 80
  let displayBefore = before
  let displayAfter = after
  if (text.length > maxLen) {
    const contextLen = Math.floor((maxLen - match.length) / 2)
    if (before.length > contextLen) {
      displayBefore = '...' + before.slice(-contextLen)
    }
    if (after.length > contextLen) {
      displayAfter = after.slice(0, contextLen) + '...'
    }
  }

  return (
    <>
      {displayBefore}
      <span
        style={{
          fontWeight: 700,
          color: 'var(--tov-accent)',
          textDecoration: 'underline',
          textDecorationColor: 'var(--tov-accent-light)',
          textUnderlineOffset: 2,
        }}
      >
        {match}
      </span>
      {displayAfter}
    </>
  )
}

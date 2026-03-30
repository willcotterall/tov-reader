'use client'

import { useCallback } from 'react'
import { useReaderStore } from '@/hooks/useReaderStore'
import type { LexiconEntry } from '@/types/tov'

interface Props {
  entry: LexiconEntry
}

export default function TovLexiconWord({ entry }: Props) {
  const setActiveLexiconEntry = useReaderStore((s) => s.setActiveLexiconEntry)
  const activeLexiconEntry = useReaderStore((s) => s.activeLexiconEntry)
  const recordWordExplored = useReaderStore((s) => s.recordWordExplored)
  const xrayEnabled = useReaderStore((s) => s.xrayEnabled)
  const panelOpen = useReaderStore((s) => s.panelOpen)

  const isActive = activeLexiconEntry?.word_id === entry.word_id && panelOpen

  const handleClick = useCallback(() => {
    setActiveLexiconEntry(entry)
    recordWordExplored(entry.word_id)
  }, [entry, setActiveLexiconEntry, recordWordExplored])

  // X-ray mode
  if (xrayEnabled) {
    return (
      <span
        className={`tov-lexicon-word tov-lexicon-word--xray ${isActive ? 'tov-lexicon-word--active' : ''}`}
        role="button"
        tabIndex={0}
        aria-label={`${entry.word}: ${entry.source_word} (${entry.transliteration})`}
        onClick={handleClick}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick() } }}
      >
        <span className="tov-lexicon-word__xray-source">
          {entry.source_word}
        </span>
        <span className="tov-lexicon-word__xray-english">
          {entry.word}
        </span>
      </span>
    )
  }

  return (
    <span
      className={`tov-lexicon-word ${isActive ? 'tov-lexicon-word--active' : ''}`}
      role="button"
      tabIndex={0}
      aria-label={`${entry.word}: from ${entry.source_language} "${entry.source_word}"`}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick() } }}
    >
      {entry.word}
    </span>
  )
}

'use client'

import { useReaderStore } from '@/hooks/useReaderStore'
import type { Chapter } from '@/types/tov'

const WORDS = [
  '', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten',
  'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen',
  'Eighteen', 'Nineteen', 'Twenty', 'Twenty-One',
]

function numberToWord(n: number): string {
  return WORDS[n] || String(n)
}

interface Props {
  chapter: Chapter
}

export default function TovChapterHero({ chapter }: Props) {
  const theme = useReaderStore((s) => s.theme)
  const bookShort = chapter.book.charAt(0).toUpperCase() + chapter.book.slice(1)
  const chapterWord = numberToWord(chapter.chapter)

  // Book-level illustration — same crest/symbol for all chapters of a book
  const illustrationSrc = theme === 'parchment'
    ? `/illustrations/${chapter.book}-1-crest-light.png`
    : `/illustrations/${chapter.book}-1-crest-dark.png`

  // Parchment: tight crest composition — illustration + kicker + title as one mark
  if (theme === 'parchment') {
    return (
      <header className="tov-hero tov-hero--folio tov-hero--crest">
        <div className="tov-hero__crest-mark">
          <img
            className="tov-hero__crest-img"
            src={`/illustrations/${chapter.book}-1-crest-light.png`}
            alt=""
            aria-hidden="true"
          />
          <p className="tov-hero__crest-kicker">The Gospel According to</p>
          <h1 className="tov-hero__crest-title">{bookShort}</h1>
        </div>
        <p className="tov-hero__crest-chapter">Chapter {chapterWord}</p>
      </header>
    )
  }

  // Candlelight: large badge above the kicker, no divider
  if (theme === 'candlelight') {
    return (
      <header className="tov-hero tov-hero--folio tov-hero--badge">
        <div className="tov-hero__badge-img" aria-hidden="true">
          <img src={illustrationSrc} alt="" />
        </div>
        <div className="tov-hero__folio-group1">
          <p className="tov-hero__folio-kicker">The Gospel According to</p>
          <h1 className="tov-hero__folio-title">{bookShort}</h1>
        </div>
        <p className="tov-hero__folio-chapter tov-hero__folio-chapter--badge">Chapter {chapterWord}</p>
      </header>
    )
  }

  // Vesper (default): large ghosted background illustration
  return (
    <header className="tov-hero tov-hero--folio">
      <div className="tov-hero__folio-bg" aria-hidden="true">
        <img
          className="tov-hero__folio-bg-img"
          src={illustrationSrc}
          alt=""
        />
      </div>
      <div className="tov-hero__folio-group1">
        <p className="tov-hero__folio-kicker">The Gospel According to</p>
        <h1 className="tov-hero__folio-title">{bookShort}</h1>
      </div>
      <div className="tov-hero__folio-group2">
        <div className="tov-hero__folio-rule" aria-hidden="true">
          <span className="tov-hero__folio-rule-diamond">&#x25C7;</span>
        </div>
        <p className="tov-hero__folio-chapter">Chapter {chapterWord}</p>
      </div>
    </header>
  )
}

'use client'

import { useState, useEffect, useCallback, useRef } from 'react'
import { useReaderStore } from '@/hooks/useReaderStore'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import type { Chapter, ReadingMode } from '@/types/tov'
import { getConfidenceBreakdown } from '@/types/tov'

interface Props {
  chapter: Chapter
  mode: ReadingMode
}

const SHORTCUTS = [
  { keys: ['j', 'k'], description: 'Navigate between annotations' },
  { keys: ['1', '2', '3', '4'], description: 'Switch panel tabs' },
  { keys: ['x'], description: 'Toggle X-ray interlinear' },
  { keys: ['\u2318', 'K'], description: 'Open command palette' },
  { keys: ['Esc'], description: 'Close panel / palette' },
  { keys: ['?'], description: 'Toggle keyboard shortcuts' },
]

interface BibleBook {
  name: string
  chapters: number
  available: boolean
  availableChapters?: number[]
  testament: 'OT' | 'NT' | 'DC'  // DC = deuterocanonical
}

const BIBLE_BOOKS_PROTESTANT: BibleBook[] = [
  // Old Testament
  { name: 'Genesis', chapters: 50, available: false, testament: 'OT' },
  { name: 'Exodus', chapters: 40, available: false, testament: 'OT' },
  { name: 'Leviticus', chapters: 27, available: false, testament: 'OT' },
  { name: 'Numbers', chapters: 36, available: false, testament: 'OT' },
  { name: 'Deuteronomy', chapters: 34, available: false, testament: 'OT' },
  { name: 'Joshua', chapters: 24, available: false, testament: 'OT' },
  { name: 'Judges', chapters: 21, available: false, testament: 'OT' },
  { name: 'Ruth', chapters: 4, available: false, testament: 'OT' },
  { name: '1 Samuel', chapters: 31, available: false, testament: 'OT' },
  { name: '2 Samuel', chapters: 24, available: false, testament: 'OT' },
  { name: '1 Kings', chapters: 22, available: false, testament: 'OT' },
  { name: '2 Kings', chapters: 25, available: false, testament: 'OT' },
  { name: '1 Chronicles', chapters: 29, available: false, testament: 'OT' },
  { name: '2 Chronicles', chapters: 36, available: false, testament: 'OT' },
  { name: 'Ezra', chapters: 10, available: false, testament: 'OT' },
  { name: 'Nehemiah', chapters: 13, available: false, testament: 'OT' },
  { name: 'Esther', chapters: 10, available: false, testament: 'OT' },
  { name: 'Job', chapters: 42, available: false, testament: 'OT' },
  { name: 'Psalms', chapters: 150, available: false, testament: 'OT' },
  { name: 'Proverbs', chapters: 31, available: false, testament: 'OT' },
  { name: 'Ecclesiastes', chapters: 12, available: false, testament: 'OT' },
  { name: 'Song of Solomon', chapters: 8, available: false, testament: 'OT' },
  { name: 'Isaiah', chapters: 66, available: false, testament: 'OT' },
  { name: 'Jeremiah', chapters: 52, available: false, testament: 'OT' },
  { name: 'Lamentations', chapters: 5, available: false, testament: 'OT' },
  { name: 'Ezekiel', chapters: 48, available: false, testament: 'OT' },
  { name: 'Daniel', chapters: 12, available: false, testament: 'OT' },
  { name: 'Hosea', chapters: 14, available: false, testament: 'OT' },
  { name: 'Joel', chapters: 3, available: false, testament: 'OT' },
  { name: 'Amos', chapters: 9, available: false, testament: 'OT' },
  { name: 'Obadiah', chapters: 1, available: false, testament: 'OT' },
  { name: 'Jonah', chapters: 4, available: false, testament: 'OT' },
  { name: 'Micah', chapters: 7, available: false, testament: 'OT' },
  { name: 'Nahum', chapters: 3, available: false, testament: 'OT' },
  { name: 'Habakkuk', chapters: 3, available: false, testament: 'OT' },
  { name: 'Zephaniah', chapters: 3, available: false, testament: 'OT' },
  { name: 'Haggai', chapters: 2, available: false, testament: 'OT' },
  { name: 'Zechariah', chapters: 14, available: false, testament: 'OT' },
  { name: 'Malachi', chapters: 4, available: false, testament: 'OT' },
  // New Testament
  { name: 'Matthew', chapters: 28, available: false, testament: 'NT' },
  { name: 'Mark', chapters: 16, available: false, testament: 'NT' },
  { name: 'Luke', chapters: 24, available: false, testament: 'NT' },
  { name: 'John', chapters: 21, available: true, availableChapters: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21], testament: 'NT' },
  { name: 'Acts', chapters: 28, available: false, testament: 'NT' },
  { name: 'Romans', chapters: 16, available: false, testament: 'NT' },
  { name: '1 Corinthians', chapters: 16, available: false, testament: 'NT' },
  { name: '2 Corinthians', chapters: 13, available: false, testament: 'NT' },
  { name: 'Galatians', chapters: 6, available: false, testament: 'NT' },
  { name: 'Ephesians', chapters: 6, available: false, testament: 'NT' },
  { name: 'Philippians', chapters: 4, available: false, testament: 'NT' },
  { name: 'Colossians', chapters: 4, available: false, testament: 'NT' },
  { name: '1 Thessalonians', chapters: 5, available: false, testament: 'NT' },
  { name: '2 Thessalonians', chapters: 3, available: false, testament: 'NT' },
  { name: '1 Timothy', chapters: 6, available: false, testament: 'NT' },
  { name: '2 Timothy', chapters: 4, available: false, testament: 'NT' },
  { name: 'Titus', chapters: 3, available: false, testament: 'NT' },
  { name: 'Philemon', chapters: 1, available: false, testament: 'NT' },
  { name: 'Hebrews', chapters: 13, available: false, testament: 'NT' },
  { name: 'James', chapters: 5, available: false, testament: 'NT' },
  { name: '1 Peter', chapters: 5, available: false, testament: 'NT' },
  { name: '2 Peter', chapters: 3, available: false, testament: 'NT' },
  { name: '1 John', chapters: 5, available: false, testament: 'NT' },
  { name: '2 John', chapters: 1, available: false, testament: 'NT' },
  { name: '3 John', chapters: 1, available: false, testament: 'NT' },
  { name: 'Jude', chapters: 1, available: false, testament: 'NT' },
  { name: 'Revelation', chapters: 22, available: false, testament: 'NT' },
]

const DEUTEROCANONICAL: BibleBook[] = [
  { name: 'Tobit', chapters: 14, available: false, testament: 'DC' },
  { name: 'Judith', chapters: 16, available: false, testament: 'DC' },
  { name: 'Wisdom', chapters: 19, available: false, testament: 'DC' },
  { name: 'Sirach', chapters: 51, available: false, testament: 'DC' },
  { name: 'Baruch', chapters: 6, available: false, testament: 'DC' },
  { name: '1 Maccabees', chapters: 16, available: false, testament: 'DC' },
  { name: '2 Maccabees', chapters: 15, available: false, testament: 'DC' },
]

type NavFilter = 'all' | 'ot' | 'nt' | 'dc'

export default function TovTopBar({ chapter, mode }: Props) {
  const xrayEnabled = useReaderStore((s) => s.xrayEnabled)
  const toggleXray = useReaderStore((s) => s.toggleXray)
  const theme = useReaderStore((s) => s.theme)
  const layout = useReaderStore((s) => s.layout)
  const toggleLayout = useReaderStore((s) => s.toggleLayout)

  const [showShortcuts, setShowShortcuts] = useState(false)
  const [navOpen, setNavOpen] = useState(false)
  const [navBook, setNavBook] = useState<string | null>(null)
  const [navFilter, setNavFilter] = useState<NavFilter>('all')
  const [showApocrypha, setShowApocrypha] = useState(false)
  const [chronological, setChronological] = useState(false)
  const navListRef = useRef<HTMLDivElement>(null)
  const [idleFaded, setIdleFaded] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const idleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const barRef = useRef<HTMLDivElement>(null)
  const navRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  // Fade topbar to 20% after 4s idle (read mode only)
  const resetIdleTimer = useCallback(() => {
    setIdleFaded(false)
    if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    if (mode === 'read') {
      idleTimerRef.current = setTimeout(() => setIdleFaded(true), 4000)
    }
  }, [mode])

  useEffect(() => {
    resetIdleTimer()
    const handleScroll = () => {
      resetIdleTimer()
      setScrolled(window.scrollY > 60)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('mousemove', resetIdleTimer, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('mousemove', resetIdleTimer)
      if (idleTimerRef.current) clearTimeout(idleTimerRef.current)
    }
  }, [resetIdleTimer])

  const allAnnotations = chapter.verses.flatMap((v) => v.annotations)
  const breakdown = getConfidenceBreakdown(allAnnotations)

  const bookDisplay = chapter.book.charAt(0).toUpperCase() + chapter.book.slice(1)

  const total = breakdown.total || 1
  const highPct = (breakdown.high / total) * 100
  const midPct = (breakdown.mid / total) * 100

  // Close nav on outside click
  useEffect(() => {
    if (!navOpen) return
    const handleClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setNavOpen(false)
        setNavBook(null)
      }
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [navOpen])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      const target = e.target as HTMLElement
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable) {
        return
      }
      if (e.key === '?' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault()
        setShowShortcuts((prev) => !prev)
      }
    },
    []
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  useEffect(() => {
    if (reducedMotion || !barRef.current) return
    const gsapInit = async () => {
      const gsap = (await import('gsap')).default
      if (mode === 'lectio') {
        gsap.to(barRef.current, { autoAlpha: 0, y: -20, xPercent: -50, duration: 0.3, ease: 'power2.in' })
      } else {
        gsap.to(barRef.current, { autoAlpha: 1, y: 0, xPercent: -50, duration: 0.35, ease: 'power2.out' })
      }
    }
    gsapInit()
  }, [mode, reducedMotion])

  // Build full book list
  const allBooks: BibleBook[] = showApocrypha
    ? [...BIBLE_BOOKS_PROTESTANT, ...DEUTEROCANONICAL]
    : BIBLE_BOOKS_PROTESTANT

  // Filter based on navFilter
  const filteredBooks = navFilter === 'all'
    ? allBooks
    : allBooks.filter((b) => b.testament === navFilter.toUpperCase())

  const selectedBook = navBook ? allBooks.find((b) => b.name === navBook) : null

  // Group books by testament for display (when showing all)
  const groupedSections = navFilter === 'all'
    ? [
        { label: 'Old Testament', books: filteredBooks.filter((b) => b.testament === 'OT') },
        ...(showApocrypha ? [{ label: 'Apocrypha', books: filteredBooks.filter((b) => b.testament === 'DC') }] : []),
        { label: 'New Testament', books: filteredBooks.filter((b) => b.testament === 'NT') },
      ]
    : [{ label: null as string | null, books: filteredBooks }]

  // Scroll current book into view when dropdown opens
  useEffect(() => {
    if (!navOpen || navBook || !navListRef.current) return
    const timer = setTimeout(() => {
      const current = navListRef.current?.querySelector('.tov-topbar__nav-book--current') as HTMLElement | null
      if (current) {
        current.scrollIntoView({ block: 'start', behavior: 'instant' })
        // Scroll back a bit so current book is near top but not flush
        if (navListRef.current) {
          navListRef.current.scrollTop = Math.max(0, navListRef.current.scrollTop - 32)
        }
      }
    }, 50)
    return () => clearTimeout(timer)
  }, [navOpen, navBook])

  const renderBookButton = (book: BibleBook) => (
    <button
      key={book.name}
      className={`tov-topbar__nav-book${!book.available ? ' tov-topbar__nav-book--locked' : ''}${book.name.toLowerCase() === chapter.book ? ' tov-topbar__nav-book--current' : ''}`}
      onClick={() => book.available ? setNavBook(book.name) : undefined}
      disabled={!book.available}
    >
      <span>{book.name}</span>
      {!book.available && (
        <span className="tov-topbar__nav-soon">soon</span>
      )}
      {book.available && (
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
          <path d="M4 2.5L6.5 5L4 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </button>
  )

  // Shared dropdown content
  const navDropdown = navOpen ? (
    <div className="tov-topbar__nav-dropdown" ref={navListRef}>
      {!navBook ? (
        <>
          {/* Filter tabs */}
          <div className="tov-topbar__nav-controls">
            <div className="tov-topbar__nav-canon-row">
              {([['all', 'All'], ['ot', 'OT'], ['nt', 'NT']] as [NavFilter, string][]).map(([key, label]) => (
                <button
                  key={key}
                  className={`tov-topbar__nav-canon-btn${navFilter === key ? ' tov-topbar__nav-canon-btn--active' : ''}`}
                  onClick={() => setNavFilter(key)}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="tov-topbar__nav-toggles">
              <button
                className={`tov-topbar__nav-pill${showApocrypha ? ' tov-topbar__nav-pill--active' : ''}`}
                onClick={() => setShowApocrypha((p) => !p)}
              >
                Apocrypha
              </button>
              <button
                className="tov-topbar__nav-pill tov-topbar__nav-pill--disabled"
                disabled
                title="Chronological order coming soon"
              >
                Chronological
              </button>
            </div>
          </div>

          {groupedSections.map((section, si) => (
            <div key={si}>
              {section.label && (
                <div className="tov-topbar__nav-section-label">{section.label}</div>
              )}
              <div className="tov-topbar__nav-list">
                {section.books.map(renderBookButton)}
              </div>
            </div>
          ))}
        </>
      ) : (
        <>
          <button className="tov-topbar__nav-back" onClick={() => setNavBook(null)}>
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M6.5 2.5L4 5L6.5 7.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {navBook}
          </button>
          <div className="tov-topbar__nav-chapters">
            {Array.from({ length: selectedBook?.chapters ?? 0 }, (_, i) => {
              const ch = i + 1
              const isAvailable = selectedBook?.availableChapters?.includes(ch)
              const isCurrent = navBook.toLowerCase() === chapter.book && ch === chapter.chapter
              return (
                <a
                  key={ch}
                  href={isAvailable ? `/read/${navBook.toLowerCase()}/${ch}` : undefined}
                  className={`tov-topbar__nav-ch${!isAvailable ? ' tov-topbar__nav-ch--locked' : ''}${isCurrent ? ' tov-topbar__nav-ch--current' : ''}`}
                  onClick={isAvailable ? () => setNavOpen(false) : (e) => e.preventDefault()}
                >
                  {ch}
                </a>
              )
            })}
          </div>
          {selectedBook && selectedBook.availableChapters && (
            <div className="tov-topbar__nav-note">
              {selectedBook.availableChapters.length} of {selectedBook.chapters} chapters translated
            </div>
          )}
        </>
      )}
    </div>
  ) : null

  // Study controls (shared across variants)
  const studyControls = mode === 'study' ? (
    <div className="tov-topbar__study-controls">
      <div className="tov-topbar__spectrum" title={`${breakdown.high} high, ${breakdown.mid} mid, ${breakdown.low} low confidence`}>
        <div className="tov-topbar__spectrum-bar">
          <div
            className="tov-topbar__spectrum-fill tov-topbar__spectrum-fill--high"
            style={{ width: `${highPct}%` }}
          />
          <div
            className="tov-topbar__spectrum-fill tov-topbar__spectrum-fill--mid"
            style={{ width: `${midPct}%` }}
          />
        </div>
        <span className="tov-topbar__spectrum-label">
          {breakdown.total} annotations
        </span>
      </div>

      <div className="tov-topbar__controls">
        {chapter.open_critiques > 0 && (
          <span className="tov-topbar__critiques">
            {chapter.open_critiques} open
          </span>
        )}

        <button
          className={`tov-topbar__xray${xrayEnabled ? ' tov-topbar__xray--active' : ''}`}
          onClick={toggleXray}
          aria-label={xrayEnabled ? 'Disable X-ray interlinear' : 'Enable X-ray interlinear'}
          aria-pressed={xrayEnabled}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="1" y="1" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.2" />
            <line x1="1" y1="5" x2="13" y2="5" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1" />
            <line x1="1" y1="9" x2="13" y2="9" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1" />
            <line x1="5" y1="1" x2="5" y2="13" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1" />
            <line x1="9" y1="1" x2="9" y2="13" stroke="currentColor" strokeWidth="1" strokeDasharray="2 1" />
          </svg>
          X-ray
        </button>

        <button
          className={`tov-topbar__help-btn${showShortcuts ? ' tov-topbar__help-btn--active' : ''}`}
          onClick={() => setShowShortcuts((prev) => !prev)}
          aria-label="Keyboard shortcuts"
        >
          ?
        </button>
      </div>
    </div>
  ) : null

  return (
    <>
      <div
        className={`tov-topbar tov-topbar--folio${idleFaded && !navOpen ? ' tov-topbar--idle' : ''}${scrolled ? ' tov-topbar--scrolled' : ''}`}
        data-mode={mode}
        ref={barRef}
        style={reducedMotion ? {
          opacity: mode === 'lectio' ? 0 : 1,
          visibility: mode === 'lectio' ? 'hidden' : 'visible',
        } : undefined}
      >
        <div className="tov-topbar__folio" ref={navRef}>
          <button
            className="tov-topbar__nav-trigger"
            onClick={() => { setNavOpen((p) => !p); setNavBook(null) }}
            aria-expanded={navOpen}
            aria-haspopup="true"
          >
            <span className="tov-topbar__folio-book">{bookDisplay}</span>
            <span className="tov-topbar__folio-dot">&middot;</span>
            <span className="tov-topbar__folio-ch">Chapter {chapter.chapter}</span>
            <svg className={`tov-topbar__chevron${navOpen ? ' tov-topbar__chevron--open' : ''}`} width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
              <path d="M2.5 4L5 6.5L7.5 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          {navDropdown}

          {mode === 'read' && (
            <button
              className={`tov-topbar__layout-toggle${layout === 'prose' ? ' tov-topbar__layout-toggle--active' : ''}`}
              onClick={toggleLayout}
              aria-label={layout === 'prose' ? 'Switch to verse layout' : 'Switch to prose layout'}
              title={layout === 'prose' ? 'Verse layout' : 'Prose layout'}
            >
              {layout === 'verse' ? (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <line x1="2" y1="3" x2="12" y2="3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="2" y1="7" x2="10" y2="7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="2" y1="11" x2="12" y2="11" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <line x1="2" y1="3" x2="12" y2="3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="2" y1="5.5" x2="8" y2="5.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="2" y1="8" x2="11" y2="8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  <line x1="2" y1="10.5" x2="7" y2="10.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          )}
        </div>

        {studyControls}
      </div>

      {/* Keyboard shortcuts overlay */}
      {showShortcuts && (
        <>
          <div
            className="tov-topbar__shortcuts-backdrop"
            onClick={() => setShowShortcuts(false)}
            role="presentation"
          />
          <div
            className="tov-topbar__shortcuts"
            role="dialog"
            aria-label="Keyboard shortcuts"
          >
            <div className="tov-topbar__shortcuts-title">
              Keyboard Shortcuts
            </div>
            <div className="tov-topbar__shortcuts-list">
              {SHORTCUTS.map((shortcut, i) => (
                <div key={i} className="tov-topbar__shortcut-row">
                  <span className="tov-topbar__shortcut-desc">
                    {shortcut.description}
                  </span>
                  <div className="tov-topbar__shortcut-keys">
                    {shortcut.keys.map((key, j) => (
                      <kbd key={j} className="tov-topbar__kbd">
                        {key}
                      </kbd>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <button
              className="tov-topbar__shortcuts-close"
              onClick={() => setShowShortcuts(false)}
            >
              Close
            </button>
          </div>
        </>
      )}
    </>
  )
}

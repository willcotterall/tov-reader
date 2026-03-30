import type { Metadata } from 'next'
import ReaderPage from './ReaderPage'
import john1 from '@/data/john/1'
import john2 from '@/data/john/2'
import john3 from '@/data/john/3'
import john4 from '@/data/john/4'
import john5 from '@/data/john/5'
import john6 from '@/data/john/6'
import john7 from '@/data/john/7'
import john8 from '@/data/john/8'
import john9 from '@/data/john/9'
import john10 from '@/data/john/10'
import john11 from '@/data/john/11'
import john12 from '@/data/john/12'
import john13 from '@/data/john/13'
import john14 from '@/data/john/14'
import john15 from '@/data/john/15'
import john16 from '@/data/john/16'
import john17 from '@/data/john/17'
import john18 from '@/data/john/18'
import john19 from '@/data/john/19'
import john20 from '@/data/john/20'
import john21 from '@/data/john/21'
import type { Chapter } from '@/types/tov'

// Static data lookup — all 21 chapters of John
const JOHN_CHAPTERS: Record<number, Chapter> = {
  1: john1, 2: john2, 3: john3, 4: john4, 5: john5,
  6: john6, 7: john7, 8: john8, 9: john9, 10: john10,
  11: john11, 12: john12, 13: john13, 14: john14, 15: john15,
  16: john16, 17: john17, 18: john18, 19: john19, 20: john20,
  21: john21,
}

function getChapter(book: string, chapter: number): Chapter | null {
  if (book === 'john') return JOHN_CHAPTERS[chapter] ?? null
  return null
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ book: string; chapter: string }>
}): Promise<Metadata> {
  const { book, chapter: ch } = await params
  const data = getChapter(book, parseInt(ch))
  if (!data) {
    return { title: 'Not Found — TOV' }
  }
  return {
    title: `${data.book_display} ${data.chapter} — TOV: The Open Version`,
    description: `Read ${data.book_display} chapter ${data.chapter} in TOV — the open, transparent Bible translation. ${data.overall_confidence}% translation confidence, ${data.open_critiques} open critiques.`,
  }
}

export default async function Page({
  params,
}: {
  params: Promise<{ book: string; chapter: string }>
}) {
  const { book, chapter: ch } = await params
  const data = getChapter(book, parseInt(ch))

  if (!data) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: 'var(--paper)' }}>
        <div className="text-center">
          <h1
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'var(--text-3xl)',
              color: 'var(--ink)',
              marginBottom: 'var(--space-4)',
            }}
          >
            Chapter Not Yet Available
          </h1>
          <p
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: 'var(--text-base)',
              color: 'var(--ink-3)',
            }}
          >
            TOV is a living translation. This chapter hasn&apos;t been translated yet.
          </p>
          <a
            href="/read/john/1"
            className="inline-block mt-6 px-6 py-2 rounded-full"
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: 'var(--text-sm)',
              fontWeight: 500,
              background: 'var(--gold)',
              color: '#fff',
            }}
          >
            Read John 1
          </a>
        </div>
      </div>
    )
  }

  return <ReaderPage chapter={data} />
}

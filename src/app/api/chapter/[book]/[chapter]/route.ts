import type { NextRequest } from 'next/server'
import { getChapter } from '@/data/john/index'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ book: string; chapter: string }> }
) {
  const { book, chapter } = await params
  const chapterNum = parseInt(chapter)

  if (isNaN(chapterNum)) {
    return Response.json(
      { error: 'Invalid chapter number', book, chapter },
      { status: 400 }
    )
  }

  const data = getChapter(book, chapterNum)
  if (data) {
    return Response.json(data)
  }

  return Response.json(
    {
      error: 'Chapter not found',
      book,
      chapter: chapterNum,
      message: 'This chapter has not yet been translated in TOV.',
    },
    { status: 404 }
  )
}

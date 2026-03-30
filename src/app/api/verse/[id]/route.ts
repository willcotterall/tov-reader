import type { NextRequest } from 'next/server'
import { findVerse } from '@/data/john/index'

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params

  const verse = findVerse(id)

  if (!verse) {
    return Response.json(
      { error: 'Verse not found', id },
      { status: 404 }
    )
  }

  return Response.json(verse)
}

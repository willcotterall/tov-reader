'use client'

import TovReader from '@/components/tov/TovReader'
import type { Chapter } from '@/types/tov'

interface Props {
  chapter: Chapter
}

export default function ReaderPage({ chapter }: Props) {
  return <TovReader chapter={chapter} />
}

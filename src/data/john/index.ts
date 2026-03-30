import type { Chapter } from '@/types/tov'
import john1 from './1'
import john2 from './2'
import john3 from './3'
import john4 from './4'
import john5 from './5'
import john6 from './6'
import john7 from './7'
import john8 from './8'
import john9 from './9'
import john10 from './10'
import john11 from './11'
import john12 from './12'
import john13 from './13'
import john14 from './14'
import john15 from './15'
import john16 from './16'
import john17 from './17'
import john18 from './18'
import john19 from './19'
import john20 from './20'
import john21 from './21'

export const JOHN_CHAPTERS: Record<number, Chapter> = {
  1: john1, 2: john2, 3: john3, 4: john4, 5: john5,
  6: john6, 7: john7, 8: john8, 9: john9, 10: john10,
  11: john11, 12: john12, 13: john13, 14: john14, 15: john15,
  16: john16, 17: john17, 18: john18, 19: john19, 20: john20,
  21: john21,
}

export function getChapter(book: string, chapter: number): Chapter | null {
  if (book === 'john') return JOHN_CHAPTERS[chapter] ?? null
  return null
}

export function findVerse(id: string) {
  for (const ch of Object.values(JOHN_CHAPTERS)) {
    const verse = ch.verses.find((v) => v.id === id)
    if (verse) return verse
  }
  return null
}

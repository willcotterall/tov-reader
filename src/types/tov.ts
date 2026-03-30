// ============================================================
// TOV Bible Reader — Core Type System
//
// This is the spine of the application. Every component, API route,
// and data file depends on these types. Changes here cascade everywhere.
// ============================================================

/** Confidence thresholds: high >= 88%, mid 75-87%, low < 75% */
export type ConfidenceLevel = 'high' | 'mid' | 'low'

export type ManuscriptTradition =
  | 'alexandrian'   // P66, P75, Sinaiticus, Vaticanus — generally earliest/best
  | 'byzantine'     // Majority text tradition — generally later, harmonized
  | 'western'       // D (Bezae), Old Latin — expansive, paraphrastic
  | 'caesarean'     // P45, family 13 — debated as distinct family
  | 'mixed'         // Cross-tradition witnesses
  | 'singular'      // Unique to one manuscript

export type TheoSignificance = 'low' | 'medium' | 'high' | 'critical'

export type SourceLanguage = 'greek' | 'hebrew' | 'aramaic'

export type ReadingMode = 'read' | 'study' | 'lectio'

/** Grammatical parsing for source-language words */
export interface Parsing {
  part_of_speech: string       // noun, verb, adjective, etc.
  tense?: string               // present, aorist, perfect, etc.
  voice?: string               // active, middle, passive
  mood?: string                // indicative, subjunctive, imperative, etc.
  person?: string              // 1st, 2nd, 3rd
  number?: string              // singular, plural
  gender?: string              // masculine, feminine, neuter
  case_?: string               // nominative, genitive, dative, accusative, vocative
                               // underscore avoids collision with JS reserved word
}

export interface TextualVariant {
  reading: string              // the Greek/Hebrew text of this variant
  reading_english: string      // English rendering of the variant
  manuscripts: string[]        // e.g. ["P66", "P75", "Sinaiticus"]
  tradition: ManuscriptTradition
  scholarly_weight: number     // 0-100 — relative weight of this reading
  date_range?: string          // approximate manuscript date range, e.g. "200-400 CE"
  notes: string
}

export interface ScholarNote {
  scholar_id: string
  scholar_name: string
  affiliation: string
  specialization: string
  note: string
  date: string                 // ISO 8601
  avatar_initials: string
  avatar_color: string         // hex
}

export interface Critique {
  id: string
  author: string
  author_role: string          // e.g. "NT Scholar", "Translator", "Community"
  content: string
  proposed_rendering: string | null
  votes: number
  status: 'open' | 'resolved' | 'rejected'
  date: string                 // ISO 8601
  resolution_note: string | null
}

export interface ChangeLogEntry {
  version: string              // semver, e.g. "0.5.0"
  date: string                 // ISO 8601
  author: string
  description: string
  words_affected: string[]     // word_ids
  previous_rendering?: string  // what the text said before
  new_rendering?: string       // what it says now
}

export interface WordAnnotation {
  word: string                 // the English word as rendered
  word_id: string              // unique ID, e.g. "john-1-1-logos"

  source_language: SourceLanguage
  source_word: string          // original language word
  transliteration: string
  strongs_number: string       // e.g. "G3056"
  parsing: Parsing | null

  confidence: number           // 0-100
  confidence_level: ConfidenceLevel
  translation_note: string     // explanation of translation decision
  alternatives: string[]       // other plausible renderings
  preferred_alternative: string | null  // if the team leans toward a change

  textual_variants: TextualVariant[]
  has_major_variant: boolean   // true if substantive variant with >20% weight

  version_introduced: string   // semver when this word/annotation entered TOV
  last_changed: string | null  // ISO date of last change
  change_description: string | null
  change_author: string | null

  scholar_notes: ScholarNote[]
  critiques: Critique[]
  cross_references: string[]   // e.g. ["Gen 1:1", "Prov 8:22-23"]
  theological_significance: TheoSignificance
  plain_summary?: string       // One-sentence plain-English "why this translation"
}

/** Basic lexicon data for content words without scholarly annotations */
export interface LexiconEntry {
  word: string              // English word as rendered
  word_id: string           // unique ID, e.g. "john-1-2-autos"
  source_language: SourceLanguage
  source_word: string       // Greek/Hebrew original
  transliteration: string
  strongs_number: string    // e.g. "G846"
  parsing: Parsing | null
  gloss: string             // short definition
}

export interface Verse {
  id: string                   // "john-1-1"
  book: string                 // "john"
  chapter: number
  verse: number
  text: string                 // the full rendered English text of the verse
  annotations: WordAnnotation[]
  lexicon_entries?: LexiconEntry[]
  version: string              // current version, e.g. "0.5.2"
  last_changed: string | null  // ISO date
  has_changes: boolean         // true if any word changed in latest version
  change_log: ChangeLogEntry[]
  is_section_start: boolean
  section_id: string | null
  editorial_note?: string      // AI-generated contextual note (warm editorial voice)
  reading_question?: string    // Reflective question for the reader
}

export interface PassageSection {
  id: string                   // "john-1-prologue"
  label: string                // "The Prologue: Word Made Flesh"
  verse_start: number
  verse_end: number
  thematic_note: string | null
}

export interface Chapter {
  book: string                 // "john"
  book_display: string         // "The Gospel According to John"
  chapter: number
  version: string              // overall chapter version
  last_updated: string         // ISO date
  overall_confidence: number   // aggregate confidence 0-100
  contested_decisions: number  // count of low-confidence words
  open_critiques: number       // count of unresolved critique threads
  scholar_count: number        // unique scholars who have contributed
  sections: PassageSection[]
  verses: Verse[]
  update_log: ChangeLogEntry[]
}

// ============================================================
// Derived / UI-facing types
// ============================================================

/** For the sidebar confidence ring */
export interface ConfidenceBreakdown {
  high: number    // count of high-confidence annotations
  mid: number
  low: number
  total: number
}

/** For search results */
export interface SearchResult {
  verse_id: string
  book_display: string
  chapter: number
  verse: number
  text: string
  match_start: number          // character offset of match
  match_end: number
}

/** For the AI ask box */
export interface AIQuestion {
  question: string
  context_verse_id: string | null
  context_chapter: string      // "john-1"
}

export interface AIResponse {
  answer: string
  citations: string[]          // verse references cited
  confidence_note: string | null
}

/** Book metadata for navigation */
export interface BookMeta {
  id: string                   // "john"
  display: string              // "John"
  full_display: string         // "The Gospel According to John"
  testament: 'OT' | 'NT'
  chapter_count: number
  available: boolean           // whether TOV has translated this book yet
}

/** For version diff display */
export interface VersionDiff {
  verse_id: string
  word_id: string
  old_rendering: string
  new_rendering: string
  version_from: string
  version_to: string
  reason: string
}

// ============================================================
// Utility functions for types
// ============================================================

export function getConfidenceLevel(confidence: number): ConfidenceLevel {
  if (confidence >= 88) return 'high'
  if (confidence >= 75) return 'mid'
  return 'low'
}

export function getConfidenceBreakdown(annotations: WordAnnotation[]): ConfidenceBreakdown {
  const breakdown: ConfidenceBreakdown = { high: 0, mid: 0, low: 0, total: annotations.length }
  for (const a of annotations) {
    breakdown[a.confidence_level]++
  }
  return breakdown
}

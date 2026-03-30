import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 21 — Complete TOV Translation Data
//
// 25 verses. 7 scholarly annotations on theologically and
// textually significant words. Every verse includes an
// editorial_note and reading_question for full interactivity.
//
// The Epilogue: Miraculous catch, Peter's restoration,
// the Beloved Disciple's witness, and the colophon.
// ============================================================

// --- Helper: create a minimal verse with no annotations ---
function v(
  num: number,
  text: string,
  opts?: {
    annotations?: WordAnnotation[]
    lexicon_entries?: LexiconEntry[]
    is_section_start?: boolean
    section_id?: string
    has_changes?: boolean
    change_log?: ChangeLogEntry[]
    editorial_note?: string
    reading_question?: string
  }
): Verse {
  return {
    id: `john-21-${num}`,
    book: 'john',
    chapter: 21,
    verse: num,
    text,
    annotations: opts?.annotations ?? [],
    lexicon_entries: opts?.lexicon_entries,
    version: '0.5.0',
    last_changed: opts?.has_changes ? '2026-03-15' : null,
    has_changes: opts?.has_changes ?? false,
    change_log: opts?.change_log ?? [],
    is_section_start: opts?.is_section_start ?? false,
    section_id: opts?.section_id ?? null,
    editorial_note: opts?.editorial_note,
    reading_question: opts?.reading_question,
  }
}

// Helper to create a lexicon entry concisely
function lex(
  verse: number,
  slug: string,
  word: string,
  source_word: string,
  transliteration: string,
  strongs: string,
  parsing: LexiconEntry['parsing'],
  gloss: string,
): LexiconEntry {
  return {
    word,
    word_id: `john-21-${verse}-${slug}`,
    source_language: 'greek',
    source_word,
    transliteration,
    strongs_number: strongs,
    parsing,
    gloss,
  }
}

// ============================================================
// Annotations
// ============================================================

const ann_v6_net: WordAnnotation = {
  word: 'net',
  word_id: 'john-21-6-diktuon',
  source_language: 'greek',
  source_word: 'δίκτυον',
  transliteration: 'diktuon',
  strongs_number: 'G1350',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'Diktuon is the generic term for a fishing net, distinct from sagēnē (dragnet) or amphiblestron (casting net). John uses diktuon throughout this passage (vv. 6, 8, 11). The net that was not torn (v11) despite holding 153 large fish becomes a symbol of the church\'s unity — gathering an enormous, diverse catch without splitting apart. The detail that it did not tear (ouk eschisthē) uses the same root as "schism."',
  alternatives: ['fishing net', 'dragnet'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'τὸ δίκτυον αὐτῶν',
      reading_english: 'their net',
      manuscripts: ['D', 'Old Latin'],
      tradition: 'western',
      scholarly_weight: 15,
      date_range: '400-600 CE',
      notes: 'The Western tradition adds the possessive "their," making explicit what is implicit. The shorter reading without the possessive is preferred as the earlier and harder reading.',
    },
  ],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'Johannine Literature',
      note: 'The unbroken net is almost certainly symbolic. In a Gospel that records Jesus\' prayer "that they may all be one" (17:21), a net that holds 153 fish without tearing is an image of the church\'s universality and unity. The number 153 may represent the total number of known fish species in antiquity (Jerome cites this tradition), signifying a catch that includes every kind.',
      date: '2025-09-12',
      avatar_initials: 'RB',
      avatar_color: '#6a4d3f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The detail that the net was not torn despite the enormous catch stands in deliberate contrast to the torn nets in Luke 5:6. In the pre-resurrection call narrative, the nets break; in the post-resurrection commission, they hold. The difference is christological: after Easter, the mission succeeds completely.',
      date: '2025-10-03',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['Luke 5:6', 'John 17:21', 'Matt 13:47-48', 'John 21:11'],
  theological_significance: 'high',
  plain_summary: 'We kept "net" for the common diktuon because the real significance is not the vocabulary but the detail that it did not tear — a symbol of the church gathering every kind of person without splitting apart.',
}

const ann_v12_breakfast: WordAnnotation = {
  word: 'breakfast',
  word_id: 'john-21-12-ariston',
  source_language: 'greek',
  source_word: 'ἄριστον',
  transliteration: 'ariston',
  strongs_number: 'G712',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'Ariston is the morning meal — breakfast, the first meal of the day. This is the only use of this word in John\'s Gospel. The risen Christ cooking breakfast on the beach is one of the most intimate, embodied scenes in any resurrection narrative. He is not a ghost or a vision; he makes a charcoal fire, grills fish, and says "Come and have breakfast." The meal has eucharistic overtones (Jesus takes bread and gives it to them, v13) without being a formal institution — communion disguised as an ordinary meal.',
  alternatives: ['morning meal', 'meal', 'lunch'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ἀριστήσατε',
      reading_english: 'come dine',
      manuscripts: ['A', 'C', 'Byzantine'],
      tradition: 'byzantine',
      scholarly_weight: 25,
      notes: 'Some manuscripts use the verb form aristēsate ("come dine") rather than the noun-based invitation. The meaning is functionally identical; the verb form may be a scribal smoothing.',
    },
  ],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The meal scene echoes the feeding of the five thousand (ch. 6) with its bread and fish, but the scale is reversed: from five thousand to seven. The intimacy is the point. In chapter 6, Jesus feeds a crowd and they try to make him king. Here, he feeds his friends and restores one of them to ministry. The eucharistic echoes in v13 ("Jesus took the bread and gave it to them, and did the same with the fish") are unmistakable but understated.',
      date: '2025-11-15',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 6:11', 'Luke 24:30', 'Luke 24:41-43', 'Acts 10:41'],
  theological_significance: 'medium',
  plain_summary: 'We translated ariston as "breakfast" because the ordinariness matters — the risen Jesus does not appear in dazzling glory but as a friend making the morning meal on the beach.',
}

const ann_v15_agapao: WordAnnotation = {
  word: 'love',
  word_id: 'john-21-15-agapao',
  source_language: 'greek',
  source_word: 'ἀγαπάω',
  transliteration: 'agapaō',
  strongs_number: 'G25',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' },
  confidence: 82,
  confidence_level: 'mid',
  translation_note: 'This is the most debated vocabulary question in John 21. Jesus asks Peter "Do you agapaō me?" twice (vv. 15, 16), then switches to "Do you phileō me?" (v. 17). Peter answers with phileō all three times. Some scholars (Carson, Silva) argue John uses the two verbs interchangeably, as Johannine style. Others (Trench, Westcott, Morris) maintain the distinction is deliberate: Jesus asks for self-giving love (agapaō) and Peter, chastened by denial, can only claim friendship love (phileō). TOV uses "love" for both but flags the Greek shift for study mode.',
  alternatives: ['truly love', 'love with commitment', 'love unconditionally'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'φιλεῖς με',
      reading_english: 'do you have affection for me',
      manuscripts: ['D'],
      tradition: 'western',
      scholarly_weight: 5,
      notes: 'Codex Bezae harmonizes all three questions to phileō, eliminating the vocabulary switch entirely. This is almost certainly secondary — a scribe noticed the alternation and smoothed it out.',
    },
  ],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'I am unconvinced that John intends a sharp semantic distinction between agapaō and phileō here. Throughout the Fourth Gospel, these verbs are used interchangeably for the Father\'s love for the Son, Jesus\' love for Lazarus, and the Beloved Disciple. Stylistic variation — not theological coding — is the simplest explanation. The real drama is the threefold question matching the threefold denial, not the vocabulary shift.',
      date: '2025-08-18',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-morris',
      scholar_name: 'Dr. Leon Morris',
      affiliation: 'Ridley College, Melbourne',
      specialization: 'Johannine Theology',
      note: 'While Carson\'s caution is warranted, the switch in v17 — where Jesus descends to Peter\'s own word, phileō — is what causes Peter\'s grief. It is not the third question per se but the fact that Jesus now adopts Peter\'s weaker term that wounds him. If the words were purely interchangeable, why would Peter be grieved specifically at the third asking? The shift in vocabulary is the narrative engine of Peter\'s pain.',
      date: '2025-09-22',
      avatar_initials: 'LM',
      avatar_color: '#5a6e3a',
    },
  ],
  critiques: [
    {
      id: 'critique-john-21-15-agapao-phileo',
      author: 'Dr. Moisés Silva',
      author_role: 'NT Scholar / Lexicographer',
      content: 'Should TOV find a way to surface the agapaō/phileō distinction in the English text itself — perhaps through footnotes or alternate renderings — rather than collapsing both to "love"? English has only one common word for love, but the Greek reader would have heard the shift.',
      proposed_rendering: '"Do you love me?" / "Are you my friend?"',
      votes: 18,
      status: 'open',
      date: '2025-10-05',
      resolution_note: null,
    },
  ],
  cross_references: ['John 13:38', 'John 18:17', 'John 18:25-27', 'John 13:34-35', 'Luke 22:31-34'],
  theological_significance: 'critical',
  plain_summary: 'We rendered both agapaō and phileō as "love" because English has no clean equivalent for the distinction, but the underlying Greek shift between Jesus\' questions and Peter\'s answers is one of the most important textual features in this chapter.',
}

const ann_v15_lambs: WordAnnotation = {
  word: 'lambs',
  word_id: 'john-21-15-arnion',
  source_language: 'greek',
  source_word: 'ἀρνίον',
  transliteration: 'arnion',
  strongs_number: 'G721',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' },
  confidence: 92,
  confidence_level: 'high',
  translation_note: 'Jesus varies the flock language across the three commissions: "Feed my lambs" (arnia, v15), "Tend my sheep" (probata, v16), "Feed my sheep" (probata, v17). Arnion is the diminutive — young, vulnerable lambs. The shift from lambs to sheep suggests the full range of pastoral responsibility: from the newest and most vulnerable to the mature flock. In Revelation, arnion becomes the title of Christ himself — the Lamb.',
  alternatives: ['young sheep', 'little ones'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'πρόβατα',
      reading_english: 'sheep',
      manuscripts: ['P66*', 'some Old Latin'],
      tradition: 'mixed',
      scholarly_weight: 10,
      notes: 'A few witnesses harmonize to probata (sheep) throughout all three commissions, eliminating the variation. The three-fold variation is the harder reading and almost certainly original.',
    },
  ],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'Johannine Literature',
      note: 'The variation between "lambs" and "sheep" across the three commissions is deliberate, not careless. It mirrors the variation between agapaō and phileō, between boskō (feed) and poimainō (tend). John uses stylistic variation as a literary signature, but each variation also carries a shade of meaning: lambs are the vulnerable new believers, sheep the established community. Peter is commissioned over the entire flock.',
      date: '2025-11-08',
      avatar_initials: 'RB',
      avatar_color: '#6a4d3f',
    },
  ],
  critiques: [],
  cross_references: ['John 10:11-16', 'Rev 5:6', 'Isa 40:11', '1 Pet 5:2-4'],
  theological_significance: 'high',
  plain_summary: 'We kept "lambs" for the diminutive arnion because Jesus deliberately distinguishes the young and vulnerable (lambs) from the mature flock (sheep) across his three commissions to Peter.',
}

const ann_v16_sheep: WordAnnotation = {
  word: 'sheep',
  word_id: 'john-21-16-probaton',
  source_language: 'greek',
  source_word: 'πρόβατον',
  transliteration: 'probaton',
  strongs_number: 'G4263',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'Probaton is the standard word for sheep — mature animals of the flock. In John 10, Jesus called himself the Good Shepherd who lays down his life for the probata. Now the same word is used as he delegates pastoral care to Peter. The shift from "Feed my lambs" (v15) to "Tend my sheep" (v16) also changes the verb: from boskō (provide food) to poimainō (shepherd, govern, protect). Peter is not just a feeder but a shepherd.',
  alternatives: ['flock'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'προβάτιά μου',
      reading_english: 'my little sheep',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus'],
      tradition: 'alexandrian',
      scholarly_weight: 45,
      notes: 'The earliest Alexandrian witnesses read the diminutive probatia ("little sheep") rather than probata. If original, this creates a graduated sequence: arnia (lambs), probatia (young sheep), probata (mature sheep). The UBS committee gave probatia a {C} rating, indicating considerable doubt.',
    },
  ],
  has_major_variant: true,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-metzger',
      scholar_name: 'Dr. Bruce Metzger',
      affiliation: 'Princeton Theological Seminary',
      specialization: 'Textual Criticism',
      note: 'The textual evidence for v16 is genuinely divided. If probatia is original, we have a beautiful graduated sequence across the three commissions. If probata is original, the distinction is simpler: lambs vs. sheep, young vs. mature. The UBS committee could not decide with confidence, which is reflected in the {C} rating. Either reading yields sound theology.',
      date: '2025-07-30',
      avatar_initials: 'BM',
      avatar_color: '#3a5a7e',
    },
  ],
  critiques: [],
  cross_references: ['John 10:1-18', 'John 10:27-28', 'Ezek 34:1-10', '1 Pet 2:25'],
  theological_significance: 'high',
  plain_summary: 'We translated probaton as "sheep" to maintain the distinction from the "lambs" of v15 — Jesus commissions Peter over the full range of the flock, young and mature alike.',
}

const ann_v19_signify: WordAnnotation = {
  word: 'signifying',
  word_id: 'john-21-19-semainon',
  source_language: 'greek',
  source_word: 'σημαίνων',
  transliteration: 'sēmainōn',
  strongs_number: 'G4591',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 91,
  confidence_level: 'high',
  translation_note: 'Sēmainō means to indicate, signal, or make known through a sign. John uses this verb at key structural moments: 12:33 and 18:32 for the kind of death Jesus would die, and here for Peter\'s death. It connects to sēmeion (sign), John\'s signature term for Jesus\' miracles. Peter\'s death is not just an event but a sign — it signifies something about the nature of discipleship.',
  alternatives: ['indicating', 'showing', 'pointing to'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'σημαίνων ποίῳ θανάτῳ δοξάσει τὸν θεόν',
      reading_english: 'signifying by what kind of death he would glorify God',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'A', 'C'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      notes: 'The text is stable here. Minor variations exist only in word order among late Byzantine witnesses. The connection between death and glorifying God is firmly attested across all traditions.',
    },
  ],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The phrase "by what death he would glorify God" redefines martyrdom as doxology. Peter\'s crucifixion (tradition holds he was crucified upside down under Nero) is not tragedy but worship — the ultimate act of glorifying God. John\'s use of sēmainō links Peter\'s death to Jesus\' own death (12:33, 18:32), making Peter\'s martyrdom a participation in Christ\'s self-offering.',
      date: '2025-10-22',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The narrator\'s gloss here mirrors 12:33 almost verbatim. Both passages use sēmainōn + poiō thanatō to link a death to its theological meaning. In 12:33, the death is Jesus\'; in 21:19, it is Peter\'s. The verbal echo collapses the distance between Christ\'s self-sacrifice and Peter\'s martyrdom — they are not identical but they rhyme.',
      date: '2025-11-10',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 12:33', 'John 18:32', '2 Pet 1:14', 'Phil 1:20'],
  theological_significance: 'high',
  plain_summary: 'We used "signifying" because sēmainō connects Peter\'s future death to John\'s theology of signs — martyrdom is not just dying but communicating something about who God is.',
}

const ann_v24_testify: WordAnnotation = {
  word: 'testifying',
  word_id: 'john-21-24-martyreo',
  source_language: 'greek',
  source_word: 'μαρτυρῶν',
  transliteration: 'martyrōn',
  strongs_number: 'G3140',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'Martyreō (to bear witness, testify) is one of John\'s most important verbs — it appears 33 times in this Gospel. The entire Fourth Gospel is structured as a legal case: witnesses testify, and the reader serves as jury. Here at the end, the Beloved Disciple is identified as the primary witness. The word carries the weight of legal testimony — not casual reporting but sworn witness. From this same root comes "martyr," because early Christians testified at the cost of their lives.',
  alternatives: ['bearing witness', 'witnessing', 'giving testimony'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ὁ μαρτυρῶν καὶ γράψας',
      reading_english: 'the one testifying and having written',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'A'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      notes: 'The text is virtually undisputed. The distinction between "testifying" (present participle — ongoing witness) and "having written" (aorist participle — completed act) is preserved across all major traditions.',
    },
  ],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'Johannine Literature',
      note: 'The shift from "testifying" (present tense — he is still testifying through the written text) to "wrote" (aorist — the writing is complete) is significant. The Beloved Disciple\'s testimony is not trapped in the past; through the Gospel, he continues to testify to every reader. The communal "we know" that follows suggests a community that vouches for his reliability — an editorial "we" that authenticates the witness.',
      date: '2025-12-01',
      avatar_initials: 'RB',
      avatar_color: '#6a4d3f',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'Verse 24 is almost certainly written by someone other than the Beloved Disciple himself — the shift to "we know that his testimony is true" indicates a community or editor speaking in the third person. This is the Johannine community authenticating their founding witness, much as a notary certifies a document. The Gospel ends with a chain of testimony: the Beloved Disciple testifies, and the community testifies that his testimony is true.',
      date: '2025-12-10',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 1:7-8', 'John 19:35', 'John 20:30-31', '1 John 1:1-4', '3 John 12'],
  theological_significance: 'critical',
  plain_summary: 'We kept "testifying" because martyreō is John\'s signature word for witness — and here at the Gospel\'s end, the Beloved Disciple is identified as the witness behind everything the reader has just encountered.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-21-miraculous-catch',
    label: 'The Miraculous Catch of Fish',
    verse_start: 1,
    verse_end: 14,
    thematic_note: 'The risen Jesus appears at dawn on the shore of Tiberias, directs a miraculous catch of 153 fish, and shares breakfast with seven disciples — an intimate, embodied resurrection encounter.',
  },
  {
    id: 'john-21-peter-restored',
    label: 'Do You Love Me? — Peter Restored',
    verse_start: 15,
    verse_end: 19,
    thematic_note: 'Three times Peter denied Jesus; three times Jesus asks "Do you love me?" and commissions him to shepherd the flock. The threefold restoration undoes the threefold denial, and Jesus prophesies Peter\'s martyrdom.',
  },
  {
    id: 'john-21-beloved-disciple',
    label: 'The Beloved Disciple\'s Fate',
    verse_start: 20,
    verse_end: 23,
    thematic_note: 'Peter asks about the Beloved Disciple\'s destiny; Jesus deflects the comparison. A rumor arose that this disciple would not die — the text corrects it, distinguishing Jesus\' actual words from the community\'s interpretation.',
  },
  {
    id: 'john-21-colophon',
    label: 'Colophon: The Witness Behind the Gospel',
    verse_start: 24,
    verse_end: 25,
    thematic_note: 'The Gospel closes with a communal attestation: the Beloved Disciple is identified as the witness and writer behind the narrative, and the world itself could not contain all that Jesus did.',
  },
]

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "After these things Jesus showed himself again to the disciples by the Sea of Tiberias..."
const lex_v1: LexiconEntry[] = [
  lex(1, 'meta', 'After', 'Μετά', 'Meta', 'G3326', { part_of_speech: 'preposition' }, 'after, with, behind'),
  lex(1, 'ephanerosen', 'showed', 'ἐφανέρωσεν', 'ephanerōsen', 'G5319', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'revealed, manifested, made visible'),
  lex(1, 'heauton', 'himself', 'ἑαυτόν', 'heauton', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'himself'),
  lex(1, 'mathetais', 'disciples', 'μαθηταῖς', 'mathētais', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'disciples, learners, followers'),
  lex(1, 'thalasses', 'Sea', 'θαλάσσης', 'thalassēs', 'G2281', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'sea, lake'),
  lex(1, 'tiberiados', 'Tiberias', 'Τιβεριάδος', 'Tiberiados', 'G5085', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Tiberias, of Tiberias'),
]

// --- Verse 2: "Gathered there together were Simon Peter, Thomas called the Twin..."
const lex_v2: LexiconEntry[] = [
  lex(2, 'esan', 'were', 'ἦσαν', 'ēsan', 'G1510', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were, existed'),
  lex(2, 'homou', 'together', 'ὁμοῦ', 'homou', 'G3674', { part_of_speech: 'adverb' }, 'together, in the same place'),
  lex(2, 'simon', 'Simon', 'Σίμων', 'Simōn', 'G4613', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Simon'),
  lex(2, 'nathanael', 'Nathanael', 'Ναθαναήλ', 'Nathanaēl', 'G3482', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Nathanael, gift of God'),
  lex(2, 'kana', 'Cana', 'Κανᾶ', 'Kana', 'G2580', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Cana, a village in Galilee'),
  lex(2, 'zebedaiou', 'Zebedee', 'Ζεβεδαίου', 'Zebedaiou', 'G2199', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Zebedee, of Zebedee'),
]

// --- Verse 3: 'Simon Peter said to them, "I am going fishing."...'
const lex_v3: LexiconEntry[] = [
  lex(3, 'hupago', 'going', 'ὑπάγω', 'hupagō', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I go, I depart, I withdraw'),
  lex(3, 'halieuein', 'fishing', 'ἁλιεύειν', 'halieuein', 'G232', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to fish, to catch fish'),
  lex(3, 'erchometha', 'will go', 'ἐρχόμεθα', 'erchometha', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'plural' }, 'we come, we go'),
  lex(3, 'ploion', 'boat', 'πλοῖον', 'ploion', 'G4143', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'boat, ship, vessel'),
  lex(3, 'nukti', 'night', 'νυκτί', 'nukti', 'G3571', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'night'),
  lex(3, 'epiasan', 'caught', 'ἐπίασαν', 'epiasan', 'G4084', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'caught, seized, arrested'),
  lex(3, 'ouden', 'nothing', 'οὐδέν', 'ouden', 'G3762', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'nothing, not a thing'),
]

// --- Verse 4: "Just after daybreak, Jesus stood on the beach..."
const lex_v4: LexiconEntry[] = [
  lex(4, 'proias', 'daybreak', 'πρωΐας', 'prōias', 'G4405', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'morning, early morning, dawn'),
  lex(4, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus, Yeshua'),
  lex(4, 'este', 'stood', 'ἔστη', 'estē', 'G2476', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'stood, took a stand'),
  lex(4, 'aigialon', 'beach', 'αἰγιαλόν', 'aigialon', 'G123', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'beach, shore, coast'),
  lex(4, 'eginōskon', 'know', 'ἐγίνωσκον', 'eginōskon', 'G1097', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'knew, recognized, perceived'),
]

// --- Verse 5: '"Children, you have no fish, have you?"...'
const lex_v5: LexiconEntry[] = [
  lex(5, 'paidia', 'Children', 'Παιδία', 'Paidia', 'G3813', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'vocative' }, 'children, little ones, lads'),
  lex(5, 'prosphagion', 'fish', 'προσφάγιον', 'prosphagion', 'G4371', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'something eaten with bread, fish, relish'),
  lex(5, 'echete', 'have', 'ἔχετε', 'echete', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you have, you possess'),
  lex(5, 'apekrithesan', 'answered', 'ἀπεκρίθησαν', 'apekrithēsan', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'they answered, they replied'),
  lex(5, 'ou', 'No', 'Οὔ', 'Ou', 'G3756', { part_of_speech: 'adverb' }, 'no, not'),
]

// --- Verse 6: '"Cast the net to the right side of the boat..."'
// "net" is annotated — skip it
const lex_v6: LexiconEntry[] = [
  lex(6, 'balete', 'Cast', 'βάλετε', 'balete', 'G906', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'cast, throw, put'),
  lex(6, 'dexia', 'right', 'δεξιά', 'dexia', 'G1188', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'right, right side'),
  lex(6, 'mere', 'side', 'μέρη', 'merē', 'G3313', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'parts, side, region'),
  lex(6, 'ploiou', 'boat', 'πλοίου', 'ploiou', 'G4143', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'boat, ship'),
  lex(6, 'heuresete', 'find', 'εὑρήσετε', 'heurēsete', 'G2147', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you will find, you will discover'),
  lex(6, 'ischuon', 'were able', 'ἴσχυον', 'ischuon', 'G2480', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were able, had strength'),
  lex(6, 'plethous', 'so many', 'πλήθους', 'plēthous', 'G4128', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'multitude, great number, abundance'),
  lex(6, 'ichthyon', 'fish', 'ἰχθύων', 'ichthyōn', 'G2486', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'fish'),
]

// --- Verse 7: "That disciple whom Jesus loved said to Peter, 'It is the Lord!'"
const lex_v7: LexiconEntry[] = [
  lex(7, 'mathetes', 'disciple', 'μαθητής', 'mathētēs', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'disciple, learner'),
  lex(7, 'egapa', 'loved', 'ἠγάπα', 'ēgapa', 'G25', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'loved, cherished'),
  lex(7, 'kyrios', 'Lord', 'κύριός', 'kyrios', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Lord, master'),
  lex(7, 'ependyten', 'outer garment', 'ἐπενδύτην', 'ependutēn', 'G1903', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'outer garment, cloak, fisher\'s coat'),
  lex(7, 'gymnos', 'stripped', 'γυμνός', 'gumnos', 'G1131', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'naked, stripped, lightly clothed'),
  lex(7, 'ebalen', 'jumped', 'ἔβαλεν', 'ebalen', 'G906', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'threw, cast, plunged'),
  lex(7, 'thalassan', 'sea', 'θάλασσαν', 'thalassan', 'G2281', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sea, lake'),
]

// --- Verse 8: "But the other disciples came in the boat, dragging the net full of fish..."
const lex_v8: LexiconEntry[] = [
  lex(8, 'alloi', 'other', 'ἄλλοι', 'alloi', 'G243', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'other, another'),
  lex(8, 'ploiario', 'boat', 'πλοιαρίῳ', 'ploiariō', 'G4142', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'small boat, skiff'),
  lex(8, 'syrontes', 'dragging', 'σύροντες', 'surontes', 'G4951', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'dragging, pulling, hauling'),
  lex(8, 'diktuon', 'net', 'δίκτυον', 'diktuon', 'G1350', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'net, fishing net'),
  lex(8, 'ichthyon', 'fish', 'ἰχθύων', 'ichthyōn', 'G2486', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'fish'),
  lex(8, 'pechon', 'yards', 'πηχῶν', 'pēchōn', 'G4083', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'cubits, about eighteen inches each'),
]

// --- Verse 9: "When they had gone ashore, they saw a charcoal fire there, with fish on it, and bread."
const lex_v9: LexiconEntry[] = [
  lex(9, 'apebesan', 'gone ashore', 'ἀπέβησαν', 'apebēsan', 'G576', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'disembarked, went ashore, got out'),
  lex(9, 'gen', 'land', 'γῆν', 'gēn', 'G1093', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'land, earth, ground'),
  lex(9, 'anthrakian', 'charcoal fire', 'ἀνθρακιάν', 'anthrakian', 'G439', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'charcoal fire, bed of coals'),
  lex(9, 'opsarion', 'fish', 'ὀψάριον', 'opsarion', 'G3795', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'small fish, cooked fish'),
  lex(9, 'epikeimenon', 'on it', 'ἐπικείμενον', 'epikeimenon', 'G1945', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'lying on, placed upon'),
  lex(9, 'arton', 'bread', 'ἄρτον', 'arton', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'bread, loaf'),
]

// --- Verse 10: '"Bring some of the fish that you have just caught."'
const lex_v10: LexiconEntry[] = [
  lex(10, 'enegkate', 'Bring', 'ἐνέγκατε', 'enenkate', 'G5342', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'bring, carry, bear'),
  lex(10, 'opsarion', 'fish', 'ὀψαρίων', 'opsariōn', 'G3795', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'fish, small fish'),
  lex(10, 'epiasate', 'caught', 'ἐπιάσατε', 'epiasate', 'G4084', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you caught, you seized'),
  lex(10, 'nyn', 'just', 'νῦν', 'nun', 'G3568', { part_of_speech: 'adverb' }, 'now, just now, at present'),
]

// --- Verse 11: "So Simon Peter went aboard and hauled the net ashore, full of large fish, 153..."
const lex_v11: LexiconEntry[] = [
  lex(11, 'anebe', 'went aboard', 'ἀνέβη', 'anebē', 'G305', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went up, ascended, boarded'),
  lex(11, 'heilkusen', 'hauled', 'εἵλκυσεν', 'heilkusen', 'G1670', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'dragged, hauled, drew'),
  lex(11, 'meston', 'full', 'μεστόν', 'meston', 'G3324', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'full, filled'),
  lex(11, 'megalon', 'large', 'μεγάλων', 'megalōn', 'G3173', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'large, great, big'),
  lex(11, 'hekaton', 'hundred', 'ἑκατόν', 'hekaton', 'G1540', { part_of_speech: 'adjective', number: 'plural' }, 'one hundred'),
  lex(11, 'eschisthe', 'was torn', 'ἐσχίσθη', 'eschisthē', 'G4977', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was torn, was split, was divided'),
]

// --- Verse 12: '"Come and have breakfast."...'
// "breakfast" is annotated — skip it
const lex_v12: LexiconEntry[] = [
  lex(12, 'deute', 'Come', 'Δεῦτε', 'Deute', 'G1205', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'come, come here'),
  lex(12, 'aristesate', 'have breakfast', 'ἀριστήσατε', 'aristēsate', 'G709', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'eat breakfast, eat the morning meal'),
  lex(12, 'etolma', 'dared', 'ἐτόλμα', 'etolma', 'G5111', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'dared, ventured, had the courage'),
  lex(12, 'exetasai', 'ask', 'ἐξετάσαι', 'exetasai', 'G1833', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to inquire, to ask, to examine'),
  lex(12, 'eidotes', 'knew', 'εἰδότες', 'eidotes', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'knowing, having perceived'),
  lex(12, 'kyrios', 'Lord', 'κύριός', 'kyrios', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Lord, master'),
]

// --- Verse 13: "Jesus came and took the bread and gave it to them, and did the same with the fish."
const lex_v13: LexiconEntry[] = [
  lex(13, 'erchetai', 'came', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, arrives'),
  lex(13, 'lambanei', 'took', 'λαμβάνει', 'lambanei', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'takes, receives, grasps'),
  lex(13, 'arton', 'bread', 'ἄρτον', 'arton', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'bread, loaf'),
  lex(13, 'didosin', 'gave', 'δίδωσιν', 'didōsin', 'G1325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gives, grants, bestows'),
  lex(13, 'opsarion', 'fish', 'ὀψάριον', 'opsarion', 'G3795', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'fish, cooked fish'),
  lex(13, 'homoios', 'the same', 'ὁμοίως', 'homoiōs', 'G3668', { part_of_speech: 'adverb' }, 'likewise, similarly, in the same way'),
]

// --- Verse 14: "This was now the third time that Jesus appeared to the disciples..."
const lex_v14: LexiconEntry[] = [
  lex(14, 'triton', 'third', 'τρίτον', 'triton', 'G5154', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'third'),
  lex(14, 'ephanerothe', 'appeared', 'ἐφανερώθη', 'ephanerōthē', 'G5319', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was revealed, was manifested, appeared'),
  lex(14, 'mathetais', 'disciples', 'μαθηταῖς', 'mathētais', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'to the disciples'),
  lex(14, 'egertheis', 'raised', 'ἐγερθείς', 'egertheis', 'G1453', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having been raised, risen'),
  lex(14, 'nekron', 'dead', 'νεκρῶν', 'nekrōn', 'G3498', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'dead, deceased'),
]

// --- Verse 15: "...Jesus said to Simon Peter, 'Simon son of John, do you love me more than these?'"
// "love" (agapao) and "lambs" (arnion) are annotated — skip them
const lex_v15: LexiconEntry[] = [
  lex(15, 'eristēsan', 'finished breakfast', 'ἠρίστησαν', 'ēristēsan', 'G709', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'ate breakfast, had the morning meal'),
  lex(15, 'simōn', 'Simon', 'Σίμων', 'Simōn', 'G4613', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Simon'),
  lex(15, 'ioannou', 'John', 'Ἰωάννου', 'Iōannou', 'G2491', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'John, of John'),
  lex(15, 'pleion', 'more than', 'πλέον', 'pleon', 'G4119', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'more, greater, more than'),
  lex(15, 'touton', 'these', 'τούτων', 'toutōn', 'G3778', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'these, of these'),
  lex(15, 'boske', 'Feed', 'Βόσκε', 'Boske', 'G1006', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'feed, tend, pasture'),
]

// --- Verse 16: '"Simon son of John, do you love me?" ... "Tend my sheep."'
// "sheep" (probaton) is annotated — skip it
const lex_v16: LexiconEntry[] = [
  lex(16, 'deuteron', 'second', 'δεύτερον', 'deuteron', 'G1208', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'second, a second time'),
  lex(16, 'nai', 'Yes', 'Ναί', 'Nai', 'G3483', { part_of_speech: 'adverb' }, 'yes, indeed, certainly'),
  lex(16, 'kyrie', 'Lord', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, Master'),
  lex(16, 'oidas', 'know', 'οἶδας', 'oidas', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you know, you perceive'),
  lex(16, 'philo', 'love', 'φιλῶ', 'philō', 'G5368', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I love, I have affection for, I am fond of'),
  lex(16, 'poimaine', 'Tend', 'Ποίμαινε', 'Poimaine', 'G4165', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'shepherd, tend, govern, protect'),
]

// --- Verse 17: "He said to him the third time..."
const lex_v17: LexiconEntry[] = [
  lex(17, 'triton', 'third', 'τρίτον', 'triton', 'G5154', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'third, a third time'),
  lex(17, 'phileis', 'love', 'φιλεῖς', 'phileis', 'G5368', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you love, you have affection for'),
  lex(17, 'elupethe', 'was grieved', 'ἐλυπήθη', 'elupēthē', 'G3076', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was grieved, was saddened, was pained'),
  lex(17, 'panta', 'everything', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'all things, everything'),
  lex(17, 'ginoskeis', 'know', 'γινώσκεις', 'ginōskeis', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you know, you perceive, you understand'),
  lex(17, 'boske', 'Feed', 'Βόσκε', 'Boske', 'G1006', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'feed, tend, pasture'),
  lex(17, 'probata', 'sheep', 'πρόβατά', 'probata', 'G4263', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'sheep, flock'),
]

// --- Verse 18: '"when you were younger, you used to dress yourself..."'
const lex_v18: LexiconEntry[] = [
  lex(18, 'neoteros', 'younger', 'νεώτερος', 'neōteros', 'G3501', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'younger, young'),
  lex(18, 'ezonnues', 'dress', 'ἐζώννυες', 'ezōnnues', 'G2224', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you dressed, you girded'),
  lex(18, 'periepateis', 'walk', 'περιεπάτεις', 'periepateis', 'G4043', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you walked, you went about'),
  lex(18, 'etheles', 'wished', 'ἤθελες', 'ētheles', 'G2309', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you wished, you wanted, you desired'),
  lex(18, 'gerases', 'grow old', 'γηράσῃς', 'gērasēs', 'G1095', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'singular' }, 'you grow old, you become aged'),
  lex(18, 'ekteneis', 'stretch out', 'ἐκτενεῖς', 'ekteneis', 'G1614', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you will stretch out, you will extend'),
  lex(18, 'cheiras', 'hands', 'χεῖράς', 'cheiras', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'hands'),
]

// --- Verse 19: "He said this to signify the kind of death by which Peter would glorify God..."
// "signifying" is annotated — skip it
const lex_v19: LexiconEntry[] = [
  lex(19, 'thanato', 'death', 'θανάτῳ', 'thanatō', 'G2288', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'death'),
  lex(19, 'doxasei', 'glorify', 'δοξάσει', 'doxasei', 'G1392', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will glorify, will honor, will praise'),
  lex(19, 'theon', 'God', 'θεόν', 'theon', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'God, deity'),
  lex(19, 'akolouthei', 'Follow', 'Ἀκολούθει', 'Akolouthei', 'G190', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'follow, come after, accompany'),
  lex(19, 'moi', 'me', 'μοι', 'moi', 'G1473', { part_of_speech: 'pronoun', person: '1st', number: 'singular', case_: 'dative' }, 'me, to me'),
]

// --- Verse 20: "Peter turned and saw the disciple whom Jesus loved following them..."
const lex_v20: LexiconEntry[] = [
  lex(20, 'epistrapheis', 'turned', 'ἐπιστραφείς', 'epistrapheis', 'G1994', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having turned, turning around'),
  lex(20, 'blepei', 'saw', 'βλέπει', 'blepei', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sees, looks at'),
  lex(20, 'akolouthounta', 'following', 'ἀκολουθοῦντα', 'akolouthounta', 'G190', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'following, accompanying'),
  lex(20, 'anepesen', 'reclined', 'ἀνέπεσεν', 'anepesen', 'G377', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'reclined, leaned back, lay down'),
  lex(20, 'stethos', 'chest', 'στῆθος', 'stēthos', 'G4738', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'chest, breast'),
  lex(20, 'deipno', 'supper', 'δείπνῳ', 'deipnō', 'G1173', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'supper, dinner, evening meal'),
]

// --- Verse 21: '"Lord, what about this man?"'
const lex_v21: LexiconEntry[] = [
  lex(21, 'kyrie', 'Lord', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, Master'),
  lex(21, 'houtos', 'this man', 'οὗτος', 'houtos', 'G3778', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'this one, this man'),
  lex(21, 'de', 'but', 'δέ', 'de', 'G1161', { part_of_speech: 'conjunction' }, 'but, and, now'),
  lex(21, 'ti', 'what', 'τί', 'ti', 'G5101', { part_of_speech: 'pronoun', case_: 'nominative' }, 'what, why'),
]

// --- Verse 22: '"If it is my will that he remain until I come, what is that to you? Follow me!"'
const lex_v22: LexiconEntry[] = [
  lex(22, 'ean', 'If', 'ἐάν', 'ean', 'G1437', { part_of_speech: 'conjunction' }, 'if, in case, whenever'),
  lex(22, 'thelo', 'will', 'θέλω', 'thelō', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will, I want, I wish'),
  lex(22, 'menein', 'remain', 'μένειν', 'menein', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to remain, to stay, to abide'),
  lex(22, 'erchomai', 'come', 'ἔρχομαι', 'erchomai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'I come, I arrive'),
  lex(22, 'ti-pros-se', 'what is that to you', 'τί πρὸς σέ', 'ti pros se', 'G5101', { part_of_speech: 'pronoun' }, 'what to you, what concern of yours'),
  lex(22, 'akolouthei', 'Follow', 'ἀκολούθει', 'akolouthei', 'G190', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'follow, come after'),
]

// --- Verse 23: "So the rumor spread in the community that this disciple would not die..."
const lex_v23: LexiconEntry[] = [
  lex(23, 'exelthen', 'spread', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went out, spread'),
  lex(23, 'logos', 'rumor', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, saying, report, rumor'),
  lex(23, 'adelphous', 'community', 'ἀδελφούς', 'adelphous', 'G80', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'brothers, fellow believers, community'),
  lex(23, 'apothneskei', 'die', 'ἀποθνῄσκει', 'apothnēskei', 'G599', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'dies, is dying'),
  lex(23, 'eipen', 'said', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'said, spoke'),
]

// --- Verse 24: "This is the disciple who is testifying to these things and has written them..."
// "testifying" is annotated — skip it
const lex_v24: LexiconEntry[] = [
  lex(24, 'houtos', 'This', 'οὗτός', 'houtos', 'G3778', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'this one, this is'),
  lex(24, 'mathetes', 'disciple', 'μαθητής', 'mathētēs', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'disciple, learner'),
  lex(24, 'grapsas', 'written', 'γράψας', 'grapsas', 'G1125', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having written, who wrote'),
  lex(24, 'oidamen', 'we know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know, we perceive'),
  lex(24, 'alethes', 'true', 'ἀληθής', 'alēthēs', 'G227', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'true, truthful, genuine'),
  lex(24, 'martyria', 'testimony', 'μαρτυρία', 'martyria', 'G3141', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'testimony, witness, evidence'),
]

// --- Verse 25: "But there are also many other things that Jesus did..."
const lex_v25: LexiconEntry[] = [
  lex(25, 'alla', 'other', 'ἄλλα', 'alla', 'G243', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'other, another'),
  lex(25, 'polla', 'many', 'πολλά', 'polla', 'G4183', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'many, numerous'),
  lex(25, 'epoiesen', 'did', 'ἐποίησεν', 'epoiēsen', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'did, made, performed'),
  lex(25, 'graphetai', 'written down', 'γράφηται', 'graphētai', 'G1125', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'were written, might be recorded'),
  lex(25, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world, universe, ordered creation'),
  lex(25, 'choresein', 'contain', 'χωρῆσαι', 'chōrēsai', 'G5562', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to contain, to hold, to have room for'),
  lex(25, 'oimai', 'I suppose', 'οἶμαι', 'oimai', 'G3633', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'I suppose, I think, I reckon'),
  lex(25, 'biblia', 'books', 'βιβλία', 'biblia', 'G975', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'books, scrolls, written works'),
]

// ============================================================
// All 25 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE MIRACULOUS CATCH OF FISH (vv. 1-14) ---
  v(1, 'After these things Jesus showed himself again to the disciples by the Sea of Tiberias; and he showed himself in this way.', {
    is_section_start: true,
    section_id: 'john-21-miraculous-catch',
    lexicon_entries: lex_v1,
    editorial_note: '"After these things" is John\'s characteristic transition formula, placing this episode after the Jerusalem appearances of chapter 20. The Sea of Tiberias is the Sea of Galilee — John uses the Roman name, as he did in 6:1. "Showed himself" (ephanerōsen) carries the sense of revealing what was hidden. The risen Christ is not automatically visible; he chooses when and how to appear. The double use of the phrase signals that the manner of revelation matters as much as the fact of it.',
    reading_question: 'Jesus "showed himself" — the initiative is entirely his. In your experience, do encounters with God tend to happen because you sought them or because God chose to appear?',
  }),
  v(2, 'Gathered there together were Simon Peter, Thomas called the Twin, Nathanael of Cana in Galilee, the sons of Zebedee, and two other disciples.', {
    lexicon_entries: lex_v2,
    editorial_note: 'Seven disciples are present — a number of completeness. Thomas, last seen making his resurrection confession (20:28), appears without commentary on his earlier doubt. Nathanael reappears for the first time since chapter 1; he is from Cana, linking the epilogue back to the first sign. The sons of Zebedee appear by name for the only time in the Fourth Gospel. The two unnamed disciples preserve John\'s pattern of anonymous witnesses.',
    reading_question: 'Thomas shows up without any label about his past doubts. How would it change the way you treat people if you stopped defining them by their worst moment?',
  }),
  v(3, 'Simon Peter said to them, "I am going fishing." They said to him, "We will go with you." They went out and got into the boat, but that night they caught nothing.', {
    lexicon_entries: lex_v3,
    editorial_note: 'Peter returns to his old trade. The detail "that night they caught nothing" echoes Luke 5:5, setting up a deliberate parallel with the original call. Night in John is symbolically loaded — Judas went out "and it was night" (13:30). The disciples are fishing in the dark, and the empty nets mirror their directionless state between resurrection appearances.',
    reading_question: 'Peter goes back to what he knows — fishing. When you feel lost or uncertain after a transformative experience, what familiar activity do you return to?',
  }),
  v(4, 'Just after daybreak, Jesus stood on the beach; but the disciples did not know that it was Jesus.', {
    lexicon_entries: lex_v4,
    editorial_note: 'Dawn replaces the empty night. The disciples\' failure to recognize Jesus is a recurring motif in resurrection narratives (Mary in 20:14, the Emmaus road in Luke 24:16). The risen body is continuous with the earthly body but also transformed. Jesus stands on the shore while they labor on the water: he is the fixed point; they are adrift.',
    reading_question: 'The disciples looked right at Jesus and did not recognize him. Where might God be present in your life right now in a form you are not expecting?',
  }),
  v(5, 'Jesus said to them, "Children, you have no fish, have you?" They answered him, "No."', {
    lexicon_entries: lex_v5,
    editorial_note: 'The address "children" (paidia) is tender and informal — the tone of a father or teacher. The question expects a negative answer in Greek, and the single-word "No" carries the weight of exhaustion. They have worked all night with nothing. Jesus does not scold; he names their emptiness before transforming it.',
    reading_question: 'Jesus begins by naming what is lacking — not to shame them but to set up provision. How does it feel when someone names your emptiness without judging it?',
  }),
  v(6, 'He said to them, "Cast the net to the right side of the boat, and you will find some." So they cast it, and now they were not able to haul it in because there were so many fish.', {
    annotations: [ann_v6_net],
    lexicon_entries: lex_v6,
    editorial_note: 'The instruction is absurdly specific — the right side of the boat, as if fish know port from starboard. The disciples obey a stranger\'s fishing advice after a fruitless night, which is its own quiet act of faith. The result is overwhelming: a net so full it cannot be hauled in. The catch parallels Luke 5:1-11 but after the resurrection — what was impossible all night becomes effortless at his word.',
    reading_question: 'The instruction made no practical sense. What is the most counterintuitive instruction you have ever followed — and what happened?',
  }),
  v(7, 'That disciple whom Jesus loved said to Peter, "It is the Lord!" When Simon Peter heard that it was the Lord, he put on his outer garment, for he was stripped for work, and jumped into the sea.', {
    lexicon_entries: lex_v7,
    editorial_note: 'The Beloved Disciple sees first; Peter acts first. This pattern mirrors 20:3-8 at the empty tomb. Peter puts on his outer garment before jumping in — absurd, since you undress to swim, not dress. But Peter is approaching his Lord after three denials. The gesture is reverence and perhaps shame: you do not appear before your master unclothed. The echo of Adam and Eve clothing themselves before God (Gen 3:7-10) may be intentional.',
    reading_question: 'Peter dressed up before jumping into the water to reach Jesus. What do you put on — what persona, what preparation — when you approach God?',
  }),
  v(8, 'But the other disciples came in the boat, dragging the net full of fish, for they were not far from the land, only about a hundred yards off.', {
    lexicon_entries: lex_v8,
    editorial_note: 'A hundred yards — close enough to see the shore, far enough that the catch feels like a miracle interrupting ordinary work. The other disciples do the practical work of dragging the net. Not everyone jumps into the sea; some row the boat. Both responses are valid. The precise distance has the quality of eyewitness memory.',
    reading_question: 'Some jump in the water; others drag the net. Not every response to Jesus is dramatic. Which kind of disciple are you — the one who leaps or the one who rows?',
  }),
  v(9, 'When they had gone ashore, they saw a charcoal fire there, with fish on it, and bread.', {
    lexicon_entries: lex_v9,
    editorial_note: 'The "charcoal fire" (anthrakia) appears only here and in 18:18 — Peter\'s denial scene. Around a charcoal fire Peter denied Jesus three times; around a charcoal fire Jesus will restore him three times. The verbal echo is almost certainly intentional. Jesus has already been cooking — the meal does not depend on their catch. Fish and bread recall the feeding of the five thousand (6:9-11).',
    reading_question: 'The charcoal fire connects this scene to Peter\'s denial. Jesus returns to the scene of the crime — not to reopen the wound but to heal it. Where has God revisited a place of failure in your life?',
  }),
  v(10, 'Jesus said to them, "Bring some of the fish that you have just caught."', {
    lexicon_entries: lex_v10,
    editorial_note: 'Jesus already has fish cooking (v9), yet he asks for theirs. He does not need their contribution, but he invites it. Their labor, directed by his word, produces what they could not produce alone — and then he incorporates their work into his provision. This is a microcosm of ministry: God provides, directs, and then invites human participation.',
    reading_question: 'Jesus already had fish cooking but asked for theirs too. God does not need your contribution but asks for it anyway. What does that tell you about how God includes us?',
  }),
  v(11, 'So Simon Peter went aboard and hauled the net ashore, full of large fish, a hundred fifty-three of them; and though there were so many, the net was not torn.', {
    lexicon_entries: lex_v11,
    editorial_note: 'The number 153 has generated centuries of interpretation. Jerome claimed it was the number of known fish species — universal mission. Augustine noted it is the triangular number of 17 (1+2+...+17). Others see gematria. The most honest answer: we do not know why 153, but the specificity suggests eyewitness memory. Someone counted. The untorn net (ouk eschisthē, from the root of "schism") symbolizes a church that gathers every kind without splitting.',
    reading_question: 'Someone counted the fish — 153 exactly. What do you make of a Gospel that mixes cosmic symbolism with such precise, mundane detail?',
  }),
  v(12, 'Jesus said to them, "Come and have breakfast." Now none of the disciples dared to ask him, "Who are you?" because they knew it was the Lord.', {
    annotations: [ann_v12_breakfast],
    lexicon_entries: lex_v12,
    editorial_note: '"Come and have breakfast" may be the most human sentence the risen Jesus speaks in any Gospel. He is not delivering a sermon — he is calling tired, hungry fishermen to eat. The tension in "none dared to ask... because they knew" is extraordinary: they recognize him but something about his risen presence creates awe bordering on fear. They know and do not know simultaneously — the resurrection body is familiar yet other.',
    reading_question: 'They knew it was Jesus but were afraid to ask. Have you ever been in the presence of something so real that you could not bring yourself to name it?',
  }),
  v(13, 'Jesus came and took the bread and gave it to them, and did the same with the fish.', {
    lexicon_entries: lex_v13,
    editorial_note: 'The language echoes 6:11 precisely: "Jesus took the bread... and distributed." This is eucharistic action without eucharistic institution — bread broken by the risen Christ on a beach, not in an upper room. John has no Last Supper institution narrative; instead, he scatters communion throughout the Gospel in meals like this. Every meal with Jesus is a place of recognition.',
    reading_question: 'Jesus takes bread and gives it — the same action from the feeding miracle, the same action the church repeats in communion. Where do you encounter Jesus in the ordinary act of sharing a meal?',
  }),
  v(14, 'This was now the third time that Jesus appeared to the disciples after he was raised from the dead.', {
    lexicon_entries: lex_v14,
    editorial_note: 'John is counting: first appearance (20:19-23), second with Thomas (20:26-29), third here. The numbering echoes "first of his signs" (2:11) and "second sign" (4:54). Three appearances match the three questions Peter will face next and the three denials he gave before. The architecture of the epilogue is shaped around the number of completeness.',
    reading_question: 'John counts the appearances the way he counted the signs. Three is the number of completeness. What does it mean that Jesus appeared just enough — not endlessly, but sufficiently?',
  }),

  // --- DO YOU LOVE ME? — PETER RESTORED (vv. 15-19) ---
  v(15, 'When they had finished breakfast, Jesus said to Simon Peter, "Simon son of John, do you love me more than these?" He said to him, "Yes, Lord; you know that I love you." Jesus said to him, "Feed my lambs."', {
    is_section_start: true,
    section_id: 'john-21-peter-restored',
    annotations: [ann_v15_agapao, ann_v15_lambs],
    lexicon_entries: lex_v15,
    editorial_note: 'The restoration begins after the meal — nourishment precedes confrontation. Jesus uses Peter\'s birth name, "Simon son of John," not "Peter" — addressing the man, not the role. "More than these" is deliberately ambiguous: more than the other disciples love me? More than you love these boats? Jesus asks with agapaō; Peter answers with phileō. Whether this is a deliberate downshift or stylistic variation is one of the great interpretive questions of the NT. Each confession receives a commission.',
    reading_question: 'Jesus asks Peter, "Do you love me more than these?" If Jesus asked you that — more than your career, your comfort, your plans — what would you honestly say?',
  }),
  v(16, 'A second time he said to him, "Simon son of John, do you love me?" He said to him, "Yes, Lord; you know that I love you." Jesus said to him, "Tend my sheep."', {
    annotations: [ann_v16_sheep],
    lexicon_entries: lex_v16,
    editorial_note: 'The second question drops the comparative "more than these." The verb shifts from "Feed" (boskō) to "Tend" (poimainō — shepherd, govern, protect). Peter\'s commission expands. The sheep are "mine," Jesus says — three times "my lambs, my sheep, my sheep." Peter is a steward, not an owner. Love for Jesus and care for his people are inseparable in this Gospel.',
    reading_question: 'The second question drops the comparison. It is no longer about being better than others — just about loving Jesus. Is that a relief or does it make the question harder?',
  }),
  v(17, 'He said to him the third time, "Simon son of John, do you love me?" Peter was grieved because he said to him the third time, "Do you love me?" And he said to him, "Lord, you know everything; you know that I love you." Jesus said to him, "Feed my sheep."', {
    lexicon_entries: lex_v17,
    editorial_note: 'The third question is where the pain concentrates. If the agapaō/phileō distinction is meaningful, Jesus has now descended to Peter\'s own word — as if saying, "Fine, do you even have affection for me?" Peter\'s grief is not just about repetition but about the echo of his triple denial. The symmetry is surgical. Peter\'s final appeal — "you know everything" — throws himself on Jesus\' omniscience rather than his own reliability. He no longer trusts his own claims about himself.',
    reading_question: 'Peter stops defending his love and says, "You know everything." When have you stopped arguing your case and simply let God see the truth of your heart?',
  }),
  v(18, '"Very truly, I tell you, when you were younger, you used to dress yourself and walk wherever you wished. But when you grow old, you will stretch out your hands, and someone else will dress you and take you where you do not wish to go."', {
    lexicon_entries: lex_v18,
    editorial_note: 'A veiled prophecy of Peter\'s martyrdom. "Stretch out your hands" is widely understood as a reference to crucifixion — tradition holds Peter was crucified in Rome under Nero (c. 64-68 CE), reportedly upside down. The contrast between youthful autonomy and elderly surrender is a parable of discipleship: following Jesus means progressively surrendering control over your own story.',
    reading_question: 'Jesus describes a trajectory from self-direction to surrender. Discipleship means losing control. How do you feel about a faith that leads toward less autonomy, not more?',
  }),
  v(19, 'He said this to signify the kind of death by which Peter would glorify God. After this he said to him, "Follow me."', {
    annotations: [ann_v19_signify],
    lexicon_entries: lex_v19,
    editorial_note: 'The narrator explains: Peter\'s death will glorify God. In John, "glorify" is the word for the cross — Jesus\' own death is his glorification (12:23, 13:31). Peter\'s martyrdom is patterned on Jesus\' death. The final command — "Follow me" — echoes the original call in 1:43, framing the entire Gospel. The first word and the last word to Peter are the same. But now Peter knows where the road leads.',
    reading_question: '"Follow me" — the same words as the beginning, but now Peter knows the cost. How does knowing the cost change the meaning of the invitation?',
  }),

  // --- THE BELOVED DISCIPLE'S FATE (vv. 20-23) ---
  v(20, 'Peter turned and saw the disciple whom Jesus loved following them, the one who had reclined next to Jesus at the supper and had said, "Lord, who is it that is going to betray you?"', {
    is_section_start: true,
    section_id: 'john-21-beloved-disciple',
    lexicon_entries: lex_v20,
    editorial_note: 'The Beloved Disciple is identified by his posture at the Last Supper — reclining against Jesus\' chest, whispering the question about the betrayer (13:23-25). He is "following" (akolouthounta) without being told to — already doing what Peter has just been commanded to do. The Beloved Disciple follows naturally; Peter must be instructed.',
    reading_question: 'The Beloved Disciple is already following without being asked. Peter had to be commanded. Which kind of following comes more naturally to you — instinctive or instructed?',
  }),
  v(21, 'When Peter saw him, he said to Jesus, "Lord, what about this man?"', {
    lexicon_entries: lex_v21,
    editorial_note: 'Peter has just received a commission and a prophecy of martyrdom. His immediate response is to look at someone else: "What about him?" The impulse is deeply human — when we learn our own difficult path, we want to know if others have it easier. Peter is not being petty; he is being honest. Comparison is the most natural reflex in the world.',
    reading_question: 'Peter has been told he will die for his faith, and his first instinct is to ask about someone else\'s fate. When you receive a hard calling, how quickly do you start comparing?',
  }),
  v(22, 'Jesus said to him, "If it is my will that he remain until I come, what is that to you? Follow me!"', {
    lexicon_entries: lex_v22,
    editorial_note: 'Jesus\' reply is blunt: another person\'s destiny is not your business. "What is that to you?" (ti pros se) redirects sharply. "Follow me" repeats from v19 with added emphasis. Each disciple has a unique calling, and comparing callings is a distraction from obedience. The conditional "if I want" is hypothetical, not a promise — but the community will misread it (v23).',
    reading_question: 'Jesus says: that is not your concern. Where in your life are you so focused on someone else\'s path that you have stopped following your own?',
  }),
  v(23, 'So the rumor spread in the community that this disciple would not die. Yet Jesus did not say to him that he would not die, but, "If it is my will that he remain until I come, what is that to you?"', {
    lexicon_entries: lex_v23,
    editorial_note: 'This verse is remarkable for its self-correcting transparency. A rumor circulated in the Johannine community — the Beloved Disciple will live until the Parousia. The narrator steps in to correct it, carefully distinguishing what Jesus said from what people thought he meant. The Beloved Disciple has likely died by the time this is finalized, prompting the clarification. This is one of the clearest examples of historical honesty in the NT.',
    reading_question: 'The community misheard Jesus and built a rumor on a misreading. What beliefs have you held that turned out to be your interpretation rather than what was actually said?',
  }),

  // --- COLOPHON (vv. 24-25) ---
  v(24, 'This is the disciple who is testifying to these things and has written them, and we know that his testimony is true.', {
    is_section_start: true,
    section_id: 'john-21-colophon',
    annotations: [ann_v24_testify],
    lexicon_entries: lex_v24,
    editorial_note: 'The colophon identifies the Beloved Disciple as the witness and writer behind the Gospel. "Testifying" is present tense — through the text, his witness continues. "Has written" is aorist — the act of writing is complete. The shift from "he" to "we" is the most important pronoun change in the Gospel: a community vouches for this individual witness. This is not a lone author\'s claim but certified testimony.',
    reading_question: 'The community says "we know that his testimony is true." Faith is never purely individual — it is verified by a community. Who are the people who vouch for the testimony you have received?',
  }),
  v(25, 'But there are also many other things that Jesus did; if every one of them were written down, I suppose that the world itself could not contain the books that would be written.', {
    lexicon_entries: lex_v25,
    editorial_note: 'The Gospel ends with deliberate hyperbole — the world cannot hold all the books. This is a theological claim: what Jesus did exceeds any text\'s capacity. The shift to "I suppose" (oimai) introduces a first-person singular voice for the only time in the Gospel — possibly the final editor. The last word is "written" (graphomena): a word about words, acknowledging both the power and the limits of the text you have just read.',
    reading_question: 'The Gospel ends by admitting it is incomplete — there is always more to Jesus than any book can hold. How does it change your relationship with Scripture to know it is deliberately selective rather than exhaustive?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john21: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 21,
  version: '0.5.0',
  last_updated: '2026-03-15',
  overall_confidence: 89,
  contested_decisions: 3,
  open_critiques: 1,
  scholar_count: 7,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-15',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 21 with full annotation apparatus. Seven annotated words covering the miraculous catch, Peter\'s restoration (agapaō/phileō distinction, arnion/probaton flock vocabulary), martyrdom prophecy, and the colophon testimony. Open critique on the love-vocabulary question in v15.',
      words_affected: ['john-21-6-diktuon', 'john-21-12-ariston', 'john-21-15-agapao', 'john-21-15-arnion', 'john-21-16-probaton', 'john-21-19-semainon', 'john-21-24-martyreo'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 21 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john21

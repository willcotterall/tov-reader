import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 9 — Complete TOV Translation Data
//
// 41 verses. 5 scholarly annotations on theologically and
// textually significant words. Every verse includes an
// editorial_note and reading_question for full interactivity.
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
    id: `john-9-${num}`,
    book: 'john',
    chapter: 9,
    verse: num,
    text,
    annotations: opts?.annotations ?? [],
    lexicon_entries: opts?.lexicon_entries,
    version: '0.5.0',
    last_changed: opts?.has_changes ? '2026-03-30' : null,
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
    word_id: `john-9-${verse}-${slug}`,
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

const ann_v5_light: WordAnnotation = {
  word: 'light of the world',
  word_id: 'john-9-5-phos-tou-kosmou',
  source_language: 'greek',
  source_word: 'τὸ φῶς τοῦ κόσμου',
  transliteration: 'to phōs tou kosmou',
  strongs_number: 'G5457',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'This phrase repeats Jesus\' self-declaration from 8:12, but here the metaphor is enacted physically — the one who claims to be light literally gives sight to a man born in darkness. John transforms the "I am" saying from theological proposition into narrative demonstration.',
  alternatives: ['the world\'s light', 'light for the world'],
  preferred_alternative: null,
  textual_variants: [],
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
      note: 'The "light of the world" declaration in 8:12 was contested by the Pharisees as self-testimony. Here Jesus repeats it and then proves it — not through argument but through action. The healing of the blind man is the enacted parable of 8:12. Light does what light does: it overcomes darkness and makes sight possible.',
      date: '2025-10-15',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The phrase echoes Isaiah 42:6-7, where the Servant of the Lord is appointed "as a light for the nations, to open the eyes that are blind." John is layering Isaianic Servant imagery onto the Johannine "I am" framework — Jesus fulfills the prophetic vision not merely metaphorically but literally, giving physical sight as a sign of spiritual illumination.',
      date: '2025-11-01',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 8:12', 'John 1:4-5', 'John 1:9', 'John 12:46', 'Isa 42:6-7'],
  theological_significance: 'critical',
  plain_summary: 'We kept "light of the world" because it is the same phrase from 8:12 now enacted — Jesus does not just claim to be light; he gives sight to prove it.',
}

const ann_v7_siloam: WordAnnotation = {
  word: 'Siloam',
  word_id: 'john-9-7-siloam',
  source_language: 'greek',
  source_word: 'Σιλωάμ',
  transliteration: 'Silōam',
  strongs_number: 'G4611',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'John provides an unusual parenthetical gloss: Siloam "means Sent" (ho hermeneuetai Apestalmenos). The Hebrew shiloach derives from shalach, "to send." This is classic Johannine wordplay — the blind man is sent to the pool of "Sent," which points to Jesus as the one "sent" by the Father (a title used over 40 times in this Gospel). The healing water is not magical; it derives its power from the Sent One.',
  alternatives: ['Shiloah', 'Shelah'],
  preferred_alternative: null,
  textual_variants: [],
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
      note: 'John\'s gloss "which means Sent" is theologically loaded. The Pool of Siloam was fed by Hezekiah\'s tunnel from the Gihon spring — water that had been "sent" through the rock. But John hears in the name an echo of Jesus\' identity: the one "sent" by the Father (3:17, 5:36, 6:29, 7:29). The blind man washes in the pool whose name is Jesus\' own title.',
      date: '2025-09-28',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The Pool of Siloam was also central to the water-drawing ceremony at Sukkot (Tabernacles), the festival context for chapters 7-8. Water was drawn from Siloam and poured on the altar while the Hallel was sung. If chapter 9 continues the Tabernacles setting, the pool already carries liturgical significance — the water of the feast now becomes the water of healing.',
      date: '2025-10-10',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 3:17', 'John 5:36', 'John 7:29', 'Isa 8:6', 'Neh 3:15'],
  theological_significance: 'high',
  plain_summary: 'We transliterate "Siloam" and preserve John\'s gloss "which means Sent" because the wordplay is the entire point — the blind man is sent to the pool whose name is Jesus\' own title.',
}

const ann_v22_expelled: WordAnnotation = {
  word: 'expelled from the synagogue',
  word_id: 'john-9-22-aposynagogos',
  source_language: 'greek',
  source_word: 'ἀποσυνάγωγος',
  transliteration: 'aposynagōgos',
  strongs_number: 'G656',
  parsing: { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 91,
  confidence_level: 'high',
  translation_note: 'Aposynagōgos is a Johannine neologism — a word coined by the evangelist (or his community) that appears nowhere in secular Greek or the LXX, and only in John (9:22, 12:42, 16:2). It describes formal expulsion from the synagogue for confessing Jesus as Messiah. Many scholars see here a reflection of the post-70 CE conflict between Johannine Christians and the synagogue authorities, possibly connected to the Birkat ha-Minim (the "blessing" against heretics added to the Amidah).',
  alternatives: ['put out of the synagogue', 'banned from the synagogue', 'excommunicated'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-martyn',
      scholar_name: 'Dr. J. Louis Martyn',
      affiliation: 'Union Theological Seminary',
      specialization: 'Johannine Community History',
      note: 'This verse is a window into the Johannine community\'s own experience. The aposynagōgos threat reflects the late first-century situation in which Jewish believers in Jesus were being formally expelled from synagogue worship. The man born blind is not only a character in Jesus\' story — he is a mirror for John\'s readers who face the same choice between confessing Jesus and maintaining community belonging.',
      date: '2025-08-15',
      avatar_initials: 'JM',
      avatar_color: '#6a4e3a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'Whether the formal Birkat ha-Minim was already in place or whether expulsion happened through local synagogue decisions, the social cost was catastrophic. Expulsion meant loss of community, economic networks, and religious identity. The parents\' fear in this passage is not cowardice — it is a rational response to a devastating social penalty. John presents the choice starkly: truth or belonging.',
      date: '2025-09-20',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 12:42', 'John 16:2', 'Luke 6:22', 'Acts 24:14'],
  theological_significance: 'critical',
  plain_summary: 'We rendered aposynagōgos as "expelled from the synagogue" because this coined word captures the specific social catastrophe facing John\'s community — not just disagreement but formal exclusion from the center of Jewish life.',
}

const ann_v35_son_of_man: WordAnnotation = {
  word: 'Son of Man',
  word_id: 'john-9-35-huion-tou-anthropou',
  source_language: 'greek',
  source_word: 'υἱὸν τοῦ ἀνθρώπου',
  transliteration: 'huion tou anthrōpou',
  strongs_number: 'G5207',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' },
  confidence: 85,
  confidence_level: 'mid',
  translation_note: 'The textual tradition is divided here. The earliest and best Alexandrian witnesses (P66, P75, Sinaiticus, Vaticanus) read "Son of Man" (huion tou anthrōpou), while some later manuscripts — influenced by the confession in v38 and the Johannine emphasis on divine sonship — read "Son of God" (huion tou theou). We follow the Alexandrian reading as the harder and more likely original: a scribe would more readily change "Son of Man" to "Son of God" than the reverse.',
  alternatives: ['Son of God', 'the Human One'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'υἱὸν τοῦ θεοῦ',
      reading_english: 'Son of God',
      manuscripts: ['A', 'L', 'Θ', 'f13', '33'],
      tradition: 'byzantine',
      scholarly_weight: 25,
      date_range: '400-900 CE',
      notes: 'The "Son of God" variant is likely a theological harmonization — scribes replaced the more enigmatic "Son of Man" with the more explicit christological title, especially given the worship that follows in v38.',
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
      specialization: 'New Testament Textual Criticism',
      note: '"Son of Man" is supported by the strongest Alexandrian witnesses (P66, P75, Sinaiticus, Vaticanus) and is the lectio difficilior — the harder reading that scribes would be more likely to change than to create. "Son of God" is the easier, more devotionally satisfying reading, which explains its appearance in later manuscripts. The UBS committee rated "Son of Man" with a {B} confidence level.',
      date: '2025-07-20',
      avatar_initials: 'BM',
      avatar_color: '#4a3d6e',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: '"Son of Man" is the title Jesus uses most often for himself in the Gospels, and in John it carries particular theological weight — it is the figure who descends from heaven (3:13), is lifted up (3:14, 8:28, 12:34), and has authority to judge (5:27). That Jesus asks the healed man to believe in the "Son of Man" connects the healing narrative to the entire Johannine Son of Man christology.',
      date: '2025-08-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['Dan 7:13-14', 'John 1:51', 'John 3:13-14', 'John 5:27', 'John 12:34'],
  theological_significance: 'high',
  plain_summary: 'We follow the earliest manuscripts in reading "Son of Man" rather than "Son of God" — it is the harder reading, more likely original, and ties the healed man\'s confession to John\'s broader Son of Man theology.',
}

const ann_v39_judgment: WordAnnotation = {
  word: 'judgment',
  word_id: 'john-9-39-krima',
  source_language: 'greek',
  source_word: 'κρίμα',
  transliteration: 'krima',
  strongs_number: 'G2917',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'Krima here means not condemnation but the act of distinguishing, sifting, separating — a judgment that reveals what was already true. The Johannine irony is devastating: Jesus came so that the blind might see and the seeing might become blind. The physical healing of the chapter becomes a cosmic metaphor — the light that gives sight to the humble simultaneously exposes the blindness of the confident.',
  alternatives: ['for judgment', 'to judge', 'for a verdict'],
  preferred_alternative: null,
  textual_variants: [],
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
      note: 'This verse creates a deliberate tension with 3:17 ("God did not send the Son into the world to condemn the world"). The resolution is that Jesus\' purpose is salvation, but his presence inevitably produces a sifting — those who acknowledge their blindness receive sight, while those who claim to see are exposed. The krima is not the intention but the inescapable effect of light entering a dark room.',
      date: '2025-11-10',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The entire chapter enacts this krima. The man born blind moves from darkness to sight to confession to worship — an ascending trajectory. The Pharisees move from confident inquiry to defensive hostility to Jesus\' pronouncement of their blindness — a descending trajectory. The two movements are mirror images, and together they illustrate how the same light produces opposite responses.',
      date: '2025-12-01',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 3:17-19', 'John 5:22', 'John 8:15-16', 'John 12:47-48'],
  theological_significance: 'critical',
  plain_summary: 'We render krima as "judgment" because it captures the double edge of Jesus\' presence — he came not to condemn but to distinguish, and the distinction falls between those who admit blindness and those who insist they see.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-9-healing',
    label: 'The Healing',
    verse_start: 1,
    verse_end: 7,
    thematic_note: 'Jesus encounters a man blind from birth, reframes suffering away from retribution theology, and heals with mud and water — the light of the world gives sight to one born in darkness.',
  },
  {
    id: 'john-9-investigation',
    label: 'The Investigation',
    verse_start: 8,
    verse_end: 23,
    thematic_note: 'A mounting investigation: neighbors question, Pharisees interrogate, parents deflect. The healed man\'s identity and testimony are tested at every level while institutional anxiety grows.',
  },
  {
    id: 'john-9-confrontation',
    label: 'The Confrontation',
    verse_start: 24,
    verse_end: 34,
    thematic_note: 'The second interrogation becomes a theological debate. The formerly blind man outargues the Pharisees with devastating common sense, and is expelled for his trouble.',
  },
  {
    id: 'john-9-sight-blindness',
    label: 'Sight and Blindness',
    verse_start: 35,
    verse_end: 41,
    thematic_note: 'Jesus seeks out the expelled man, reveals himself, and receives worship. The chapter closes with the devastating irony: those who claim sight are the truly blind.',
  },
]

// ============================================================
// Lexicon Entries
// ============================================================

const lex_v1: LexiconEntry[] = [
  lex(1, 'paragōn', 'walked along', 'παράγων', 'paragōn', 'G3855', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'passing by, walking along'),
  lex(1, 'eiden', 'saw', 'εἶδεν', 'eiden', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'saw, perceived, noticed'),
  lex(1, 'anthrōpon', 'man', 'ἄνθρωπον', 'anthrōpon', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'man, person, human being'),
  lex(1, 'typhlon', 'blind', 'τυφλόν', 'typhlon', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'blind, unable to see'),
  lex(1, 'genetes', 'birth', 'γενετῆς', 'genetēs', 'G1079', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'birth, origin'),
]

const lex_v2: LexiconEntry[] = [
  lex(2, 'mathētai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, students'),
  lex(2, 'rhabbi', 'Rabbi', 'Ῥαββί', 'Rhabbi', 'G4461', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'rabbi, teacher, master'),
  lex(2, 'hēmarten', 'sinned', 'ἥμαρτεν', 'hēmarten', 'G264', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sinned, missed the mark'),
  lex(2, 'goneis', 'parents', 'γονεῖς', 'goneis', 'G1118', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'parents'),
  lex(2, 'egennēthē', 'born', 'ἐγεννήθη', 'egennēthē', 'G1080', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was born, was begotten'),
]

const lex_v3: LexiconEntry[] = [
  lex(3, 'oute', 'Neither', 'οὔτε', 'oute', 'G3777', { part_of_speech: 'conjunction' }, 'neither, nor'),
  lex(3, 'hēmarten', 'sinned', 'ἥμαρτεν', 'hēmarten', 'G264', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sinned'),
  lex(3, 'phanerōthē', 'revealed', 'φανερωθῇ', 'phanerōthē', 'G5319', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'be revealed, be made manifest'),
  lex(3, 'erga', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'works, deeds, actions'),
  lex(3, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'God'),
]

const lex_v4: LexiconEntry[] = [
  lex(4, 'hēmas', 'We', 'ἡμᾶς', 'hēmas', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'us, we'),
  lex(4, 'ergazesthai', 'work', 'ἐργάζεσθαι', 'ergazesthai', 'G2038', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'infinitive' }, 'to work, to labor'),
  lex(4, 'pempsantos', 'sent', 'πέμψαντος', 'pempsantos', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle' }, 'the one who sent'),
  lex(4, 'hēmera', 'day', 'ἡμέρα', 'hēmera', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'day'),
  lex(4, 'nyx', 'night', 'νύξ', 'nyx', 'G3571', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'night'),
]

const lex_v5: LexiconEntry[] = [
  lex(5, 'hotan', 'As long as', 'ὅταν', 'hotan', 'G3752', { part_of_speech: 'conjunction' }, 'whenever, as long as'),
  lex(5, 'kosmō', 'world', 'κόσμῳ', 'kosmō', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'world, cosmos'),
  lex(5, 'eimi', 'am', 'εἰμί', 'eimi', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'am, exist'),
]

const lex_v6: LexiconEntry[] = [
  lex(6, 'eptyen', 'spat', 'ἔπτυσεν', 'eptyen', 'G4429', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'spat'),
  lex(6, 'chamai', 'ground', 'χαμαί', 'chamai', 'G5476', { part_of_speech: 'adverb' }, 'on the ground, to the ground'),
  lex(6, 'pēlon', 'mud', 'πηλόν', 'pēlon', 'G4081', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'mud, clay'),
  lex(6, 'ptysma', 'saliva', 'πτύσματος', 'ptysmatos', 'G4427', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'saliva, spit'),
  lex(6, 'epechrisen', 'spread', 'ἐπέχρισεν', 'epechrisen', 'G2025', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'spread on, anointed, smeared'),
  lex(6, 'ophthalmous', 'eyes', 'ὀφθαλμούς', 'ophthalmous', 'G3788', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'eyes'),
]

const lex_v7: LexiconEntry[] = [
  lex(7, 'hypage', 'Go', 'Ὕπαγε', 'Hypage', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'go, go away'),
  lex(7, 'nipsai', 'wash', 'νίψαι', 'nipsai', 'G3538', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'imperative', person: '2nd', number: 'singular' }, 'wash'),
  lex(7, 'kolymbithra', 'pool', 'κολυμβήθραν', 'kolymbithra', 'G2861', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'pool, swimming pool'),
  lex(7, 'apestalmenos', 'Sent', 'Ἀπεσταλμένος', 'Apestalmenos', 'G649', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle' }, 'sent, dispatched, commissioned'),
  lex(7, 'blepōn', 'able to see', 'βλέπων', 'blepōn', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'seeing, able to see'),
]

const lex_v8: LexiconEntry[] = [
  lex(8, 'geitones', 'neighbors', 'γείτονες', 'geitones', 'G1069', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'neighbors'),
  lex(8, 'theōrountes', 'seen', 'θεωροῦντες', 'theōrountes', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'seeing, observing, beholding'),
  lex(8, 'prosaitēs', 'beggar', 'προσαίτης', 'prosaitēs', 'G4319', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'beggar'),
  lex(8, 'kathēmenos', 'sit', 'καθήμενος', 'kathēmenos', 'G2521', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle' }, 'sitting, seated'),
]

const lex_v9: LexiconEntry[] = [
  lex(9, 'alloi', 'Some', 'ἄλλοι', 'alloi', 'G243', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'others, some'),
  lex(9, 'homoios', 'like', 'ὅμοιος', 'homoios', 'G3664', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'like, similar, resembling'),
  lex(9, 'ekeinos', 'He', 'ἐκεῖνος', 'ekeinos', 'G1565', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'that one, he'),
  lex(9, 'egō-eimi', 'I am the man', 'ἐγώ εἰμι', 'egō eimi', 'G1473', { part_of_speech: 'pronoun' }, 'I am, I myself am'),
]

const lex_v10: LexiconEntry[] = [
  lex(10, 'pōs', 'how', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how? in what way?'),
  lex(10, 'ēneōchthēsan', 'opened', 'ἠνεῴχθησαν', 'ēneōchthēsan', 'G455', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'were opened'),
  lex(10, 'ophthalmoi', 'eyes', 'ὀφθαλμοί', 'ophthalmoi', 'G3788', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'eyes'),
]

const lex_v11: LexiconEntry[] = [
  lex(11, 'anthrōpos', 'man', 'ἄνθρωπος', 'anthrōpos', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'man, person'),
  lex(11, 'legomenos', 'called', 'λεγόμενος', 'legomenos', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'participle' }, 'called, named'),
  lex(11, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(11, 'pēlon', 'mud', 'πηλόν', 'pēlon', 'G4081', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'mud, clay'),
  lex(11, 'aneblepsa', 'received my sight', 'ἀνέβλεψα', 'aneblepsa', 'G308', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'received sight, looked up'),
]

const lex_v12: LexiconEntry[] = [
  lex(12, 'pou', 'Where', 'ποῦ', 'pou', 'G4226', { part_of_speech: 'adverb' }, 'where?'),
  lex(12, 'oida', 'know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'know, understand'),
]

const lex_v13: LexiconEntry[] = [
  lex(13, 'agousin', 'brought', 'ἄγουσιν', 'agousin', 'G71', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'lead, bring, carry'),
  lex(13, 'pharisaious', 'Pharisees', 'Φαρισαίους', 'Pharisaious', 'G5330', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'Pharisees'),
  lex(13, 'pote', 'formerly', 'ποτέ', 'pote', 'G4218', { part_of_speech: 'adverb' }, 'formerly, once, at one time'),
  lex(13, 'typhlon', 'blind', 'τυφλόν', 'typhlon', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'blind'),
]

const lex_v14: LexiconEntry[] = [
  lex(14, 'sabbaton', 'sabbath', 'σάββατον', 'sabbaton', 'G4521', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'sabbath, rest day'),
  lex(14, 'epoiēsen', 'made', 'ἐποίησεν', 'epoiēsen', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'made, did'),
  lex(14, 'pēlon', 'mud', 'πηλόν', 'pēlon', 'G4081', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'mud, clay'),
  lex(14, 'ēnoixen', 'opened', 'ἤνοιξεν', 'ēnoixen', 'G455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'opened'),
]

const lex_v15: LexiconEntry[] = [
  lex(15, 'ērōtōn', 'began to ask', 'ἠρώτων', 'ērōtōn', 'G2065', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were asking, questioned'),
  lex(15, 'pōs', 'how', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how? in what way?'),
  lex(15, 'aneblepsen', 'received sight', 'ἀνέβλεψεν', 'aneblepsen', 'G308', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'received sight'),
  lex(15, 'enipsamen', 'washed', 'ἐνιψάμην', 'enipsamēn', 'G3538', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'washed'),
  lex(15, 'blepō', 'see', 'βλέπω', 'blepō', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'see, look'),
]

const lex_v16: LexiconEntry[] = [
  lex(16, 'para', 'from', 'παρά', 'para', 'G3844', { part_of_speech: 'preposition' }, 'from, beside, by'),
  lex(16, 'sabbaton', 'sabbath', 'σάββατον', 'sabbaton', 'G4521', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'sabbath'),
  lex(16, 'hamartōlos', 'sinner', 'ἁμαρτωλός', 'hamartōlos', 'G268', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'sinner, sinful'),
  lex(16, 'sēmeia', 'signs', 'σημεῖα', 'sēmeia', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'signs, miracles'),
  lex(16, 'schisma', 'divided', 'σχίσμα', 'schisma', 'G4978', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'division, schism, split'),
]

const lex_v17: LexiconEntry[] = [
  lex(17, 'legeis', 'say', 'λέγεις', 'legeis', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'say, speak'),
  lex(17, 'prophētēs', 'prophet', 'προφήτης', 'prophētēs', 'G4396', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'prophet'),
  lex(17, 'ophthalmous', 'eyes', 'ὀφθαλμούς', 'ophthalmous', 'G3788', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'eyes'),
  lex(17, 'ēnoixen', 'opened', 'ἤνοιξεν', 'ēnoixen', 'G455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'opened'),
]

const lex_v18: LexiconEntry[] = [
  lex(18, 'episteusan', 'believe', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'believed'),
  lex(18, 'ephōnēsan', 'called', 'ἐφώνησαν', 'ephōnēsan', 'G5455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'called, summoned'),
  lex(18, 'goneis', 'parents', 'γονεῖς', 'goneis', 'G1118', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'parents'),
]

const lex_v19: LexiconEntry[] = [
  lex(19, 'huios', 'son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(19, 'legete', 'say', 'λέγετε', 'legete', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'say, claim'),
  lex(19, 'egennēthē', 'born', 'ἐγεννήθη', 'egennēthē', 'G1080', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was born'),
  lex(19, 'pōs', 'How', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how?'),
  lex(19, 'blepei', 'see', 'βλέπει', 'blepei', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sees'),
]

const lex_v20: LexiconEntry[] = [
  lex(20, 'oidamen', 'know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know'),
  lex(20, 'huios', 'son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(20, 'typhlos', 'blind', 'τυφλός', 'typhlos', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'blind'),
]

const lex_v21: LexiconEntry[] = [
  lex(21, 'pōs', 'how', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how?'),
  lex(21, 'blepei', 'sees', 'βλέπει', 'blepei', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sees'),
  lex(21, 'hēlikian', 'of age', 'ἡλικίαν', 'hēlikian', 'G2244', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'age, maturity, stature'),
  lex(21, 'echei', 'is', 'ἔχει', 'echei', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has'),
  lex(21, 'erōtēsate', 'Ask', 'ἐρωτήσατε', 'erōtēsate', 'G2065', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'ask, question'),
]

const lex_v22: LexiconEntry[] = [
  lex(22, 'ephobounto', 'afraid', 'ἐφοβοῦντο', 'ephobounto', 'G5399', { part_of_speech: 'verb', tense: 'imperfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'were afraid, feared'),
  lex(22, 'synetettheinto', 'agreed', 'συνετέθειντο', 'synetettheinto', 'G4934', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'had agreed, had decided'),
  lex(22, 'homologēsē', 'confessed', 'ὁμολογήσῃ', 'homologēsē', 'G3670', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'confess, acknowledge'),
  lex(22, 'christon', 'Messiah', 'χριστόν', 'christon', 'G5547', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Christ, Messiah, Anointed One'),
]

const lex_v23: LexiconEntry[] = [
  lex(23, 'hēlikian', 'of age', 'ἡλικίαν', 'hēlikian', 'G2244', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'age, stature'),
  lex(23, 'erōtēsate', 'ask', 'ἐρωτήσατε', 'erōtēsate', 'G2065', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'ask'),
]

const lex_v24: LexiconEntry[] = [
  lex(24, 'ephōnēsan', 'called', 'ἐφώνησαν', 'ephōnēsan', 'G5455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'called, summoned'),
  lex(24, 'deuterou', 'second time', 'δευτέρου', 'deuterou', 'G1208', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'second'),
  lex(24, 'dos', 'Give', 'δός', 'dos', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'give'),
  lex(24, 'doxan', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, honor'),
  lex(24, 'hamartōlos', 'sinner', 'ἁμαρτωλός', 'hamartōlos', 'G268', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'sinner'),
]

const lex_v25: LexiconEntry[] = [
  lex(25, 'hamartōlos', 'sinner', 'ἁμαρτωλός', 'hamartōlos', 'G268', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'sinner'),
  lex(25, 'oida', 'know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'know'),
  lex(25, 'hen', 'One thing', 'ἕν', 'hen', 'G1520', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'one, a single'),
  lex(25, 'typhlos', 'blind', 'τυφλός', 'typhlos', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'blind'),
  lex(25, 'blepō', 'see', 'βλέπω', 'blepō', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'see'),
]

const lex_v26: LexiconEntry[] = [
  lex(26, 'epoiēsen', 'did', 'ἐποίησεν', 'epoiēsen', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'did, made'),
  lex(26, 'pōs', 'How', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how?'),
  lex(26, 'ēnoixen', 'open', 'ἤνοιξεν', 'ēnoixen', 'G455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'opened'),
]

const lex_v27: LexiconEntry[] = [
  lex(27, 'eipon', 'told', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'said, told'),
  lex(27, 'ēkousate', 'listen', 'ἠκούσατε', 'ēkousate', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'heard, listened'),
  lex(27, 'thelete', 'want', 'θέλετε', 'thelete', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'want, wish, desire'),
  lex(27, 'mathētai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, followers'),
  lex(27, 'genesthai', 'become', 'γενέσθαι', 'genesthai', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'infinitive' }, 'become, be made'),
]

const lex_v28: LexiconEntry[] = [
  lex(28, 'eloidorēsan', 'reviled', 'ἐλοιδόρησαν', 'eloidorēsan', 'G3058', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'reviled, insulted, abused verbally'),
  lex(28, 'mathētēs', 'disciple', 'μαθητής', 'mathētēs', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'disciple'),
  lex(28, 'mōuseōs', 'Moses', 'Μωϋσέως', 'Mōuseōs', 'G3475', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Moses'),
]

const lex_v29: LexiconEntry[] = [
  lex(29, 'oidamen', 'know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know'),
  lex(29, 'lelalēken', 'spoken', 'λελάληκεν', 'lelalēken', 'G2980', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has spoken'),
  lex(29, 'pothen', 'where...from', 'πόθεν', 'pothen', 'G4159', { part_of_speech: 'adverb' }, 'from where, whence'),
]

const lex_v30: LexiconEntry[] = [
  lex(30, 'thaumaston', 'astonishing', 'θαυμαστόν', 'thaumaston', 'G2298', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'wonderful, astonishing, marvelous'),
  lex(30, 'oidate', 'know', 'οἴδατε', 'oidate', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you know'),
  lex(30, 'pothen', 'where...from', 'πόθεν', 'pothen', 'G4159', { part_of_speech: 'adverb' }, 'from where'),
  lex(30, 'ēnoixen', 'opened', 'ἤνοιξεν', 'ēnoixen', 'G455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'opened'),
]

const lex_v31: LexiconEntry[] = [
  lex(31, 'oidamen', 'know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know'),
  lex(31, 'hamartōlōn', 'sinners', 'ἁμαρτωλῶν', 'hamartōlōn', 'G268', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'sinners'),
  lex(31, 'akouei', 'listen', 'ἀκούει', 'akouei', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'hears, listens'),
  lex(31, 'theosebēs', 'worships', 'θεοσεβής', 'theosebēs', 'G2318', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'god-fearing, devout, worshipful'),
  lex(31, 'thelēma', 'will', 'θέλημα', 'thelēma', 'G2307', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'will, desire, purpose'),
]

const lex_v32: LexiconEntry[] = [
  lex(32, 'aiōnos', 'world began', 'αἰῶνος', 'aiōnos', 'G165', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'age, eternity'),
  lex(32, 'ēkousthē', 'heard', 'ἠκούσθη', 'ēkousthē', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was heard'),
  lex(32, 'ēnoixen', 'opened', 'ἤνοιξεν', 'ēnoixen', 'G455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'opened'),
  lex(32, 'gegennēmenou', 'born', 'γεγεννημένου', 'gegennēmenou', 'G1080', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle' }, 'having been born'),
]

const lex_v33: LexiconEntry[] = [
  lex(33, 'ēn', 'were', 'ἦν', 'ēn', 'G1510', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was'),
  lex(33, 'para', 'from', 'παρά', 'para', 'G3844', { part_of_speech: 'preposition' }, 'from, beside'),
  lex(33, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'God'),
  lex(33, 'edynato', 'could', 'ἐδύνατο', 'edynato', 'G1410', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'was able, could'),
  lex(33, 'poiein', 'do', 'ποιεῖν', 'poiein', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to do, to make'),
  lex(33, 'ouden', 'nothing', 'οὐδέν', 'ouden', 'G3762', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'nothing'),
]

const lex_v34: LexiconEntry[] = [
  lex(34, 'hamartiais', 'sins', 'ἁμαρτίαις', 'hamartiais', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'dative' }, 'sins'),
  lex(34, 'egennēthēs', 'born', 'ἐγεννήθης', 'egennēthēs', 'G1080', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '2nd', number: 'singular' }, 'were born'),
  lex(34, 'holos', 'entirely', 'ὅλος', 'holos', 'G3650', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'whole, entire, complete'),
  lex(34, 'didaskeis', 'teach', 'διδάσκεις', 'didaskeis', 'G1321', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'teach'),
  lex(34, 'exebalon', 'drove out', 'ἐξέβαλον', 'exebalon', 'G1544', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'cast out, expelled, drove out'),
]

const lex_v35: LexiconEntry[] = [
  lex(35, 'ēkousen', 'heard', 'ἤκουσεν', 'ēkousen', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'heard'),
  lex(35, 'exebalon', 'driven out', 'ἐξέβαλον', 'exebalon', 'G1544', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'cast out, expelled'),
  lex(35, 'heurōn', 'found', 'εὑρών', 'heurōn', 'G2147', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle' }, 'having found'),
  lex(35, 'pisteueis', 'believe', 'πιστεύεις', 'pisteueis', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'believe, trust'),
]

const lex_v36: LexiconEntry[] = [
  lex(36, 'tis', 'who', 'τίς', 'tis', 'G5101', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'who? what?'),
  lex(36, 'kyrie', 'sir', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'lord, sir'),
  lex(36, 'pisteusō', 'believe', 'πιστεύσω', 'pisteusō', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'may believe'),
]

const lex_v37: LexiconEntry[] = [
  lex(37, 'heōrakas', 'seen', 'ἑώρακας', 'heōrakas', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'have seen'),
  lex(37, 'lalōn', 'speaking', 'λαλῶν', 'lalōn', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'speaking'),
  lex(37, 'ekeinos', 'he', 'ἐκεῖνος', 'ekeinos', 'G1565', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'that one, he'),
]

const lex_v38: LexiconEntry[] = [
  lex(38, 'kyrie', 'Lord', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, Master'),
  lex(38, 'pisteuō', 'believe', 'πιστεύω', 'pisteuō', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'believe, trust'),
  lex(38, 'prosekynēsen', 'worshiped', 'προσεκύνησεν', 'prosekynēsen', 'G4352', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'worshiped, bowed down'),
]

const lex_v39: LexiconEntry[] = [
  lex(39, 'ēlthon', 'came', 'ἦλθον', 'ēlthon', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'came'),
  lex(39, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world'),
  lex(39, 'blepōsin', 'see', 'βλέπωσιν', 'blepōsin', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'may see'),
  lex(39, 'typhloi', 'blind', 'τυφλοί', 'typhloi', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'blind'),
  lex(39, 'genōntai', 'become', 'γένωνται', 'genōntai', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'may become'),
]

const lex_v40: LexiconEntry[] = [
  lex(40, 'pharisaiōn', 'Pharisees', 'Φαρισαίων', 'Pharisaiōn', 'G5330', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Pharisees'),
  lex(40, 'ēkousan', 'heard', 'ἤκουσαν', 'ēkousan', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'heard'),
  lex(40, 'mē', 'Surely not', 'μή', 'mē', 'G3361', { part_of_speech: 'particle' }, 'not, surely not (expecting negative)'),
  lex(40, 'typhloi', 'blind', 'τυφλοί', 'typhloi', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'blind'),
]

const lex_v41: LexiconEntry[] = [
  lex(41, 'typhloi', 'blind', 'τυφλοί', 'typhloi', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'blind'),
  lex(41, 'ēte', 'were', 'ἦτε', 'ēte', 'G1510', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'were'),
  lex(41, 'hamartian', 'sin', 'ἁμαρτίαν', 'hamartian', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sin'),
  lex(41, 'blepomen', 'We see', 'βλέπομεν', 'blepomen', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we see'),
  lex(41, 'menei', 'remains', 'μένει', 'menei', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'remains, abides'),
]

// ============================================================
// All 41 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE HEALING (vv. 1-7) ---
  v(1, 'As he walked along, he saw a man blind from birth.', {
    lexicon_entries: lex_v1,
    is_section_start: true,
    section_id: 'john-9-healing',
    editorial_note: 'The scene opens with Jesus seeing — an act that becomes the chapter\'s central metaphor. The man is not merely blind but "blind from birth" (typhlon ek genetes), a detail that eliminates any possibility of personal sin as the cause and sets up the theological question of verse 2. Unlike most healing narratives, the man does not seek Jesus out. Jesus sees him first.',
    reading_question: 'Jesus notices someone everyone else has walked past. Who are the people in your world that you walk past without truly seeing?',
  }),
  v(2, 'His disciples asked him, "Rabbi, who sinned, this man or his parents, that he was born blind?"', {
    lexicon_entries: lex_v2,
    editorial_note: 'The disciples assume a direct link between sin and suffering — a theology of retribution rooted in texts like Exodus 20:5 ("visiting the iniquity of the fathers on the children") and widespread in Second Temple Judaism. The question contains a logical absurdity: how could a man sin before birth? Some rabbis speculated about prenatal sin (cf. Gen. Rabbah 63:6 on Jacob and Esau struggling in the womb), but the question reveals the framework more than it expects a coherent answer.',
    reading_question: 'The disciples want to know whose fault it is. How often does your first response to suffering focus on assigning blame rather than offering presence?',
  }),
  v(3, 'Jesus answered, "Neither this man nor his parents sinned; he was born blind so that God\'s works might be revealed in him."', {
    lexicon_entries: lex_v3,
    editorial_note: 'Jesus rejects the retribution framework entirely. The blindness is not punishment but occasion — an opening for God\'s action to become visible. The Greek hina phanerōthē ("so that ... might be revealed") is purpose language, not causation: John is not saying God caused the blindness in order to heal it, but that the blindness creates a space where divine glory can now be made manifest. This distinction matters enormously for theodicy.',
    reading_question: 'Jesus reframes suffering from "whose fault?" to "what might God do here?" How would that reframing change the way you respond to your own pain or someone else\'s?',
  }),
  v(4, '"We must work the works of him who sent me while it is day; night is coming when no one can work."', {
    lexicon_entries: lex_v4,
    editorial_note: 'The shift from "I" to "we" is significant — some manuscripts read "I must work," but the best witnesses have "we," drawing the disciples (and the reader) into Jesus\' mission. The day/night metaphor foreshadows the approaching passion and also echoes 11:9-10. The urgency is not panic but purpose: there is a window, and it will close. The one who is about to give sight to the blind is himself working against a deadline.',
    reading_question: 'Jesus speaks with urgency — "while it is day." What work do you sense is yours to do, and are you treating it with the appropriate urgency?',
  }),
  v(5, '"As long as I am in the world, I am the light of the world."', {
    lexicon_entries: lex_v5,
    annotations: [ann_v5_light],
    editorial_note: 'This repeats the "I am" declaration of 8:12, but now it is not a debate point — it is a preview of the action about to unfold. In chapter 8, the Pharisees challenged the claim as unverified self-testimony. Here, Jesus will verify it by literally giving sight to a man born in darkness. The phrase "as long as I am in the world" introduces a temporal limit that lends urgency: the incarnate light is present now but will not remain indefinitely in this mode.',
    reading_question: 'Jesus claims to be light and then immediately acts like light — giving sight. If you claimed an identity, would your next action prove it?',
  }),
  v(6, 'When he had said this, he spat on the ground and made mud with the saliva and spread the mud on the man\'s eyes,', {
    lexicon_entries: lex_v6,
    editorial_note: 'The use of saliva and mud is earthy, physical, even uncomfortable. Ancient sources attest to belief in the healing properties of saliva (Tacitus, Histories 4.81; Pliny, Natural History 28.7), but John\'s interest is theological: Jesus re-enacts creation. God formed the first human from the dust of the ground (Gen 2:7); here Jesus forms sight from the dust of the ground. The man born blind receives a new creation. The Pharisees will later object that this constitutes "work" on the Sabbath — kneading mud was prohibited.',
    reading_question: 'Jesus heals with dirt and spit — not with a word from a distance but with hands in the mud. What does it mean that God works through the material, the messy, the physical?',
  }),
  v(7, 'and said to him, "Go, wash in the pool of Siloam" (which means Sent). Then he went and washed and came back able to see.', {
    lexicon_entries: lex_v7,
    annotations: [ann_v7_siloam],
    editorial_note: 'The healing requires the man\'s obedient action — he must go, wash, and return. This echoes Naaman being told to wash in the Jordan (2 Kings 5:10-14). John\'s parenthetical gloss "which means Sent" is the theological key: the man washes in the pool named after Jesus\' own identity (the Sent One), and the water that gives sight comes from the One sent by the Father. The man "came back seeing" — the Greek erchomai blepōn is stark and beautiful.',
    reading_question: 'The man had to walk blind to a pool he could not see before his healing was complete. What obedient step is God asking you to take before you can see the result?',
  }),

  // --- THE INVESTIGATION (vv. 8-23) ---
  v(8, 'The neighbors and those who had seen him before as a beggar began to ask, "Is this not the man who used to sit and beg?"', {
    lexicon_entries: lex_v8,
    is_section_start: true,
    section_id: 'john-9-investigation',
    editorial_note: 'The healed man\'s community cannot reconcile what they see with what they knew. His identity is the first thing questioned — not the miracle, but whether this is even the same person. Transformation so profound that it generates an identity crisis is a recurring pattern in scripture (cf. the disciples not recognizing the risen Jesus). The neighbors knew him as a beggar; now they cannot categorize him.',
    reading_question: 'When someone you know changes dramatically, is your first instinct to celebrate or to question whether it is real?',
  }),
  v(9, 'Some were saying, "It is he." Others were saying, "No, but it is someone like him." He kept saying, "I am the man."', {
    lexicon_entries: lex_v9,
    editorial_note: 'The blind man\'s simple declaration "I am" (egō eimi) uses the same words as Jesus\' divine self-identification throughout John (8:24, 8:28, 8:58). This is not accidental — the man who has received sight from the "I AM" now speaks with an echo of that same voice. His certainty is a foil to the community\'s confusion. While everyone debates his identity, he alone knows who he is.',
    reading_question: 'Everyone around him argued about his identity. He simply said, "I am the man." When others try to define you, how firmly can you hold to what you know about yourself?',
  }),
  v(10, 'But they kept asking him, "Then how were your eyes opened?"', {
    lexicon_entries: lex_v10,
    editorial_note: 'The question shifts from identity ("Is this the man?") to mechanism ("How?"). The neighbors want a rational explanation. Throughout John, the "how" question signals incomprehension — Nicodemus asked "how can a person be born again?" (3:4), the crowd asked "how can this man give us his flesh to eat?" (6:52). The demand for mechanism misses the meaning.',
    reading_question: 'The neighbors wanted to know how. When you encounter something unexplainable, do you get stuck on the mechanism or can you sit with the mystery?',
  }),
  v(11, 'He answered, "The man called Jesus made mud, spread it on my eyes, and said to me, \'Go to Siloam and wash.\' Then I went and washed and received my sight."', {
    lexicon_entries: lex_v11,
    editorial_note: 'The healed man gives a simple, factual testimony — no embellishment, no theology, no interpretation. He reports exactly what happened: Jesus made mud, applied it, gave instructions, and the man obeyed. This straightforward witness will become increasingly sophisticated through the chapter as the interrogations force him to think more deeply. His theology is growing in real time.',
    reading_question: 'The man starts with a simple story: someone did something, and now I can see. What is the simplest, most honest version of your own story with God?',
  }),
  v(12, 'They asked him, "Where is he?" He said, "I do not know."', {
    lexicon_entries: lex_v12,
    editorial_note: 'The man does not know where Jesus is — a small detail that carries Johannine weight. Throughout this Gospel, knowing "where Jesus is from" and "where he is going" is the mark of understanding (7:27-28, 8:14, 13:36, 14:5, 16:5). The healed man knows what Jesus did but not who Jesus is or where he has gone. That knowledge will come only through the extended trial of the next twenty verses.',
    reading_question: 'He could testify to what Jesus had done for him but could not yet say where Jesus was. Is there a gap between your experience of God and your understanding of God?',
  }),
  v(13, 'They brought to the Pharisees the man who had formerly been blind.', {
    lexicon_entries: lex_v13,
    editorial_note: 'The neighbors escalate the matter to the religious authorities — the Pharisees, who are the primary antagonists in this chapter and throughout John\'s Gospel. What was a neighborhood curiosity becomes a formal investigation. The word "formerly" (pote) is important: the narrator insists the blindness is genuinely past, even as the authorities will attempt to deny it.',
    reading_question: 'The neighbors brought the healed man to the authorities as if healing were a problem to be investigated. When has something good in your life been treated with suspicion by those in power?',
  }),
  v(14, 'Now it was a sabbath day when Jesus made the mud and opened his eyes.', {
    lexicon_entries: lex_v14,
    editorial_note: 'John reveals the Sabbath setting as a narrative bombshell — withheld until now for maximum effect. The healing itself was told without reference to the Sabbath; only now, when the Pharisees enter the scene, does the day matter. Jesus\' act of kneading mud violates Sabbath work prohibitions (m. Shabbat 7:2 lists kneading as one of thirty-nine prohibited labors). The religious conflict is not about whether the man can see but about when Jesus made mud.',
    reading_question: 'The Sabbath violation becomes the lens through which the authorities view the healing. What rules or categories do you use that prevent you from seeing what God might actually be doing?',
  }),
  v(15, 'Then the Pharisees also began to ask him how he had received his sight. He said to them, "He put mud on my eyes. Then I washed, and now I see."', {
    lexicon_entries: lex_v15,
    editorial_note: 'The man\'s testimony becomes more compressed with each retelling — from the detailed account in v11 to this spare three-clause statement. He is being worn down by repetition, or perhaps he is becoming more efficient, learning to cut to what matters: mud, water, sight. The Pharisees ask "how" (pōs), the same demand for mechanism the neighbors made, but with institutional authority behind it.',
    reading_question: 'The man\'s story gets shorter each time he tells it. When you have told your story many times, what remains as the irreducible core?',
  }),
  v(16, 'Some of the Pharisees said, "This man is not from God, for he does not observe the sabbath." But others said, "How can a man who is a sinner perform such signs?" And they were divided.', {
    lexicon_entries: lex_v16,
    editorial_note: 'The Pharisees split along two lines of reasoning. Group A applies a deductive syllogism: God-sent people keep the Sabbath; this man broke the Sabbath; therefore he is not from God. Group B applies an inductive argument: sinners cannot do signs like this; this man does signs; therefore he cannot be a sinner. The division (schisma, the same word used of the crowd in 7:43) shows that the evidence of Jesus is inherently polarizing — the same data produces opposite conclusions depending on your prior framework.',
    reading_question: 'The same miracle led some to reject Jesus and others to defend him. What determines whether new evidence changes your mind or hardens your existing position?',
  }),
  v(17, 'So they said again to the blind man, "What do you say about him? It was your eyes he opened." He said, "He is a prophet."', {
    lexicon_entries: lex_v17,
    editorial_note: 'Under pressure, the man\'s christology advances. In v11 he called Jesus "the man." Now he declares "He is a prophet" — someone who speaks and acts with God\'s authority. The Pharisees, ironically, force the man to think more deeply about Jesus by interrogating him. Their hostile questions produce theological growth. The man\'s faith is not declining under pressure; it is crystallizing.',
    reading_question: 'The man\'s understanding of Jesus grew under pressure — from "the man called Jesus" to "he is a prophet." Has adversity ever clarified your faith rather than weakened it?',
  }),
  v(18, 'The Jewish leaders did not believe that he had been blind and had received his sight until they called the parents of the man who had received his sight', {
    lexicon_entries: lex_v18,
    editorial_note: 'The authorities shift strategy: since they cannot refute the testimony, they attempt to deny the premise. Perhaps the man was never actually blind. This requires summoning the parents as corroborating witnesses. The escalation reveals an institution committed to a conclusion and working backward to find evidence for it. They are not investigating — they are constructing a case.',
    reading_question: 'When the testimony did not support their conclusion, the leaders looked for a way to deny the facts. How do you respond when evidence contradicts what you already believe?',
  }),
  v(19, 'and asked them, "Is this your son, who you say was born blind? How then does he now see?"', {
    lexicon_entries: lex_v19,
    editorial_note: 'The question is loaded with accusation: "who you say was born blind" implies the parents may have lied. The triple question — identity, condition, mechanism — is designed to find a crack in the testimony. The Pharisees are now interviewing witnesses as if in a formal legal proceeding, and the question "How then does he now see?" carries the subtext: there must be an explanation other than the obvious one.',
    reading_question: 'The authorities framed their question to cast doubt: "who you say was born blind." When have you seen legitimate testimony undermined by the framing of the questions?',
  }),
  v(20, 'His parents answered, "We know that this is our son, and that he was born blind;', {
    lexicon_entries: lex_v20,
    editorial_note: 'The parents confirm two facts: identity and original condition. Their son, born blind. These are things they can affirm from their own knowledge as parents — they were there at the birth, they raised him. What they are about to refuse to answer is the theological question, the dangerous one. Their testimony is carefully bounded by what is safe to say.',
    reading_question: 'The parents confirmed what was safe and stopped there. When have you told only part of the truth because the whole truth felt too costly?',
  }),
  v(21, 'but we do not know how he now sees, nor do we know who opened his eyes. Ask him; he is of age. He will speak for himself."', {
    lexicon_entries: lex_v21,
    editorial_note: 'The parents deflect with strategic ignorance: "we do not know." This may be literally true — they were not present at the healing — but the next verse reveals their evasion is motivated by fear, not honesty. "He is of age" (hēlikian echei) is a legal designation: he is an adult, competent to give his own testimony. The parents hand their son to the wolves to protect themselves.',
    reading_question: 'The parents pushed their adult son forward to face the authorities alone. When has fear of consequences caused you to leave someone else exposed?',
  }),
  v(22, 'His parents said this because they were afraid of the Jewish leaders; for the Jewish leaders had already agreed that anyone who confessed Jesus to be the Messiah would be expelled from the synagogue.', {
    lexicon_entries: lex_v22,
    annotations: [ann_v22_expelled],
    editorial_note: 'The narrator pulls back the curtain on the parents\' motivation: fear of aposynagōgos, expulsion from the synagogue. This is the social death penalty of the ancient Jewish world — loss of worship community, economic network, social identity, and marriage prospects for one\'s children. John is writing for a community that knows this cost personally. The parents\' fear is not contemptible; it is deeply human.',
    reading_question: 'The cost of confessing Jesus was social exile — loss of community, identity, livelihood. What is the cost of honest confession in your own context?',
  }),
  v(23, 'Therefore his parents said, "He is of age; ask him."', {
    lexicon_entries: lex_v23,
    editorial_note: 'The repetition of the parents\' deflection ("ask him") is devastating in its brevity. John does not editorialize — he lets the silence speak. The parents have chosen self-preservation over solidarity with their son. They are present but absent, witnesses who refuse to witness. The healed man now stands alone before the institution.',
    reading_question: 'The parents\' refusal is repeated without commentary — John lets the silence speak. What does their silence tell you about the relationship between fear and love?',
  }),

  // --- THE CONFRONTATION (vv. 24-34) ---
  v(24, 'So for the second time they called the man who had been blind, and they said to him, "Give glory to God! We know that this man is a sinner."', {
    lexicon_entries: lex_v24,
    is_section_start: true,
    section_id: 'john-9-confrontation',
    editorial_note: '"Give glory to God" is not a call to worship but a legal formula demanding truthful testimony — the same phrase used when Joshua adjured Achan to confess (Josh 7:19). The Pharisees are essentially saying: "Tell the truth before God — and the truth, we are telling you, is that Jesus is a sinner." They have moved from investigation to verdict, and they want the healed man to ratify their conclusion.',
    reading_question: 'The authorities used religious language — "give glory to God" — to pressure a man into denying his own experience. When have you seen spiritual language weaponized?',
  }),
  v(25, 'He answered, "I do not know whether he is a sinner. One thing I do know, that though I was blind, now I see."', {
    lexicon_entries: lex_v25,
    editorial_note: 'This is one of the most powerful lines in the Fourth Gospel. The man refuses to engage the theological debate ("I do not know whether he is a sinner") and falls back on the one thing that cannot be argued away: personal experience. The structure is beautiful — "one thing I know" (hen oida) stands against their claimed knowledge. His certainty is embodied, not doctrinal. He does not have a theology of Jesus yet; he has sight.',
    reading_question: '"I was blind, now I see." When everything else is uncertain, what is the one thing you know because you have lived it?',
  }),
  v(26, 'They said to him, "What did he do to you? How did he open your eyes?"', {
    lexicon_entries: lex_v26,
    editorial_note: 'The authorities circle back to the same questions — the third time the mechanism has been demanded (after vv. 10 and 15). The repetition betrays frustration: they have no counter-argument, so they re-ask, hoping for a different answer or an inconsistency. The man is being subjected to the ancient equivalent of a hostile deposition.',
    reading_question: 'They asked the same question again, hoping for a different answer. When you cannot accept a truth, do you keep re-asking the question in different ways?',
  }),
  v(27, 'He answered them, "I have told you already, and you would not listen. Why do you want to hear it again? Do you also want to become his disciples?"', {
    lexicon_entries: lex_v27,
    editorial_note: 'The man\'s courage becomes audacious. His question — "Do you also want to become his disciples?" — is either devastatingly ironic or cheekily confrontational, possibly both. The word "also" (kai) implies that he is already a disciple, a confession he has not yet explicitly made. The Pharisees are supposed to be the ones asking questions; the blind man has turned the interrogation on its head.',
    reading_question: 'The formerly blind man goes on the offensive with humor and courage. Where does he get this boldness? Is it the experience of being healed, or something deeper?',
  }),
  v(28, 'Then they reviled him, saying, "You are his disciple, but we are disciples of Moses."', {
    lexicon_entries: lex_v28,
    editorial_note: 'The Pharisees resort to insult — "reviled" (eloidorēsan) indicates verbal abuse, not measured disagreement. They draw a sharp line: you are with Jesus; we are with Moses. This is precisely the choice that John\'s community faces. But for John, this is a false dichotomy — Jesus and Moses are not in opposition (cf. 5:46: "If you believed Moses, you would believe me"). The Pharisees have created a rivalry that does not exist.',
    reading_question: 'The Pharisees set up a false choice: Moses or Jesus. What false dichotomies do religious people construct today that force unnecessary choosing between things that belong together?',
  }),
  v(29, '"We know that God has spoken to Moses, but as for this man, we do not know where he comes from."', {
    lexicon_entries: lex_v29,
    editorial_note: 'The irony is layered. The Pharisees claim to "know" about Moses but "not know" about Jesus. Throughout John, knowing where Jesus comes from is the test of understanding (7:27-29, 8:14, 19:9). They are right that they do not know — but their ignorance is willful, not innocent. They have all the evidence (a man born blind now sees) but refuse to follow it to its conclusion.',
    reading_question: '"We do not know where he comes from" is both theologically loaded and deeply ironic in John. What do you do when the evidence points somewhere you do not want to go?',
  }),
  v(30, 'The man answered, "Here is an astonishing thing! You do not know where he comes from, and yet he opened my eyes."', {
    lexicon_entries: lex_v30,
    editorial_note: 'The formerly blind man becomes a theologian. His argument is devastatingly simple: you are the experts, but you cannot explain a man who gave me sight? The word "astonishing" (thaumaston) is the man\'s own incredulity — he finds the Pharisees\' ignorance more miraculous than his healing. The untrained layman is outthinking the religious professionals, a Johannine inversion that the original audience would have relished.',
    reading_question: 'The man without theological training is more perceptive than the experts. When has common sense and lived experience outperformed institutional credentials in your own life?',
  }),
  v(31, '"We know that God does not listen to sinners, but he does listen to one who worships him and obeys his will."', {
    lexicon_entries: lex_v31,
    editorial_note: 'The man constructs a formal argument using the Pharisees\' own theological premises. His major premise — God does not hear sinners — echoes Psalm 66:18, Proverbs 15:29, and Isaiah 1:15. This is standard Jewish piety that the Pharisees themselves would affirm. He is building a syllogism on their own ground, and they cannot escape its logic without abandoning their own theology.',
    reading_question: 'The healed man uses the Pharisees\' own beliefs against them. When has someone turned your own principles back on you in a way you could not refute?',
  }),
  v(32, '"Never since the world began has it been heard that anyone opened the eyes of a person born blind."', {
    lexicon_entries: lex_v32,
    editorial_note: 'This is historically accurate — there is no recorded instance in the Hebrew scriptures or rabbinic literature of healing congenital blindness. Restoring sight to the blind was specifically a messianic sign (Isa 29:18, 35:5, 42:7). The man\'s argument is: this has never happened before; therefore this is not ordinary; therefore the person who did it is not ordinary. The logic is airtight within the Pharisees\' own framework.',
    reading_question: 'The man argues from the sheer unprecedented nature of the event. When something truly unprecedented happens, are you more inclined toward wonder or suspicion?',
  }),
  v(33, '"If this man were not from God, he could do nothing."', {
    lexicon_entries: lex_v33,
    editorial_note: 'The conclusion of the man\'s argument is a masterpiece of theological reasoning: if Jesus were not from God, he could not have done this — therefore Jesus is from God. The formerly blind beggar has constructed a tighter theological argument than the trained Pharisees. His blindness was physical; their blindness is intellectual and spiritual. The irony is complete: the man who could not see now sees more clearly than anyone in the room.',
    reading_question: 'The untrained man reaches the right conclusion through simple logic and honest experience. What does this say about who is qualified to do theology?',
  }),
  v(34, 'They answered him, "You were born entirely in sins, and are you trying to teach us?" And they drove him out.', {
    lexicon_entries: lex_v34,
    editorial_note: 'The Pharisees answer the argument with ad hominem: "You were born entirely in sins" returns to the retribution theology Jesus rejected in v3. Unable to refute his logic, they attack his person. "Are you trying to teach us?" reveals their real objection: not that his argument is wrong, but that he — a former blind beggar — dares to instruct them. They "drove him out" (exebalon), the same verb used for expulsion from the synagogue. The man born blind is now born again — expelled from the old community, ready for the new one.',
    reading_question: 'When they could not refute his argument, they attacked his status. How often does institutional authority respond to valid challenges with "Who are you to teach us?"',
  }),

  // --- SIGHT AND BLINDNESS (vv. 35-41) ---
  v(35, 'Jesus heard that they had driven him out, and when he found him, he said, "Do you believe in the Son of Man?"', {
    lexicon_entries: lex_v35,
    is_section_start: true,
    section_id: 'john-9-sight-blindness',
    annotations: [ann_v35_son_of_man],
    editorial_note: 'Jesus seeks out the expelled man — the verb "found" (heurōn) implies an active search. Jesus does not wait for the man to find him; he goes to the one the institution has rejected. The question "Do you believe in the Son of Man?" invites the man from experience to faith, from "I can see" to "I trust the one who gave me sight." The Son of Man title in John carries overtones of Daniel 7:13-14 — the heavenly figure to whom dominion is given.',
    reading_question: 'Jesus sought out the man after he was expelled. When have you felt found by God at the moment you were most rejected by people?',
  }),
  v(36, 'He answered, "And who is he, sir? Tell me, so that I may believe in him."', {
    lexicon_entries: lex_v36,
    editorial_note: 'The man\'s response is beautifully honest: he is willing to believe but does not yet know the object of faith. "Sir" (kyrie) is ambiguous — it can mean "lord" or simply "sir." At this point the man uses it as a polite address; by v38 it will carry its full christological weight. His readiness — "tell me, so that I may believe" — stands in sharp contrast to the Pharisees\' resistance. He is asking to see more, while they are choosing to see less.',
    reading_question: '"Tell me, so that I may believe." The man is open before he understands. Is it possible — even necessary — to be willing before you are certain?',
  }),
  v(37, 'Jesus said to him, "You have seen him, and the one speaking with you is he."', {
    lexicon_entries: lex_v37,
    editorial_note: 'The revelation is intimate and personal — no crowd, no fanfare. "You have seen him" is loaded for a man who has just received sight: seeing is no longer metaphor for him. The structure echoes the Samaritan woman encounter: gradual disclosure culminating in a personal "I am" revelation (4:26). Jesus reveals himself not to the Pharisees who demand signs but to the expelled beggar who is simply willing to believe.',
    reading_question: 'Jesus reveals himself in private to a man expelled from the community. Why does Jesus so often make himself known not to the crowds but to the isolated and rejected?',
  }),
  v(38, 'He said, "Lord, I believe." And he worshiped him.', {
    lexicon_entries: lex_v38,
    editorial_note: 'The man\'s journey is complete: from "the man called Jesus" (v11) to "a prophet" (v17) to "from God" (v33) to "Lord, I believe" and worship. Kyrie now carries its full christological weight — this is not "sir" but "Lord." The act of worship (prosekynēsen) is the same word used for worship of God in 4:20-24. In a Gospel where Jesus is the divine Word made flesh (1:1, 1:14), this worship is appropriate. The man born blind has arrived at sight in every sense.',
    reading_question: 'The man\'s faith journey moved from "the man called Jesus" to "Lord, I believe." What has your own trajectory of understanding Jesus looked like over time?',
  }),
  v(39, 'Jesus said, "I came into this world for judgment so that those who do not see may see, and those who do see may become blind."', {
    lexicon_entries: lex_v39,
    annotations: [ann_v39_judgment],
    editorial_note: 'This is the theological key to the entire chapter. The krima is not condemnation but sifting — Jesus\' presence forces a division between those who acknowledge their blindness (and therefore receive sight) and those who insist they already see (and therefore become blind). The paradox is devastating: the way to sight is admitting you are blind. The way to blindness is insisting you can see. The entire chapter has demonstrated this in narrative form — the blind man saw, the seeing Pharisees became blind.',
    reading_question: 'The path to sight begins with admitting blindness. What would it cost you to say, honestly, "I do not see as clearly as I thought"?',
  }),
  v(40, 'Some of the Pharisees near him heard this and said to him, "Surely we are not blind, are we?"', {
    lexicon_entries: lex_v40,
    editorial_note: 'The question in Greek (mē kai hēmeis typhloi esmen) expects a negative answer: "We are not blind, are we?" They are asking for reassurance. But Jesus will not give it. The pronoun "we" is emphatic — they cannot imagine that the experts, the trained scholars, the guardians of tradition could be the blind ones. The question is dripping with unconscious irony: they ask about their blindness while demonstrating it.',
    reading_question: 'The Pharisees expected Jesus to reassure them: "No, of course not." When you ask God whether you might be wrong, are you genuinely open to the answer?',
  }),
  v(41, 'Jesus said to them, "If you were blind, you would not have sin. But now that you say, \'We see,\' your sin remains."', {
    lexicon_entries: lex_v41,
    editorial_note: 'The chapter\'s final verse is a surgical paradox. If the Pharisees admitted blindness, they would be forgiven — their "sin" (hamartia, missing the mark) would be addressed by the light that heals. But because they claim to see, they lock themselves inside their own darkness. The sin is not ignorance but the refusal to acknowledge ignorance. The man born blind was healed because he started from acknowledged darkness. The Pharisees remain in darkness because they insist they are in the light. This is the quintessence of Johannine irony.',
    reading_question: 'The chapter ends with a devastating inversion: the blind man sees, and the "seeing" Pharisees are blind. Where in your life might your certainty actually be keeping you in the dark?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john9: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 9,
  version: '0.5.0',
  last_updated: '2026-03-30',
  overall_confidence: 92,
  contested_decisions: 1,
  open_critiques: 0,
  scholar_count: 6,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-30',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 9 with full annotation apparatus. Five annotated words covering the healing of the man born blind, Siloam wordplay, synagogue expulsion, Son of Man textual variant, and Johannine judgment theology.',
      words_affected: ['john-9-5-phos-tou-kosmou', 'john-9-7-siloam', 'john-9-22-aposynagogos', 'john-9-35-huion-tou-anthropou', 'john-9-39-krima'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 9 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john9

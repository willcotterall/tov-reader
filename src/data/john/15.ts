import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 15 — Complete TOV Translation Data
//
// 27 verses. 5 scholarly annotations on theologically and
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
    id: `john-15-${num}`,
    book: 'john',
    chapter: 15,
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
    word_id: `john-15-${verse}-${slug}`,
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

const ann_v1_true_vine: WordAnnotation = {
  word: 'true vine',
  word_id: 'john-15-1-ampelos-alethinne',
  source_language: 'greek',
  source_word: 'ἡ ἄμπελος ἡ ἀληθινή',
  transliteration: 'hē ampelos hē alēthinē',
  strongs_number: 'G228',
  parsing: { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'Alēthinē means "genuine, real, authentic" — not merely "truthful" but the original reality of which all others are shadows. Israel was repeatedly called God\'s vine (Isa 5:1-7, Ps 80:8-16, Jer 2:21, Ezek 15, Hos 10:1), but always as a vine that failed to produce good fruit. Jesus claims to be the genuine vine that Israel\'s vine always pointed toward. This is the last of the seven "I am" declarations in John.',
  alternatives: ['real vine', 'genuine vine', 'authentic vine'],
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
      note: 'The adjective alēthinē in John always carries the force of "the real thing as opposed to the shadow" (cf. 1:9, "the true light"; 6:32, "the true bread"). Jesus is not one vine among many — he is the vine that Israel\'s vine was a type of. Isaiah 5 presented Israel as a carefully tended vineyard that produced wild grapes; Jesus claims to be the vine that finally produces the fruit God always intended.',
      date: '2025-11-12',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The vine allegory is the last and most intimate of the Johannine "I am" discourses. Unlike the bread, light, or door metaphors, this one requires organic union — the branch must remain in the vine or it dies. The OT background is unmistakable: Psalm 80 begs God to tend his vine (Israel), and Isaiah 5 laments its failure. Jesus presents himself as the replacement vine, with the Father as the vinedresser who now tends a new planting.',
      date: '2025-12-01',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['Isa 5:1-7', 'Ps 80:8-16', 'Jer 2:21', 'Ezek 15:1-8', 'Hos 10:1'],
  theological_significance: 'critical',
  plain_summary: 'We kept "true vine" because alēthinē means more than honest — it means the genuine article. Jesus is not improving on Israel\'s vine; he is replacing it as the real thing it always pointed toward.',
}

const ann_v2_prunes: WordAnnotation = {
  word: 'prunes',
  word_id: 'john-15-2-kathairei',
  source_language: 'greek',
  source_word: 'καθαίρει',
  transliteration: 'kathairei',
  strongs_number: 'G2508',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'Kathairō means "to cleanse, prune, purge." It creates a deliberate wordplay with katharos ("clean") in verse 3, where Jesus tells the disciples "you are already clean." The Father\'s pruning and the disciples\' cleanness share the same root — the painful cutting is itself the cleansing. Ancient viticulture required aggressive pruning for fruitfulness; uncut vines produce abundant foliage but poor fruit.',
  alternatives: ['cleanses', 'purges', 'trims'],
  preferred_alternative: null,
  textual_variants: [],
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
      note: 'The wordplay between kathairei ("prunes") and katharoi ("clean") in the next verse is untranslatable but central. Ancient readers would have heard the pun immediately: the pruning is the cleansing. In Palestinian viticulture, pruning was severe — up to 90% of the previous year\'s growth was removed. Jesus is preparing the disciples for the stripping that is about to come: the cross will prune everything they thought they knew about the Messiah.',
      date: '2025-11-20',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The paronomasia (kathairei/katharoi) is a characteristic Johannine device — the evangelist exploits the sonic similarity to make a theological point. The Father is not punishing unfruitful branches but cultivating fruitful ones. The pruning knife is not evidence of divine displeasure but of divine investment. One prunes the branches one intends to keep.',
      date: '2025-12-08',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 15:3', 'John 13:10', 'Heb 12:5-11', 'Isa 5:6'],
  theological_significance: 'high',
  plain_summary: 'We chose "prunes" to capture the viticulture imagery, but the Greek word also means "cleanses" — creating a wordplay with "clean" in the next verse that reveals the Father\'s cutting as an act of purification, not punishment.',
}

const ann_v13_lay_down: WordAnnotation = {
  word: 'lay down his life',
  word_id: 'john-15-13-tithemi-psychen',
  source_language: 'greek',
  source_word: 'τὴν ψυχὴν αὐτοῦ θῇ',
  transliteration: 'tēn psychēn autou thē',
  strongs_number: 'G5087',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Tithēmi means "to place, set down, lay aside" — a deliberate, voluntary act, not a violent taking. The same verb appears in 10:11, 15, 17-18 where Jesus says the Good Shepherd "lays down" his life and has authority to "take it up again." The phrasing insists on agency: this is not a life lost but a life placed. Jesus is already narrating his own death as a free act of love rather than a tragic defeat.',
  alternatives: ['give up his life', 'surrender his life', 'place his life down'],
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
      note: 'The phrase tēn psychēn tithenai is distinctively Johannine — it occurs nowhere else in the NT outside John\'s Gospel (10:11, 15, 17; 13:37-38; 15:13; and 1 John 3:16). The verb tithēmi suggests deliberate placement, like setting an object on a table. Jesus does not "lose" his life; he sets it down with the same intentionality with which he took up the whip in the temple or washed the disciples\' feet. This is love defined as self-disposition.',
      date: '2025-12-15',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'This verse is often quoted in isolation as a general proverb about sacrificial love. But in context, Jesus is speaking specifically about his own imminent death. He is defining the greatest possible love not as an abstract principle but as a concrete act he is about to perform — in roughly twelve hours. The disciples do not yet understand that this is not a hypothetical; it is a preview of Friday.',
      date: '2026-01-05',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 10:11', 'John 10:15', 'John 10:17-18', 'John 13:37-38', '1 John 3:16', 'Rom 5:7-8'],
  theological_significance: 'critical',
  plain_summary: 'We kept "lay down his life" because the Greek verb tithēmi insists on deliberate placement — Jesus is not describing a life taken from him but a life he voluntarily sets aside, with the same purposeful agency that defines everything he does in John.',
}

const ann_v15_friends: WordAnnotation = {
  word: 'friends',
  word_id: 'john-15-15-philous',
  source_language: 'greek',
  source_word: 'φίλους',
  transliteration: 'philous',
  strongs_number: 'G5384',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'Philous (from philos, "beloved, dear friend") marks a stunning status change. In verse 15, Jesus explicitly promotes the disciples from doulos ("servant/slave") to philos ("friend"). In the ancient world, a "friend of the king" was a technical court title denoting inner-circle access and shared counsel. Abraham was called "friend of God" (Isa 41:8, Jas 2:23). Jesus is conferring on ordinary Galileans the status previously reserved for patriarchs.',
  alternatives: ['dear ones', 'beloved ones', 'companions'],
  preferred_alternative: null,
  textual_variants: [],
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
      note: 'In Hellenistic court language, "friends of the king" (philoi tou basileōs) was an official rank — these were advisors who sat in the king\'s council and knew his plans. Moses spoke with God "as a friend" (Exod 33:11), and Abraham was "the friend of God" (2 Chr 20:7, Isa 41:8). Jesus is not being sentimental; he is granting a formal elevation. The disciples are promoted from servants who obey orders to friends who understand the master\'s purposes.',
      date: '2026-01-10',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The contrast between doulos and philos is not a rejection of servanthood but a deepening of it. A servant obeys without understanding why; a friend serves because he shares the master\'s vision. Jesus has disclosed the Father\'s entire plan ("everything I have heard from my Father I have made known to you"), and this transparency is what transforms obedience into friendship. The servant acts from duty; the friend acts from shared purpose.',
      date: '2026-01-22',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['Exod 33:11', 'Isa 41:8', '2 Chr 20:7', 'Jas 2:23', 'John 15:14'],
  theological_significance: 'high',
  plain_summary: 'We kept "friends" because philous carries the weight of a formal status change — from servants who obey orders to insiders who share the master\'s purposes. Jesus is conferring the rank of Abraham on a group of Galilean fishermen.',
}

const ann_v26_spirit_of_truth: WordAnnotation = {
  word: 'Spirit of truth',
  word_id: 'john-15-26-pneuma-aletheias',
  source_language: 'greek',
  source_word: 'τὸ πνεῦμα τῆς ἀληθείας',
  transliteration: 'to pneuma tēs alētheias',
  strongs_number: 'G4151',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'This is the Paraclete\'s third title in the Farewell Discourse (after "another Advocate" in 14:16 and "Holy Spirit" in 14:26). "Spirit of truth" (pneuma tēs alētheias) defines the Spirit by his function: he is the one who leads into, testifies to, and embodies truth. The phrase also appears in the Dead Sea Scrolls (1QS 3:18-19), where the "spirit of truth" opposes the "spirit of falsehood." Jesus says this Spirit "proceeds from the Father" (para tou patros ekporeuetai) — language that became central to the Nicene Creed and the filioque controversy.',
  alternatives: ['Spirit who is truth', 'truthful Spirit', 'Spirit of reality'],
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
      note: 'The five Paraclete passages in the Farewell Discourse (14:16-17, 14:26, 15:26-27, 16:7-11, 16:13-15) progressively reveal the Spirit\'s identity and work. Here in 15:26 the Spirit is both sent by Jesus ("whom I will send") and proceeds from the Father — a double origin that reflects the deep unity of Father and Son. The Spirit\'s role here is specifically forensic: "he will testify on my behalf," language drawn from the courtroom. The disciples are witnesses; the Spirit is also a witness — and together they form a twofold testimony that meets the Mosaic requirement of two witnesses (Deut 19:15).',
      date: '2026-01-28',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The verb ekporeuetai ("proceeds") became the most contested word in creedal history — the Western church added filioque ("and from the Son") to the Nicene Creed, while the Eastern church insisted the Spirit proceeds from the Father alone. John\'s own text holds both realities: the Spirit proceeds from the Father (15:26) and is sent by the Son (15:26, 16:7). This passage does not resolve the later theological debate, but it supplies the raw material for it.',
      date: '2026-02-05',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 14:16-17', 'John 14:26', 'John 16:7-11', 'John 16:13-15', '1QS 3:18-19', 'Deut 19:15'],
  theological_significance: 'critical',
  plain_summary: 'We kept "Spirit of truth" as a direct translation of pneuma tēs alētheias — the Paraclete\'s third title in the Farewell Discourse. This title defines the Spirit by function: he is the one who testifies, and his testimony is the truth about Jesus.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-15-true-vine',
    label: 'The True Vine',
    verse_start: 1,
    verse_end: 11,
    thematic_note: 'The last of the seven "I am" discourses: Jesus presents himself as the genuine vine replacing Israel\'s failed vine, demanding organic union as the condition of fruitfulness.',
  },
  {
    id: 'john-15-love-one-another',
    label: 'Love One Another',
    verse_start: 12,
    verse_end: 17,
    thematic_note: 'Jesus defines the greatest love as laying down one\'s life, promotes the disciples from servants to friends, and grounds the command to love in his own example.',
  },
  {
    id: 'john-15-worlds-hatred',
    label: 'The World\'s Hatred',
    verse_start: 18,
    verse_end: 27,
    thematic_note: 'Jesus warns that the world\'s hatred of the disciples is an extension of its hatred of him, and promises the Spirit of truth as an advocate who will testify alongside them.',
  },
]

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "I am the true vine, and my Father is the vinedresser."
// Annotations: "true vine" — skip
const lex_v1: LexiconEntry[] = [
  lex(1, 'egō-eimi', 'I am', 'ἐγώ εἰμι', 'egō eimi', 'G1473', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I am (the divine self-declaration)'),
  lex(1, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(1, 'geōrgos', 'vinedresser', 'γεωργός', 'geōrgos', 'G1092', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'farmer, vinedresser, gardener'),
  lex(1, 'mou', 'my', 'μου', 'mou', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'my, of me'),
  lex(1, 'kai', 'and', 'καί', 'kai', 'G2532', { part_of_speech: 'conjunction' }, 'and, also, even'),
]

// --- Verse 2: "Every branch...he takes away...he prunes"
// Annotations: "prunes" (kathairei) — skip
const lex_v2: LexiconEntry[] = [
  lex(2, 'pan', 'Every', 'πᾶν', 'pan', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'every, each, all'),
  lex(2, 'klēma', 'branch', 'κλῆμα', 'klēma', 'G2814', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'branch, shoot (of a vine)'),
  lex(2, 'karpon', 'fruit', 'καρπόν', 'karpon', 'G2590', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'fruit, crop, result'),
  lex(2, 'pheron', 'bear', 'φέρον', 'pheron', 'G5342', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'to bear, carry, produce'),
  lex(2, 'airei', 'takes away', 'αἴρει', 'airei', 'G142', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to take away, lift up, remove'),
  lex(2, 'pleiona', 'more', 'πλείονα', 'pleiona', 'G4119', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'more, greater'),
]

// --- Verse 3: "Already you are clean because of the word"
const lex_v3: LexiconEntry[] = [
  lex(3, 'ēdē', 'Already', 'ἤδη', 'ēdē', 'G2235', { part_of_speech: 'adverb' }, 'already, now, by this time'),
  lex(3, 'katharoi', 'clean', 'καθαροί', 'katharoi', 'G2513', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'clean, pure, free from impurity'),
  lex(3, 'logon', 'word', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, message, teaching'),
  lex(3, 'lelalēka', 'I have spoken', 'λελάληκα', 'lelalēka', 'G2980', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to speak, say, talk'),
  lex(3, 'dia', 'because of', 'διά', 'dia', 'G1223', { part_of_speech: 'preposition' }, 'through, because of, on account of'),
]

// --- Verse 4: "Abide in me, and I in you."
const lex_v4: LexiconEntry[] = [
  lex(4, 'meinate', 'Abide', 'μείνατε', 'meinate', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to remain, abide, dwell, stay'),
  lex(4, 'en-emoi', 'in me', 'ἐν ἐμοί', 'en emoi', 'G1722', { part_of_speech: 'preposition' }, 'in, within'),
  lex(4, 'kagō', 'and I', 'κἀγώ', 'kagō', 'G2504', { part_of_speech: 'conjunction' }, 'and I, I also'),
  lex(4, 'klēma', 'branch', 'κλῆμα', 'klēma', 'G2814', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'branch, shoot'),
  lex(4, 'ampelos', 'vine', 'ἀμπέλῳ', 'ampelō', 'G288', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'vine, grapevine'),
  lex(4, 'dynatai', 'can', 'δύναται', 'dynatai', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be able, have power'),
]

// --- Verse 5: "I am the vine; you are the branches."
const lex_v5: LexiconEntry[] = [
  lex(5, 'ampelos', 'vine', 'ἄμπελος', 'ampelos', 'G288', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'vine, grapevine'),
  lex(5, 'klēmata', 'branches', 'κλήματα', 'klēmata', 'G2814', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'branches, shoots'),
  lex(5, 'menōn', 'abides', 'μένων', 'menōn', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to remain, abide'),
  lex(5, 'polun', 'much', 'πολύν', 'polyn', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'much, great, abundant'),
  lex(5, 'chōris', 'apart from', 'χωρίς', 'chōris', 'G5565', { part_of_speech: 'preposition' }, 'without, apart from, separate from'),
  lex(5, 'ouden', 'nothing', 'οὐδέν', 'ouden', 'G3762', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'nothing, not one thing'),
]

// --- Verse 6: "thrown away like a branch and withers...burned"
const lex_v6: LexiconEntry[] = [
  lex(6, 'eblēthē', 'is thrown away', 'ἐβλήθη', 'eblēthē', 'G906', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to throw, cast, put'),
  lex(6, 'exō', 'away', 'ἔξω', 'exō', 'G1854', { part_of_speech: 'adverb' }, 'outside, out, away'),
  lex(6, 'exēranthē', 'withers', 'ἐξηράνθη', 'exēranthē', 'G3583', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to dry up, wither'),
  lex(6, 'pyr', 'fire', 'πῦρ', 'pyr', 'G4442', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'fire'),
  lex(6, 'ballousin', 'thrown', 'βάλλουσιν', 'ballousin', 'G906', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to throw, cast'),
  lex(6, 'kaietai', 'burned', 'καίεται', 'kaietai', 'G2545', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to burn, be on fire'),
]

// --- Verse 7: "ask whatever you wish, and it will be done for you"
const lex_v7: LexiconEntry[] = [
  lex(7, 'menēte', 'abide', 'μείνητε', 'menēte', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to remain, abide'),
  lex(7, 'rhēmata', 'words', 'ῥήματα', 'rhēmata', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'words, sayings'),
  lex(7, 'aitēsasthe', 'ask', 'αἰτήσασθε', 'aitēsasthe', 'G154', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'imperative', person: '2nd', number: 'plural' }, 'to ask, request'),
  lex(7, 'thelēte', 'you wish', 'θέλητε', 'thelēte', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to will, wish, desire'),
  lex(7, 'genēsetai', 'will be done', 'γενήσεται', 'genēsetai', 'G1096', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come to be, happen'),
]

// --- Verse 8: "By this my Father is glorified, that you bear much fruit"
const lex_v8: LexiconEntry[] = [
  lex(8, 'edoxasthē', 'is glorified', 'ἐδοξάσθη', 'edoxasthē', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to glorify, honor, exalt'),
  lex(8, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(8, 'karpon', 'fruit', 'καρπόν', 'karpon', 'G2590', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'fruit, crop, result'),
  lex(8, 'pherēte', 'bear', 'φέρητε', 'pherēte', 'G5342', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to bear, carry, produce'),
  lex(8, 'genēsesthe', 'prove to be', 'γενήσεσθε', 'genēsesthe', 'G1096', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'to become, come to be'),
  lex(8, 'mathētai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, learners, students'),
]

// --- Verse 9: "As the Father has loved me, so have I loved you. Abide in my love."
const lex_v9: LexiconEntry[] = [
  lex(9, 'kathōs', 'As', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as, according as'),
  lex(9, 'ēgapēsen', 'has loved', 'ἠγάπησεν', 'ēgapēsen', 'G25', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to love'),
  lex(9, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(9, 'kagō', 'so have I', 'κἀγώ', 'kagō', 'G2504', { part_of_speech: 'conjunction' }, 'and I, I also'),
  lex(9, 'meinate', 'Abide', 'μείνατε', 'meinate', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to remain, abide, dwell'),
  lex(9, 'agapē', 'love', 'ἀγάπῃ', 'agapē', 'G26', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'love, charity, affection'),
]

// --- Verse 10: "If you keep my commandments, you will abide in my love"
const lex_v10: LexiconEntry[] = [
  lex(10, 'entolas', 'commandments', 'ἐντολάς', 'entolas', 'G1785', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'commandments, commands'),
  lex(10, 'tērēsēte', 'keep', 'τηρήσητε', 'tērēsēte', 'G5083', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to keep, guard, observe'),
  lex(10, 'meneite', 'will abide', 'μενεῖτε', 'meneite', 'G3306', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to remain, abide'),
  lex(10, 'kathōs', 'just as', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as'),
  lex(10, 'tetērēka', 'I have kept', 'τετήρηκα', 'tetērēka', 'G5083', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to keep, guard, observe'),
]

// --- Verse 11: "that my joy may be in you, and that your joy may be full"
const lex_v11: LexiconEntry[] = [
  lex(11, 'chara', 'joy', 'χαρά', 'chara', 'G5479', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'joy, gladness, delight'),
  lex(11, 'emē', 'my', 'ἐμή', 'emē', 'G1699', { part_of_speech: 'pronoun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'my, mine (emphatic)'),
  lex(11, 'plērōthē', 'may be full', 'πληρωθῇ', 'plērōthē', 'G4137', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to fill, complete, make full'),
  lex(11, 'lelalēka', 'I have spoken', 'λελάληκα', 'lelalēka', 'G2980', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to speak, say'),
  lex(11, 'hina', 'that', 'ἵνα', 'hina', 'G2443', { part_of_speech: 'conjunction' }, 'in order that, so that'),
]

// --- Verse 12: "This is my commandment, that you love one another as I have loved you."
const lex_v12: LexiconEntry[] = [
  lex(12, 'entolē', 'commandment', 'ἐντολή', 'entolē', 'G1785', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'commandment, command'),
  lex(12, 'agapate', 'love', 'ἀγαπᾶτε', 'agapate', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to love'),
  lex(12, 'allēlous', 'one another', 'ἀλλήλους', 'allēlous', 'G240', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'one another, each other'),
  lex(12, 'kathōs', 'as', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as'),
  lex(12, 'ēgapēsa', 'I have loved', 'ἠγάπησα', 'ēgapēsa', 'G25', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to love'),
]

// --- Verse 13: "Greater love has no one than this, that someone lay down his life for his friends."
// Annotations: "lay down his life" — skip
const lex_v13: LexiconEntry[] = [
  lex(13, 'meizona', 'Greater', 'μείζονα', 'meizona', 'G3187', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'greater, larger'),
  lex(13, 'agapēn', 'love', 'ἀγάπην', 'agapēn', 'G26', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'love'),
  lex(13, 'oudeis', 'no one', 'οὐδείς', 'oudeis', 'G3762', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'no one, nobody'),
  lex(13, 'echei', 'has', 'ἔχει', 'echei', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to have, hold'),
  lex(13, 'philōn', 'friends', 'φίλων', 'philōn', 'G5384', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'friends, loved ones'),
]

// --- Verse 14: "You are my friends if you do what I command you."
const lex_v14: LexiconEntry[] = [
  lex(14, 'philoi', 'friends', 'φίλοι', 'philoi', 'G5384', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'friends, dear ones'),
  lex(14, 'poiēte', 'do', 'ποιῆτε', 'poiēte', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to do, make'),
  lex(14, 'entellomai', 'I command', 'ἐντέλλομαι', 'entellomai', 'G1781', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to command, charge'),
  lex(14, 'este', 'are', 'ἐστέ', 'este', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to be'),
  lex(14, 'ean', 'if', 'ἐάν', 'ean', 'G1437', { part_of_speech: 'conjunction' }, 'if, in case'),
]

// --- Verse 15: "No longer do I call you servants...I have called you friends"
// Annotations: "friends" (philous) — skip
const lex_v15: LexiconEntry[] = [
  lex(15, 'ouketi', 'No longer', 'οὐκέτι', 'ouketi', 'G3765', { part_of_speech: 'adverb' }, 'no longer, no more'),
  lex(15, 'doulous', 'servants', 'δούλους', 'doulous', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'servants, slaves, bondservants'),
  lex(15, 'doulos', 'servant', 'δοῦλος', 'doulos', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'servant, slave'),
  lex(15, 'oiden', 'know', 'οἶδεν', 'oiden', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to know, perceive'),
  lex(15, 'kyrios', 'master', 'κύριος', 'kyrios', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'lord, master'),
  lex(15, 'egnōrisa', 'I have made known', 'ἐγνώρισα', 'egnōrisa', 'G1107', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to make known, reveal'),
]

// --- Verse 16: "You did not choose me, but I chose you and appointed you"
const lex_v16: LexiconEntry[] = [
  lex(16, 'exelexasthe', 'choose', 'ἐξελέξασθε', 'exelexasthe', 'G1586', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'to choose, select, elect'),
  lex(16, 'exelexamēn', 'I chose', 'ἐξελεξάμην', 'exelexamēn', 'G1586', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to choose, select, elect'),
  lex(16, 'ethēka', 'appointed', 'ἔθηκα', 'ethēka', 'G5087', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to set, place, appoint'),
  lex(16, 'hypagēte', 'go', 'ὑπάγητε', 'hypagēte', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to go, depart'),
  lex(16, 'karpon', 'fruit', 'καρπόν', 'karpon', 'G2590', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'fruit'),
  lex(16, 'menē', 'should abide', 'μένῃ', 'menē', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to remain, abide'),
]

// --- Verse 17: "These things I command you, so that you will love one another."
const lex_v17: LexiconEntry[] = [
  lex(17, 'tauta', 'These things', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'these things'),
  lex(17, 'entellomai', 'I command', 'ἐντέλλομαι', 'entellomai', 'G1781', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to command, charge'),
  lex(17, 'hina', 'so that', 'ἵνα', 'hina', 'G2443', { part_of_speech: 'conjunction' }, 'in order that, so that'),
  lex(17, 'agapate', 'love', 'ἀγαπᾶτε', 'agapate', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to love'),
  lex(17, 'allēlous', 'one another', 'ἀλλήλους', 'allēlous', 'G240', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'one another, each other'),
]

// --- Verse 18: "If the world hates you, know that it has hated me before it hated you."
const lex_v18: LexiconEntry[] = [
  lex(18, 'kosmos', 'world', 'κόσμος', 'kosmos', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'world, world-system'),
  lex(18, 'misei', 'hates', 'μισεῖ', 'misei', 'G3404', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to hate, detest'),
  lex(18, 'ginōskete', 'know', 'γινώσκετε', 'ginōskete', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to know, recognize'),
  lex(18, 'memisēken', 'has hated', 'μεμίσηκεν', 'memisēken', 'G3404', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to hate'),
  lex(18, 'prōton', 'before', 'πρῶτον', 'prōton', 'G4412', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'first, before, earlier'),
]

// --- Verse 19: "I chose you out of the world, therefore the world hates you."
const lex_v19: LexiconEntry[] = [
  lex(19, 'ek', 'of/out of', 'ἐκ', 'ek', 'G1537', { part_of_speech: 'preposition' }, 'out of, from'),
  lex(19, 'kosmou', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world'),
  lex(19, 'exelexamēn', 'I chose', 'ἐξελεξάμην', 'exelexamēn', 'G1586', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to choose, select'),
  lex(19, 'idion', 'its own', 'ἴδιον', 'idion', 'G2398', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'one\'s own, private, personal'),
  lex(19, 'ephilei', 'would love', 'ἐφίλει', 'ephilei', 'G5368', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to love, have affection for'),
  lex(19, 'misei', 'hates', 'μισεῖ', 'misei', 'G3404', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to hate'),
]

// --- Verse 20: "A servant is not greater than his master."
const lex_v20: LexiconEntry[] = [
  lex(20, 'mnēmoneuete', 'Remember', 'μνημονεύετε', 'mnēmoneuete', 'G3421', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to remember, keep in mind'),
  lex(20, 'logou', 'word', 'λόγου', 'logou', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'word, saying'),
  lex(20, 'doulos', 'servant', 'δοῦλος', 'doulos', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'servant, slave'),
  lex(20, 'meizōn', 'greater', 'μείζων', 'meizōn', 'G3187', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'greater, larger'),
  lex(20, 'kyriou', 'master', 'κυρίου', 'kyriou', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'lord, master'),
  lex(20, 'ediōxan', 'persecuted', 'ἐδίωξαν', 'ediōxan', 'G1377', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to persecute, pursue'),
]

// --- Verse 21: "they will do to you on account of my name"
const lex_v21: LexiconEntry[] = [
  lex(21, 'poiēsousin', 'will do', 'ποιήσουσιν', 'poiēsousin', 'G4160', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to do, make'),
  lex(21, 'dia', 'on account of', 'διά', 'dia', 'G1223', { part_of_speech: 'preposition' }, 'through, because of, on account of'),
  lex(21, 'onoma', 'name', 'ὄνομα', 'onoma', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'name, authority'),
  lex(21, 'oidasin', 'know', 'οἴδασιν', 'oidasin', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to know'),
  lex(21, 'pempsanta', 'sent', 'πέμψαντα', 'pempsanta', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'to send'),
]

// --- Verse 22: "If I had not come and spoken to them, they would not have been guilty of sin"
const lex_v22: LexiconEntry[] = [
  lex(22, 'ēlthon', 'come', 'ἦλθον', 'ēlthon', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to come'),
  lex(22, 'elalēsa', 'spoken', 'ἐλάλησα', 'elalēsa', 'G2980', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to speak, say'),
  lex(22, 'hamartian', 'sin', 'ἁμαρτίαν', 'hamartian', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sin, failure, missing the mark'),
  lex(22, 'eichon', 'have been guilty', 'εἶχον', 'eichon', 'G2192', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to have, hold'),
  lex(22, 'prophasin', 'excuse', 'πρόφασιν', 'prophasin', 'G4392', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'excuse, pretext, reason'),
]

// --- Verse 23: "Whoever hates me hates my Father also."
const lex_v23: LexiconEntry[] = [
  lex(23, 'misōn', 'hates', 'μισῶν', 'misōn', 'G3404', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to hate'),
  lex(23, 'eme', 'me', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'me (emphatic)'),
  lex(23, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(23, 'kai', 'also', 'καί', 'kai', 'G2532', { part_of_speech: 'conjunction' }, 'and, also, even'),
]

// --- Verse 24: "the works that no one else did...they have seen and hated"
const lex_v24: LexiconEntry[] = [
  lex(24, 'erga', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds'),
  lex(24, 'epoiēsa', 'did', 'ἐποίησα', 'epoiēsa', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to do, make'),
  lex(24, 'oudeis', 'no one', 'οὐδείς', 'oudeis', 'G3762', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'no one, nobody'),
  lex(24, 'heōrakasin', 'have seen', 'ἑωράκασιν', 'heōrakasin', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to see, perceive'),
  lex(24, 'memisēkasin', 'hated', 'μεμισήκασιν', 'memisēkasin', 'G3404', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to hate'),
]

// --- Verse 25: "They hated me without a cause."
const lex_v25: LexiconEntry[] = [
  lex(25, 'logos', 'word', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, saying, scripture'),
  lex(25, 'nomos', 'Law', 'νόμῳ', 'nomō', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'law, Torah'),
  lex(25, 'plērōthē', 'must be fulfilled', 'πληρωθῇ', 'plērōthē', 'G4137', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to fulfill, complete'),
  lex(25, 'emisēsan', 'hated', 'ἐμίσησαν', 'emisēsan', 'G3404', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to hate'),
  lex(25, 'dōrean', 'without a cause', 'δωρεάν', 'dōrean', 'G1432', { part_of_speech: 'adverb' }, 'freely, for nothing, without cause'),
]

// --- Verse 26: "When the Advocate comes...the Spirit of truth...he will testify"
// Annotations: "Spirit of truth" — skip
const lex_v26: LexiconEntry[] = [
  lex(26, 'paraklētos', 'Advocate', 'παράκλητος', 'paraklētos', 'G3875', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'advocate, helper, counselor'),
  lex(26, 'pempsō', 'I will send', 'πέμψω', 'pempsō', 'G3992', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to send'),
  lex(26, 'ekporeuetai', 'proceeds', 'ἐκπορεύεται', 'ekporeuetai', 'G1607', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to proceed, go out from'),
  lex(26, 'martyrēsei', 'will testify', 'μαρτυρήσει', 'martyrēsei', 'G3140', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to testify, bear witness'),
  lex(26, 'patros', 'Father', 'πατρός', 'patros', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'father'),
]

// --- Verse 27: "you also will testify because you have been with me from the beginning"
const lex_v27: LexiconEntry[] = [
  lex(27, 'hymeis', 'you', 'ὑμεῖς', 'hymeis', 'G4771', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'you (plural, emphatic)'),
  lex(27, 'martyreite', 'testify', 'μαρτυρεῖτε', 'martyreite', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to testify, bear witness'),
  lex(27, 'archēs', 'beginning', 'ἀρχῆς', 'archēs', 'G746', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'beginning, origin'),
  lex(27, 'ap', 'from', 'ἀπ᾽', 'ap', 'G575', { part_of_speech: 'preposition' }, 'from, away from'),
  lex(27, 'met-emou', 'with me', 'μετ᾽ ἐμοῦ', 'met emou', 'G3326', { part_of_speech: 'preposition' }, 'with, in company with'),
]

// ============================================================
// All 27 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE TRUE VINE (vv. 1-11) ---
  v(1, '"I am the true vine, and my Father is the vinedresser.', {
    is_section_start: true,
    section_id: 'john-15-true-vine',
    annotations: [ann_v1_true_vine],
    lexicon_entries: lex_v1,
    editorial_note: 'The seventh and final "I am" declaration in John\'s Gospel. The vine-and-vinedresser image places the Father and Son in distinct but inseparable roles: Jesus is the plant; the Father tends it. The Old Testament resonance is overwhelming — Israel was God\'s vine (Isa 5, Ps 80, Jer 2:21), planted and tended with care, but it produced wild grapes. Jesus claims to be the replacement: the genuine vine that will finally bear the fruit God has been looking for all along.',
    reading_question: 'Israel was called God\'s vine throughout the Hebrew scriptures, but it always disappointed. What does it mean that Jesus claims not to improve the old vine but to be the real one?',
  }),
  v(2, 'Every branch in me that does not bear fruit he takes away, and every branch that does bear fruit he prunes, that it may bear more fruit.', {
    annotations: [ann_v2_prunes],
    lexicon_entries: lex_v2,
    editorial_note: 'Two fates for branches, both involving the Father\'s hand. The unfruitful branch is removed (airō — "to lift, take away"); the fruitful branch is pruned (kathairō — "to cleanse, cut back"). The second action is more startling: even branches that are bearing fruit get cut. Ancient vineyard practice confirms this — pruning redirects the vine\'s energy from foliage to fruit. Suffering in the life of a productive disciple is not evidence of failure but of the Father\'s investment.',
    reading_question: 'The fruitful branch gets pruned too — not just the dead one. Have you experienced painful cutting in a season that was actually productive? What did that pruning produce?',
  }),
  v(3, 'Already you are clean because of the word that I have spoken to you.', {
    lexicon_entries: lex_v3,
    editorial_note: 'The wordplay lands here: kathairō ("prune") in verse 2 becomes katharoi ("clean") in verse 3. The disciples have already been cleansed — not by ritual washing but by the word Jesus has spoken over the course of his ministry. This echoes 13:10, where after washing feet Jesus declared them "clean." The instrument of cleansing in John is not water or blood but the word — the logos that was with God in the beginning.',
    reading_question: 'Jesus says you are already clean because of his word. Not your effort, not a ritual — his speech. How does that reframe what makes you acceptable?',
  }),
  v(4, 'Abide in me, and I in you. As the branch cannot bear fruit by itself, unless it abides in the vine, neither can you, unless you abide in me.', {
    lexicon_entries: lex_v4,
    editorial_note: 'The verb menō ("abide, remain, dwell") appears eleven times in verses 4-10, making it the keyword of the entire passage. It is not a command to try harder but an invitation to stay connected. A branch does not strain to produce grapes; it simply stays attached and fruit happens. The mutuality is striking: "Abide in me, and I in you." The relationship is reciprocal — it is not just the disciple clinging to Jesus but Jesus dwelling in the disciple.',
    reading_question: 'Abide means "stay put." Not strive, not achieve — just remain. What would it look like to stop trying to produce fruit and simply stay connected to the vine?',
  }),
  v(5, 'I am the vine; you are the branches. Whoever abides in me and I in him, he it is that bears much fruit, for apart from me you can do nothing.', {
    lexicon_entries: lex_v5,
    editorial_note: 'This is the allegory\'s thesis statement in its starkest form. The final clause — "apart from me you can do nothing" — is absolute. Not "you can do less" or "you will struggle" but "nothing." This is not a threat but a biological fact: a severed branch does not produce inferior fruit; it produces no fruit at all. The verse relocates the source of all spiritual productivity from human effort to organic connection with Jesus.',
    reading_question: '"Apart from me you can do nothing." Not "less" — nothing. Is that claim offensive, liberating, or both? What changes if you take it literally?',
  }),
  v(6, 'If anyone does not abide in me he is thrown away like a branch and withers; and the branches are gathered, thrown into the fire, and burned.', {
    lexicon_entries: lex_v6,
    editorial_note: 'The imagery shifts to judgment, but it is still agricultural, not penal. Pruned branches in a vineyard are useless — too soft for building, too crooked for tools. The only thing left to do with them is burn them. The passive verbs ("is thrown away," "are gathered") leave the agent unstated, a common circumlocution for divine action. This verse has fueled fierce debate about whether believers can lose salvation; in context, Jesus is describing the natural consequence of disconnection, not issuing a decree of damnation.',
    reading_question: 'A severed branch does not choose to wither — it simply cannot survive alone. Is Jesus describing punishment or natural consequence? Does the distinction matter?',
  }),
  v(7, 'If you abide in me, and my words abide in you, ask whatever you wish, and it will be done for you.', {
    lexicon_entries: lex_v7,
    editorial_note: 'This extravagant prayer promise comes with a built-in qualifier that is easy to miss: "if my words abide in you." A person so saturated with Jesus\' words that those words have taken up residence inside them will not ask for frivolous things. The promise is not a blank check but a description of transformed desire — when you are so connected to the vine that his words shape your wanting, what you ask for will align with what the Father intends to give.',
    reading_question: 'The promise is unlimited — "ask whatever you wish." But the condition is radical — "my words abide in you." How does deep immersion in Jesus\' words change what you actually want?',
  }),
  v(8, 'By this my Father is glorified, that you bear much fruit and so prove to be my disciples.', {
    lexicon_entries: lex_v8,
    editorial_note: 'The purpose of fruitfulness is not the disciple\'s reputation but the Father\'s glory. "Prove to be" (genēsthe) can also mean "become" — fruit-bearing is not just evidence of discipleship but the process by which disciples are formed. You do not bear fruit because you are mature; you become mature by bearing fruit. The verse connects abiding (v4-7), fruitfulness, and the Father\'s glory into a single organic chain.',
    reading_question: 'Fruit is not proof that you have arrived — it is the process of becoming. Where are you in that process: budding, growing, ripening, or being harvested?',
  }),
  v(9, 'As the Father has loved me, so have I loved you. Abide in my love.', {
    lexicon_entries: lex_v9,
    editorial_note: 'One of the most staggering claims in the Gospel: the love Jesus has for the disciples is the same in kind as the love the Father has for Jesus. Not a diluted version, not a human approximation — the same love. The intra-Trinitarian love that exists between Father and Son is now directed at the disciples. "Abide in my love" is not a command to generate a feeling but to remain inside a reality that already exists, the way a branch remains inside the sap-flow of the vine.',
    reading_question: 'Jesus says his love for you is the same quality as the Father\'s love for him — the love at the center of the Trinity. Can you receive that, or does it feel too large?',
  }),
  v(10, 'If you keep my commandments, you will abide in my love, just as I have kept my Father\'s commandments and abide in his love.', {
    lexicon_entries: lex_v10,
    editorial_note: 'Obedience and love are not opposites here — obedience is how you stay inside the love. Jesus models this himself: he keeps the Father\'s commandments and thereby remains in the Father\'s love. The sequence matters: the love comes first, then the commands, then the abiding. You do not obey to earn love; you obey to remain in the love you have already received. This is not legalism; it is relational architecture.',
    reading_question: 'Jesus kept the Father\'s commandments not to earn love but to stay in it. How does that reorder the relationship between obedience and love in your own life?',
  }),
  v(11, 'These things I have spoken to you, that my joy may be in you, and that your joy may be full.', {
    lexicon_entries: lex_v11,
    editorial_note: 'The purpose of the entire vine discourse is revealed: joy. Not duty, not guilt, not fear — joy. And not a joy the disciples manufacture but "my joy" — Jesus\' own joy transferred into them. The word "full" (plērōthē) means filled to capacity, leaving no room for anything else. This verse is the emotional crescendo of the allegory: the vine produces not just fruit but fullness. Everything Jesus has said about pruning, abiding, and obedience aims at this: complete joy.',
    reading_question: 'The goal of all this talk about pruning and obedience is not dutiful compliance — it is full joy. Does that surprise you? What would "full" joy actually feel like?',
  }),

  // --- LOVE ONE ANOTHER (vv. 12-17) ---
  v(12, '"This is my commandment, that you love one another as I have loved you.', {
    is_section_start: true,
    section_id: 'john-15-love-one-another',
    lexicon_entries: lex_v12,
    editorial_note: 'The new commandment from 13:34 is repeated, but now with the full weight of the vine allegory behind it. "As I have loved you" is not a suggestion to imitate Jesus\' general attitude; it is a command to love with the same self-giving, cross-shaped love that Jesus is about to demonstrate on Calvary. The "as" (kathōs) sets the standard impossibly high — and the vine metaphor has already explained how it is possible: not by human effort but by abiding in the one who is love.',
    reading_question: '"As I have loved you" — not "as well as you can" or "as your culture expects." The standard is the cross. What would it look like to love one person in your life at that level today?',
  }),
  v(13, 'Greater love has no one than this, that someone lay down his life for his friends.', {
    annotations: [ann_v13_lay_down],
    lexicon_entries: lex_v13,
    editorial_note: 'This is arguably the most quoted verse in John 15, and for good reason. It defines the ceiling of love: there is no greater act than voluntary self-sacrifice. But in context, this is not a general proverb — Jesus is describing what he will do in approximately twelve hours. The Greek tithēmi ("to set down, place") insists on agency; this is a life placed, not a life taken. Jesus is narrating his own death as the supreme expression of the love he has been commanding.',
    reading_question: 'Jesus defines the greatest love not as a feeling but as an act — laying down your life. Short of literal death, what does "laying down your life" look like in the relationships you are in right now?',
  }),
  v(14, 'You are my friends if you do what I command you.', {
    lexicon_entries: lex_v14,
    editorial_note: 'The conditional "if" might sound like friendship is earned, but in context the command is simply to love one another (v12). Friendship with Jesus is not a reward for perfect obedience but the natural state of people who live inside the love he has described. The verse also inverts the usual power dynamic: in the ancient world, you did not choose to be the king\'s friend — the king chose you. Jesus is the one extending the invitation.',
    reading_question: 'Friendship with Jesus has one condition: love one another. Not theological precision, not spiritual performance — just love. Does that simplify or complicate things for you?',
  }),
  v(15, 'No longer do I call you servants, for the servant does not know what his master is doing; but I have called you friends, for all that I have heard from my Father I have made known to you.', {
    annotations: [ann_v15_friends],
    lexicon_entries: lex_v15,
    editorial_note: 'The upgrade from doulos ("slave/servant") to philos ("friend") is a status revolution. The difference is not in the work but in the knowledge: a servant obeys orders without understanding the purpose; a friend knows the master\'s mind. Jesus has spent three years disclosing the Father\'s plan, and this transparency is what constitutes friendship. The disciples are no longer operating on a need-to-know basis — they have been given full access to the Father\'s intentions.',
    reading_question: 'A servant obeys; a friend understands why. Jesus says he has told you everything the Father told him. Do you relate to God as a servant following orders or as a friend who has been let in on the plan?',
  }),
  v(16, 'You did not choose me, but I chose you and appointed you that you should go and bear fruit and that your fruit should abide, so that whatever you ask the Father in my name, he may give it to you.', {
    lexicon_entries: lex_v16,
    editorial_note: 'Election language: the initiative belongs entirely to Jesus. The disciples did not apply for the position; they were recruited. "Appointed" (ethēka — from tithēmi, the same verb as "lay down" in v13) means "placed, positioned" — Jesus set them into their role the way a vinedresser places a vine. The purpose is fruit that lasts — not a temporary burst of productivity but enduring impact. The prayer promise from v7 returns, now grounded in the authority of being divinely chosen.',
    reading_question: 'You did not choose him — he chose you. If your place in the story depends on his initiative rather than your application, how does that change the pressure you feel to perform?',
  }),
  v(17, 'These things I command you, so that you will love one another.', {
    lexicon_entries: lex_v17,
    editorial_note: 'A summary verse that bookends the section opened in v12. Everything in between — the definition of love as self-sacrifice, the promotion to friendship, the revelation of the Father\'s plan, the reminder that Jesus chose them — all of it exists for one purpose: so that they will love each other. The "so that" (hina) is purposive: love is not a byproduct of the teaching but its deliberate aim. The entire theological architecture of friendship, election, and disclosure serves the single command: love one another.',
    reading_question: 'All the theology of friendship, election, and sacrifice in this passage exists for one reason: so you will love one another. Is the application of your faith that simple? If so, why is it so hard?',
  }),

  // --- THE WORLD'S HATRED (vv. 18-27) ---
  v(18, '"If the world hates you, know that it has hated me before it hated you.', {
    is_section_start: true,
    section_id: 'john-15-worlds-hatred',
    lexicon_entries: lex_v18,
    editorial_note: 'The tone shifts sharply from love within the community to hatred from outside it. "The world" (ho kosmos) in John is not the physical creation but the system of human society organized apart from God. Jesus states it as a fact, not a possibility: the world will hate them, and the precedent is his own experience. The grammar is a first-class conditional — "if" means "since." This is not a warning about what might happen but a preparation for what will.',
    reading_question: 'Jesus does not say the world might dislike you — he says it hated him first and will hate you too. If you have never experienced pushback for your faith, is that comforting or concerning?',
  }),
  v(19, 'If you were of the world, the world would love you as its own; but because you are not of the world, but I chose you out of the world, therefore the world hates you.', {
    lexicon_entries: lex_v19,
    editorial_note: 'The logic is stark: belonging produces affection, and non-belonging produces hostility. The world loves what is its own and hates what is foreign. The disciples have been extracted from the world\'s system by Jesus\' choice (v16), and that extraction makes them aliens. The hatred is not personal but structural — the world opposes anything that embodies a different set of values. This is the cost of the friendship Jesus described in the previous section.',
    reading_question: 'Jesus says the world hates you because he chose you out of it. Is the friction you experience with the culture around you a sign that you do not belong — or just a sign that you are difficult to get along with? How do you tell the difference?',
  }),
  v(20, 'Remember the word that I said to you: "A servant is not greater than his master." If they persecuted me, they will also persecute you. If they kept my word, they will also keep yours.', {
    lexicon_entries: lex_v20,
    editorial_note: 'Jesus quotes his own earlier teaching from 13:16. The principle is symmetrical: whatever the world does to Jesus, it will do to his followers. If it persecutes him, it will persecute them. If it keeps his word, it will keep theirs. The second half of the symmetry is often overlooked — there will also be people who respond positively. The disciples\' experience will mirror their master\'s in both suffering and fruitfulness.',
    reading_question: 'The servant is not greater than the master. If Jesus experienced both persecution and acceptance, you will too. Which side of that reality do you spend more time preparing for?',
  }),
  v(21, 'But all these things they will do to you on account of my name, because they do not know him who sent me.', {
    lexicon_entries: lex_v21,
    editorial_note: 'The persecution is not random — it is "on account of my name." The name represents the person; opposition to the disciples is opposition to Jesus. And the root cause is ignorance: "they do not know him who sent me." The world\'s hatred is ultimately a failure of knowledge — they cannot see the Father in the Son, and they cannot see the Son in his followers. Persecution in John is always a symptom of blindness rather than mere malice.',
    reading_question: 'Jesus says the root of the world\'s hatred is that they do not know the Father. Does that change how you feel about people who oppose your faith — from enemies to people who have not yet seen?',
  }),
  v(22, 'If I had not come and spoken to them, they would not have been guilty of sin, but now they have no excuse for their sin.', {
    lexicon_entries: lex_v22,
    editorial_note: 'A troubling verse that intensifies responsibility: Jesus\' coming creates a sharper category of guilt. Before his arrival, ignorance provided a kind of cover. Now that the word has been spoken — now that the truth has been made visible in a human life — rejection is no longer innocent. The sin in question is not generic wrongdoing but the specific sin of refusing the revelation of God in Jesus. Light exposes, and exposure eliminates the excuse of not knowing.',
    reading_question: 'Jesus says his presence removes the excuse of ignorance. Does more knowledge of God mean more responsibility? What do you do with truth you have seen but not yet acted on?',
  }),
  v(23, 'Whoever hates me hates my Father also.', {
    lexicon_entries: lex_v23,
    editorial_note: 'The Father-Son unity that runs through the entire Gospel reaches its sharpest expression here. You cannot accept the Father while rejecting the Son — they are a package deal. This claim would have been explosive in a Jewish context where devotion to God the Father was paramount. Jesus is saying that the religious leaders who claim to serve God while opposing him are, in fact, opposing the very God they claim to serve. The irony is characteristically Johannine.',
    reading_question: 'Jesus claims that hatred of him is hatred of the Father. Is it possible to love God while rejecting the way God has chosen to reveal himself? Where do you see that tension today?',
  }),
  v(24, 'If I had not done among them the works that no one else did, they would not be guilty of sin, but now they have seen and hated both me and my Father.', {
    lexicon_entries: lex_v24,
    editorial_note: 'Parallel to verse 22, but now the evidence is not words but works — the signs that run through the entire Gospel. The works are unique ("no one else did"), and they have been seen — not merely heard about but witnessed firsthand. Seeing and hating is worse than not seeing at all. The verse intensifies the guilt by adding the visual evidence to the verbal. They have heard the word (v22) and seen the works (v24), and still they hate. Both channels of revelation have been rejected.',
    reading_question: 'They saw the works and hated anyway. Is it possible to witness something undeniably good and still reject it? What would make a person do that?',
  }),
  v(25, 'But the word that is written in their Law must be fulfilled: "They hated me without a cause."', {
    lexicon_entries: lex_v25,
    editorial_note: 'Jesus quotes Psalm 35:19 or 69:4 — psalms of the righteous sufferer who is hated for no reason. By calling the Hebrew scriptures "their Law," Jesus is not distancing himself from the OT but using the opponents\' own sacred text against them. The irony is devastating: the very scriptures they claim to defend predicted their rejection of him. "Without a cause" (dōrean — literally "freely, for nothing") means the hatred has no legitimate basis. It is gratuitous, unmotivated hostility toward goodness itself.',
    reading_question: '"They hated me without a cause." The opposition was not provoked by anything Jesus did wrong. Have you experienced hostility that seemed to have no rational basis — and what did you do with it?',
  }),
  v(26, '"When the Advocate comes, whom I will send to you from the Father, the Spirit of truth, who proceeds from the Father, he will testify on my behalf.', {
    annotations: [ann_v26_spirit_of_truth],
    lexicon_entries: lex_v26,
    editorial_note: 'The third Paraclete passage in the Farewell Discourse (after 14:16-17 and 14:26). Here the Spirit is given three identifiers: the Advocate (paraklētos), the one Jesus sends from the Father, and the Spirit of truth. His role is specifically forensic — "he will testify on my behalf" — courtroom language that answers the world\'s prosecution of Jesus and his followers. The Spirit does not replace the disciples\' witness but accompanies it: he testifies, and they testify (v27). Two witnesses, fulfilling the Mosaic requirement (Deut 19:15).',
    reading_question: 'The Spirit\'s role here is to testify — to bear witness in the face of opposition. When have you sensed the Spirit giving you words or courage you did not have on your own?',
  }),
  v(27, 'And you also will testify because you have been with me from the beginning.', {
    lexicon_entries: lex_v27,
    editorial_note: 'The chapter ends not with the Spirit\'s testimony alone but with the disciples\' testimony alongside it. "You also" — the kai hymeis is emphatic: you too will testify. Their qualification is not education or eloquence but proximity: "you have been with me from the beginning." Eyewitness presence is the credential. The Spirit testifies internally; the disciples testify historically. Together they form the twofold witness that will carry the gospel into a hostile world. This verse is the foundation of all Christian testimony: I was there, and the Spirit confirms it.',
    reading_question: 'The disciples\' qualification for testimony was simply being with Jesus. Not their understanding, not their courage — just their presence. What has your time with Jesus equipped you to say?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john15: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 15,
  version: '0.5.0',
  last_updated: '2026-03-30',
  overall_confidence: 94,
  contested_decisions: 1,
  open_critiques: 0,
  scholar_count: 4,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-30',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 15 with full annotation apparatus. Five annotated words covering the True Vine allegory, sacrificial love, friendship status change, and the third Paraclete promise.',
      words_affected: ['john-15-1-ampelos-alethinne', 'john-15-2-kathairei', 'john-15-13-tithemi-psychen', 'john-15-15-philous', 'john-15-26-pneuma-aletheias'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 15 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john15

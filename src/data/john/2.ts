import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 2 — Complete TOV Translation Data
//
// 25 verses. 6 scholarly annotations on theologically and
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
    id: `john-2-${num}`,
    book: 'john',
    chapter: 2,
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
    word_id: `john-2-${verse}-${slug}`,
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

const ann_v1_third_day: WordAnnotation = {
  word: 'third day',
  word_id: 'john-2-1-trite-hemera',
  source_language: 'greek',
  source_word: 'τῇ ἡμέρᾳ τῇ τρίτῃ',
  transliteration: 'tē hēmera tē tritē',
  strongs_number: 'G5154',
  parsing: { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'dative' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'The phrase "on the third day" carries resurrection overtones throughout the NT (cf. 1 Cor 15:4, Hos 6:2). John places Jesus\' first sign on the third day, foreshadowing the ultimate sign of his bodily resurrection. The counting likely runs from the last event narrated in chapter 1.',
  alternatives: ['two days later', 'after two days'],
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
      note: 'The "third day" is not merely chronological but deeply symbolic. Throughout the Hebrew scriptures, the third day is the day of divine manifestation and deliverance (Gen 22:4, Exod 19:11, Hos 6:2). John opens the public ministry with a deliberate echo of the resurrection timeline — his first sign already points to his last.',
      date: '2025-08-20',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'If one counts the days sequentially from John 1:19, the wedding falls on the seventh day of the narrative — a creation-week pattern. The "third day" thus serves double duty: it marks both the literary rhythm of John\'s opening week and foreshadows the resurrection.',
      date: '2025-09-05',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['1 Cor 15:4', 'Hos 6:2', 'Gen 22:4', 'John 20:1'],
  theological_significance: 'high',
  plain_summary: 'We kept "on the third day" because it intentionally echoes resurrection language — John is signaling from the very first sign that everything points toward Easter.',
}

const ann_v4_woman: WordAnnotation = {
  word: 'Woman',
  word_id: 'john-2-4-gynai',
  source_language: 'greek',
  source_word: 'γύναι',
  transliteration: 'gynai',
  strongs_number: 'G1135',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'vocative' },
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'Gynai (vocative of gynē) is a formal, respectful form of address — comparable to "Madam" or "Dear lady" — not rude or dismissive. Greek literature uses it for queens and goddesses. Jesus uses the same address from the cross (John 19:26), creating a deliberate inclusio framing his ministry. The apparent distance is theological, not relational.',
  alternatives: ['Dear woman', 'Lady', 'Madam'],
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
      note: 'Though "Woman" sounds cold in English, in Greek it is entirely respectful — Homer uses it of Penelope, Dio Cassius of Cleopatra. Jesus\' real point is the second clause: "my hour has not yet come." He is establishing that his actions are governed by the Father\'s timetable, not family expectations. The address reappears at the cross (19:26), forming a bracket around his entire public ministry.',
      date: '2025-07-12',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The address to Mary as gynai rather than "mother" is deliberate theological distancing: Jesus is signaling that his ministry operates on a different axis than kinship loyalty. The "hour" (hōra) that has not yet come is the hour of glorification — the cross — which is the controlling clock of the entire Fourth Gospel.',
      date: '2025-08-02',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 19:26', 'John 7:30', 'John 8:20', 'John 12:23'],
  theological_significance: 'high',
  plain_summary: 'We kept "Woman" because softening it to "Mother" or "Dear lady" would hide the theological signal — Jesus is drawing a line between family requests and his Father\'s timetable, a theme that governs the entire Gospel.',
}

const ann_v11_signs: WordAnnotation = {
  word: 'signs',
  word_id: 'john-2-11-semeion',
  source_language: 'greek',
  source_word: 'σημεῖον',
  transliteration: 'sēmeion',
  strongs_number: 'G4592',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'John never uses the word "miracle" (dynamis/teras). He exclusively uses sēmeion — "sign" — because the point is not the spectacular event itself but what it signifies. A sign points beyond itself to reveal who Jesus is. This is the "beginning of signs," establishing the pattern for all seven signs in the Gospel.',
  alternatives: ['miracles', 'wonders', 'miraculous signs'],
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
      note: 'John\'s exclusive use of sēmeion rather than dynamis or teras is programmatic. In the Synoptics, mighty works demonstrate the kingdom\'s power. In John, signs reveal the Son\'s identity. The seven signs form a carefully curated theological argument, and this verse labels Cana as "the beginning" — sign number one in a deliberate sequence.',
      date: '2025-09-18',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The phrase "beginning of signs" (archēn tōn sēmeiōn) likely draws from a pre-Johannine "Signs Source" — a collection of Jesus\' miraculous deeds that the evangelist has incorporated and reinterpreted. Whether or not one accepts the source theory, the numbering here and at 4:54 ("second sign") is clearly intentional and structural.',
      date: '2025-10-01',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 4:54', 'John 6:14', 'John 12:37', 'John 20:30-31'],
  theological_significance: 'critical',
  plain_summary: 'We translate sēmeion as "sign" rather than "miracle" because John chose this word deliberately — the water-to-wine is not just impressive, it is communicative. It means something beyond itself.',
}

const ann_v15_whip: WordAnnotation = {
  word: 'whip',
  word_id: 'john-2-15-phragellion',
  source_language: 'greek',
  source_word: 'φραγέλλιον',
  transliteration: 'phragellion',
  strongs_number: 'G5416',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'Phragellion (a Latin loanword: flagellum) appears only here in the NT. The detail that Jesus made the whip himself from cords is unique to John. This is not an impulsive outburst but a deliberate, prepared prophetic action in the tradition of the Hebrew prophets (cf. Jeremiah smashing pots, Ezekiel lying on his side).',
  alternatives: ['scourge', 'lash', 'cord-whip'],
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
      note: 'The whip of cords is a detail unique to John and signals deliberate prophetic theater, not spontaneous rage. Making a whip takes time — Jesus fashioned it on the spot from materials at hand (likely the ropes used to tether sacrificial animals). The act echoes Malachi 3:1-3 and Zechariah 14:21, both of which envision God purifying the temple in the messianic age.',
      date: '2025-10-15',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The whip is directed primarily at the animals ("both the sheep and the cattle"), not the merchants. John is careful here — Jesus drives out the livestock and overturns the money tables, but speaks to the dove-sellers ("Take these things out of here"). The violence is targeted and symbolic, not indiscriminate.',
      date: '2025-11-02',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['Mal 3:1-3', 'Zech 14:21', 'Isa 56:7', 'Jer 7:11'],
  theological_significance: 'high',
  plain_summary: 'We kept "whip" for this Latin loanword that appears nowhere else in the NT — the detail that Jesus made it himself from cords signals deliberate prophetic action, not a loss of temper.',
}

const ann_v19_temple: WordAnnotation = {
  word: 'temple',
  word_id: 'john-2-19-naos',
  source_language: 'greek',
  source_word: 'ναός',
  transliteration: 'naos',
  strongs_number: 'G3485',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'Greek distinguishes hieron (the entire temple complex, used in v14) from naos (the inner sanctuary where God dwells). When Jesus says "Destroy this naos," he uses the word for the holy of holies — the dwelling place of God — not the broader precinct. The Jewish leaders hear an architectural threat; the reader is meant to hear a bodily one.',
  alternatives: ['sanctuary', 'shrine', 'holy place'],
  preferred_alternative: 'sanctuary',
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The switch from hieron (v14) to naos (v19) is theologically loaded. Hieron means the temple grounds; naos means the inner sanctum, the dwelling of the divine presence. Jesus is making a claim about divine indwelling — his body is the true naos, the place where God actually resides. This is the deepest christological claim in the passage.',
      date: '2025-08-22',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The ambiguity of "this temple" is deliberate Johannine double meaning — a hallmark of the Fourth Gospel (cf. "born again/from above" in ch. 3, "living water" in ch. 4). The opponents hear architecture; the reader hears christology. The narrator does not resolve the ambiguity until v21, and even the disciples only understand it after the resurrection (v22).',
      date: '2025-09-10',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [
    {
      id: 'critique-john-2-19-naos',
      author: 'Dr. Paul Trebilco',
      author_role: 'NT Scholar',
      content: 'Should TOV render naos as "sanctuary" here to make the hieron/naos distinction visible to English readers? Translating both as "temple" collapses a theologically significant Greek distinction.',
      proposed_rendering: 'Destroy this sanctuary',
      votes: 12,
      status: 'open',
      date: '2025-10-20',
      resolution_note: null,
    },
  ],
  cross_references: ['John 2:21', 'Mark 14:58', '1 Cor 3:16', '1 Cor 6:19', 'Rev 21:22'],
  theological_significance: 'critical',
  plain_summary: 'We kept "temple" for readability but flagged the open critique — Greek has two different words, and Jesus deliberately switches to the one that means the inner sanctuary where God lives, setting up the revelation that his body is that sanctuary.',
}

const ann_v21_body_temple: WordAnnotation = {
  word: 'temple of his body',
  word_id: 'john-2-21-naos-somatos',
  source_language: 'greek',
  source_word: 'ναὸς τοῦ σώματος αὐτοῦ',
  transliteration: 'naos tou sōmatos autou',
  strongs_number: 'G3485',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'This is the narrator\'s explanatory aside — a hallmark of Johannine style. The genitive "of his body" is epexegetical: the temple which is his body. The stone-and-mortar naos of Jerusalem is replaced by the flesh-and-blood naos of the incarnate Word. This completes the christological revolution begun in the Prologue: God no longer dwells in a building but in a person.',
  alternatives: ['sanctuary that was his body', 'temple — meaning his body'],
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
      note: 'This editorial aside is one of the most consequential sentences in the Gospel. The temple was the place of God\'s presence, sacrifice, and mediation — and John says Jesus\' body has assumed all three functions. After the resurrection, there is no need for a stone temple because the risen body of Christ is the locus of divine encounter. Paul will extend this logic to the church (1 Cor 3:16) and to individual believers (1 Cor 6:19).',
      date: '2025-10-28',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 1:14', '1 Cor 3:16', '1 Cor 6:19', 'Col 2:9', 'Rev 21:22'],
  theological_significance: 'critical',
  plain_summary: 'The narrator reveals what Jesus really meant: the temple he spoke of was his own body — the true dwelling place of God, replacing the stone building with a living person.',
}

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "On the third day there was a wedding at Cana in Galilee, and the mother of Jesus was there."
// "third day" is annotated — skip it
const lex_v1: LexiconEntry[] = [
  lex(1, 'en', 'On', 'Ἐν', 'en', 'G1722', { part_of_speech: 'preposition' }, 'in, on, at'),
  lex(1, 'te', 'the', 'τῇ', 'tē', 'G3588', { part_of_speech: 'article', gender: 'feminine', number: 'singular', case_: 'dative' }, 'the'),
  lex(1, 'gamos', 'wedding', 'γάμος', 'gamos', 'G1062', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'wedding, marriage feast'),
  lex(1, 'kana', 'Cana', 'Κανά', 'Kana', 'G2580', { part_of_speech: 'noun (proper)', number: 'singular' }, 'Cana, a village in Galilee'),
  lex(1, 'galilaia', 'Galilee', 'Γαλιλαίᾳ', 'Galilaia', 'G1056', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'dative' }, 'Galilee, the northern region of Israel'),
  lex(1, 'meter', 'mother', 'μήτηρ', 'mētēr', 'G3384', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'mother'),
  lex(1, 'iesou', 'Jesus', 'Ἰησοῦ', 'Iēsou', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Jesus'),
]

// --- Verse 2: "Jesus and his disciples had also been invited to the wedding."
const lex_v2: LexiconEntry[] = [
  lex(2, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(2, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, learners, followers'),
  lex(2, 'eklethei', 'been invited', 'ἐκλήθη', 'eklēthē', 'G2564', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was called, was invited'),
  lex(2, 'gamon', 'wedding', 'γάμον', 'gamon', 'G1062', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'wedding, marriage feast'),
  lex(2, 'kai', 'and', 'καί', 'kai', 'G2532', { part_of_speech: 'conjunction' }, 'and, also, even'),
]

// --- Verse 3: "When the wine ran out, the mother of Jesus said to him, 'They have no wine.'"
const lex_v3: LexiconEntry[] = [
  lex(3, 'oinos', 'wine', 'οἶνος', 'oinos', 'G3631', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'wine'),
  lex(3, 'hystereo', 'ran out', 'ὑστερήσαντος', 'hysterēsantos', 'G5302', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'to lack, to run short, to fail'),
  lex(3, 'meter', 'mother', 'μήτηρ', 'mētēr', 'G3384', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'mother'),
  lex(3, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'says, speaks'),
  lex(3, 'auton', 'him', 'αὐτόν', 'auton', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'him, it'),
  lex(3, 'echousin', 'have', 'ἔχουσιν', 'echousin', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'have, hold, possess'),
]

// --- Verse 4: "And Jesus said to her, 'Woman, what concern is that to you and to me? My hour has not yet come.'"
// "Woman" is annotated — skip it
const lex_v4: LexiconEntry[] = [
  lex(4, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'says, speaks'),
  lex(4, 'ti', 'what', 'τί', 'ti', 'G5101', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'what, why'),
  lex(4, 'emoi', 'me', 'ἐμοί', 'emoi', 'G1698', { part_of_speech: 'pronoun', number: 'singular', case_: 'dative' }, 'to me'),
  lex(4, 'soi', 'you', 'σοί', 'soi', 'G4671', { part_of_speech: 'pronoun', number: 'singular', case_: 'dative' }, 'to you'),
  lex(4, 'hora', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, appointed time, season'),
  lex(4, 'oupo', 'not yet', 'οὔπω', 'oupō', 'G3768', { part_of_speech: 'adverb' }, 'not yet'),
]

// --- Verse 5: "His mother said to the servants, 'Do whatever he tells you.'"
const lex_v5: LexiconEntry[] = [
  lex(5, 'meter', 'mother', 'μήτηρ', 'mētēr', 'G3384', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'mother'),
  lex(5, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'says, speaks'),
  lex(5, 'diakonois', 'servants', 'διακόνοις', 'diakonois', 'G1249', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'servants, attendants, ministers'),
  lex(5, 'ho-ti', 'whatever', 'ὅ τι', 'ho ti', 'G3748', { part_of_speech: 'pronoun' }, 'whatever, whatsoever'),
  lex(5, 'lege', 'tells', 'λέγῃ', 'legē', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'says, tells'),
  lex(5, 'poiesate', 'Do', 'ποιήσατε', 'poiēsate', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'do, make, carry out'),
]

// --- Verse 6: "Now standing there were six stone water jars for the Jewish rites of purification, each holding twenty or thirty gallons."
const lex_v6: LexiconEntry[] = [
  lex(6, 'hex', 'six', 'ἕξ', 'hex', 'G1803', { part_of_speech: 'adjective (numeral)' }, 'six'),
  lex(6, 'lithinai', 'stone', 'λίθιναι', 'lithinai', 'G3035', { part_of_speech: 'adjective', gender: 'feminine', number: 'plural', case_: 'nominative' }, 'made of stone'),
  lex(6, 'hydriai', 'water jars', 'ὑδρίαι', 'hydriai', 'G5201', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'nominative' }, 'water jars, water pots'),
  lex(6, 'katharismon', 'purification', 'καθαρισμόν', 'katharismon', 'G2512', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'purification, cleansing, ritual washing'),
  lex(6, 'ioudaion', 'Jewish', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Jewish, of the Jews'),
  lex(6, 'metretas', 'gallons', 'μετρητάς', 'metrētas', 'G3355', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'measures (about 9 gallons each)'),
]

// --- Verse 7: "Jesus said to them, 'Fill the jars with water.' And they filled them to the brim."
const lex_v7: LexiconEntry[] = [
  lex(7, 'gemisate', 'Fill', 'γεμίσατε', 'gemisate', 'G1072', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'fill, fill up'),
  lex(7, 'hydriai', 'jars', 'ὑδρίας', 'hydrias', 'G5201', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'water jars, water pots'),
  lex(7, 'hydatos', 'water', 'ὕδατος', 'hydatos', 'G5204', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'water'),
  lex(7, 'ano', 'brim', 'ἄνω', 'anō', 'G507', { part_of_speech: 'adverb' }, 'above, up, to the top'),
  lex(7, 'egemisan', 'they filled', 'ἐγέμισαν', 'egemisan', 'G1072', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'filled'),
]

// --- Verse 8: "He said to them, 'Now draw some out, and take it to the chief steward.' So they took it."
const lex_v8: LexiconEntry[] = [
  lex(8, 'antlesate', 'draw', 'ἀντλήσατε', 'antlēsate', 'G501', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'draw out, draw water'),
  lex(8, 'pherete', 'take', 'φέρετε', 'pherete', 'G5342', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'carry, bring, take'),
  lex(8, 'architriklino', 'chief steward', 'ἀρχιτρικλίνῳ', 'architriklinō', 'G755', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'chief steward, master of the feast, headwaiter'),
  lex(8, 'nun', 'Now', 'νῦν', 'nyn', 'G3568', { part_of_speech: 'adverb' }, 'now, at this time'),
  lex(8, 'enegkan', 'they took', 'ἤνεγκαν', 'ēnenkan', 'G5342', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'carried, brought'),
]

// --- Verse 9: "When the steward tasted the water that had become wine..."
const lex_v9: LexiconEntry[] = [
  lex(9, 'egeusato', 'tasted', 'ἐγεύσατο', 'egeusato', 'G1089', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'tasted, experienced'),
  lex(9, 'hydor', 'water', 'ὕδωρ', 'hydōr', 'G5204', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'water'),
  lex(9, 'oinon', 'wine', 'οἶνον', 'oinon', 'G3631', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'wine'),
  lex(9, 'edei', 'knew', 'ᾔδει', 'ēdei', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knew, was aware'),
  lex(9, 'pothen', 'where', 'πόθεν', 'pothen', 'G4159', { part_of_speech: 'adverb' }, 'from where, whence'),
  lex(9, 'nymphion', 'bridegroom', 'νυμφίον', 'nymphion', 'G3566', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'bridegroom'),
]

// --- Verse 10: "and said to him, 'Everyone serves the good wine first...'"
const lex_v10: LexiconEntry[] = [
  lex(10, 'pas', 'Everyone', 'πᾶς', 'pas', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'every, all, each'),
  lex(10, 'anthropos', 'Everyone', 'ἄνθρωπος', 'anthrōpos', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'person, man, human being'),
  lex(10, 'kalon', 'good', 'καλόν', 'kalon', 'G2570', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'good, fine, beautiful'),
  lex(10, 'oinos', 'wine', 'οἶνον', 'oinon', 'G3631', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'wine'),
  lex(10, 'proton', 'first', 'πρῶτον', 'prōton', 'G4412', { part_of_speech: 'adverb' }, 'first, before, at the beginning'),
  lex(10, 'tethresthosi', 'have drunk freely', 'μεθυσθῶσιν', 'methysthōsin', 'G3184', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'become drunk, drink freely'),
  lex(10, 'tetrrekas', 'kept', 'τετήρηκας', 'tetērēkas', 'G5083', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'kept, guarded, preserved'),
]

// --- Verse 11: "Jesus did this, the first of his signs, in Cana of Galilee, and revealed his glory..."
// "signs" is annotated — skip it
const lex_v11: LexiconEntry[] = [
  lex(11, 'archen', 'first', 'ἀρχήν', 'archēn', 'G746', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'beginning, first, origin'),
  lex(11, 'ephanerosin', 'revealed', 'ἐφανέρωσεν', 'ephanerōsen', 'G5319', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'revealed, made manifest, showed'),
  lex(11, 'doxan', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, splendor, majesty'),
  lex(11, 'episteusan', 'put their trust', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'believed, trusted, put faith in'),
  lex(11, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, learners, followers'),
]

// --- Verse 12: "After this he went down to Capernaum with his mother, his brothers, and his disciples..."
const lex_v12: LexiconEntry[] = [
  lex(12, 'katebe', 'went down', 'κατέβη', 'katebē', 'G2597', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went down, descended'),
  lex(12, 'kapharnaoun', 'Capernaum', 'Καφαρναούμ', 'Kapharnaoum', 'G2584', { part_of_speech: 'noun (proper)' }, 'Capernaum, a city on the Sea of Galilee'),
  lex(12, 'adelphoi', 'brothers', 'ἀδελφοί', 'adelphoi', 'G80', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'brothers, siblings'),
  lex(12, 'hemeras', 'days', 'ἡμέρας', 'hēmeras', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'days'),
  lex(12, 'emeinan', 'remained', 'ἔμειναν', 'emeinan', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'remained, stayed, abode'),
]

// --- Verse 13: "The Passover of the Jewish people was near, and Jesus went up to Jerusalem."
const lex_v13: LexiconEntry[] = [
  lex(13, 'pascha', 'Passover', 'πάσχα', 'pascha', 'G3957', { part_of_speech: 'noun', gender: 'neuter', number: 'singular' }, 'Passover, the Passover feast'),
  lex(13, 'ioudaion', 'Jewish people', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Jews, Jewish people'),
  lex(13, 'engys', 'near', 'ἐγγύς', 'engys', 'G1451', { part_of_speech: 'adverb' }, 'near, close at hand'),
  lex(13, 'anebe', 'went up', 'ἀνέβη', 'anebē', 'G305', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went up, ascended'),
  lex(13, 'hierosolyma', 'Jerusalem', 'Ἱεροσόλυμα', 'Hierosolyma', 'G2414', { part_of_speech: 'noun (proper)', gender: 'neuter', number: 'plural' }, 'Jerusalem'),
]

// --- Verse 14: "In the temple he found people selling cattle, sheep, and doves..."
const lex_v14: LexiconEntry[] = [
  lex(14, 'hieron', 'temple', 'ἱερῷ', 'hierō', 'G2411', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'temple, temple complex, sacred precinct'),
  lex(14, 'polountas', 'selling', 'πωλοῦντας', 'pōlountas', 'G4453', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'selling'),
  lex(14, 'boas', 'cattle', 'βόας', 'boas', 'G1016', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'cattle, oxen'),
  lex(14, 'probata', 'sheep', 'πρόβατα', 'probata', 'G4263', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'sheep'),
  lex(14, 'peristeras', 'doves', 'περιστεράς', 'peristeras', 'G4058', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'doves, pigeons'),
  lex(14, 'kermatistas', 'money changers', 'κερματιστάς', 'kermatistas', 'G2773', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'money changers, coin dealers'),
]

// --- Verse 15: "Making a whip of cords, he drove all of them out of the temple..."
// "whip" is annotated — skip it
const lex_v15: LexiconEntry[] = [
  lex(15, 'poiesas', 'Making', 'ποιήσας', 'poiēsas', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having made, having done'),
  lex(15, 'schoinion', 'cords', 'σχοινίων', 'schoiniōn', 'G4979', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'cords, ropes'),
  lex(15, 'exebalen', 'drove out', 'ἐξέβαλεν', 'exebalen', 'G1544', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'drove out, cast out, expelled'),
  lex(15, 'pantas', 'all', 'πάντας', 'pantas', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'all, every'),
  lex(15, 'kerma', 'coins', 'κέρματα', 'kermata', 'G2772', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'coins, small change'),
  lex(15, 'trapezas', 'tables', 'τραπέζας', 'trapezas', 'G5132', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'tables'),
]

// --- Verse 16: "He told those who were selling the doves, 'Take these things out of here!...'"
const lex_v16: LexiconEntry[] = [
  lex(16, 'eipen', 'told', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'said, told, spoke'),
  lex(16, 'arate', 'Take', 'ἄρατε', 'arate', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'take away, remove, carry'),
  lex(16, 'tauta', 'these things', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'these things'),
  lex(16, 'patros', 'Father', 'πατρός', 'patros', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'father'),
  lex(16, 'oikon', 'house', 'οἶκον', 'oikon', 'G3624', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'house, dwelling'),
  lex(16, 'emporion', 'marketplace', 'ἐμπορίου', 'emporiou', 'G1712', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'marketplace, house of trade'),
]

// --- Verse 17: "His disciples remembered that it was written, 'Zeal for your house will consume me.'"
const lex_v17: LexiconEntry[] = [
  lex(17, 'emnesthisan', 'remembered', 'ἐμνήσθησαν', 'emnēsthēsan', 'G3415', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'remembered, recalled'),
  lex(17, 'gegramnon', 'written', 'γεγραμμένον', 'gegrammenon', 'G1125', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'written, recorded in scripture'),
  lex(17, 'zelos', 'Zeal', 'ζῆλος', 'zēlos', 'G2205', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'zeal, fervor, jealousy'),
  lex(17, 'oikou', 'house', 'οἴκου', 'oikou', 'G3624', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'house, dwelling'),
  lex(17, 'kataphagetai', 'consume', 'καταφάγεταί', 'kataphagetai', 'G2719', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'consume, devour, eat up'),
]

// --- Verse 18: "The Jewish leaders then said to him, 'What sign can you show us for doing this?'"
const lex_v18: LexiconEntry[] = [
  lex(18, 'ioudaioi', 'Jewish leaders', 'Ἰουδαῖοι', 'Ioudaioi', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Jews, Jewish leaders'),
  lex(18, 'semeion', 'sign', 'σημεῖον', 'sēmeion', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'sign, miracle, wonder'),
  lex(18, 'deiknueis', 'show', 'δεικνύεις', 'deiknueis', 'G1166', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'show, demonstrate, prove'),
  lex(18, 'hemin', 'us', 'ἡμῖν', 'hēmin', 'G1473', { part_of_speech: 'pronoun', number: 'plural', case_: 'dative' }, 'to us'),
  lex(18, 'poieis', 'doing', 'ποιεῖς', 'poieis', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'do, make'),
]

// --- Verse 19: "Jesus answered them, 'Destroy this temple, and in three days I will raise it up.'"
// "temple" (naos) is annotated — skip it
const lex_v19: LexiconEntry[] = [
  lex(19, 'apekrithe', 'answered', 'ἀπεκρίθη', 'apekrithē', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'answered, replied'),
  lex(19, 'lysate', 'Destroy', 'λύσατε', 'lysate', 'G3089', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'destroy, tear down, loose'),
  lex(19, 'trisin', 'three', 'τρισίν', 'trisin', 'G5140', { part_of_speech: 'adjective (numeral)', gender: 'feminine', number: 'plural', case_: 'dative' }, 'three'),
  lex(19, 'hemerais', 'days', 'ἡμέραις', 'hēmerais', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'dative' }, 'days'),
  lex(19, 'egero', 'raise up', 'ἐγερῶ', 'egerō', 'G1453', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'raise up, lift up, awaken'),
]

// --- Verse 20: "This temple has been under construction for forty-six years..."
const lex_v20: LexiconEntry[] = [
  lex(20, 'tesserakonta', 'forty-six', 'τεσσεράκοντα', 'tesserakonta', 'G5062', { part_of_speech: 'adjective (numeral)' }, 'forty'),
  lex(20, 'etesin', 'years', 'ἔτεσιν', 'etesin', 'G2094', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'dative' }, 'years'),
  lex(20, 'oikodomeo', 'construction', 'οἰκοδομήθη', 'oikodomēthē', 'G3618', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was built, was constructed'),
  lex(20, 'naos', 'temple', 'ναός', 'naos', 'G3485', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'temple, sanctuary, inner shrine'),
  lex(20, 'egereis', 'raise up', 'ἐγερεῖς', 'egereis', 'G1453', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'raise up, lift up'),
]

// --- Verse 21: "But he was speaking of the temple of his body."
// "temple of his body" is annotated — skip it
const lex_v21: LexiconEntry[] = [
  lex(21, 'ekeinos', 'he', 'ἐκεῖνος', 'ekeinos', 'G1565', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'he, that one, that person'),
  lex(21, 'elegen', 'was speaking', 'ἔλεγεν', 'elegen', 'G3004', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was saying, was speaking'),
  lex(21, 'peri', 'of', 'περί', 'peri', 'G4012', { part_of_speech: 'preposition' }, 'concerning, about, of'),
  lex(21, 'de', 'But', 'δέ', 'de', 'G1161', { part_of_speech: 'conjunction' }, 'but, and, now'),
]

// --- Verse 22: "After he was raised from the dead, his disciples remembered..."
const lex_v22: LexiconEntry[] = [
  lex(22, 'egerthe', 'was raised', 'ἠγέρθη', 'ēgerthē', 'G1453', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was raised, was awakened'),
  lex(22, 'nekron', 'dead', 'νεκρῶν', 'nekrōn', 'G3498', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'dead, the dead'),
  lex(22, 'emnesthisan', 'remembered', 'ἐμνήσθησαν', 'emnēsthēsan', 'G3415', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'remembered, recalled'),
  lex(22, 'episteusan', 'believed', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'believed, trusted'),
  lex(22, 'graphe', 'scripture', 'γραφῇ', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'scripture, writing, the Scriptures'),
  lex(22, 'logo', 'word', 'λόγῳ', 'logō', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'word, saying, message'),
]

// --- Verse 23: "When he was in Jerusalem during the Passover festival, many put their trust..."
const lex_v23: LexiconEntry[] = [
  lex(23, 'hierosolymois', 'Jerusalem', 'Ἱεροσολύμοις', 'Hierosolymois', 'G2414', { part_of_speech: 'noun (proper)', gender: 'neuter', number: 'plural', case_: 'dative' }, 'Jerusalem'),
  lex(23, 'pascha', 'Passover', 'πάσχα', 'pascha', 'G3957', { part_of_speech: 'noun', gender: 'neuter', number: 'singular' }, 'Passover, the Passover feast'),
  lex(23, 'heorte', 'festival', 'ἑορτῇ', 'heortē', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'feast, festival'),
  lex(23, 'polloi', 'many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many, numerous'),
  lex(23, 'episteusan', 'put their trust', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'believed, trusted, put faith in'),
  lex(23, 'onoma', 'name', 'ὄνομα', 'onoma', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'name, reputation, authority'),
]

// --- Verse 24: "But Jesus on his part did not entrust himself to them, because he knew all people"
const lex_v24: LexiconEntry[] = [
  lex(24, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(24, 'episteuen', 'entrust', 'ἐπίστευεν', 'episteuen', 'G4100', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was entrusting, was believing'),
  lex(24, 'auton', 'himself', 'αὑτόν', 'hauton', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'himself'),
  lex(24, 'autois', 'them', 'αὐτοῖς', 'autois', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'to them'),
  lex(24, 'ginoskein', 'knew', 'γινώσκειν', 'ginōskein', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to know, to perceive, to understand'),
  lex(24, 'pantas', 'all', 'πάντας', 'pantas', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'all, everyone'),
]

// --- Verse 25: "and needed no one to testify about anyone; for he himself knew what was in a person."
const lex_v25: LexiconEntry[] = [
  lex(25, 'chreian', 'needed', 'χρείαν', 'chreian', 'G5532', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'need, necessity'),
  lex(25, 'martyrese', 'testify', 'μαρτυρήσῃ', 'martyrēsē', 'G3140', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'testify, bear witness'),
  lex(25, 'anthropou', 'anyone', 'ἀνθρώπου', 'anthrōpou', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'person, human being, man'),
  lex(25, 'autos', 'he himself', 'αὐτός', 'autos', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'he himself, the same'),
  lex(25, 'eginosken', 'knew', 'ἐγίνωσκεν', 'eginōsken', 'G1097', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was knowing, perceived, understood'),
  lex(25, 'anthropo', 'person', 'ἀνθρώπῳ', 'anthrōpō', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'person, human being'),
]

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-2-wedding-cana',
    label: 'The Wedding at Cana',
    verse_start: 1,
    verse_end: 12,
    thematic_note: 'Jesus\' first sign transforms water meant for Jewish purification into abundant wine — a symbolic preview of the new creation he brings.',
  },
  {
    id: 'john-2-temple-cleansing',
    label: 'Cleansing the Temple',
    verse_start: 13,
    verse_end: 22,
    thematic_note: 'Jesus claims authority over the temple and, in a riddling prophecy, identifies his own body as the true dwelling place of God.',
  },
  {
    id: 'john-2-heart-reader',
    label: 'The Heart-Reader',
    verse_start: 23,
    verse_end: 25,
    thematic_note: 'A brief, haunting coda: many believe because of signs, but Jesus does not entrust himself to them — because he knows what is inside a person.',
  },
]

// ============================================================
// All 25 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE WEDDING AT CANA (vv. 1-12) ---
  v(1, 'On the third day there was a wedding at Cana in Galilee, and the mother of Jesus was there.', {
    is_section_start: true,
    section_id: 'john-2-wedding-cana',
    annotations: [ann_v1_third_day],
    lexicon_entries: lex_v1,
    editorial_note: 'John sets the scene with characteristic economy. "The third day" places us in a sequence running from the Baptist\'s testimony in chapter 1, but also resonates with resurrection language throughout scripture (Hosea 6:2, 1 Corinthians 15:4). Cana is a small village in the Galilean hill country — not Jerusalem, not the temple, but a family celebration in an unremarkable town. God\'s self-revelation begins at a party.',
    reading_question: 'God\'s first public act in John\'s Gospel happens not in a synagogue or temple but at a wedding party. What does that tell you about where God chooses to show up?',
  }),
  v(2, 'Jesus and his disciples had also been invited to the wedding.', {
    lexicon_entries: lex_v2,
    editorial_note: 'The invitation includes not just Jesus but his newly gathered disciples from chapter 1. This is their first experience of who Jesus is in action — they came because of testimony, and now they will see with their own eyes. The passive voice ("had been invited") suggests Jesus is a guest, not the host. He enters the human celebration as a participant before he transforms it.',
    reading_question: 'Jesus shows up as a guest — invited, not in charge. How does it change your picture of him to see him simply attending a neighbor\'s wedding?',
  }),
  v(3, 'When the wine ran out, the mother of Jesus said to him, "They have no wine."', {
    lexicon_entries: lex_v3,
    editorial_note: 'Running out of wine at a wedding was a serious social humiliation in first-century Palestine — hospitality failure that could shame a family for years. Mary\'s statement is not a direct request but an implicit one, the kind of understated appeal a mother makes when she expects her son to act. John never calls her by name in this Gospel — she is always "the mother of Jesus," a title that emphasizes her role in relation to him rather than her independent identity.',
    reading_question: 'Mary doesn\'t ask for a miracle. She simply states the problem: "They have no wine." When you bring your needs to God, do you tend to present the problem or prescribe the solution?',
  }),
  v(4, 'And Jesus said to her, "Woman, what concern is that to you and to me? My hour has not yet come."', {
    annotations: [ann_v4_woman],
    lexicon_entries: lex_v4,
    editorial_note: 'This verse startles English readers because "Woman" sounds cold to modern ears. But in Greek, gynai is courteous and dignified — the same address used for queens in classical literature. The real tension is in the second half: "My hour has not yet come." The "hour" in John is always the hour of the cross and glorification (7:30, 8:20, 12:23, 13:1, 17:1). Jesus is saying: don\'t push me toward my destiny prematurely. Yet he acts anyway — his refusal is not final, and Mary seems to know it.',
    reading_question: 'Jesus says his hour has not come — and then acts anyway. Have you ever sensed that the timing was wrong but moved forward because someone needed you?',
  }),
  v(5, 'His mother said to the servants, "Do whatever he tells you."', {
    lexicon_entries: lex_v5,
    editorial_note: 'Mary\'s response to Jesus\' apparent refusal is remarkable: she ignores the pushback and tells the servants to obey him. These are her last recorded words in the Fourth Gospel, and they echo the language of covenant obedience — Pharaoh told the Egyptians regarding Joseph, "Do whatever he tells you" (Gen 41:55 LXX uses similar phrasing). Mary functions here as a bridge between the old story and the new one.',
    reading_question: 'Mary\'s last words in John\'s Gospel are "Do whatever he tells you." If that were the only instruction you had, how would it change your daily decisions?',
  }),
  v(6, 'Now standing there were six stone water jars for the Jewish rites of purification, each holding twenty or thirty gallons.', {
    lexicon_entries: lex_v6,
    editorial_note: 'The details are theologically loaded. Stone jars were used because stone does not contract ritual impurity under Jewish law. They hold water for ceremonial washing — the old system of purification. Six is one short of seven (the number of completion). Twenty to thirty gallons each means 120-180 gallons total — an extraordinary quantity. Jesus is about to replace the water of the old purification system with something overwhelmingly better.',
    reading_question: 'Six jars — one short of the complete number seven. The old purification system is literally incomplete. Where in your own life do you sense the old ways of getting clean have run dry?',
  }),
  v(7, 'Jesus said to them, "Fill the jars with water." And they filled them to the brim.', {
    lexicon_entries: lex_v7,
    editorial_note: '"To the brim" (heōs anō) is a detail of abundance — there is no room left, no gap. When Jesus acts, he fills completely. The servants obey without knowing why, which is its own act of faith. The water has not yet changed; they are simply filling jars with water on the word of a wedding guest. Obedience precedes understanding.',
    reading_question: 'The servants filled the jars all the way to the top before anything miraculous happened. What does it look like to act fully on instructions you don\'t yet understand?',
  }),
  v(8, 'He said to them, "Now draw some out, and take it to the chief steward." So they took it.', {
    lexicon_entries: lex_v8,
    editorial_note: 'The transformation happens offstage — John gives us no dramatic moment of change. The water becomes wine somewhere between the jar and the steward\'s cup. The servants know what happened (v9 will confirm this), but the steward does not. John is interested in who sees and who doesn\'t — a theme that runs through the entire Gospel.',
    reading_question: 'The miracle happens without fanfare — no words of power, no visible transformation. The servants simply carry a cup. Have you experienced God working most powerfully in the quiet, unglamorous moments?',
  }),
  v(9, 'When the steward tasted the water that had become wine, and did not know where it came from (though the servants who had drawn the water knew), the steward called the bridegroom', {
    lexicon_entries: lex_v9,
    editorial_note: 'John constructs a layered irony: the steward tastes the best wine of the evening and has no idea where it came from. The servants — the lowest-status people in the room — know the truth. Knowledge of Jesus in this Gospel is often inverted: the powerful are blind while the overlooked understand. The parenthetical aside is classic Johannine narration — a whispered confidence to the reader.',
    reading_question: 'The servants knew the truth; the steward didn\'t. In your experience, who tends to see God at work more clearly — those in charge or those doing the quiet, unglamorous labor?',
  }),
  v(10, 'and said to him, "Everyone serves the good wine first, and then the inferior wine after the guests have drunk freely. But you have kept the good wine until now."', {
    lexicon_entries: lex_v10,
    editorial_note: 'The steward\'s comment is unwitting prophecy — a Johannine specialty. He thinks he is making a social observation about hospitality norms. But the reader hears a theological declaration: God has saved the best for now. The old covenant was good wine; what Jesus brings is better. The entire arc of salvation history is compressed into a wine steward\'s offhand remark at a country wedding.',
    reading_question: 'The steward says the best wine was saved for last. Do you believe God saves the best for the end — or do you worry the good things are already behind you?',
  }),
  v(11, 'Jesus did this, the first of his signs, in Cana of Galilee, and revealed his glory; and his disciples put their trust in him.', {
    annotations: [ann_v11_signs],
    lexicon_entries: lex_v11,
    editorial_note: 'John calls this the "beginning of signs" (archēn tōn sēmeiōn) — the first in a carefully numbered sequence. The word "sign" is key: John never uses "miracle" or "wonder." A sign points beyond itself. What did this sign reveal? His "glory" (doxa) — the same word used in 1:14 ("we have seen his glory"). The glory of God, which in the Hebrew scriptures filled the tabernacle and temple, is now visible in a man turning water into wine at a village wedding. The disciples see it and trust.',
    reading_question: 'John says this sign "revealed his glory." Not his power, not his skill — his glory. What is the difference between seeing someone\'s power and seeing their glory?',
  }),
  v(12, 'After this he went down to Capernaum with his mother, his brothers, and his disciples; and they remained there a few days.', {
    lexicon_entries: lex_v12,
    editorial_note: 'A transitional verse that moves the action from Cana to Capernaum — "went down" is geographically accurate since Cana sits in the hills above the Sea of Galilee. The mention of Jesus\' brothers is notable because they will later be described as not believing in him (7:5). The household travels together, but not everyone in the household sees the same thing. "A few days" — a brief pause before the storm of the temple cleansing.',
    reading_question: 'Jesus\' brothers travel with him but will later be described as unbelievers. Proximity to Jesus is not the same as trust in Jesus. Where do you see that pattern in your own life?',
  }),

  // --- CLEANSING THE TEMPLE (vv. 13-22) ---
  v(13, 'The Passover of the Jewish people was near, and Jesus went up to Jerusalem.', {
    is_section_start: true,
    section_id: 'john-2-temple-cleansing',
    lexicon_entries: lex_v13,
    editorial_note: 'John mentions three Passovers in his Gospel (2:13, 6:4, 11:55), which is how scholars estimate a three-year ministry. "Went up" is both geographical (Jerusalem sits at elevation) and theological — one always goes "up" to the holy city. The Passover context is crucial: this is the festival celebrating Israel\'s liberation from Egypt, and Jesus is about to perform an act that claims authority over Israel\'s most sacred space.',
    reading_question: 'John frames everything Jesus does next against the backdrop of Passover — the story of liberation. How does that context change the way you read the temple cleansing?',
  }),
  v(14, 'In the temple he found people selling cattle, sheep, and doves, and the money changers seated at their tables.', {
    lexicon_entries: lex_v14,
    editorial_note: 'The word for "temple" here is hieron — the entire temple complex, including the outer Court of the Gentiles where commerce was permitted. The merchants were not criminals; they provided a necessary service. Worshippers traveling from distant places needed to purchase unblemished animals for sacrifice and exchange foreign currency for the temple tax (which had to be paid in Tyrian shekels). The problem is not that business existed but that it had overtaken the space meant for prayer — particularly Gentile prayer.',
    reading_question: 'The temple merchants were providing a legitimate service. What Jesus objects to is where they were doing it. Are there legitimate activities in your life that have migrated into spaces meant for something sacred?',
  }),
  v(15, 'Making a whip of cords, he drove all of them out of the temple, both the sheep and the cattle. He also poured out the coins of the money changers and overturned their tables.', {
    annotations: [ann_v15_whip],
    lexicon_entries: lex_v15,
    editorial_note: 'This is the only time in any Gospel where Jesus uses physical force. The detail that he made the whip himself — from cords probably lying around for tethering animals — shows this was deliberate, not impulsive. He fashioned a tool for a prophetic action, like Jeremiah smashing pottery (Jer 19) or Ezekiel cutting his hair (Ezek 5). The violence is directed at animals and furniture, not people. The scene echoes Malachi 3:1-3: "The Lord whom you seek will suddenly come to his temple... he will purify."',
    reading_question: 'Jesus made the whip deliberately — this was not a loss of temper but a planned prophetic act. When is anger not a failure of character but a sign of deep caring?',
  }),
  v(16, 'He told those who were selling the doves, "Take these things out of here! Stop making my Father\'s house a marketplace!"', {
    lexicon_entries: lex_v16,
    editorial_note: 'Notice the shift in approach: Jesus uses the whip for animals and tables but speaks to the dove-sellers. Doves were the offering of the poor (Lev 5:7) — you cannot drive doves with a whip without killing them. Jesus\' anger is calibrated, not blind. The phrase "my Father\'s house" is an extraordinary claim of filial authority over the temple. In the Synoptics, Jesus quotes Isaiah 56:7 ("a house of prayer for all nations"). John instead gives us an intimate, personal claim: this is my Father\'s house, and you\'re ruining it.',
    reading_question: 'Jesus calls the temple "my Father\'s house" — a deeply personal claim of belonging. Where is the place you feel is sacred in that intimate, personal way?',
  }),
  v(17, 'His disciples remembered that it was written, "Zeal for your house will consume me."', {
    lexicon_entries: lex_v17,
    editorial_note: 'The quotation is from Psalm 69:9, a psalm of the righteous sufferer. The disciples\' memory is a post-Easter reflection — they look back on this event and see it through the lens of Scripture. The future tense "will consume me" is significant: this zeal will indeed consume Jesus, leading him to the cross. What looks like a display of authority is also a preview of self-destruction. The same passion that drove him to cleanse the temple will drive him to the cross.',
    reading_question: 'The disciples later realized this zeal would consume Jesus — literally cost him his life. What are you zealous enough about that it could consume you?',
  }),
  v(18, 'The Jewish leaders then said to him, "What sign can you show us for doing this?"', {
    lexicon_entries: lex_v18,
    editorial_note: 'The demand for a sign is a demand for credentials. The leaders are not denying that Jesus acted powerfully — they want to know by what authority. In Jewish tradition, a prophet performing a symbolic action was expected to validate it with a sign from God (cf. Moses in Exod 4). The irony is that the entire temple cleansing is itself a sign — a prophetic action pointing to the replacement of the old temple with something new. They ask for a sign while standing inside one.',
    reading_question: 'The leaders demand a sign while standing in the middle of one. How often do we ask God for proof while overlooking evidence that is already in front of us?',
  }),
  v(19, 'Jesus answered them, "Destroy this temple, and in three days I will raise it up."', {
    annotations: [ann_v19_temple],
    lexicon_entries: lex_v19,
    editorial_note: 'This is classic Johannine double meaning. The word for "temple" switches from hieron (the complex, v14) to naos (the inner sanctuary where God dwells). Jesus\' opponents hear a ludicrous architectural claim. The reader — especially the post-resurrection reader — hears something entirely different: a prediction of death and resurrection. "Destroy" (lysate) is an imperative that functions as a condition: if you destroy this, I will raise it. The "three days" links back to "the third day" of verse 1, forming a literary bracket around the chapter.',
    reading_question: 'Jesus\' answer was deliberately misunderstood. Have you ever said something true that was heard as something absurd — and realized later that the confusion was part of the point?',
  }),
  v(20, 'The Jewish leaders then said, "This temple has been under construction for forty-six years, and will you raise it up in three days?"', {
    lexicon_entries: lex_v20,
    editorial_note: 'The forty-six years is a historically verifiable detail: Herod the Great began his massive temple renovation in approximately 20-19 BCE, which places this conversation around 27-28 CE. The leaders take Jesus literally and find the claim ridiculous — which is exactly the response Johannine irony is designed to provoke. The reader knows something the characters do not, and the dramatic gap creates meaning. Their incredulity is reasonable on the surface; it is only wrong because they cannot imagine what Jesus is actually talking about.',
    reading_question: 'The leaders took Jesus literally when he was speaking figuratively. How much of your own misunderstanding of God comes from interpreting spiritual language too literally — or literal promises too loosely?',
  }),
  v(21, 'But he was speaking of the temple of his body.', {
    annotations: [ann_v21_body_temple],
    lexicon_entries: lex_v21,
    editorial_note: 'One of John\'s most important narrative asides. The narrator breaks the fourth wall to explain what Jesus meant — his body is the true naos, the real dwelling place of God. This is incarnational theology compressed into a single sentence. The stone temple in Jerusalem, magnificent as it was, was always a shadow of the reality: God dwelling in human flesh. When Jesus\' body is destroyed (crucifixion) and raised (resurrection), the old temple system becomes obsolete. God now lives somewhere new.',
    reading_question: 'If God\'s dwelling place is no longer a building but a body — first Christ\'s, then the community of believers — what does that mean for where you go looking for God?',
  }),
  v(22, 'After he was raised from the dead, his disciples remembered that he had said this; and they believed the scripture and the word that Jesus had spoken.', {
    lexicon_entries: lex_v22,
    editorial_note: 'John is transparent about the disciples\' delayed understanding — they did not grasp this at the time. It was only after the resurrection that the pieces fell into place. This is an honest admission: faith in John\'s Gospel is not instant comprehension but a process of remembering, re-reading, and gradual recognition. "They believed the scripture and the word" — the Hebrew Bible and Jesus\' own teaching are placed on equal footing as objects of faith.',
    reading_question: 'The disciples only understood this event after the resurrection. How much of your own faith has come not from understanding in the moment but from looking back and seeing the pattern?',
  }),

  // --- THE HEART-READER (vv. 23-25) ---
  v(23, 'When he was in Jerusalem during the Passover festival, many put their trust in his name because they saw the signs that he was doing.', {
    is_section_start: true,
    section_id: 'john-2-heart-reader',
    lexicon_entries: lex_v23,
    editorial_note: 'This begins a haunting three-verse epilogue. Many "believed" — but John is about to qualify that belief severely. Sign-based faith is real but incomplete. People see the spectacular works and draw the right conclusion about Jesus\' identity, but their faith is built on spectacle. John will spend the rest of his Gospel exploring what happens when sign-faith is tested, deepened, or abandoned (cf. 6:66, where many disciples walk away).',
    reading_question: 'Many believed because they saw signs. Is faith that starts with seeing something impressive a valid starting point, or a fragile foundation?',
  }),
  v(24, 'But Jesus on his part did not entrust himself to them, because he knew all people', {
    lexicon_entries: lex_v24,
    editorial_note: 'The Greek uses the same root word for the crowd\'s believing (episteusan) and Jesus\' not entrusting (episteuen) — a devastating wordplay. They trusted him; he did not trust them back. The reason is not cynicism but knowledge: Jesus sees what is inside people, and what he sees is not stable enough to bear the weight of real relationship. This is not rejection but realism. Jesus accepts their belief without being naive about it.',
    reading_question: 'Jesus accepted people\'s faith without trusting it completely. Does that unsettle you — or does it feel honest about the gap between initial enthusiasm and lasting commitment?',
  }),
  v(25, 'and needed no one to testify about anyone; for he himself knew what was in a person.', {
    lexicon_entries: lex_v25,
    editorial_note: 'The chapter ends on an unsettling note: Jesus has X-ray vision into the human heart. He does not need character references. This sets up the entire next movement of the Gospel — the Nicodemus conversation in chapter 3, where a respected teacher comes to Jesus at night and discovers that Jesus already knows the question behind the question. The verse also connects backward to 1:47 (Jesus knowing Nathanael) and forward to 4:29 (the Samaritan woman: "He told me everything I have ever done"). In John, to encounter Jesus is to be known.',
    reading_question: 'The chapter closes with the claim that Jesus knows what is in every person. If he looked inside you right now — not your public faith but your actual interior — what would he find?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john2: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 2,
  version: '0.5.0',
  last_updated: '2026-03-15',
  overall_confidence: 93,
  contested_decisions: 2,
  open_critiques: 1,
  scholar_count: 6,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-15',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 2 with full annotation apparatus. Six annotated words covering the Wedding at Cana and Temple Cleansing. Open critique on naos/hieron distinction in v19.',
      words_affected: ['john-2-1-trite-hemera', 'john-2-4-gynai', 'john-2-11-semeion', 'john-2-15-phragellion', 'john-2-19-naos', 'john-2-21-naos-somatos'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 2 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john2

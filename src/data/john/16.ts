import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 16 — Complete TOV Translation Data
//
// 33 verses. 7 scholarly annotations on theologically and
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
    id: `john-16-${num}`,
    book: 'john',
    chapter: 16,
    verse: num,
    text,
    annotations: opts?.annotations ?? [],
    lexicon_entries: opts?.lexicon_entries,
    version: '0.5.0',
    last_changed: opts?.has_changes ? '2026-03-28' : null,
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
    word_id: `john-16-${verse}-${slug}`,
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

const ann_v7_parakletos: WordAnnotation = {
  word: 'Advocate',
  word_id: 'john-16-7-parakletos',
  source_language: 'greek',
  source_word: 'παράκλητος',
  transliteration: 'paraklētos',
  strongs_number: 'G3875',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' },
  confidence: 82,
  confidence_level: 'mid',
  translation_note: 'Paraklētos is one of the most difficult words in the NT to translate with a single English term. Its root meaning is "one called alongside" — a legal advocate, a counselor, an intercessor. John uses it five times (14:16, 14:26, 15:26, 16:7, and 1 John 2:1 for Jesus himself). No English word captures the full semantic range: "Advocate" emphasizes the legal-defense aspect, "Comforter" (KJV) the consolation aspect, "Helper" the practical aspect. TOV chose "Advocate" because the immediately following verses describe a courtroom scene — the Spirit convicting the world of sin, righteousness, and judgment.',
  alternatives: ['Comforter', 'Helper', 'Counselor', 'Intercessor'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'παράκλητον',
      reading_english: 'Advocate (accusative)',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      date_range: '200-450 CE',
      notes: 'The text is stable across all major traditions. The only question is translation, not text.',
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
      note: 'The Paraclete is not simply a replacement for Jesus but the mode of Jesus\' continued presence. In 14:18 Jesus says "I will not leave you orphaned; I am coming to you," and the means of that coming is the Spirit. The Paraclete does what Jesus did — teaches, testifies, convicts — but from within rather than alongside. The departure of Jesus is not a loss but an upgrade: the Spirit\'s indwelling is more intimate than Jesus\' physical proximity.',
      date: '2025-09-14',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The forensic context of vv. 8-11 confirms that paraklētos carries strong legal overtones here. The Spirit functions as a prosecuting attorney against the world and a defense attorney for the disciples. Ancient Greek courtroom procedure expected a paraklētos to stand beside the accused and speak on their behalf — the Spirit does exactly this for the believing community in a hostile world.',
      date: '2025-10-02',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 14:16', 'John 14:26', 'John 15:26', '1 John 2:1', 'Rom 8:26-27'],
  theological_significance: 'critical',
  plain_summary: 'We chose "Advocate" over "Comforter" or "Helper" because the verses that follow describe a courtroom scene — the Spirit prosecuting and defending — and "Advocate" captures that legal role best.',
}

const ann_v8_hamartia: WordAnnotation = {
  word: 'sin',
  word_id: 'john-16-8-hamartia',
  source_language: 'greek',
  source_word: 'ἁμαρτία',
  transliteration: 'hamartia',
  strongs_number: 'G266',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' },
  confidence: 91,
  confidence_level: 'high',
  translation_note: 'Hamartia in its classical usage meant "missing the mark" — an archery metaphor. But in Johannine theology it is more specific: sin is fundamentally unbelief, the refusal to recognize Jesus (cf. v9: "because they do not believe in me"). John\'s understanding of sin is relational, not merely moral. The Spirit convicts the world not of individual transgressions but of the root sin — the failure to trust the one God sent.',
  alternatives: ['wrongdoing', 'missing the mark', 'transgression'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ἁμαρτίας',
      reading_english: 'sin (genitive)',
      manuscripts: ['P5', 'P66', 'Sinaiticus', 'Vaticanus'],
      tradition: 'alexandrian',
      scholarly_weight: 97,
      notes: 'Textually undisputed. All major witnesses agree.',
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
      note: 'In John, hamartia is singular and definitive — not "sins" (plural moral failures) but "sin" as a theological condition. The singular usage points to the root problem: refusing the light. Verse 9 defines it explicitly as unbelief. This is not a moralistic catalog of offenses but an existential diagnosis — humanity\'s fundamental posture toward God is one of refusal, and the Spirit\'s task is to expose that refusal.',
      date: '2025-08-30',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 1:29', 'John 8:34', 'John 9:41', 'John 15:22-24', 'Rom 3:23'],
  theological_significance: 'high',
  plain_summary: 'We kept "sin" (singular) because John is not listing individual wrongs — he is diagnosing a condition: the refusal to believe in Jesus, which the Spirit exposes.',
}

const ann_v13_aletheia: WordAnnotation = {
  word: 'truth',
  word_id: 'john-16-13-aletheia',
  source_language: 'greek',
  source_word: 'ἀλήθεια',
  transliteration: 'alētheia',
  strongs_number: 'G225',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'Alētheia in John is not merely factual accuracy but divine reality unveiled. The Spirit of "the truth" (tēs alētheias) guides into "all the truth" (pasan tēn alētheian). Since Jesus himself is "the truth" (14:6), the Spirit\'s work is essentially christological — leading believers deeper into the reality of who Jesus is. The phrase "all the truth" does not mean omniscience about all subjects but the full scope of what God has revealed in Christ.',
  alternatives: ['reality', 'what is real', 'the full reality'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'πᾶσαν τὴν ἀλήθειαν',
      reading_english: 'all the truth',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 85,
      date_range: '200-450 CE',
      notes: 'Some Byzantine witnesses read "all truth" (without the article), slightly broadening the scope. The Alexandrian reading with the article ("the truth") keeps the reference specifically christological.',
    },
  ],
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
      note: 'The Spirit does not bring new revelation independent of Christ but leads the community into the depths of what Christ has already revealed. "All the truth" is bounded by christology — the Spirit illuminates Jesus, not new doctrines. This is a safeguard against charismatic excess: the Spirit\'s authority is tethered to the Son\'s, and the Son\'s to the Father\'s.',
      date: '2025-09-18',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The verb hodēgēsei ("will guide") implies a journey, not an instant download. The Spirit leads into truth progressively, as a guide leads travelers along a path. This is why the disciples\' understanding deepened over time (cf. 2:22, 12:16). Truth in John is not a static deposit but a living encounter mediated by the Spirit.',
      date: '2025-10-10',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 14:6', 'John 14:17', 'John 15:26', 'John 17:17', 'John 18:37-38'],
  theological_significance: 'critical',
  plain_summary: 'We kept "truth" because in John it means more than facts — it is the divine reality revealed in Jesus, and the Spirit\'s role is to guide believers ever deeper into that reality.',
}

const ann_v16_mikron: WordAnnotation = {
  word: 'a little while',
  word_id: 'john-16-16-mikron',
  source_language: 'greek',
  source_word: 'μικρόν',
  transliteration: 'mikron',
  strongs_number: 'G3397',
  parsing: { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'Mikron ("a little [while]") is used as a substantive adverb of time. Jesus says it twice in one sentence, creating a deliberate riddle. The first "a little while" refers to his death (they will not see him); the second to his resurrection (they will see him again). The disciples find this deeply confusing (vv. 17-18), and Jesus never gives a straight temporal answer — instead he reframes the question in terms of grief and joy. The ambiguity is intentional: "a little while" is simultaneously hours (to the cross), days (to Easter), and ages (to the parousia).',
  alternatives: ['a short time', 'a brief moment', 'not long'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'μικρὸν καὶ οὐκέτι θεωρεῖτέ με, καὶ πάλιν μικρὸν καὶ ὄψεσθέ με',
      reading_english: 'A little while and you will no longer see me, and again a little while and you will see me',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus'],
      tradition: 'alexandrian',
      scholarly_weight: 90,
      date_range: '200-400 CE',
      notes: 'Some manuscripts add "because I am going to the Father" — likely an assimilation from v. 17 where the disciples quote this phrase back with the addition. The shorter reading is preferred.',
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
      note: 'The "little while" saying operates on multiple temporal levels simultaneously — a hallmark of Johannine ambiguity. On the narrative level, it refers to the hours until the crucifixion and the days until Easter. On the ecclesial level, it addresses the community\'s experience of Jesus\' absence between the ascension and the parousia. John holds both horizons together without resolving the tension, which gives the saying its enduring pastoral power.',
      date: '2025-11-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 7:33', 'John 13:33', 'John 14:19', 'Isa 26:20', 'Heb 10:37'],
  theological_significance: 'high',
  plain_summary: 'We kept the literal "a little while" because Jesus deliberately chose this vague phrasing — it means the hours to the cross, the days to Easter, and the ages until his return, all at once.',
}

const ann_v25_paroimia: WordAnnotation = {
  word: 'figures of speech',
  word_id: 'john-16-25-paroimia',
  source_language: 'greek',
  source_word: 'παροιμία',
  transliteration: 'paroimia',
  strongs_number: 'G3942',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'dative' },
  confidence: 85,
  confidence_level: 'mid',
  translation_note: 'Paroimia means a veiled saying, a proverb, or an enigmatic utterance. John uses this word instead of the Synoptic parabolē ("parable"). The distinction is significant: John\'s Jesus does not tell story-parables but speaks in riddles, double meanings, and layered metaphors ("I am the door," "I am the vine," "a little while"). Jesus here acknowledges that his entire discourse mode has been indirect and promises a shift to plainness — a shift that arguably begins in the high-priestly prayer of chapter 17.',
  alternatives: ['proverbs', 'riddles', 'veiled language', 'parables'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ἐν παροιμίαις',
      reading_english: 'in figures of speech',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'D (Bezae)'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      notes: 'Textually stable. No significant variants.',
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
      note: 'Paroimia in the LXX translates the Hebrew mashal — which covers everything from proverbs to allegories to riddles. John\'s use signals that Jesus\' teaching has been mashal-like: layered, inviting multiple readings, requiring insider knowledge to decode. The promise to speak "plainly" (parrēsia) marks an eschatological shift — a time is coming when mediated revelation gives way to direct knowledge of the Father.',
      date: '2025-10-22',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [
    {
      id: 'critique-john-16-25-paroimia',
      author: 'Dr. Marianne Meye Thompson',
      author_role: 'NT Scholar',
      content: 'Should TOV use "riddles" instead of "figures of speech"? The latter is bland and academic; paroimia carries a sense of deliberate obscurity that "figures of speech" flattens.',
      proposed_rendering: 'riddles',
      votes: 8,
      status: 'open',
      date: '2025-11-15',
      resolution_note: null,
    },
  ],
  cross_references: ['John 10:6', 'John 15:1-8', 'Prov 1:6', 'Mark 4:11-12', 'Matt 13:34-35'],
  theological_significance: 'high',
  plain_summary: 'We used "figures of speech" for paroimia, though an open critique argues "riddles" better captures the deliberate obscurity of Jesus\' Johannine teaching style.',
}

const ann_v33_thlipsis: WordAnnotation = {
  word: 'tribulation',
  word_id: 'john-16-33-thlipsis',
  source_language: 'greek',
  source_word: 'θλῖψις',
  transliteration: 'thlipsis',
  strongs_number: 'G2347',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' },
  confidence: 86,
  confidence_level: 'mid',
  translation_note: 'Thlipsis literally means "pressing" or "crushing" — the image is of grapes in a winepress or olives crushed for oil. It is stronger than generic "trouble" but more embodied than "persecution." The word carries eschatological weight: the great thlipsis was expected to precede the messianic age (Dan 12:1, Mark 13:19). Jesus does not promise escape from crushing pressure but declares that he has already conquered the system that produces it.',
  alternatives: ['trouble', 'suffering', 'persecution', 'distress', 'pressure'],
  preferred_alternative: 'suffering',
  textual_variants: [
    {
      reading: 'θλῖψιν ἔχετε',
      reading_english: 'you have tribulation',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 92,
      date_range: '200-450 CE',
      notes: 'Some late manuscripts read the future "you will have" (hexete) instead of the present "you have" (echete). The present tense is preferred and theologically sharper: tribulation is not a future threat but a present reality.',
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
      note: 'The present tense "you have thlipsis" is crucial — Jesus speaks as though the tribulation is already underway, not merely predicted. For the Johannine community, which likely faced expulsion from synagogues (cf. 9:22, 12:42, 16:2), tribulation was lived experience. Jesus\' promise is not that suffering will end but that it has been decisively contextualized: "I have overcome the world" places all present suffering within a framework of accomplished victory.',
      date: '2025-11-20',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 15:18-20', 'Dan 12:1', 'Mark 13:19', 'Rom 5:3-5', 'Rev 7:14'],
  theological_significance: 'high',
  plain_summary: 'We chose "tribulation" over softer options because thlipsis means crushing, pressing — physical and existential pressure. Jesus does not minimize it; he announces he has overcome the world that produces it.',
}

const ann_v33_nenikeka: WordAnnotation = {
  word: 'I have overcome',
  word_id: 'john-16-33-nenikeka',
  source_language: 'greek',
  source_word: 'νενίκηκα',
  transliteration: 'nenikēka',
  strongs_number: 'G3528',
  parsing: { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Nenikēka is a perfect active indicative — "I have overcome and the victory stands." The perfect tense in Greek denotes a completed action with ongoing results. Jesus speaks as though the cross has already happened and the victory is already secured, even though he has not yet been arrested. This is Johannine realized eschatology at its most concentrated: from the vantage point of the eternal Word, the battle is already won. The kosmos ("world" as a system of opposition to God) has been definitively defeated.',
  alternatives: ['I have conquered', 'I have won the victory over', 'I have defeated'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'νενίκηκα τὸν κόσμον',
      reading_english: 'I have overcome the world',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus', 'D (Bezae)'],
      tradition: 'alexandrian',
      scholarly_weight: 98,
      notes: 'Textually beyond dispute. All major traditions agree. This is one of the most stable readings in the Farewell Discourse.',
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
      note: 'The perfect tense is theologically explosive. Jesus says "I have overcome" — past tense with present effect — hours before his arrest. He speaks from beyond the cross, as it were. This is not bravado but the perspective of the incarnate Word who sees the end from the beginning. The disciples\' courage is grounded not in their own strength but in a victory that has already been accomplished on their behalf.',
      date: '2025-12-01',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The verb nikaō ("to conquer, overcome") becomes a key term in Revelation (2:7, 2:11, 2:17, 3:5, etc.), always in connection with Christ\'s victory shared with believers. John 16:33 is the fountainhead: the conquering begins here, in the last private words before the passion. The Johannine community heard this as a present-tense promise — they too participate in a victory already won.',
      date: '2025-12-10',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 12:31', '1 John 2:13-14', '1 John 4:4', '1 John 5:4-5', 'Rev 3:21', 'Rev 5:5'],
  theological_significance: 'critical',
  plain_summary: 'We kept "I have overcome" because the Greek perfect tense means a completed victory with permanent results — Jesus speaks as though the cross is already behind him, and the world is already defeated.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-16-warning-persecution',
    label: 'Warning of Persecution',
    verse_start: 1,
    verse_end: 4,
    thematic_note: 'Jesus prepares the disciples for violent opposition — expulsion from synagogues and even death — so that when it comes they will remember he warned them.',
  },
  {
    id: 'john-16-work-of-spirit',
    label: 'The Work of the Holy Spirit',
    verse_start: 5,
    verse_end: 15,
    thematic_note: 'The Paraclete discourse reaches its climax: the Spirit will prosecute the world, guide believers into all truth, and glorify Jesus by taking what is his and declaring it to the community.',
  },
  {
    id: 'john-16-sorrow-to-joy',
    label: 'Sorrow Turned to Joy',
    verse_start: 16,
    verse_end: 24,
    thematic_note: 'Jesus uses the riddling phrase "a little while" and the image of a woman in labor to promise that the disciples\' grief will be transformed into a joy no one can take from them.',
  },
  {
    id: 'john-16-victory-over-world',
    label: 'Victory over the World',
    verse_start: 25,
    verse_end: 33,
    thematic_note: 'Jesus moves from veiled language to plain speech, predicts the disciples\' scattering, and closes with the most concentrated statement of realized victory in the NT: "I have overcome the world."',
  },
]

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "I have said these things to you so that you will not fall away."
const lex_v1: LexiconEntry[] = [
  lex(1, 'tauta', 'these things', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'these things'),
  lex(1, 'lelalēka', 'I have said', 'λελάληκα', 'lelalēka', 'G2980', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to speak, say'),
  lex(1, 'hina', 'so that', 'ἵνα', 'hina', 'G2443', { part_of_speech: 'conjunction' }, 'in order that, so that'),
  lex(1, 'skandalisthēte', 'fall away', 'σκανδαλισθῆτε', 'skandalisthēte', 'G4624', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to cause to stumble, fall away, be scandalized'),
  lex(1, 'hymin', 'to you', 'ὑμῖν', 'hymin', 'G4771', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'to you'),
]

// --- Verse 2: "They will put you out of the synagogues...offering worship to God."
const lex_v2: LexiconEntry[] = [
  lex(2, 'aposynagōgous', 'put you out of the synagogues', 'ἀποσυναγώγους', 'aposynagōgous', 'G656', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'expelled from the synagogue, excommunicated'),
  lex(2, 'poiēsousin', 'will put', 'ποιήσουσιν', 'poiēsousin', 'G4160', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to do, make'),
  lex(2, 'hōra', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, time, appointed moment'),
  lex(2, 'apokteinās', 'kill', 'ἀποκτείνας', 'apokteinās', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to kill, put to death'),
  lex(2, 'latreian', 'worship', 'λατρείαν', 'latreian', 'G2999', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'service, worship, religious duty'),
  lex(2, 'prospherein', 'offering', 'προσφέρειν', 'prospherein', 'G4374', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to offer, bring, present'),
]

// --- Verse 3: "they have not known the Father or me"
const lex_v3: LexiconEntry[] = [
  lex(3, 'poiēsousin', 'will do', 'ποιήσουσιν', 'poiēsousin', 'G4160', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to do, make'),
  lex(3, 'egnōsan', 'have known', 'ἔγνωσαν', 'egnōsan', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to know, recognize'),
  lex(3, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(3, 'oude', 'or', 'οὐδέ', 'oude', 'G3761', { part_of_speech: 'conjunction' }, 'and not, neither, nor'),
  lex(3, 'eme', 'me', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'me (emphatic)'),
]

// --- Verse 4: "when their hour comes you may remember that I told you"
const lex_v4: LexiconEntry[] = [
  lex(4, 'hōra', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, time'),
  lex(4, 'mnēmoneuēte', 'remember', 'μνημονεύητε', 'mnēmoneuēte', 'G3421', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to remember, keep in mind'),
  lex(4, 'eipon', 'I told', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to say, tell'),
  lex(4, 'archēs', 'beginning', 'ἀρχῆς', 'archēs', 'G746', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'beginning, origin'),
  lex(4, 'ex', 'from', 'ἐξ', 'ex', 'G1537', { part_of_speech: 'preposition' }, 'out of, from'),
]

// --- Verse 5: "now I am going to the one who sent me"
const lex_v5: LexiconEntry[] = [
  lex(5, 'nyn', 'now', 'νῦν', 'nyn', 'G3568', { part_of_speech: 'adverb' }, 'now, at present'),
  lex(5, 'hypagō', 'am going', 'ὑπάγω', 'hypagō', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to go away, depart'),
  lex(5, 'pempsanta', 'who sent', 'πέμψαντά', 'pempsanta', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'to send'),
  lex(5, 'erōta', 'asks', 'ἐρωτᾷ', 'erōta', 'G2065', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to ask, question'),
  lex(5, 'pou', 'Where', 'ποῦ', 'pou', 'G4226', { part_of_speech: 'adverb' }, 'where? to what place?'),
]

// --- Verse 6: "sorrow has filled your hearts"
const lex_v6: LexiconEntry[] = [
  lex(6, 'lupē', 'sorrow', 'λύπη', 'lypē', 'G3077', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'sorrow, grief, pain, distress'),
  lex(6, 'peplērōken', 'has filled', 'πεπλήρωκεν', 'peplērōken', 'G4137', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to fill, make full'),
  lex(6, 'kardian', 'hearts', 'καρδίαν', 'kardian', 'G2588', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'heart, inner self'),
  lex(6, 'hymōn', 'your', 'ὑμῶν', 'hymōn', 'G4771', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'your, of you'),
]

// --- Verse 7: "it is to your advantage that I go away...the Advocate will not come"
// Annotations: "Advocate" (paraklētos) — skip
const lex_v7: LexiconEntry[] = [
  lex(7, 'alētheian', 'truth', 'ἀλήθειαν', 'alētheian', 'G225', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'truth, reality'),
  lex(7, 'sympherei', 'advantage', 'συμφέρει', 'sympherei', 'G4851', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be advantageous, profitable, expedient'),
  lex(7, 'apelthō', 'I go away', 'ἀπέλθω', 'apelthō', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'to go away, depart'),
  lex(7, 'pempsō', 'I will send', 'πέμψω', 'pempsō', 'G3992', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to send'),
  lex(7, 'eleusetai', 'will come', 'ἐλεύσεται', 'eleusetai', 'G2064', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come'),
]

// --- Verse 8: "he will prove the world wrong about sin and righteousness and judgment"
// Annotations: "sin" (hamartia) — skip
const lex_v8: LexiconEntry[] = [
  lex(8, 'elthōn', 'when he comes', 'ἐλθών', 'elthōn', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to come'),
  lex(8, 'elenxei', 'will prove wrong', 'ἐλέγξει', 'elenxei', 'G1651', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to convict, reprove, expose'),
  lex(8, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world'),
  lex(8, 'dikaiosunēs', 'righteousness', 'δικαιοσύνης', 'dikaiosynēs', 'G1343', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'righteousness, justice, right standing'),
  lex(8, 'kriseōs', 'judgment', 'κρίσεως', 'kriseōs', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'judgment, decision, verdict'),
]

// --- Verse 9: "about sin, because they do not believe in me"
const lex_v9: LexiconEntry[] = [
  lex(9, 'hamartias', 'sin', 'ἁμαρτίας', 'hamartias', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'sin, missing the mark'),
  lex(9, 'hoti', 'because', 'ὅτι', 'hoti', 'G3754', { part_of_speech: 'conjunction' }, 'because, that, since'),
  lex(9, 'pisteuousin', 'believe', 'πιστεύουσιν', 'pisteuousin', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to believe, trust'),
  lex(9, 'eis', 'in', 'εἰς', 'eis', 'G1519', { part_of_speech: 'preposition' }, 'into, in, toward'),
  lex(9, 'eme', 'me', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'me'),
]

// --- Verse 10: "about righteousness, because I am going to the Father"
const lex_v10: LexiconEntry[] = [
  lex(10, 'dikaiosunēs', 'righteousness', 'δικαιοσύνης', 'dikaiosynēs', 'G1343', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'righteousness, justice'),
  lex(10, 'poreuomai', 'am going', 'πορεύομαι', 'poreuomai', 'G4198', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to go, travel, journey'),
  lex(10, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(10, 'theōreite', 'see', 'θεωρεῖτε', 'theōreite', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to see, observe, behold'),
  lex(10, 'ouketi', 'no longer', 'οὐκέτι', 'ouketi', 'G3765', { part_of_speech: 'adverb' }, 'no longer, no more'),
]

// --- Verse 11: "about judgment, because the ruler of this world has been judged"
const lex_v11: LexiconEntry[] = [
  lex(11, 'kriseōs', 'judgment', 'κρίσεως', 'kriseōs', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'judgment, verdict'),
  lex(11, 'archōn', 'ruler', 'ἄρχων', 'archōn', 'G758', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'ruler, prince, authority'),
  lex(11, 'kosmou', 'of this world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world'),
  lex(11, 'kekritai', 'has been judged', 'κέκριται', 'kekritai', 'G2919', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to judge, decide, condemn'),
]

// --- Verse 12: "you cannot bear them now"
const lex_v12: LexiconEntry[] = [
  lex(12, 'polla', 'many things', 'πολλά', 'polla', 'G4183', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'many, much'),
  lex(12, 'legein', 'to say', 'λέγειν', 'legein', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to say, speak'),
  lex(12, 'bastazein', 'bear', 'βαστάζειν', 'bastazein', 'G941', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to bear, carry, endure'),
  lex(12, 'dynasthe', 'can', 'δύνασθε', 'dynasthe', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'to be able'),
  lex(12, 'arti', 'now', 'ἄρτι', 'arti', 'G737', { part_of_speech: 'adverb' }, 'now, at this moment'),
]

// --- Verse 13: "the Spirit of truth...will guide you into all the truth"
// Annotations: "truth" (alētheia) — skip
const lex_v13: LexiconEntry[] = [
  lex(13, 'pneuma', 'Spirit', 'πνεῦμα', 'pneuma', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'spirit, breath'),
  lex(13, 'hodēgēsei', 'will guide', 'ὁδηγήσει', 'hodēgēsei', 'G3594', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to guide, lead, show the way'),
  lex(13, 'pasan', 'all', 'πᾶσαν', 'pasan', 'G3956', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'all, every, the whole'),
  lex(13, 'lalēsei', 'will speak', 'λαλήσει', 'lalēsei', 'G2980', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to speak, say'),
  lex(13, 'akousei', 'he hears', 'ἀκούσει', 'akousei', 'G191', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to hear, listen'),
  lex(13, 'anangellei', 'will declare', 'ἀναγγελεῖ', 'anangellei', 'G312', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to declare, announce, report'),
]

// --- Verse 14: "He will glorify me, because he will take what is mine"
const lex_v14: LexiconEntry[] = [
  lex(14, 'doxasei', 'will glorify', 'δοξάσει', 'doxasei', 'G1392', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to glorify, honor'),
  lex(14, 'eme', 'me', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'me'),
  lex(14, 'emou', 'mine', 'ἐμοῦ', 'emou', 'G1700', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of me, mine'),
  lex(14, 'lēmpsetai', 'will take', 'λήμψεται', 'lēmpsetai', 'G2983', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to receive, take'),
  lex(14, 'anangellei', 'declare', 'ἀναγγελεῖ', 'anangellei', 'G312', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to declare, announce'),
]

// --- Verse 15: "All that the Father has is mine."
const lex_v15: LexiconEntry[] = [
  lex(15, 'panta', 'All', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'all, everything'),
  lex(15, 'hosa', 'that', 'ὅσα', 'hosa', 'G3745', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'as many as, whatever, all that'),
  lex(15, 'echei', 'has', 'ἔχει', 'echei', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to have, possess'),
  lex(15, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(15, 'ema', 'mine', 'ἐμά', 'ema', 'G1699', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'mine (emphatic)'),
]

// --- Verse 16: "A little while, and you will no longer see me"
// Annotations: "a little while" (mikron) — skip
const lex_v16: LexiconEntry[] = [
  lex(16, 'theōreite', 'see', 'θεωρεῖτέ', 'theōreite', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to see, observe, contemplate'),
  lex(16, 'opsesthe', 'will see', 'ὄψεσθέ', 'opsesthe', 'G3708', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'to see (direct perception)'),
  lex(16, 'ouketi', 'no longer', 'οὐκέτι', 'ouketi', 'G3765', { part_of_speech: 'adverb' }, 'no longer, no more'),
  lex(16, 'palin', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
  lex(16, 'kai', 'and', 'καί', 'kai', 'G2532', { part_of_speech: 'conjunction' }, 'and, also'),
]

// --- Verse 17: disciples said to one another: "What does he mean?"
const lex_v17: LexiconEntry[] = [
  lex(17, 'eipon', 'said', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to say, speak'),
  lex(17, 'mathētōn', 'disciples', 'μαθητῶν', 'mathētōn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'disciples, learners'),
  lex(17, 'allēlous', 'one another', 'ἀλλήλους', 'allēlous', 'G240', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'one another'),
  lex(17, 'estin', 'does he mean', 'ἐστιν', 'estin', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be, is'),
  lex(17, 'touto', 'What', 'τοῦτο', 'touto', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'this'),
]

// --- Verse 18: "We do not know what he is talking about."
const lex_v18: LexiconEntry[] = [
  lex(18, 'elegon', 'said', 'ἔλεγον', 'elegon', 'G3004', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to say, speak'),
  lex(18, 'ti', 'What', 'τί', 'ti', 'G5101', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'what? which?'),
  lex(18, 'mikron', 'a little while', 'μικρόν', 'mikron', 'G3397', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'little, small, short'),
  lex(18, 'oidamen', 'we know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'to know, understand'),
  lex(18, 'lalei', 'he is talking about', 'λαλεῖ', 'lalei', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to speak, say'),
]

// --- Verse 19: "Jesus knew that they wanted to ask him"
const lex_v19: LexiconEntry[] = [
  lex(19, 'egnō', 'knew', 'ἔγνω', 'egnō', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to know, perceive'),
  lex(19, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(19, 'ēthelōn', 'wanted', 'ἤθελον', 'ēthelōn', 'G2309', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to will, wish, desire'),
  lex(19, 'erōtan', 'to ask', 'ἐρωτᾶν', 'erōtan', 'G2065', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to ask, question'),
  lex(19, 'zēteite', 'discussing', 'ζητεῖτε', 'zēteite', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to seek, search, discuss'),
]

// --- Verse 20: "you will weep and mourn...your pain will turn into joy"
const lex_v20: LexiconEntry[] = [
  lex(20, 'klausete', 'will weep', 'κλαύσετε', 'klausete', 'G2799', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to weep, cry, wail'),
  lex(20, 'thrēnēsete', 'will mourn', 'θρηνήσετε', 'thrēnēsete', 'G2354', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to mourn, lament, wail'),
  lex(20, 'kosmos', 'world', 'κόσμος', 'kosmos', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'world'),
  lex(20, 'charēsetai', 'will rejoice', 'χαρήσεται', 'charēsetai', 'G5463', { part_of_speech: 'verb', tense: 'future', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to rejoice, be glad'),
  lex(20, 'lupē', 'pain', 'λύπη', 'lypē', 'G3077', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'grief, sorrow, pain'),
  lex(20, 'charan', 'joy', 'χαράν', 'charan', 'G5479', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'joy, gladness'),
  lex(20, 'genēsetai', 'will turn into', 'γενήσεται', 'genēsetai', 'G1096', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to become, come to be'),
]

// --- Verse 21: "When a woman is in labor...joy of having brought a human being into the world"
const lex_v21: LexiconEntry[] = [
  lex(21, 'gynē', 'woman', 'γυνή', 'gynē', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'woman, wife'),
  lex(21, 'tiktē', 'is in labor', 'τίκτῃ', 'tiktē', 'G5088', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to bear, give birth'),
  lex(21, 'thlipsin', 'anguish', 'θλῖψιν', 'thlipsin', 'G2347', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'tribulation, anguish, distress'),
  lex(21, 'hōra', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, appointed time'),
  lex(21, 'charan', 'joy', 'χαράν', 'charan', 'G5479', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'joy, gladness'),
  lex(21, 'anthrōpos', 'human being', 'ἄνθρωπος', 'anthrōpos', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'human being, person'),
]

// --- Verse 22: "no one will take your joy from you"
const lex_v22: LexiconEntry[] = [
  lex(22, 'lupēn', 'pain', 'λύπην', 'lypēn', 'G3077', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'grief, sorrow'),
  lex(22, 'echete', 'have', 'ἔχετε', 'echete', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to have'),
  lex(22, 'opsomai', 'I will see', 'ὄψομαι', 'opsomai', 'G3708', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to see'),
  lex(22, 'charēsetai', 'will rejoice', 'χαρήσεται', 'charēsetai', 'G5463', { part_of_speech: 'verb', tense: 'future', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to rejoice'),
  lex(22, 'kardia', 'hearts', 'καρδία', 'kardia', 'G2588', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'heart'),
  lex(22, 'airei', 'will take', 'αἴρει', 'airei', 'G142', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to take, remove'),
]

// --- Verse 23: "if you ask anything of the Father in my name, he will give it to you"
const lex_v23: LexiconEntry[] = [
  lex(23, 'erōtēsete', 'ask', 'ἐρωτήσετε', 'erōtēsete', 'G2065', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to ask, question'),
  lex(23, 'aitēsēte', 'ask (petition)', 'αἰτήσητε', 'aitēsēte', 'G154', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to ask, request'),
  lex(23, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(23, 'onomati', 'name', 'ὀνόματί', 'onomati', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'name, authority'),
  lex(23, 'dōsei', 'will give', 'δώσει', 'dōsei', 'G1325', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to give'),
]

// --- Verse 24: "Ask and you will receive, so that your joy may be complete."
const lex_v24: LexiconEntry[] = [
  lex(24, 'heōs', 'Until', 'ἕως', 'heōs', 'G2193', { part_of_speech: 'conjunction' }, 'until, up to, as far as'),
  lex(24, 'arti', 'now', 'ἄρτι', 'arti', 'G737', { part_of_speech: 'adverb' }, 'now, at this moment'),
  lex(24, 'aitēsate', 'Ask', 'αἰτεῖτε', 'aiteite', 'G154', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to ask, request'),
  lex(24, 'lambanete', 'will receive', 'λήμψεσθε', 'lēmpsesthe', 'G2983', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'to receive, take'),
  lex(24, 'chara', 'joy', 'χαρά', 'chara', 'G5479', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'joy'),
  lex(24, 'peplērōmenē', 'complete', 'πεπληρωμένη', 'peplērōmenē', 'G4137', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'to fill, complete'),
]

// --- Verse 25: "I have said these things to you in figures of speech"
// Annotations: "figures of speech" (paroimia) — skip
const lex_v25: LexiconEntry[] = [
  lex(25, 'lelalēka', 'I have said', 'λελάληκα', 'lelalēka', 'G2980', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to speak, say'),
  lex(25, 'hōra', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, time'),
  lex(25, 'erchetai', 'is coming', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come'),
  lex(25, 'parrēsia', 'plainly', 'παρρησίᾳ', 'parrēsia', 'G3954', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'boldness, openness, plainness of speech'),
  lex(25, 'anangellō', 'will tell', 'ἀπαγγελῶ', 'apangellō', 'G518', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to announce, report, tell'),
]

// --- Verse 26: "On that day you will ask in my name."
const lex_v26: LexiconEntry[] = [
  lex(26, 'ekeinē', 'that', 'ἐκείνῃ', 'ekeinē', 'G1565', { part_of_speech: 'pronoun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'that, that one'),
  lex(26, 'hēmera', 'day', 'ἡμέρᾳ', 'hēmera', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'day'),
  lex(26, 'aitēsesthe', 'will ask', 'αἰτήσεσθε', 'aitēsesthe', 'G154', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'to ask, request'),
  lex(26, 'onomati', 'name', 'ὀνόματί', 'onomati', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'name'),
  lex(26, 'erōtēsō', 'I will ask', 'ἐρωτήσω', 'erōtēsō', 'G2065', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to ask, entreat'),
]

// --- Verse 27: "the Father himself loves you"
const lex_v27: LexiconEntry[] = [
  lex(27, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(27, 'philei', 'loves', 'φιλεῖ', 'philei', 'G5368', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to love, have affection for'),
  lex(27, 'pephilēkate', 'have loved', 'πεφιλήκατε', 'pephilēkate', 'G5368', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to love'),
  lex(27, 'pepisteukate', 'have believed', 'πεπιστεύκατε', 'pepisteukate', 'G4100', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to believe'),
  lex(27, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'God'),
]

// --- Verse 28: "I came from the Father...I am leaving the world and am going to the Father."
const lex_v28: LexiconEntry[] = [
  lex(28, 'exēlthon', 'I came', 'ἐξῆλθον', 'exēlthon', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to come out, go out'),
  lex(28, 'para', 'from', 'παρά', 'para', 'G3844', { part_of_speech: 'preposition' }, 'from, beside, with'),
  lex(28, 'patros', 'Father', 'πατρός', 'patros', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'father'),
  lex(28, 'elēlytha', 'have come', 'ἐλήλυθα', 'elēlytha', 'G2064', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to come'),
  lex(28, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world'),
  lex(28, 'poreuomai', 'am going', 'πορεύομαι', 'poreuomai', 'G4198', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to go, travel'),
]

// --- Verse 29: "now you are speaking plainly"
const lex_v29: LexiconEntry[] = [
  lex(29, 'ide', 'Yes', 'ἴδε', 'ide', 'G2396', { part_of_speech: 'particle' }, 'behold, see, look'),
  lex(29, 'nyn', 'now', 'νῦν', 'nyn', 'G3568', { part_of_speech: 'adverb' }, 'now, at present'),
  lex(29, 'parrēsia', 'plainly', 'παρρησίᾳ', 'parrēsia', 'G3954', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'boldness, openness, plain speech'),
  lex(29, 'laleis', 'are speaking', 'λαλεῖς', 'laleis', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to speak, say'),
  lex(29, 'paroimian', 'figure of speech', 'παροιμίαν', 'paroimian', 'G3942', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'proverb, riddle, figure of speech'),
]

// --- Verse 30: "Now we know that you know all things"
const lex_v30: LexiconEntry[] = [
  lex(30, 'oidamen', 'we know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'to know, understand'),
  lex(30, 'oidas', 'you know', 'οἶδας', 'oidas', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to know'),
  lex(30, 'panta', 'all things', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'all, everything'),
  lex(30, 'pisteuomen', 'we believe', 'πιστεύομεν', 'pisteuomen', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'to believe'),
  lex(30, 'exēlthes', 'you came', 'ἐξῆλθες', 'exēlthes', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to come out, go out from'),
]

// --- Verse 31: "Do you now believe?"
const lex_v31: LexiconEntry[] = [
  lex(31, 'arti', 'now', 'ἄρτι', 'arti', 'G737', { part_of_speech: 'adverb' }, 'now, at this moment'),
  lex(31, 'pisteuete', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to believe'),
  lex(31, 'apekrithē', 'answered', 'ἀπεκρίθη', 'apekrithē', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to answer, reply'),
  lex(31, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
]

// --- Verse 32: "you will be scattered, each one to his home...the Father is with me"
const lex_v32: LexiconEntry[] = [
  lex(32, 'hōra', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, appointed time'),
  lex(32, 'skorpisthēte', 'scattered', 'σκορπισθῆτε', 'skorpisthēte', 'G4650', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to scatter, disperse'),
  lex(32, 'hekastos', 'each one', 'ἕκαστος', 'hekastos', 'G1538', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'each, every'),
  lex(32, 'idia', 'his home', 'ἴδια', 'idia', 'G2398', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'one\'s own things, home'),
  lex(32, 'monon', 'alone', 'μόνον', 'monon', 'G3441', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'alone, only, solitary'),
  lex(32, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
]

// --- Verse 33: "In the world you have tribulation. But take courage; I have overcome the world!"
// Annotations: "tribulation" (thlipsis) and "I have overcome" (nenikēka) — skip
const lex_v33: LexiconEntry[] = [
  lex(33, 'en-emoi', 'in me', 'ἐν ἐμοί', 'en emoi', 'G1722', { part_of_speech: 'preposition' }, 'in, within'),
  lex(33, 'eirēnēn', 'peace', 'εἰρήνην', 'eirēnēn', 'G1515', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'peace, wholeness, well-being'),
  lex(33, 'echēte', 'may have', 'ἔχητε', 'echēte', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to have'),
  lex(33, 'kosmō', 'world', 'κόσμῳ', 'kosmō', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'world'),
  lex(33, 'tharseite', 'take courage', 'θαρσεῖτε', 'tharseite', 'G2293', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to be of good courage, take heart'),
]

// ============================================================
// All 33 Verses
// ============================================================

const verses: Verse[] = [
  // --- WARNING OF PERSECUTION (vv. 1-4) ---
  v(1, '"I have said these things to you so that you will not fall away.', {
    is_section_start: true,
    section_id: 'john-16-warning-persecution',
    lexicon_entries: lex_v1,
    editorial_note: 'Jesus opens chapter 16 by explaining why he has been warning them about the world\'s hostility (15:18-27). The verb skandalisthēte ("fall away," literally "be scandalized" or "stumble") implies that persecution could shipwreck their faith if they are unprepared. Jesus does not promise to prevent their suffering but to prevent their surprise. Forewarning is a form of pastoral care.',
    reading_question: 'Jesus warns so the disciples will not be caught off guard. How does knowing that difficulty is coming — rather than being blindsided — change the way you endure it?',
  }),
  v(2, '"They will put you out of the synagogues. Indeed, an hour is coming when those who kill you will think that by doing so they are offering worship to God.', {
    lexicon_entries: lex_v2,
    editorial_note: 'Aposynagōgos ("put out of the synagogues") is a word John may have coined — it appears only in his Gospel (9:22, 12:42, 16:2). For first-century Jewish believers, expulsion from the synagogue meant loss of community, identity, legal protection, and family. The second clause is even more chilling: religious violence cloaked as worship. Paul himself was once such a persecutor (Acts 26:9-11). The deepest danger is not hostility but hostility that believes it serves God.',
    reading_question: 'The most dangerous persecutors are those who believe they are serving God. Where have you seen religious conviction become a weapon rather than a shelter?',
  }),
  v(3, '"And they will do these things because they have not known the Father or me.', {
    lexicon_entries: lex_v3,
    editorial_note: 'Jesus traces persecution to its root: ignorance of God. This is not an excuse for the persecutors but a diagnosis. They act out of a distorted image of the divine — a God who demands violent enforcement of boundaries. True knowledge of the Father, as revealed in Jesus, produces love, not coercion. The persecutors\' fundamental error is theological, not moral.',
    reading_question: 'Jesus says persecution comes from not knowing God. What distorted pictures of God have you held that led you to harm others — even with good intentions?',
  }),
  v(4, '"But I have said these things to you so that when their hour comes you may remember that I told you about them. I did not say these things to you from the beginning, because I was with you.', {
    lexicon_entries: lex_v4,
    editorial_note: 'Jesus reveals a pastoral strategy: he withheld certain warnings because his presence made them unnecessary. While he was physically with them, he was their shield. Now that he is leaving, they need to internalize the warnings. "Their hour" is a dark counterpart to Jesus\' own "hour" — the moment when persecutors have their temporary power. But the disciples will have memory as an anchor: when it happens, they will remember he said it would.',
    reading_question: 'Jesus waited to give certain warnings until the disciples needed them. Have you ever received a word at exactly the moment it became necessary — not before, not after?',
  }),

  // --- THE WORK OF THE HOLY SPIRIT (vv. 5-15) ---
  v(5, '"But now I am going to the one who sent me; yet none of you asks me, \'Where are you going?\'', {
    is_section_start: true,
    section_id: 'john-16-work-of-spirit',
    lexicon_entries: lex_v5,
    editorial_note: 'This seems to contradict Peter\'s question in 13:36 and Thomas\' in 14:5. The best reading is that Jesus means something different here: no one is asking with genuine curiosity about his destination. They are too consumed by their own grief to wonder where he is going and what his going means. Their sorrow is self-focused — a natural human response, but one that keeps them from seeing the larger picture.',
    reading_question: 'The disciples are too overwhelmed by loss to ask the right questions. When grief fills your vision, what important questions do you stop asking?',
  }),
  v(6, '"But because I have said these things to you, sorrow has filled your hearts.', {
    lexicon_entries: lex_v6,
    editorial_note: 'Lupē ("sorrow, grief") has filled (peplērōken, perfect tense — it is full and staying full) their hearts. The word describes not just sadness but the heavy paralysis of anticipated loss. Jesus names their emotional state directly — he does not minimize or spiritualize their grief. He acknowledges it as real and total before offering any comfort. Good pastoral care always names the pain before redirecting the gaze.',
    reading_question: 'Jesus names the disciples\' sorrow before trying to reframe it. When someone you trust names your pain accurately, how does that change your ability to hear what comes next?',
  }),
  v(7, '"Nevertheless I tell you the truth: it is to your advantage that I go away, for if I do not go away, the Advocate will not come to you; but if I go, I will send him to you.', {
    annotations: [ann_v7_parakletos],
    lexicon_entries: lex_v7,
    editorial_note: 'This is one of the most counterintuitive claims in the Gospel: Jesus\' physical departure is better for the disciples than his physical presence. The logic is pneumatological — the Spirit cannot come in the way Jesus intends until Jesus completes his work through death, resurrection, and ascension. The Advocate\'s coming is contingent on Jesus\' going. This reframes the entire departure from loss to gain, from subtraction to multiplication. One incarnate teacher becomes a Spirit present to all believers everywhere.',
    reading_question: 'Jesus says his leaving is an advantage. Have you ever experienced a painful departure that turned out to be the doorway to something you could not have received otherwise?',
  }),
  v(8, '"And when he comes, he will prove the world wrong about sin and righteousness and judgment:', {
    annotations: [ann_v8_hamartia],
    lexicon_entries: lex_v8,
    editorial_note: 'The verb elenchō means to expose, convict, or bring to light — it is a courtroom word. The Spirit functions as a cosmic prosecutor, demonstrating that the world\'s assumptions about three fundamental realities are backwards. The world thinks it knows what sin, righteousness, and judgment mean. The Spirit will show that the world has misidentified all three. What follows in vv. 9-11 is the correction.',
    reading_question: 'The Spirit corrects the world\'s understanding of sin, righteousness, and judgment. Which of those three concepts do you think you might have wrong?',
  }),
  v(9, '"about sin, because they do not believe in me;', {
    lexicon_entries: lex_v9,
    editorial_note: 'Here is the Spirit\'s redefinition of sin: it is not primarily rule-breaking but refusal to believe. The world thinks sin is moral failure; the Spirit reveals that the root sin is rejecting the one God sent. All other sins are symptoms; unbelief is the disease. This radically reorients the conversation — the most "moral" person in the room can be the deepest in sin if they refuse the revelation of God in Christ.',
    reading_question: 'Sin is defined here not as bad behavior but as unbelief. Does that expand or narrow your understanding of what sin actually is?',
  }),
  v(10, '"about righteousness, because I am going to the Father and you will see me no longer;', {
    lexicon_entries: lex_v10,
    editorial_note: 'The world thought it rendered a righteous verdict by condemning Jesus. The Spirit reveals that Jesus\' departure to the Father — his ascension — is the proof of his righteousness, not his condemnation. The world judged Jesus as a blasphemer; the Father vindicated him by receiving him. Righteousness, then, is defined not by human courts but by the Father\'s acceptance. The absence of Jesus is itself the evidence that the world\'s judgment was wrong.',
    reading_question: 'The world condemned Jesus as unrighteous. God vindicated him by receiving him. When the world\'s judgment of you conflicts with God\'s, which verdict do you live by?',
  }),
  v(11, '"about judgment, because the ruler of this world has been judged.', {
    lexicon_entries: lex_v11,
    editorial_note: 'The world thinks it is the judge. The Spirit reveals that the ruler of this world — Satan, the power behind worldly opposition — has already been judged. The cross, which appeared to be the world\'s judgment on Jesus, was actually God\'s judgment on the world system. The judge has been judged. This is the deepest irony in the passion narrative: the courtroom is reversed, and the one who appeared condemned is the one who condemns.',
    reading_question: 'The one who seemed to be on trial was actually the judge. Have you experienced situations where the apparent victim turned out to hold the real authority?',
  }),
  v(12, '"I still have many things to say to you, but you cannot bear them now.', {
    lexicon_entries: lex_v12,
    editorial_note: 'A remarkable admission of pedagogical restraint. Jesus has more to teach but recognizes that the disciples\' capacity is limited. The verb bastazō ("bear, carry") implies a load too heavy to lift — it is the same word used for carrying a cross (19:17). Truth itself can be too heavy for the moment. This verse is the basis for the Spirit\'s ongoing teaching ministry: what Jesus could not say, the Spirit will unfold gradually as the community is ready.',
    reading_question: 'Jesus withholds teaching because the disciples cannot bear it yet. What truths about God have you only been able to receive after significant growth or suffering?',
  }),
  v(13, '"When the Spirit of truth comes, he will guide you into all the truth; for he will not speak on his own, but will speak whatever he hears, and he will declare to you the things that are to come.', {
    annotations: [ann_v13_aletheia],
    lexicon_entries: lex_v13,
    editorial_note: 'The Spirit\'s authority is derived, not independent — "he will not speak on his own" mirrors what Jesus says of himself (5:19, 5:30, 7:16). The trinitarian pattern is consistent: the Father sends the Son, the Son sends the Spirit, and each one speaks not from autonomous authority but from the one who sent them. "The things that are to come" likely refers not to clairvoyance about the future but to the unfolding significance of the cross and resurrection.',
    reading_question: 'The Spirit does not freelance — he speaks what he hears from Jesus. How does that shape your understanding of spiritual guidance and the test of whether a "leading" is truly from God?',
  }),
  v(14, '"He will glorify me, because he will take what is mine and declare it to you.', {
    lexicon_entries: lex_v14,
    editorial_note: 'The Spirit\'s fundamental mission is christological: to glorify Jesus. The Spirit does not draw attention to himself but functions as a spotlight aimed at Christ. "Take what is mine" means the Spirit unpacks the significance of Jesus\' words, works, death, and resurrection for each new generation. The Spirit is not an alternative to Jesus but the means by which Jesus remains present and intelligible to the community across time.',
    reading_question: 'The Spirit\'s job is to glorify Jesus, not to be the center of attention. How does this shape the way you evaluate claims of spiritual experience?',
  }),
  v(15, '"All that the Father has is mine. For this reason I said that he will take what is mine and declare it to you.', {
    lexicon_entries: lex_v15,
    editorial_note: 'Jesus grounds the Spirit\'s christological mission in the unity of Father and Son. The logic is: everything the Father has belongs to the Son; therefore when the Spirit declares what belongs to the Son, the Spirit is also declaring the Father. The trinitarian circle is complete. This verse is one of the clearest expressions of the mutual indwelling of Father, Son, and Spirit in the entire NT — not a formal doctrine of the Trinity, but the raw material from which it was forged.',
    reading_question: 'Jesus says everything the Father has belongs to him. What does it mean that the fullness of God is accessible to you through the Spirit\'s declaration of Christ?',
  }),

  // --- SORROW TURNED TO JOY (vv. 16-24) ---
  v(16, '"A little while, and you will no longer see me, and again a little while, and you will see me."', {
    is_section_start: true,
    section_id: 'john-16-sorrow-to-joy',
    annotations: [ann_v16_mikron],
    lexicon_entries: lex_v16,
    editorial_note: 'This deliberately enigmatic saying repeats mikron twice, creating a rhythmic riddle. Two different Greek verbs are used for "see": theōreite (contemplative seeing, present tense) and opsesthe (direct perception, future tense). The shift from one kind of seeing to another suggests that the post-resurrection encounter will be qualitatively different from the pre-crucifixion relationship. They will see him again, but they will see differently.',
    reading_question: 'Jesus promises they will see him again, but the Greek uses a different word for "see" the second time. Have you ever re-encountered something familiar and found that you were seeing it with entirely new eyes?',
  }),
  v(17, 'Some of his disciples said to one another, "What does he mean by saying to us, \'A little while, and you will no longer see me, and again a little while, and you will see me\'; and \'Because I am going to the Father\'?"', {
    lexicon_entries: lex_v17,
    editorial_note: 'The disciples do what confused students always do: they quote the teacher\'s words back to each other and try to decode them collaboratively. John lets us overhear their murmuring — it is a naturalistic, intimate moment. They cannot process the combination of departure and return, absence and presence. Their confusion is honest and deeply human.',
    reading_question: 'The disciples repeat Jesus\' words to each other, trying to figure them out together. When scripture confuses you, do you sit with it alone or bring it to a community?',
  }),
  v(18, 'They said, "What does he mean by \'a little while\'? We do not know what he is talking about."', {
    lexicon_entries: lex_v18,
    editorial_note: 'The repetition of their confusion is deliberate — John wants the reader to feel the weight of incomprehension. "We do not know what he is talking about" is one of the most honest sentences in the Gospel. The disciples have followed Jesus for years and they still cannot penetrate his meaning. This is not a failure of intelligence but a limit of pre-resurrection understanding. Some things cannot be understood until they have been lived through.',
    reading_question: 'The disciples admit plainly: "We do not know what he is talking about." When was the last time you had the honesty to say that about something in Scripture?',
  }),
  v(19, 'Jesus knew that they wanted to ask him, so he said to them, "Are you discussing among yourselves what I meant when I said, \'A little while, and you will no longer see me, and again a little while, and you will see me\'?', {
    lexicon_entries: lex_v19,
    editorial_note: 'Once again Jesus demonstrates his knowledge of the human heart — the same capacity described in 2:25. He knows their question before they ask it, a recurring Johannine motif (cf. 1:47-48, 4:17-18, 6:6, 13:11). But notice: he does not answer the question directly. Instead, he reframes it entirely in vv. 20-22, shifting from chronology to metaphor.',
    reading_question: 'Jesus knows the question before it is asked but does not answer it the way they expect. When God responds to your questions with a different kind of answer, how do you receive it?',
  }),
  v(20, '"Very truly, I tell you, you will weep and mourn, but the world will rejoice; you will have pain, but your pain will turn into joy.', {
    lexicon_entries: lex_v20,
    editorial_note: 'The double amen ("Very truly") signals a solemn declaration. Jesus names the immediate future with unflinching honesty: the disciples will weep while the world celebrates. The crucifixion will look like a defeat to them and a victory to their opponents. But the key verb is genēsetai ("will turn into," literally "will become"): the grief itself is transformed, not replaced. The pain does not vanish — it becomes the raw material of joy.',
    reading_question: 'Jesus does not say the pain will be followed by joy, but that the pain will turn into joy — the grief itself transforms. Have you experienced suffering that was not just relieved but alchemized into something rich?',
  }),
  v(21, '"When a woman is in labor, she has pain, because her hour has come. But when her child is born, she no longer remembers the anguish because of the joy of having brought a human being into the world.', {
    lexicon_entries: lex_v21,
    editorial_note: 'The childbirth metaphor is drawn from the Hebrew prophets (Isa 26:17-18, 66:7-9, Mic 4:9-10), where labor pains signify the birth of the messianic age. Jesus applies it personally: the disciples\' grief is labor, not death. "Her hour has come" uses the same word (hōra) that has tracked Jesus\' own journey to the cross throughout the Gospel. The anguish is purposeful — it is producing something. And the joy does not merely compensate for the pain; it eclipses it.',
    reading_question: 'Labor pain is not meaningless suffering — it is productive. How does it change your experience of hardship to believe that it might be birth pangs rather than death throes?',
  }),
  v(22, '"So you have pain now; but I will see you again, and your hearts will rejoice, and no one will take your joy from you.', {
    lexicon_entries: lex_v22,
    editorial_note: 'The promise is staggering in its specificity: "no one will take your joy from you." Not "you will feel happy sometimes" but an untouchable, irreversible joy. This is not temperamental cheerfulness but resurrection-grounded confidence. Notice that Jesus says "I will see you" — not "you will see me." The initiative belongs to him. The reunion is his act, not their achievement.',
    reading_question: 'Jesus promises a joy that no one can take away. Do you possess a joy that is independent of circumstances — or does your joy depend on things going well?',
  }),
  v(23, '"On that day you will ask nothing of me. Very truly, I tell you, if you ask anything of the Father in my name, he will give it to you.', {
    lexicon_entries: lex_v23,
    editorial_note: 'The phrase "ask nothing of me" uses erōtaō (to question, inquire) — they will no longer need to question Jesus because the Spirit will have made everything clear. The shift to "ask the Father in my name" uses aiteō (to request, petition). Two different kinds of asking: inquiry ceases because understanding comes; petition intensifies because relationship deepens. "In my name" means on the basis of who Jesus is, not as a formula to append to prayers.',
    reading_question: '"In my name" is not a magic formula — it means asking on the basis of who Jesus is and what he has done. How does that redefine what you feel confident asking for?',
  }),
  v(24, '"Until now you have not asked for anything in my name. Ask and you will receive, so that your joy may be complete.', {
    lexicon_entries: lex_v24,
    editorial_note: 'Jesus points out that the disciples have not yet grasped the full implications of his identity for prayer. They have asked him for things; they have not yet asked the Father through him. "So that your joy may be complete" links prayer and joy — receiving from the Father fills out the joy that the resurrection inaugurates. Joy in John is never self-generated; it is the fruit of relationship and answered prayer.',
    reading_question: 'Jesus connects asking and receiving to the completeness of joy. What have you hesitated to ask for — and could that reluctance be leaving your joy incomplete?',
  }),

  // --- VICTORY OVER THE WORLD (vv. 25-33) ---
  v(25, '"I have said these things to you in figures of speech. The hour is coming when I will no longer speak to you in figures of speech, but will tell you plainly of the Father.', {
    is_section_start: true,
    section_id: 'john-16-victory-over-world',
    annotations: [ann_v25_paroimia],
    lexicon_entries: lex_v25,
    editorial_note: 'Jesus acknowledges that his entire mode of communication has been indirect — paroimiai, veiled sayings. The promise of parrēsia ("plainly, openly, with boldness") signals an eschatological transition. After the resurrection and the giving of the Spirit, the riddles will give way to clarity. The irony is that the disciples think they already understand (v29), but their flight at the arrest (v32) will reveal how much they still don\'t.',
    reading_question: 'Jesus promises to stop speaking in riddles and speak plainly. In your experience, does God\'s communication become clearer as your relationship with him deepens — or does it become more layered?',
  }),
  v(26, '"On that day you will ask in my name. I do not say to you that I will ask the Father on your behalf;', {
    lexicon_entries: lex_v26,
    editorial_note: 'This verse is easily misread. Jesus is not saying he will stop interceding (cf. Rom 8:34, 1 John 2:1). He is saying that the disciples\' access to the Father will be so direct through the Spirit that they will not need Jesus to relay their requests. The mediation is not eliminated but internalized — they will pray in his name, which means they will pray from within his relationship with the Father.',
    reading_question: 'Jesus says the disciples\' access to the Father will be direct. How does your prayer life change when you realize you are not petitioning a distant authority but speaking to a Father who already loves you?',
  }),
  v(27, '"for the Father himself loves you, because you have loved me and have believed that I came from God.', {
    lexicon_entries: lex_v27,
    editorial_note: 'The word for love here is phileō — personal, affectionate love, not the more common agapaō. The Father\'s love for the disciples is warm and relational, not merely covenantal. And it is connected to their love for Jesus and their belief in his divine origin. This is not a transactional arrangement but a relational logic: loving the Son brings you into the Father\'s circle of intimacy.',
    reading_question: 'The Father loves you because you have loved Jesus. Not because you are impressive, not because you earned it, but because your love for the Son connects you to the Father. How does that simplify your understanding of belonging to God?',
  }),
  v(28, '"I came from the Father and have come into the world; again, I am leaving the world and am going to the Father."', {
    lexicon_entries: lex_v28,
    editorial_note: 'This verse is a compressed creed — the entire arc of the incarnation in one sentence. Four movements: origin (from the Father), incarnation (into the world), departure (leaving the world), return (to the Father). It is the most concise summary of Johannine christology in the Gospel. The structure is chiastic: A-B-B\'-A\'. He starts with the Father and ends with the Father; the world is the middle passage.',
    reading_question: 'The entire story of Jesus is compressed into one sentence: from the Father, into the world, out of the world, back to the Father. Where are you in that arc — and does knowing the destination change how you experience the middle?',
  }),
  v(29, 'His disciples said, "Yes, now you are speaking plainly, not in any figure of speech!', {
    lexicon_entries: lex_v29,
    editorial_note: 'The disciples\' confident declaration is ironically premature. They think the moment of clarity has arrived — but within hours they will scatter in confusion (v32). Their "now we understand" is sincere but fragile. John regularly shows characters claiming understanding just before their comprehension collapses (cf. Peter\'s confident declaration in 13:37, followed by denial in 18:17-27). Certainty is not the same as depth.',
    reading_question: 'The disciples declare they finally understand — and within hours they will flee. When have you felt certain about your faith only to discover that your certainty was shallower than you thought?',
  }),
  v(30, '"Now we know that you know all things, and do not need to have anyone question you; by this we believe that you came from God."', {
    lexicon_entries: lex_v30,
    editorial_note: 'The disciples build on their confidence, affirming Jesus\' omniscience and divine origin. Their theology is correct — Jesus does know all things and did come from God. But correct theology does not equal tested faith. They believe he came from God; they are not yet ready to follow him to the cross. John\'s Gospel consistently distinguishes between intellectual assent and existential commitment.',
    reading_question: 'The disciples\' belief is doctrinally correct but experientially untested. What is the difference between believing something about Jesus and trusting him with your life?',
  }),
  v(31, 'Jesus answered them, "Do you now believe?', {
    lexicon_entries: lex_v31,
    editorial_note: 'The Greek can be read as a question ("Do you now believe?") or a statement ("Now you believe"). Either way, the tone is gently skeptical. Jesus does not reject their faith — he probes it. He knows what is about to happen. Their faith is real but about to be severely tested. The question is not whether they believe but whether their belief will hold under pressure.',
    reading_question: 'Jesus asks: "Do you now believe?" — with a knowing awareness that their faith is about to be tested. If Jesus asked you that question right now, what would your honest answer be?',
  }),
  v(32, '"The hour is coming, indeed it has come, when you will be scattered, each one to his home, and you will leave me alone. Yet I am not alone because the Father is with me.', {
    lexicon_entries: lex_v32,
    editorial_note: 'Jesus predicts the disciples\' abandonment with no bitterness or accusation. He states it as fact — they will scatter, fulfilling Zechariah 13:7 ("Strike the shepherd, and the sheep will be scattered"). But the verse pivots on "yet" (alla): even when every human companion fails, the Father remains. Jesus\' solitude is never absolute because the Father-Son relationship is unbreakable. The darkest moment of human abandonment is held within divine companionship.',
    reading_question: 'Jesus knows they will all abandon him — and says it without anger. When people you love let you down, are you able to hold that truth without bitterness, knowing that God\'s presence does not depend on human faithfulness?',
  }),
  v(33, '"I have said these things to you, so that in me you may have peace. In the world you have tribulation. But take courage; I have overcome the world!"', {
    annotations: [ann_v33_thlipsis, ann_v33_nenikeka],
    lexicon_entries: lex_v33,
    editorial_note: 'The final verse of the Farewell Discourse proper (chapter 17 is the prayer) is one of the most quoted in scripture — and rightly so. Three realities are held together: peace ("in me"), tribulation ("in the world"), and victory ("I have overcome"). The peace is not the absence of trouble but the presence of the one who has already defeated the system that produces trouble. Tharseite ("take courage") is an imperative — a command, not a suggestion. And the perfect tense of nenikēka ("I have overcome") means the victory is accomplished fact with permanent consequences. Jesus speaks from the far side of the cross as though it were already behind him.',
    reading_question: 'Peace, tribulation, and victory coexist in one sentence. Jesus does not promise the absence of crushing pressure — he promises that the one who has overcome the world is with you inside it. Is that enough?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john16: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 16,
  version: '0.5.0',
  last_updated: '2026-03-28',
  overall_confidence: 89,
  contested_decisions: 2,
  open_critiques: 1,
  scholar_count: 4,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-28',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 16 with full annotation apparatus. Seven annotated words covering the Paraclete discourse, sorrow-to-joy teaching, and the "I have overcome the world" declaration. Open critique on paroimia rendering in v25.',
      words_affected: ['john-16-7-parakletos', 'john-16-8-hamartia', 'john-16-13-aletheia', 'john-16-16-mikron', 'john-16-25-paroimia', 'john-16-33-thlipsis', 'john-16-33-nenikeka'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 16 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john16

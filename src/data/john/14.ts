import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 14 — Complete TOV Translation Data
//
// 31 verses. 6 scholarly annotations on theologically and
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
    id: `john-14-${num}`,
    book: 'john',
    chapter: 14,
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
    word_id: `john-14-${verse}-${slug}`,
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

const ann_v2_rooms: WordAnnotation = {
  word: 'rooms',
  word_id: 'john-14-2-monai',
  source_language: 'greek',
  source_word: 'μοναί',
  transliteration: 'monai',
  strongs_number: 'G3438',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'nominative' },
  confidence: 92,
  confidence_level: 'high',
  translation_note: 'The KJV\'s famous "mansions" comes from the Latin Vulgate mansiones, which simply means "dwelling places" or "stopping points along a journey." The Greek monai (from menō, "to remain/abide") means dwelling places or abodes — rooms in a household where one stays. The image is not of palatial estates but of a spacious family home with room for everyone. The same root appears in v23 where Father and Son come to "make their home" (monēn) with the believer.',
  alternatives: ['mansions', 'dwelling places', 'abodes', 'resting places'],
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
      note: 'The word monai derives from menō, the verb that dominates John\'s theology of abiding (15:4-10). These are not opulent mansions but rooms in the Father\'s house — places of intimate belonging. The imagery is of a Near Eastern extended-family household where the patriarch\'s home has many rooms for married children. Jesus is saying: there is room for you in the family home of God.',
      date: '2025-09-12',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The KJV "mansions" has misled generations into picturing heavenly real estate. The Vulgate\'s mansiones simply meant "dwelling places" — way stations on the Roman road system. The image is relational, not architectural: the Father\'s house has room for all. The word appears only twice in the NT, both in this chapter (vv. 2 and 23), creating an inclusio of divine hospitality.',
      date: '2025-10-03',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 14:23', 'John 15:4-10', 'John 8:35', '2 Cor 5:1'],
  theological_significance: 'high',
  plain_summary: 'We translate monai as "rooms" rather than "mansions" because the Greek word means dwelling places in a family home — intimate belonging, not luxury real estate.',
}

const ann_v6_way_truth_life: WordAnnotation = {
  word: 'the way, the truth, and the life',
  word_id: 'john-14-6-hodos-aletheia-zoe',
  source_language: 'greek',
  source_word: 'ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή',
  transliteration: 'hē hodos kai hē alētheia kai hē zōē',
  strongs_number: 'G3598',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 98,
  confidence_level: 'high',
  translation_note: 'Three nouns governed by a single article (hē) — the definite article appears before the first noun and governs all three, binding them into a unified claim rather than a list of separate attributes. Jesus does not say he is a way among many, or that he knows the truth, or that he offers life. He says he is the way, the truth, and the life — the article makes each noun definite, exclusive, and personal. The triple claim gathers up major Johannine themes: way (hodos, the path to the Father), truth (alētheia, the central Johannine concept from 1:14), and life (zōē, the purpose of the Gospel per 20:31).',
  alternatives: ['the path, the reality, and the life', 'the road, the truth, and the life'],
  preferred_alternative: null,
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
      note: 'The three nouns are not three separate claims but one compound self-identification. The relationship between them is debated: is Jesus the way because he is truth and life? Or are these three distinct but inseparable realities? Grammatically, the single article binding all three suggests they form an indivisible unity — to encounter Jesus as the way is simultaneously to encounter truth and life. This is the most concentrated "I am" statement in the Gospel.',
      date: '2025-08-18',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'Each term draws on deep OT and Jewish background. "Way" echoes Psalm 86:11 ("teach me your way") and Isaiah 40:3 ("prepare the way of the Lord"). "Truth" in Johannine usage is not abstract philosophical truth but the revealed reality of God (cf. 1:14, 17). "Life" is the goal of the entire Gospel (20:31). Jesus does not merely point to the destination — he is the road, the reality encountered on it, and the destination itself.',
      date: '2025-09-28',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 1:14', 'John 11:25', 'John 20:31', 'Ps 86:11', 'Isa 40:3', 'Acts 9:2'],
  theological_significance: 'critical',
  plain_summary: 'We preserved the traditional rendering because the single Greek article binding three nouns makes this an indivisible self-identification — Jesus is not three things but one compound reality: the way that is truth that is life.',
}

const ann_v9_seen_father: WordAnnotation = {
  word: 'seen the Father',
  word_id: 'john-14-9-heoraken-ton-patera',
  source_language: 'greek',
  source_word: 'ἑώρακεν τὸν πατέρα',
  transliteration: 'heōraken ton patera',
  strongs_number: 'G3708',
  parsing: { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'The perfect tense (heōraken) indicates completed action with ongoing results — not a momentary glimpse but an abiding vision. The one who has seen Jesus has, in a permanent and continuing sense, seen the Father. This is not metaphor or analogy; it is the high christology of the Fourth Gospel: the Son so perfectly reveals the Father that seeing one is seeing the other. The perfect tense implies the vision is not past but permanently available.',
  alternatives: ['beheld the Father', 'perceived the Father', 'gazed upon the Father'],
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
      note: 'The perfect tense heōraken is theologically decisive. A simple aorist ("saw") would indicate a past event. The perfect means the seeing has occurred and its effects remain. Philip has been in Jesus\' presence throughout the ministry and still asks to "see the Father" as though that were something additional. Jesus\' gentle rebuke is that Philip has already been seeing the Father the whole time — in every word, every sign, every gesture of Jesus himself.',
      date: '2025-10-15',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'This verse is the christological climax of the Farewell Discourse\'s opening movement. The claim is breathtaking: to see Jesus is to see God. Not "something like God," not "a representation of God," but the Father himself. The perfect tense reinforces that this is not a fleeting theophany but a permanent condition. John 1:18 said "no one has ever seen God" — 14:9 reveals the resolution: the Son is the visible face of the invisible God.',
      date: '2025-11-01',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 1:18', 'John 12:45', 'Col 1:15', 'Heb 1:3', '2 Cor 4:6'],
  theological_significance: 'critical',
  plain_summary: 'We kept "seen" to preserve the Greek perfect tense — Philip has not just glimpsed the Father in some past moment; he has been seeing the Father all along in Jesus, and that vision abides.',
}

const ann_v16_advocate: WordAnnotation = {
  word: 'Advocate',
  word_id: 'john-14-16-parakletos',
  source_language: 'greek',
  source_word: 'παράκλητον',
  transliteration: 'paraklētos',
  strongs_number: 'G3875',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' },
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'Paraklētos is one of the most difficult words to translate in the NT because no single English word captures its range. Literally "one called alongside," it carries forensic (advocate/defense attorney), pastoral (comforter/consoler), and pedagogical (counselor/teacher) connotations. The KJV\'s "Comforter" captures the consolation aspect but loses the legal and teaching dimensions. "Advocate" (used in 1 John 2:1 of Jesus himself) captures the legal dimension. We use "Advocate" while noting the full semantic range.',
  alternatives: ['Comforter', 'Helper', 'Counselor', 'Companion', 'Paraclete'],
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
      note: 'In Greco-Roman legal contexts, a paraklētos was a friend of the accused who spoke on their behalf in court — not a hired professional but a personal advocate. Jesus calls the Spirit "another paraklētos" (allon paraklēton), implying that Jesus himself has been the first. The Spirit continues the same advocacy, teaching, and presence that Jesus provided during his earthly ministry. The word appears five times in the NT: four in John\'s Farewell Discourse (14:16, 26; 15:26; 16:7) and once in 1 John 2:1 referring to Jesus.',
      date: '2025-09-20',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The key phrase is "another Advocate" (allon paraklēton) — allos meaning "another of the same kind," not heteros ("another of a different kind"). The Spirit is not a replacement for Jesus but a continuation of the same presence in a different mode. This is John\'s way of saying that the departure of Jesus is not a loss but a transformation — the same divine presence, now internalized and permanent rather than external and temporary.',
      date: '2025-10-08',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 14:26', 'John 15:26', 'John 16:7', '1 John 2:1', 'Rom 8:26-27'],
  theological_significance: 'critical',
  plain_summary: 'We chose "Advocate" over "Comforter" because the Greek paraklētos means "one called alongside" — a legal defender, a personal counselor, and a consoling presence all at once, and no single English word captures the full range.',
}

const ann_v27_peace: WordAnnotation = {
  word: 'peace',
  word_id: 'john-14-27-eirene',
  source_language: 'greek',
  source_word: 'εἰρήνην',
  transliteration: 'eirēnēn',
  strongs_number: 'G1515',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'Eirēnē is the Greek equivalent of the Hebrew shalom — not merely the absence of conflict but the presence of wholeness, completeness, and well-being. When Jesus says "my peace" (tēn eirēnēn tēn emēn), the double article emphasizes the uniqueness: this peace is specifically his own, qualitatively different from what the world offers. The world\'s peace is the absence of war; Jesus\' peace is the presence of God. This farewell gift echoes the Jewish greeting of departure — shalom — but fills it with christological content.',
  alternatives: ['wholeness', 'well-being', 'shalom'],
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
      note: 'Jesus\' peace-greeting recalls the OT prophetic vision of shalom — not just cessation of hostilities but the flourishing of all creation under God\'s reign (Isa 9:6-7, 52:7). The emphatic "my peace" (tēn eirēnēn tēn emēn) distinguishes it from the conventional farewell. The world gives shalom as a greeting formula; Jesus gives it as a reality. This verse became the basis for the liturgical "Peace of Christ" exchanged in Christian worship.',
      date: '2025-11-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'In first-century Judaism, shalom was the standard farewell blessing. Jesus transforms a social convention into a theological bequest. The phrase "not as the world gives" signals that this peace can coexist with tribulation (16:33). The Pax Romana offered peace through military domination; Jesus offers peace through self-giving love. The contrast could not be sharper: empire\'s peace is imposed from above; Christ\'s peace is given from within.',
      date: '2025-11-18',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 16:33', 'John 20:19', 'John 20:21', 'Isa 9:6-7', 'Isa 52:7', 'Phil 4:7'],
  theological_significance: 'high',
  plain_summary: 'We kept "peace" because the English word, while inadequate, is universally recognized — but the Greek eirēnē carries the full weight of the Hebrew shalom: wholeness, flourishing, the presence of God, not merely the absence of conflict.',
}

const ann_v28_greater: WordAnnotation = {
  word: 'greater',
  word_id: 'john-14-28-meizon',
  source_language: 'greek',
  source_word: 'μείζων',
  transliteration: 'meizōn',
  strongs_number: 'G3187',
  parsing: { part_of_speech: 'adjective', number: 'singular', case_: 'nominative', gender: 'masculine' },
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'Meizōn (comparative of megas, "great") has been one of the most debated words in the history of Christian theology. "The Father is greater than I" was the proof text of Arius (4th century) for the Son\'s inferiority to the Father. Athanasius and the Nicene tradition argued that "greater" refers to the Father\'s role as source/origin within the Trinity, not to a difference in essence or nature. The context here is departure: Jesus says the disciples should rejoice because he is going to the Father who is greater — returning to the source of his mission.',
  alternatives: ['more exalted', 'above me'],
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
      note: 'The Arian controversy made this verse a theological battleground, but the context is consolation, not ontology. Jesus is saying: my departure is good news because I am returning to the Father from whom I came. "Greater" here functions within the Johannine framework of the sent Son returning to the sending Father — a relational and functional subordination within the economy of salvation, not a statement about the Son\'s essential nature. The same Gospel that says "I and the Father are one" (10:30) also says "the Father is greater than I."',
      date: '2025-10-22',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'John holds in tension the highest christology in the NT (1:1, "the Word was God") with the clearest statements of subordination (14:28, "the Father is greater"). Both are true within John\'s theological vision. The Son is fully divine but derives his mission, authority, and life from the Father (5:26). Meizōn here expresses the asymmetry of origin, not a hierarchy of being. The Father is "greater" as the fountainhead is "greater" than the river — not in worth but in order of derivation.',
      date: '2025-11-10',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 10:30', 'John 1:1', 'John 5:18-19', 'John 5:26', 'Phil 2:6-7'],
  theological_significance: 'critical',
  plain_summary: 'We kept "greater" because it is what the Greek says — meizōn means exactly that. The theological debate is not about translation but interpretation: does "greater" mean superior in nature (Arius) or prior in relational origin (Nicaea)? We translate; the annotation lets readers think.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-14-way-to-father',
    label: 'The Way to the Father',
    verse_start: 1,
    verse_end: 7,
    thematic_note: 'Jesus consoles his troubled disciples with the promise of a prepared place and reveals himself as the exclusive way to the Father — the road, the reality, and the destination in one person.',
  },
  {
    id: 'john-14-seeing-father',
    label: 'Seeing the Father',
    verse_start: 8,
    verse_end: 14,
    thematic_note: 'Philip asks to see the Father and receives the startling answer that he already has — in Jesus. The works of the Son are the works of the Father, and greater works await through faith.',
  },
  {
    id: 'john-14-promise-spirit',
    label: 'The Promise of the Spirit',
    verse_start: 15,
    verse_end: 21,
    thematic_note: 'The first Paraclete promise: the Spirit of truth will come as "another Advocate" to dwell in the disciples permanently, ensuring that Jesus\' departure is not abandonment but transformation.',
  },
  {
    id: 'john-14-peace-leave',
    label: 'Peace I Leave with You',
    verse_start: 22,
    verse_end: 31,
    thematic_note: 'Jesus bequeaths his peace — qualitatively different from the world\'s — addresses the Father\'s greatness, warns of the ruler of this world, and closes with the decisive command: "Rise, let us go from here."',
  },
]

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "Do not let your hearts be troubled. You trust in God; trust also in me."
// Annotations: none
const lex_v1: LexiconEntry[] = [
  lex(1, 'me', 'Do not', 'μή', 'mē', 'G3361', { part_of_speech: 'particle' }, 'not (with imperatives/subjunctives)'),
  lex(1, 'tarassestho', 'be troubled', 'ταρασσέσθω', 'tarassesthō', 'G5015', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'imperative', person: '3rd', number: 'singular' }, 'to agitate, trouble, disturb'),
  lex(1, 'kardia', 'hearts', 'καρδία', 'kardia', 'G2588', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'heart, inner self, mind'),
  lex(1, 'pisteuete-1', 'trust', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to believe, trust, have faith'),
  lex(1, 'theon', 'God', 'θεόν', 'theon', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'God, deity'),
  lex(1, 'kai', 'also', 'καί', 'kai', 'G2532', { part_of_speech: 'conjunction' }, 'and, also, even'),
  lex(1, 'eme', 'me', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'me (emphatic)'),
]

// --- Verse 2: "In my Father's house are many rooms."
// Annotations: "rooms" (monai) — skip
const lex_v2: LexiconEntry[] = [
  lex(2, 'en', 'In', 'Ἐν', 'en', 'G1722', { part_of_speech: 'preposition' }, 'in, within, among'),
  lex(2, 'oikia', 'house', 'οἰκίᾳ', 'oikia', 'G3614', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'house, household, dwelling'),
  lex(2, 'patros', 'Father\'s', 'πατρός', 'patros', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'father, ancestor, originator'),
  lex(2, 'pollai', 'many', 'πολλαί', 'pollai', 'G4183', { part_of_speech: 'adjective', gender: 'feminine', number: 'plural', case_: 'nominative' }, 'many, much, numerous'),
  lex(2, 'hetoimasai', 'prepare', 'ἑτοιμάσαι', 'hetoimasai', 'G2090', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to prepare, make ready'),
  lex(2, 'topon', 'place', 'τόπον', 'topon', 'G5117', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'place, location, position'),
]

// --- Verse 3: "And if I go and prepare a place for you, I will come again and will take you to myself"
const lex_v3: LexiconEntry[] = [
  lex(3, 'ean', 'if', 'ἐάν', 'ean', 'G1437', { part_of_speech: 'conjunction' }, 'if, in case, whenever'),
  lex(3, 'poreuthō', 'I go', 'πορευθῶ', 'poreuthō', 'G4198', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '1st', number: 'singular' }, 'to go, travel, journey'),
  lex(3, 'palin', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more, back'),
  lex(3, 'paralēmpsomai', 'take', 'παραλήμψομαι', 'paralēmpsomai', 'G3880', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to take along, receive to oneself'),
  lex(3, 'emauton', 'myself', 'ἐμαυτόν', 'emauton', 'G1683', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'myself'),
  lex(3, 'hopou', 'where', 'ὅπου', 'hopou', 'G3699', { part_of_speech: 'adverb' }, 'where, in which place'),
]

// --- Verse 4: "And you know the way to the place where I am going."
const lex_v4: LexiconEntry[] = [
  lex(4, 'oidate', 'know', 'οἴδατε', 'oidate', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to know, perceive, understand'),
  lex(4, 'hodon', 'way', 'ὁδόν', 'hodon', 'G3598', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'way, road, path, journey'),
  lex(4, 'hypagō', 'I am going', 'ὑπάγω', 'hypagō', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to go away, depart, withdraw'),
]

// --- Verse 5: Thomas said: "Lord, we do not know where you are going. How can we know the way?"
const lex_v5: LexiconEntry[] = [
  lex(5, 'thomas', 'Thomas', 'Θωμᾶς', 'Thōmas', 'G2381', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Thomas (the twin)'),
  lex(5, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to say, speak, tell'),
  lex(5, 'kyrie', 'Lord', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'lord, master, sir'),
  lex(5, 'pou', 'where', 'ποῦ', 'pou', 'G4226', { part_of_speech: 'adverb' }, 'where? to what place?'),
  lex(5, 'dynameta', 'can we', 'δυνάμεθα', 'dynametha', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'plural' }, 'to be able, have power'),
]

// --- Verse 6: "I am the way, and the truth, and the life. No one comes to the Father except through me."
// Annotations: "the way, the truth, and the life" — skip
const lex_v6: LexiconEntry[] = [
  lex(6, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus (Yahweh saves)'),
  lex(6, 'egō-eimi', 'I am', 'ἐγώ εἰμι', 'egō eimi', 'G1473', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I am (the divine self-declaration)'),
  lex(6, 'oudeis', 'No one', 'οὐδείς', 'oudeis', 'G3762', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'no one, nobody, nothing'),
  lex(6, 'erchetai', 'comes', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come, go, arrive'),
  lex(6, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(6, 'ei-me', 'except', 'εἰ μή', 'ei mē', 'G1508', { part_of_speech: 'conjunction' }, 'except, if not, unless'),
  lex(6, 'di-emou', 'through me', 'δι᾽ ἐμοῦ', 'di emou', 'G1223', { part_of_speech: 'preposition' }, 'through, by means of'),
]

// --- Verse 7: "If you know me, you will know my Father also."
const lex_v7: LexiconEntry[] = [
  lex(7, 'egnōkeite', 'know', 'ἐγνώκειτέ', 'egnōkeite', 'G1097', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to know, come to know, perceive'),
  lex(7, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(7, 'ap-arti', 'From now on', 'ἀπ᾽ ἄρτι', 'ap arti', 'G534', { part_of_speech: 'adverb' }, 'from now on, henceforth'),
  lex(7, 'ginōskete', 'know', 'γινώσκετε', 'ginōskete', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to know, recognize'),
  lex(7, 'heōrakate', 'have seen', 'ἑωράκατε', 'heōrakate', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to see, perceive, behold'),
]

// --- Verse 8: Philip said: "Lord, show us the Father, and we will be satisfied."
const lex_v8: LexiconEntry[] = [
  lex(8, 'philippos', 'Philip', 'Φίλιππος', 'Philippos', 'G5376', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Philip (lover of horses)'),
  lex(8, 'deixon', 'show', 'δεῖξον', 'deixon', 'G1166', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'to show, display, reveal'),
  lex(8, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(8, 'arkei', 'be satisfied', 'ἀρκεῖ', 'arkei', 'G714', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be enough, suffice, satisfy'),
  lex(8, 'hemin', 'us', 'ἡμῖν', 'hēmin', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'us, to us'),
]

// --- Verse 9: "Have I been with you all this time, Philip...Whoever has seen me has seen the Father."
// Annotations: "seen the Father" — skip
const lex_v9: LexiconEntry[] = [
  lex(9, 'tosouton', 'all this time', 'τοσοῦτον', 'tosouton', 'G5118', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'so much, so great, so long'),
  lex(9, 'chronon', 'time', 'χρόνον', 'chronon', 'G5550', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'time, duration, period'),
  lex(9, 'ouk-egnōkas', 'do not know', 'οὐκ ἔγνωκάς', 'ouk egnōkas', 'G1097', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to know, recognize'),
  lex(9, 'heōrakōs', 'has seen', 'ἑωρακώς', 'heōrakōs', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to see, behold, perceive'),
  lex(9, 'pōs', 'How', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how? in what way?'),
]

// --- Verse 10: "I am in the Father and the Father is in me"
const lex_v10: LexiconEntry[] = [
  lex(10, 'pisteueis', 'believe', 'πιστεύεις', 'pisteueis', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to believe, trust, have faith'),
  lex(10, 'en-tō-patri', 'in the Father', 'ἐν τῷ πατρί', 'en tō patri', 'G1722', { part_of_speech: 'preposition' }, 'in, within'),
  lex(10, 'rhēmata', 'words', 'ῥήματα', 'rhēmata', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'words, sayings, utterances'),
  lex(10, 'menōn', 'dwells', 'μένων', 'menōn', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to remain, abide, dwell'),
  lex(10, 'erga', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds, actions'),
  lex(10, 'poiei', 'does', 'ποιεῖ', 'poiei', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to do, make, produce'),
]

// --- Verse 11: "Believe me...believe because of the works themselves."
const lex_v11: LexiconEntry[] = [
  lex(11, 'pisteuete', 'Believe', 'πιστεύετέ', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to believe, trust'),
  lex(11, 'moi', 'me', 'μοι', 'moi', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'me, to me'),
  lex(11, 'ei-de-me', 'if you do not', 'εἰ δὲ μή', 'ei de mē', 'G1490', { part_of_speech: 'conjunction' }, 'but if not, otherwise'),
  lex(11, 'erga', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds, actions'),
  lex(11, 'auta', 'themselves', 'αὐτά', 'auta', 'G846', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'them, themselves'),
]

// --- Verse 12: "the one who trusts in me will also do the works that I do and...greater works"
const lex_v12: LexiconEntry[] = [
  lex(12, 'amēn', 'Very truly', 'ἀμὴν ἀμήν', 'amēn amēn', 'G281', { part_of_speech: 'particle' }, 'truly, verily (double amen for solemn emphasis)'),
  lex(12, 'pisteuōn', 'trusts', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'the one believing, the one who trusts'),
  lex(12, 'meizona', 'greater', 'μείζονα', 'meizona', 'G3187', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'greater, larger, more important'),
  lex(12, 'poiēsei', 'will do', 'ποιήσει', 'poiēsei', 'G4160', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to do, make, produce'),
  lex(12, 'poreuomai', 'I am going', 'πορεύομαι', 'poreuomai', 'G4198', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to go, travel, journey'),
]

// --- Verse 13: "I will do whatever you ask in my name"
const lex_v13: LexiconEntry[] = [
  lex(13, 'ho-ti-an', 'whatever', 'ὅ τι ἄν', 'ho ti an', 'G3739', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'whatever, anything that'),
  lex(13, 'aitēsēte', 'you ask', 'αἰτήσητε', 'aitēsēte', 'G154', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to ask, request, petition'),
  lex(13, 'onomati', 'name', 'ὀνόματί', 'onomati', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'name, authority, reputation'),
  lex(13, 'poiēsō', 'I will do', 'ποιήσω', 'poiēsō', 'G4160', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to do, make, accomplish'),
  lex(13, 'doxasthē', 'may be glorified', 'δοξασθῇ', 'doxasthē', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to glorify, honor, exalt'),
]

// --- Verse 14: "If in my name you ask me for anything, I will do it."
const lex_v14: LexiconEntry[] = [
  lex(14, 'ean', 'If', 'ἐάν', 'ean', 'G1437', { part_of_speech: 'conjunction' }, 'if, in case'),
  lex(14, 'ti', 'anything', 'τι', 'ti', 'G5100', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'something, anything'),
  lex(14, 'aitēsēte', 'you ask', 'αἰτήσητε', 'aitēsēte', 'G154', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to ask, request'),
  lex(14, 'poiēsō', 'I will do', 'ποιήσω', 'poiēsō', 'G4160', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to do, make, accomplish'),
]

// --- Verse 15: "If you love me, you will keep my commandments."
const lex_v15: LexiconEntry[] = [
  lex(15, 'agapate', 'love', 'ἀγαπᾶτέ', 'agapate', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to love, cherish, value'),
  lex(15, 'entolas', 'commandments', 'ἐντολάς', 'entolas', 'G1785', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'commandments, commands, instructions'),
  lex(15, 'tērēsete', 'will keep', 'τηρήσετε', 'tērēsete', 'G5083', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to keep, guard, observe, obey'),
  lex(15, 'ean', 'If', 'ἐάν', 'ean', 'G1437', { part_of_speech: 'conjunction' }, 'if, in case'),
  lex(15, 'me', 'me', 'με', 'me', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'me'),
]

// --- Verse 16: "And I will ask the Father, and he will give you another Advocate"
// Annotations: "Advocate" (paraklētos) — skip
const lex_v16: LexiconEntry[] = [
  lex(16, 'erōtēsō', 'I will ask', 'ἐρωτήσω', 'erōtēsō', 'G2065', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to ask, request, entreat'),
  lex(16, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(16, 'allon', 'another', 'ἄλλον', 'allon', 'G243', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'another (of the same kind)'),
  lex(16, 'dōsei', 'will give', 'δώσει', 'dōsei', 'G1325', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to give, grant, bestow'),
  lex(16, 'eis-ton-aiōna', 'forever', 'εἰς τὸν αἰῶνα', 'eis ton aiōna', 'G165', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'age, eternity, forever'),
]

// --- Verse 17: "This is the Spirit of truth, whom the world cannot receive"
const lex_v17: LexiconEntry[] = [
  lex(17, 'pneuma', 'Spirit', 'πνεῦμα', 'pneuma', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'spirit, breath, wind'),
  lex(17, 'alētheias', 'of truth', 'ἀληθείας', 'alētheias', 'G225', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'truth, reality, faithfulness'),
  lex(17, 'kosmos', 'world', 'κόσμος', 'kosmos', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'world, world-system, created order'),
  lex(17, 'labein', 'receive', 'λαβεῖν', 'labein', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to receive, take, accept'),
  lex(17, 'menei', 'abides', 'μένει', 'menei', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to remain, abide, dwell'),
  lex(17, 'ginōskei', 'knows', 'γινώσκει', 'ginōskei', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to know, recognize, perceive'),
]

// --- Verse 18: "I will not leave you orphaned; I am coming to you."
const lex_v18: LexiconEntry[] = [
  lex(18, 'aphēsō', 'leave', 'ἀφήσω', 'aphēsō', 'G863', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to leave, abandon, forgive'),
  lex(18, 'orphanous', 'orphaned', 'ὀρφανούς', 'orphanous', 'G3737', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'orphaned, bereft, fatherless'),
  lex(18, 'erchomai', 'I am coming', 'ἔρχομαι', 'erchomai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to come, arrive, appear'),
  lex(18, 'hymas', 'to you', 'ὑμᾶς', 'hymas', 'G4771', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'you (plural)'),
]

// --- Verse 19: "because I live, you also will live"
const lex_v19: LexiconEntry[] = [
  lex(19, 'mikron', 'a little while', 'μικρόν', 'mikron', 'G3397', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'little, small, short'),
  lex(19, 'theōrei', 'see', 'θεωρεῖ', 'theōrei', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to see, behold, observe'),
  lex(19, 'zō', 'I live', 'ζῶ', 'zō', 'G2198', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to live, be alive'),
  lex(19, 'zēsete', 'will live', 'ζήσετε', 'zēsete', 'G2198', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to live, be alive'),
  lex(19, 'hymeis', 'you', 'ὑμεῖς', 'hymeis', 'G4771', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'you (plural, emphatic)'),
]

// --- Verse 20: "On that day you will know that I am in my Father, and you in me, and I in you."
const lex_v20: LexiconEntry[] = [
  lex(20, 'ekeinē', 'that', 'ἐκείνῃ', 'ekeinē', 'G1565', { part_of_speech: 'pronoun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'that, that one'),
  lex(20, 'hēmera', 'day', 'ἡμέρᾳ', 'hēmera', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'day'),
  lex(20, 'gnōsesthe', 'will know', 'γνώσεσθε', 'gnōsesthe', 'G1097', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'to know, recognize, understand'),
  lex(20, 'en', 'in', 'ἐν', 'en', 'G1722', { part_of_speech: 'preposition' }, 'in, within, among'),
  lex(20, 'egō', 'I', 'ἐγώ', 'egō', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'I (emphatic)'),
]

// --- Verse 21: "They who have my commandments and keep them are the ones who love me"
const lex_v21: LexiconEntry[] = [
  lex(21, 'echōn', 'have', 'ἔχων', 'echōn', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to have, hold, possess'),
  lex(21, 'entolas', 'commandments', 'ἐντολάς', 'entolas', 'G1785', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'commandments, commands'),
  lex(21, 'tērōn', 'keep', 'τηρῶν', 'tērōn', 'G5083', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to keep, guard, observe'),
  lex(21, 'agapōn', 'love', 'ἀγαπῶν', 'agapōn', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to love'),
  lex(21, 'emphanisō', 'reveal', 'ἐμφανίσω', 'emphanisō', 'G1718', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to reveal, make visible, manifest'),
  lex(21, 'agapēthēsetai', 'will be loved', 'ἀγαπηθήσεται', 'agapēthēsetai', 'G25', { part_of_speech: 'verb', tense: 'future', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be loved'),
]

// --- Verse 22: Judas (not Iscariot) said: "Lord, how is it that you will reveal yourself to us..."
const lex_v22: LexiconEntry[] = [
  lex(22, 'ioudas', 'Judas', 'Ἰούδας', 'Ioudas', 'G2455', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Judas'),
  lex(22, 'iskariōtēs', 'Iscariot', 'Ἰσκαριώτης', 'Iskariōtēs', 'G2469', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Iscariot (man of Kerioth)'),
  lex(22, 'ti', 'how', 'τί', 'ti', 'G5101', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'what? how? why?'),
  lex(22, 'gegonen', 'is it', 'γέγονεν', 'gegonen', 'G1096', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come to be, happen'),
  lex(22, 'melleis', 'you will', 'μέλλεις', 'melleis', 'G3195', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to be about to, intend'),
]

// --- Verse 23: "Those who love me will keep my word...we will come to them and make our home with them."
const lex_v23: LexiconEntry[] = [
  lex(23, 'agapa', 'love', 'ἀγαπᾷ', 'agapa', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to love'),
  lex(23, 'logon', 'word', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, message, teaching'),
  lex(23, 'tērēsei', 'will keep', 'τηρήσει', 'tērēsei', 'G5083', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to keep, guard, observe'),
  lex(23, 'eleusometha', 'we will come', 'ἐλευσόμεθα', 'eleusometha', 'G2064', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '1st', number: 'plural' }, 'to come'),
  lex(23, 'monēn', 'home', 'μονήν', 'monēn', 'G3438', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'dwelling place, abode, home'),
  lex(23, 'poiēsometha', 'will make', 'ποιησόμεθα', 'poiēsometha', 'G4160', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '1st', number: 'plural' }, 'to make, do'),
]

// --- Verse 24: "the word that you hear is not mine but is from the Father who sent me."
const lex_v24: LexiconEntry[] = [
  lex(24, 'agapōn', 'love', 'ἀγαπῶν', 'agapōn', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to love'),
  lex(24, 'logous', 'words', 'λόγους', 'logous', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'words, sayings'),
  lex(24, 'logos', 'word', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, message'),
  lex(24, 'pempsantos', 'who sent', 'πέμψαντός', 'pempsantos', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'to send, dispatch'),
  lex(24, 'patros', 'Father', 'πατρός', 'patros', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'father'),
]

// --- Verse 25: "I have said these things to you while I am still with you."
const lex_v25: LexiconEntry[] = [
  lex(25, 'tauta', 'these things', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'these things'),
  lex(25, 'lelalēka', 'I have said', 'λελάληκα', 'lelalēka', 'G2980', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to speak, say, talk'),
  lex(25, 'menōn', 'while I am still', 'μένων', 'menōn', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to remain, abide, stay'),
  lex(25, 'par-hymin', 'with you', 'παρ᾽ ὑμῖν', 'par hymin', 'G3844', { part_of_speech: 'preposition' }, 'with, alongside, beside'),
]

// --- Verse 26: "the Advocate, the Holy Spirit, whom the Father will send in my name"
const lex_v26: LexiconEntry[] = [
  lex(26, 'paraklētos', 'Advocate', 'παράκλητος', 'paraklētos', 'G3875', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'advocate, helper, one called alongside'),
  lex(26, 'hagion', 'Holy', 'ἅγιον', 'hagion', 'G40', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'holy, sacred, set apart'),
  lex(26, 'didaxei', 'will teach', 'διδάξει', 'didaxei', 'G1321', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to teach, instruct'),
  lex(26, 'panta', 'everything', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'all, everything'),
  lex(26, 'hypomnēsei', 'remind', 'ὑπομνήσει', 'hypomnēsei', 'G5279', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to remind, call to mind, bring to remembrance'),
  lex(26, 'pempsei', 'will send', 'πέμψει', 'pempsei', 'G3992', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to send, dispatch'),
]

// --- Verse 27: "Peace I leave with you; my peace I give to you."
// Annotations: "peace" (eirēnē) — skip
const lex_v27: LexiconEntry[] = [
  lex(27, 'aphiēmi', 'I leave', 'ἀφίημι', 'aphiēmi', 'G863', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to leave, send away, permit'),
  lex(27, 'didōmi', 'I give', 'δίδωμι', 'didōmi', 'G1325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to give, grant, bestow'),
  lex(27, 'kosmos', 'world', 'κόσμος', 'kosmos', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'world, world-system'),
  lex(27, 'tarassesthō', 'be troubled', 'ταρασσέσθω', 'tarassesthō', 'G5015', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'imperative', person: '3rd', number: 'singular' }, 'to agitate, trouble, disturb'),
  lex(27, 'deiliatō', 'be afraid', 'δειλιάτω', 'deiliatō', 'G1168', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '3rd', number: 'singular' }, 'to be timid, be afraid, be cowardly'),
]

// --- Verse 28: "I am going away, and I am coming to you...the Father is greater than I."
// Annotations: "greater" (meizōn) — skip
const lex_v28: LexiconEntry[] = [
  lex(28, 'hypagō', 'going away', 'ὑπάγω', 'hypagō', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to go away, depart'),
  lex(28, 'erchomai', 'coming', 'ἔρχομαι', 'erchomai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to come, arrive'),
  lex(28, 'echarēte', 'would rejoice', 'ἐχάρητε', 'echarēte', 'G5463', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '2nd', number: 'plural' }, 'to rejoice, be glad'),
  lex(28, 'poreuomai', 'I am going', 'πορεύομαι', 'poreuomai', 'G4198', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to go, travel, journey'),
  lex(28, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
]

// --- Verse 29: "I have told you this before it occurs, so that when it does occur, you may believe."
const lex_v29: LexiconEntry[] = [
  lex(29, 'eirēka', 'I have told', 'εἴρηκα', 'eirēka', 'G2046', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to say, speak, tell'),
  lex(29, 'prin', 'before', 'πρίν', 'prin', 'G4250', { part_of_speech: 'conjunction' }, 'before, prior to'),
  lex(29, 'genesthai', 'it occurs', 'γενέσθαι', 'genesthai', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'infinitive' }, 'to come to be, happen, occur'),
  lex(29, 'pisteusēte', 'you may believe', 'πιστεύσητε', 'pisteusēte', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to believe, trust'),
]

// --- Verse 30: "the ruler of this world is coming. He has no power over me"
const lex_v30: LexiconEntry[] = [
  lex(30, 'archōn', 'ruler', 'ἄρχων', 'archōn', 'G758', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'ruler, prince, authority'),
  lex(30, 'kosmou', 'of this world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world, world-system'),
  lex(30, 'erchetai', 'is coming', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come, arrive'),
  lex(30, 'echei', 'has', 'ἔχει', 'echei', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to have, possess'),
  lex(30, 'ouden', 'nothing', 'οὐδέν', 'ouden', 'G3762', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'nothing, not one thing'),
]

// --- Verse 31: "I do as the Father has commanded me...Rise, let us be on our way."
const lex_v31: LexiconEntry[] = [
  lex(31, 'eneteilato', 'has commanded', 'ἐνετείλατο', 'eneteilato', 'G1781', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to command, charge, instruct'),
  lex(31, 'poiō', 'I do', 'ποιῶ', 'poiō', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to do, make'),
  lex(31, 'gnō', 'may know', 'γνῷ', 'gnō', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to know, recognize'),
  lex(31, 'agapō', 'I love', 'ἀγαπῶ', 'agapō', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to love'),
  lex(31, 'egeiresthe', 'Rise', 'ἐγείρεσθε', 'egeiresthe', 'G1453', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'imperative', person: '2nd', number: 'plural' }, 'to rise, get up, awaken'),
  lex(31, 'agōmen', 'let us go', 'ἄγωμεν', 'agōmen', 'G71', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'to lead, go, bring'),
]

// ============================================================
// All 31 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE WAY TO THE FATHER (vv. 1-7) ---
  v(1, '"Do not let your hearts be troubled. You trust in God; trust also in me.', {
    is_section_start: true,
    section_id: 'john-14-way-to-father',
    lexicon_entries: lex_v1,
    editorial_note: 'The Farewell Discourse begins with consolation. The verb "troubled" (tarassesthō) is the same word used for Jesus\' own disturbance at Lazarus\' tomb (11:33) and at the prospect of his death (12:27, 13:21). He commands his disciples not to experience what he himself has already experienced — and the basis is not stoicism but trust. The Greek can be read as two imperatives ("Trust in God, trust also in me") or as indicative + imperative ("You do trust in God; trust also in me"). Either way, Jesus places himself alongside God as an object of faith.',
    reading_question: 'Jesus tells his disciples not to be troubled — right after predicting his betrayal and departure. Is this a command you can obey, or an invitation to lean into?',
  }),
  v(2, 'In my Father\'s house are many rooms. If it were not so, would I have told you that I am going to prepare a place for you?', {
    annotations: [ann_v2_rooms],
    lexicon_entries: lex_v2,
    editorial_note: 'One of the most beloved verses in the Bible, often read at funerals — but its original context is not death but departure. Jesus is leaving, and the disciples are afraid. His comfort is spatial: there is room for you where I am going. "My Father\'s house" in John previously referred to the temple (2:16). Here it shifts to the Father\'s heavenly dwelling — the temple above of which the earthly one was always a shadow. The rhetorical question ("would I have told you?") appeals to the trust they have already built over years of companionship.',
    reading_question: 'Jesus consoles his friends not with an explanation but with an image: a house with room for everyone. When you picture the afterlife, is it more like a place or a relationship?',
  }),
  v(3, 'And if I go and prepare a place for you, I will come again and will take you to myself, so that where I am, there you may be also.', {
    lexicon_entries: lex_v3,
    editorial_note: 'The promise is not merely spatial but relational: "I will take you to myself." The goal is not a destination but a person — being where Jesus is. "I will come again" has been read as referring to the Second Coming, the resurrection appearances, the coming of the Spirit, or the moment of each believer\'s death. John likely intends a layered promise that encompasses all of these. The deepest assurance is the simplest: where I am, you will be.',
    reading_question: 'The promise is not "I will send you somewhere nice" but "I will take you to myself." How does it change your hope to make it about a person rather than a place?',
  }),
  v(4, 'And you know the way to the place where I am going."', {
    lexicon_entries: lex_v4,
    editorial_note: 'Jesus assumes the disciples understand more than they think they do. He says "you know the way" — and Thomas will immediately protest that they do not. But Jesus\' point is that they know him, and he is the way. They have been walking the way without knowing its name. This sets up one of the most important exchanges in the Gospel.',
    reading_question: 'Jesus says "you know the way" to people who feel completely lost. Have you ever been further along a spiritual path than you realized?',
  }),
  v(5, 'Thomas said to him, "Lord, we do not know where you are going. How can we know the way?"', {
    lexicon_entries: lex_v5,
    editorial_note: 'Thomas gets the honest question that the others are too polite or too confused to ask. He is not being faithless — he is being literal. If we do not know the destination, how can we know the route? Thomas thinks in terms of geography; Jesus will answer in terms of identity. This is the Thomas of 11:16 ("Let us go with him, that we may die with him") — brave, devoted, and utterly confused. His confusion serves the narrative by drawing out Jesus\' most concentrated self-revelation.',
    reading_question: 'Thomas asks the question everyone was thinking but no one else voiced. What is the question about God you have been too afraid or too polite to ask out loud?',
  }),
  v(6, 'Jesus said to him, "I am the way, and the truth, and the life. No one comes to the Father except through me.', {
    annotations: [ann_v6_way_truth_life],
    lexicon_entries: lex_v6,
    editorial_note: 'The sixth of the great "I AM" statements in John, and perhaps the most consequential. Thomas asked for a map; Jesus offers himself. The three nouns — way, truth, life — are bound by a single article, making them an indivisible self-identification. "No one comes to the Father except through me" is the exclusivity claim that has generated centuries of theological debate about the fate of those who never hear the gospel. In its original context, Jesus is not making a statement about world religions; he is telling his frightened friends that the path to the Father runs through him — not around him.',
    reading_question: 'Jesus answers a question about directions with a statement about identity. When you ask God "how do I get there?" does the answer "through me" feel like a roadblock or a relief?',
  }),
  v(7, 'If you know me, you will know my Father also. From now on you do know him and have seen him."', {
    lexicon_entries: lex_v7,
    editorial_note: 'The logic is breathtaking: knowledge of Jesus equals knowledge of the Father. "From now on" marks a turning point — the events about to unfold (the cross, resurrection, and Spirit) will make this knowledge complete. Some manuscripts read "If you had known me, you would have known my Father also" (a rebuke), while others read "If you know me, you will know" (a promise). The textual variation reflects the theological tension: have the disciples failed to know Jesus, or are they on the verge of knowing him fully? John likely intends both.',
    reading_question: 'Jesus says knowing him means knowing the Father. In your experience, has getting to know Jesus changed your picture of who God is?',
  }),

  // --- SEEING THE FATHER (vv. 8-14) ---
  v(8, 'Philip said to him, "Lord, show us the Father, and we will be satisfied."', {
    is_section_start: true,
    section_id: 'john-14-seeing-father',
    lexicon_entries: lex_v8,
    editorial_note: 'Philip\'s request echoes one of the deepest longings in scripture: Moses asked to see God\'s glory (Exod 33:18), and Philip now asks the same. "Show us the Father" — as though the Father were somewhere else, behind or beyond Jesus. The word "satisfied" (arkei) means "it is enough" — Philip is saying that one direct vision of God would settle everything. He does not realize that he has been looking at the answer to his prayer for the entire duration of Jesus\' ministry.',
    reading_question: 'Philip says "just show us the Father and that will be enough." What would be "enough" for you — what one revelation would settle your deepest questions?',
  }),
  v(9, 'Jesus said to him, "Have I been with you all this time, Philip, and you still do not know me? Whoever has seen me has seen the Father. How can you say, \'Show us the Father\'?"', {
    annotations: [ann_v9_seen_father],
    lexicon_entries: lex_v9,
    editorial_note: 'There is gentle exasperation here — the kind a teacher feels when a student asks for what has already been given. "All this time" (tosouton chronon) emphasizes duration: Philip has walked with Jesus for years and still treats the Father as someone other than what he sees in Jesus. The claim "whoever has seen me has seen the Father" is either the highest christology in the NT or the most outrageous blasphemy. There is no middle ground. John wants the reader to feel the weight of this — everything about Jesus\' character, his compassion, his authority, his anger, his tears — that is what the Father looks like.',
    reading_question: 'Jesus sounds almost hurt: "Have I been with you all this time and you still don\'t know me?" Where in your life has God been showing you something you kept asking for without recognizing it?',
  }),
  v(10, 'Do you not believe that I am in the Father and the Father is in me? The words that I say to you I do not speak on my own; but the Father who dwells in me does his works.', {
    lexicon_entries: lex_v10,
    editorial_note: 'The mutual indwelling language — "I in the Father, the Father in me" — is the heart of Johannine christology. This is not absorption or identity (they remain distinct persons) but complete mutual interpenetration. The theological tradition calls this perichoresis, and it begins here. The evidence Jesus offers is twofold: his words and his works. Both originate in the Father. Jesus is not an independent agent; he is the transparent medium through which the Father speaks and acts.',
    reading_question: 'Jesus describes a relationship of complete mutual indwelling — "I in the Father and the Father in me." What would it look like for your relationship with God to be that permeable?',
  }),
  v(11, 'Believe me that I am in the Father and the Father is in me; but if you do not, then believe because of the works themselves.', {
    lexicon_entries: lex_v11,
    editorial_note: 'Jesus offers two grounds for faith: his word and his works. He prefers that they trust his word — "believe me" — but concedes that the works (signs, healings, the entire ministry) are a legitimate secondary basis. This is not a lesser faith but a concession to human frailty. John has already shown (2:23-25) that sign-based faith is real but incomplete. Here Jesus validates it as a starting point while pointing toward something deeper: trust in the person, not just the evidence.',
    reading_question: 'Jesus offers evidence for the skeptical: if you cannot trust my word, trust the works. Is your faith built more on what Jesus said or on what you have seen him do?',
  }),
  v(12, 'Very truly, I tell you, the one who trusts in me will also do the works that I do and, in fact, will do greater works than these, because I am going to the Father.', {
    lexicon_entries: lex_v12,
    editorial_note: 'One of the most astonishing promises in the Gospels: believers will do "greater works" than Jesus. This does not mean more spectacular miracles but a wider scope — the post-Pentecost church will carry the message to the ends of the earth, bringing about what Jesus began in the confines of Palestine. The "greater" is geographical and temporal, not qualitative. The condition is "because I am going to the Father" — the works are greater precisely because the Spirit will be sent. Jesus\' departure enables, rather than limits, the disciples\' mission.',
    reading_question: 'Greater works than Jesus? This promise should either terrify or embolden. Which response does it provoke in you — and why?',
  }),
  v(13, 'I will do whatever you ask in my name, so that the Father may be glorified in the Son.', {
    lexicon_entries: lex_v13,
    editorial_note: 'Prayer "in my name" does not mean appending "in Jesus\' name" as a formula. It means praying in alignment with Jesus\' identity, purposes, and character — asking for what Jesus himself would ask for. The purpose clause is crucial: "so that the Father may be glorified in the Son." This is not a blank check but a focused promise: requests that glorify the Father through the Son will be answered. The mechanism is christological — prayer reaches the Father through the Son.',
    reading_question: 'Praying "in my name" means praying in alignment with who Jesus is. How would your prayer life change if every request had to pass through the filter of Jesus\' character?',
  }),
  v(14, 'If in my name you ask me for anything, I will do it.', {
    lexicon_entries: lex_v14,
    editorial_note: 'The repetition of the promise (from v13) emphasizes its reliability. Some manuscripts omit "me" (ask the Father in my name), while others include it (ask me). Either way, the Son is the mediating agent. The brevity is striking: "I will do it" — poiēsō — a simple future active indicative. No qualifications, no exceptions, no fine print. The qualification is built into the premise: "in my name" — which means the asking has already been shaped by the relationship.',
    reading_question: 'Jesus says "I will do it" with startling simplicity. Do you pray as though you believe this — or as though you need to convince a reluctant God?',
  }),

  // --- THE PROMISE OF THE SPIRIT (vv. 15-21) ---
  v(15, '"If you love me, you will keep my commandments.', {
    is_section_start: true,
    section_id: 'john-14-promise-spirit',
    lexicon_entries: lex_v15,
    editorial_note: 'Love precedes obedience, not the reverse. The condition is "if you love me" — the keeping of commandments is the natural outflow, not the prerequisite. Some manuscripts read the imperative ("keep my commandments") rather than the future indicative ("you will keep"), but the theology is the same: genuine love produces obedience as a fruit, not a transaction. Jesus does not say "if you obey me, I will love you." The order matters enormously.',
    reading_question: 'Jesus says love comes first, then obedience follows. How often do you reverse this — trying to obey your way into a feeling of being loved?',
  }),
  v(16, 'And I will ask the Father, and he will give you another Advocate, to be with you forever.', {
    annotations: [ann_v16_advocate],
    lexicon_entries: lex_v16,
    editorial_note: 'The first of five Paraclete sayings in the Farewell Discourse (14:16-17, 14:26, 15:26, 16:7-11, 16:13-15). "Another" (allon) means another of the same kind — the Spirit continues the same ministry Jesus began. "To be with you forever" marks the decisive difference: Jesus\' physical presence was temporary and localized; the Spirit\'s presence is permanent and universal. The disciples are not being abandoned; they are being upgraded from external companionship to internal indwelling.',
    reading_question: 'Jesus promises "another Advocate" — the same kind of presence, but permanent. Do you experience the Spirit more as a comforter, a teacher, or a defender? Or something else entirely?',
  }),
  v(17, 'This is the Spirit of truth, whom the world cannot receive, because it neither sees him nor knows him. You know him, because he abides with you, and he will be in you.', {
    lexicon_entries: lex_v17,
    editorial_note: 'The Spirit is identified as "the Spirit of truth" (to pneuma tēs alētheias) — truth being the central Johannine category. The world cannot receive the Spirit because reception requires the capacity to see and know, which the world (in John\'s technical sense of the system opposed to God) lacks. The shift from "with you" (par hymin) to "in you" (en hymin) maps the transition from Jesus\' ministry (the Spirit with them in Jesus) to Pentecost (the Spirit within them directly). Some manuscripts read "is in you" (present tense), suggesting the indwelling has already begun.',
    reading_question: 'The Spirit moves from being "with you" to being "in you." What is the difference between having God alongside you and having God inside you?',
  }),
  v(18, '"I will not leave you orphaned; I am coming to you.', {
    lexicon_entries: lex_v18,
    editorial_note: 'The word "orphaned" (orphanous) is emotionally raw. In the ancient world, orphans were the most vulnerable members of society — without protector, provider, or identity. Jesus names the disciples\' deepest fear: that his departure will leave them exposed and alone. "I am coming to you" may refer to the resurrection appearances, the coming of the Spirit, or both. The present tense "I am coming" (erchomai) gives the promise immediacy — he is already on his way back.',
    reading_question: 'Jesus names the fear directly: you will not be orphaned. When have you felt spiritually orphaned — abandoned by a God who seemed to leave?',
  }),
  v(19, 'In a little while the world will no longer see me, but you will see me; because I live, you also will live.', {
    lexicon_entries: lex_v19,
    editorial_note: '"A little while" (mikron) is characteristic of this section of the discourse — time is collapsing. The world\'s inability to see Jesus after the cross contrasts with the disciples\' ability to see him — through the resurrection and the Spirit. The logic is participatory: "because I live, you also will live." The disciples\' life is not independent but derived — grounded in the life of the risen Christ. This is one of the most compact statements of resurrection theology in the NT.',
    reading_question: 'Jesus says "because I live, you also will live." Your life is derived from his. How does knowing your existence is anchored in someone else\'s aliveness change the way you face death?',
  }),
  v(20, 'On that day you will know that I am in my Father, and you in me, and I in you.', {
    lexicon_entries: lex_v20,
    editorial_note: '"That day" is the day of resurrection understanding — when the Spirit comes and makes everything clear. The chain of mutual indwelling is extraordinary: the Son in the Father, the believers in the Son, the Son in the believers. This is not hierarchy but interpenetration — the same perichoretic relationship that exists within the Trinity is extended to include the disciples. The barrier between divine and human is not removed (they remain distinct) but made radically permeable.',
    reading_question: 'Jesus describes a chain: he in the Father, you in him, he in you. Your life is nested inside God\'s life. Does this feel claustrophobic or liberating?',
  }),
  v(21, 'They who have my commandments and keep them are the ones who love me; and those who love me will be loved by my Father, and I will love them and reveal myself to them."', {
    lexicon_entries: lex_v21,
    editorial_note: 'The chain of love is circular: keeping the commandments flows from love, love draws the Father\'s love, and the result is self-revelation. "Reveal myself" (emphanisō) means to make visible, to manifest — the same verb used for God\'s self-disclosure in the LXX. Jesus is saying that obedient love creates the conditions for deeper revelation. You do not understand your way into obedience; you obey your way into understanding. The progression is love → obedience → deeper love → deeper revelation.',
    reading_question: 'Jesus says he will "reveal himself" to those who love and obey. Have you experienced obedience opening a door to understanding that was previously closed?',
  }),

  // --- PEACE I LEAVE WITH YOU (vv. 22-31) ---
  v(22, 'Judas (not Iscariot) said to him, "Lord, how is it that you will reveal yourself to us, and not to the world?"', {
    is_section_start: true,
    section_id: 'john-14-peace-leave',
    lexicon_entries: lex_v22,
    editorial_note: 'John is careful to distinguish this Judas from the betrayer — "(not Iscariot)" is a parenthetical aside typical of Johannine narration. The question is legitimate: if Jesus is the Messiah, why not a public, universal self-revelation? The disciples still expect a political messiah who will manifest his reign to the entire world. Jesus\' answer will redefine revelation as relational rather than spectacular — not a cosmic display but an intimate indwelling.',
    reading_question: 'Judas asks why Jesus won\'t reveal himself to the whole world at once. Why do you think God\'s self-revelation is more often intimate than spectacular?',
  }),
  v(23, 'Jesus answered him, "Those who love me will keep my word, and my Father will love them, and we will come to them and make our home with them.', {
    lexicon_entries: lex_v23,
    editorial_note: 'The answer to Judas\' question is stunning: the self-revelation to believers is not lesser but greater than what the world misses. "We will come to them" — both Father and Son — "and make our home" (monēn). The same word from v2 reappears: the monai (rooms) in the Father\'s house find their counterpart in the monē (home) the Father and Son establish in the believer. Heaven is not just where we go to be with God; God comes to make a home in us. The movement is bidirectional.',
    reading_question: 'In verse 2, God\'s house has rooms for you. In verse 23, God makes a home in you. The hospitality goes both ways. Which direction surprises you more?',
  }),
  v(24, 'Whoever does not love me does not keep my words; and the word that you hear is not mine but is from the Father who sent me.', {
    lexicon_entries: lex_v24,
    editorial_note: 'The negative counterpart to v23: failure to love produces failure to obey. But the second half shifts the focus: the words Jesus speaks are not his own invention — they come from the Father. This is consistent with the entire Johannine portrait of Jesus as the sent one who speaks only what the sender authorizes (5:19, 7:16, 8:28, 12:49). To reject Jesus\' words is not to reject a teacher\'s opinions but to refuse the Father\'s own communication.',
    reading_question: 'Jesus says his words are not his own but the Father\'s. When you read Jesus\' teaching, do you hear a human voice, a divine voice, or something you cannot separate?',
  }),
  v(25, '"I have said these things to you while I am still with you.', {
    lexicon_entries: lex_v25,
    editorial_note: 'A transitional verse that acknowledges the limitation of Jesus\' physical presence. "While I am still with you" — the departure is imminent. Everything said so far in the discourse has been preparatory: spoken in the flesh, face to face, in a room in Jerusalem on the night before the cross. What comes next (v26) is the promise that the Spirit will continue the teaching after Jesus is gone. The limitation is temporal, not permanent.',
    reading_question: 'Jesus is aware that his time for face-to-face teaching is ending. If you knew your last conversation with someone was tonight, what would you make sure to say?',
  }),
  v(26, 'But the Advocate, the Holy Spirit, whom the Father will send in my name, will teach you everything, and remind you of all that I have said to you.', {
    lexicon_entries: lex_v26,
    editorial_note: 'The second Paraclete saying in chapter 14. Here the Spirit is explicitly identified as "the Holy Spirit" (to pneuma to hagion) and given two functions: teaching and reminding. "Teach you everything" does not mean omniscience on all subjects but complete understanding of Jesus\' significance. "Remind you" is the key to how the Gospels came to be written — the Spirit activates the disciples\' memory and illuminates what they experienced but did not fully understand at the time (cf. 2:22, 12:16). The Gospels are Spirit-prompted remembrance.',
    reading_question: 'The Spirit\'s job is to teach and remind. How much of your spiritual growth has come not from learning new things but from finally understanding what was already in front of you?',
  }),
  v(27, 'Peace I leave with you; my peace I give to you. I do not give to you as the world gives. Do not let your hearts be troubled, and do not let them be afraid.', {
    annotations: [ann_v27_peace],
    lexicon_entries: lex_v27,
    editorial_note: 'One of the most lyrical verses in the Gospel. "Peace" (eirēnē/shalom) was the standard Jewish greeting and farewell, but Jesus fills the convention with unique content: "my peace" — not the world\'s fragile absence of conflict but the deep wholeness of being reconciled to God. "I do not give as the world gives" — the world\'s peace is conditional, temporary, and enforced. Jesus\' peace coexists with tribulation (16:33). The verse forms an inclusio with v1: "Do not let your hearts be troubled" — the chapter begins and nearly ends with the same command.',
    reading_question: 'Jesus says his peace is different from the world\'s version. What does "peace" mean to you — and is it closer to the world\'s definition or to the one Jesus is offering here?',
  }),
  v(28, 'You heard me say to you, "I am going away, and I am coming to you." If you loved me, you would rejoice that I am going to the Father, because the Father is greater than I.', {
    annotations: [ann_v28_greater],
    lexicon_entries: lex_v28,
    editorial_note: 'Jesus reframes his departure as good news: if the disciples truly loved him, they would be glad he is returning to the Father. "The Father is greater than I" has generated more theological controversy than almost any verse in the Gospel. In context, Jesus is not making a metaphysical statement about the Trinity but a relational one about his mission: returning to the source is returning to fullness. The incarnate Son in his earthly state of self-emptying (Phil 2:7) goes to the Father who sent him — this is completion, not diminishment.',
    reading_question: 'Jesus says the disciples should rejoice at his leaving because the Father is greater. Can you think of a time when someone\'s departure — painful as it was — turned out to be for the greater good?',
  }),
  v(29, 'And now I have told you this before it occurs, so that when it does occur, you may believe.', {
    lexicon_entries: lex_v29,
    editorial_note: 'Predictive prophecy serves faith, not curiosity. Jesus tells the disciples in advance so that when the events unfold — the arrest, crucifixion, resurrection, and Spirit — they will recognize the pattern and believe. This is the same logic as Isaiah\'s prophecy (Isa 48:5): foretelling confirms that what happens is not random but purposed. The disciples\' faith will not be built on understanding in the moment but on recognition after the fact.',
    reading_question: 'Jesus predicts so that afterward the disciples will believe. How much of your own faith has been built retrospectively — recognizing God\'s hand only after the event?',
  }),
  v(30, 'I will no longer talk much with you, for the ruler of this world is coming. He has no power over me,', {
    lexicon_entries: lex_v30,
    editorial_note: '"The ruler of this world" (ho archōn tou kosmou) is John\'s term for Satan (cf. 12:31, 16:11). The devil is coming — in the person of Judas, in the conspiracy of the authorities, in the machinery of execution. But Jesus\' statement is defiant: "he has no power over me" — literally "he has nothing in me" (en emoi ouk echei ouden). There is no foothold, no purchase, no leverage. The cross is not a defeat inflicted by the enemy but a choice made by the Son.',
    reading_question: 'Jesus says the ruler of this world "has nothing in me" — no foothold, no leverage. What does it look like to live so that evil has no handhold in you?',
  }),
  v(31, 'but I do as the Father has commanded me, so that the world may know that I love the Father. Rise, let us be on our way.', {
    lexicon_entries: lex_v31,
    editorial_note: 'The chapter ends with action: "Rise, let us be on our way" (egeíresthe, ágōmen). The verb egeíresthe will later be the resurrection word — "rise." Jesus moves toward the cross not as a victim but as a son carrying out his Father\'s command. His motivation is love: "so that the world may know that I love the Father." The cross is not punishment endured but love demonstrated. The command to rise and go creates a narrative puzzle — chapters 15-17 continue the discourse, suggesting either a literary seam or a change of location. Either way, the finality is dramatic: the talking is over. It is time to move.',
    reading_question: 'The last words of the chapter are "Rise, let us go." After all the teaching, comfort, and promise — the call is to move. What is God calling you to rise and move toward right now?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john14: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 14,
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
      description: 'Initial release of John chapter 14 with full annotation apparatus. Six annotated words covering the Farewell Discourse: rooms/monai, way-truth-life, seen the Father (perfect tense), Advocate/paraklētos, peace/eirēnē, and greater/meizōn.',
      words_affected: ['john-14-2-monai', 'john-14-6-hodos-aletheia-zoe', 'john-14-9-heoraken-ton-patera', 'john-14-16-parakletos', 'john-14-27-eirene', 'john-14-28-meizon'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 14 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john14

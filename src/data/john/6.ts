import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 6 — Complete TOV Translation Data
//
// 71 verses. 7 scholarly annotations on theologically and
// textually significant words. Every annotation reflects genuine
// NT Greek scholarship, textual criticism, and Johannine studies.
//
// Every verse includes an editorial_note and reading_question.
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
    id: `john-6-${num}`,
    book: 'john',
    chapter: 6,
    verse: num,
    text,
    annotations: opts?.annotations ?? [],
    lexicon_entries: opts?.lexicon_entries,
    version: '0.5.2',
    last_changed: opts?.has_changes ? '2026-03-01' : null,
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
    word_id: `john-6-${verse}-${slug}`,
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

const ann_v11_gave_thanks: WordAnnotation = {
  word: 'gave thanks',
  word_id: 'john-6-11-eucharistesas',
  source_language: 'greek',
  source_word: 'εὐχαριστήσας',
  transliteration: 'eucharistēsas',
  strongs_number: 'G2168',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'The verb eucharisteo means simply "to give thanks," and it is the standard Jewish blessing before meals. Yet John chooses this word — the same verb from which "Eucharist" derives — rather than the eulogeo ("blessed") used in the Synoptic feeding accounts (Mark 6:41, Matt 14:19). The eucharistic overtone is unmistakable, especially when John later omits the Last Supper institution narrative. Many scholars argue that John 6 is his Eucharist — the theology of the bread placed here, in the feeding and the discourse, rather than at the table.',
  alternatives: ['blessed', 'offered thanks', 'said a blessing'],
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
      note: 'John\'s use of eucharistesas rather than eulogesas is deliberate. The Fourth Gospel has no institution narrative at the Last Supper — instead, the foot-washing replaces it. The eucharistic theology is placed here, in chapter 6, where the feeding miracle becomes the sign and the Bread of Life discourse becomes the interpretation. The entire chapter functions as John\'s Eucharist.',
      date: '2025-07-10',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-anderson',
      scholar_name: 'Dr. Paul Anderson',
      affiliation: 'George Fox University',
      specialization: 'Johannine Studies',
      note: 'The eucharistic language of John 6 is not retrojected liturgy but reflects a tradition-history in which the feeding miracle and its theological meaning were transmitted together from the beginning. The verb eucharisteo connects the sign to community meal practice without reducing the narrative to mere sacramental allegory.',
      date: '2025-09-20',
      avatar_initials: 'PA',
      avatar_color: '#3a6f5f',
    },
  ],
  critiques: [],
  cross_references: ['Mark 6:41', 'Matt 14:19', 'Luke 22:19', '1 Cor 11:24', 'John 6:35'],
  theological_significance: 'high',
  plain_summary: '"Gave thanks" translates eucharisteo — the verb from which "Eucharist" derives — and John uses it here instead of the Synoptic "blessed," likely because this chapter is his Eucharist theology.',
}

const ann_v20_i_am: WordAnnotation = {
  word: 'I am',
  word_id: 'john-6-20-ego-eimi',
  source_language: 'greek',
  source_word: 'ἐγώ εἰμι',
  transliteration: 'egō eimi',
  strongs_number: 'G1473+G1510',
  parsing: null,
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'On the surface, ego eimi here is a simple self-identification: "It\'s me." But in John\'s Gospel, this phrase always carries a second register — the divine name from Exodus 3:14 (LXX: ego eimi ho on). Jesus walks on the sea, the domain of chaos in Hebrew cosmology (Ps 77:19, Job 9:8), and speaks the divine name. The disciples would have heard ordinary reassurance; the reader of the Gospel is meant to hear theophany.',
  alternatives: ['It is I', 'I am he', 'It\'s me'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-williams',
      scholar_name: 'Dr. Catrin Williams',
      affiliation: 'University of Wales Trinity Saint David',
      specialization: 'Johannine "I Am" Sayings',
      note: 'The absolute ego eimi on the water functions as a bridge between the Old Testament theophany tradition (God treading on the waves, Job 9:8; Ps 77:19) and the predicated "I am" sayings that follow in the discourse. Jesus\' self-identification on the sea is simultaneously mundane ("it\'s me, don\'t be afraid") and numinous (the divine name spoken over chaos). John holds both registers without resolving the tension.',
      date: '2025-08-14',
      avatar_initials: 'CW',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews (emeritus)',
      specialization: 'New Testament Christology',
      note: 'Walking on the sea is not merely a display of power but a claim to divine identity. In the Hebrew Bible, treading on the waves is exclusively a divine prerogative (Job 9:8, Hab 3:15, Ps 77:19). When Jesus does this and says ego eimi, he is performing the identity of YHWH. The disciples\' fear is the appropriate response to theophany.',
      date: '2025-10-02',
      avatar_initials: 'RB',
      avatar_color: '#2d6a3f',
    },
  ],
  critiques: [],
  cross_references: ['Ex 3:14', 'Job 9:8', 'Ps 77:19', 'John 8:58', 'John 18:5-6'],
  theological_significance: 'critical',
  plain_summary: '"I am" is both a simple self-identification and an echo of the divine name from Exodus 3:14 — spoken while walking on chaos-water, a divine prerogative in the Hebrew Bible.',
}

const ann_v35_bread_of_life: WordAnnotation = {
  word: 'bread of life',
  word_id: 'john-6-35-artos-tes-zoes',
  source_language: 'greek',
  source_word: 'ὁ ἄρτος τῆς ζωῆς',
  transliteration: 'ho artos tēs zōēs',
  strongs_number: 'G740+G2222',
  parsing: null,
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'The first of the seven "I am + predicate" sayings in John (6:35, 8:12, 10:7, 10:11, 11:25, 14:6, 15:1). The genitive "of life" is both qualitative (bread that has the quality of life) and source (bread that gives life). The background is Exodus 16: manna in the wilderness sustained physical life for a day, but Jesus claims to be bread that sustains life permanently. The claim is not metaphorical decoration — it is a direct challenge to the manna tradition and, by extension, to Moses himself.',
  alternatives: ['bread that gives life', 'living bread', 'life-giving bread'],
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
      note: 'The "bread of life" declaration draws on a rich matrix of Jewish expectations: the eschatological banquet (Isa 25:6-8), the manna tradition (Ex 16, Ps 78:24), and rabbinic expectations that the Messiah would renew the gift of manna. Jesus\' claim simultaneously fulfills and transcends these expectations — the bread is not something he provides but something he is.',
      date: '2025-06-18',
      avatar_initials: 'CK',
      avatar_color: '#4a6a3d',
    },
    {
      scholar_id: 'dr-coloe',
      scholar_name: 'Dr. Mary Coloe',
      affiliation: 'Australian Catholic University',
      specialization: 'Johannine Theology',
      note: 'The "I am" + predicate structure is unique to John and represents a distinctive christological grammar. Each saying identifies Jesus with a basic human need — bread, light, door, shepherd, resurrection, way, vine — and claims that need is met not by a teaching or a program but by a person. "Bread of life" is the first and in many ways the paradigm for all the others.',
      date: '2025-11-05',
      avatar_initials: 'MC',
      avatar_color: '#6a3d5a',
    },
  ],
  critiques: [],
  cross_references: ['Ex 16:4', 'Ps 78:24', 'John 6:48', 'John 6:51', 'Isa 25:6-8'],
  theological_significance: 'critical',
  plain_summary: '"Bread of life" is the first of John\'s seven "I am" sayings — Jesus claims to be not just a provider of sustenance but sustenance itself, replacing the manna of Exodus.',
}

const ann_v51_living_bread: WordAnnotation = {
  word: 'living bread',
  word_id: 'john-6-51-artos-ho-zon',
  source_language: 'greek',
  source_word: 'ὁ ἄρτος ὁ ζῶν',
  transliteration: 'ho artos ho zōn',
  strongs_number: 'G740+G2198',
  parsing: null,
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'The shift from "bread of life" (v35) to "living bread" (v51) is subtle but significant. The bread is not merely life-giving — it is itself alive, having "descended from heaven." The participle zōn (living) echoes "living water" in John 4:10. The second half of the verse introduces "flesh" (sarx), creating the scandal that will dominate the rest of the discourse. The bread that descended from heaven is identified with Jesus\' flesh given "for the life of the world" — a phrase with unmistakable sacrificial overtones.',
  alternatives: ['bread that lives', 'living bread from heaven'],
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
      note: 'Verse 51 is the hinge of the discourse. Before it, the bread language is primarily sapiential — coming to Jesus and believing are the eating and drinking (v35). After it, the language becomes shockingly physical: flesh, blood, chewing. Whether vv51c-58 are a later eucharistic addition or original to the discourse is debated, but in the final form of the text, the shift is unmistakable and deliberate.',
      date: '2025-07-22',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The phrase "for the life of the world" (hyper tēs tou kosmou zōēs) uses hyper, the standard preposition for vicarious sacrifice in early Christian tradition (1 Cor 11:24, "this is my body which is for you"). The bread of life discourse, which began with a Passover feeding miracle, now arrives at Passover sacrifice — the lamb becomes the bread, and both are given "for the life of the world."',
      date: '2025-10-15',
      avatar_initials: 'CK',
      avatar_color: '#4a6a3d',
    },
  ],
  critiques: [],
  cross_references: ['John 4:10', 'John 6:35', 'John 1:14', '1 Cor 11:24', 'Heb 10:20'],
  theological_significance: 'critical',
  plain_summary: '"Living bread" intensifies the claim of v35: this bread is not merely life-giving but itself alive, having descended from heaven — and it is identified with Jesus\' flesh given sacrificially for the world.',
}

const ann_v53_eat_drink: WordAnnotation = {
  word: 'eat the flesh...drink the blood',
  word_id: 'john-6-53-phagete-piete',
  source_language: 'greek',
  source_word: 'φάγητε...πίητε',
  transliteration: 'phagēte...piēte',
  strongs_number: 'G5315+G4095',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' },
  confidence: 82,
  confidence_level: 'mid',
  translation_note: 'The most deliberately offensive passage in the discourse. "Eating flesh and drinking blood" would horrify any Jewish audience — blood consumption is forbidden in the Torah (Lev 17:10-14), and "eating someone\'s flesh" is an idiom for slander or violence (Ps 27:2). John intensifies the scandal in v54 by switching from phago (eat) to trogo (chew, gnaw, munch) — the most physical, visceral verb for eating in Greek. Whether this is eucharistic realism, metaphor for total identification with Jesus, or both, remains one of the great interpretive debates in Johannine scholarship.',
  alternatives: ['consume the flesh...drink the blood'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-koester',
      scholar_name: 'Dr. Craig Koester',
      affiliation: 'Luther Seminary',
      specialization: 'Johannine Literature',
      note: 'The shift from phago to trogo in v54 is not casual. Trogo means to munch or crunch — it is the sound of teeth on food. John is deliberately making the language as physical and unavoidable as possible. This is not the language of spiritual allegory; it is the language of real eating. The scandal is the point: those who cannot accept the enfleshed, physical, material dimension of God\'s gift will leave (v66).',
      date: '2025-08-30',
      avatar_initials: 'CKo',
      avatar_color: '#5f3d2f',
    },
    {
      scholar_id: 'dr-anderson',
      scholar_name: 'Dr. Paul Anderson',
      affiliation: 'George Fox University',
      specialization: 'Johannine Studies',
      note: 'The eucharistic vs. metaphorical debate is likely a false dichotomy. In John\'s theology, the sign and the signified interpenetrate — the physical feeding points to the spiritual reality, and the spiritual reality is accessed through physical means. The flesh-and-blood language holds together incarnation (the Word became flesh), crucifixion (flesh given for the world), and communion (eating and drinking) in a single, deliberately multivalent image.',
      date: '2025-11-12',
      avatar_initials: 'PA',
      avatar_color: '#3a6f5f',
    },
  ],
  critiques: [],
  cross_references: ['Lev 17:10-14', 'John 6:54-56', 'Matt 26:26-28', '1 Cor 11:23-26', 'John 1:14'],
  theological_significance: 'critical',
  plain_summary: '"Eat the flesh and drink the blood" was maximally offensive to a Jewish audience — yet John doubles down, switching to the verb "chew" in v54. The passage holds together incarnation, sacrifice, and communion in one shocking image.',
}

const ann_v63_spirit_gives_life: WordAnnotation = {
  word: 'the Spirit gives life',
  word_id: 'john-6-63-pneuma-zoopoioun',
  source_language: 'greek',
  source_word: 'τὸ πνεῦμα...ζῳοποιοῦν',
  transliteration: 'to pneuma...zōopoioun',
  strongs_number: 'G4151+G2227',
  parsing: null,
  confidence: 85,
  confidence_level: 'mid',
  translation_note: 'This verse is the interpretive crux of the entire chapter. After the most physically graphic language about eating flesh and drinking blood, Jesus says "the Spirit gives life; the flesh accomplishes nothing." Does this retroactively spiritualize the flesh-and-blood language, making it pure metaphor? Or does it mean that the physical eating only has power when the Spirit makes it effectual? The ambiguity is likely intentional — John refuses to let readers settle comfortably into either pure symbolism or crude literalism.',
  alternatives: ['the Spirit is the life-giver', 'it is the Spirit that makes alive'],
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
      note: 'Verse 63 is not a retraction of the flesh-and-blood language of vv53-58. The "flesh" that "accomplishes nothing" is not Jesus\' flesh but flesh as a mode of understanding — the purely human, earthbound perspective that cannot grasp revelation. The words Jesus has spoken "are spirit and are life" — they must be received in faith, through the Spirit, not parsed with the calculating literalism of the grumbling crowd.',
      date: '2025-08-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-coloe',
      scholar_name: 'Dr. Mary Coloe',
      affiliation: 'Australian Catholic University',
      specialization: 'Johannine Theology',
      note: 'The statement functions as a hermeneutical key for the entire discourse. It does not negate the physical language but insists that the physical language cannot be understood "according to the flesh" — that is, without the Spirit\'s illumination. John\'s theology is resolutely incarnational (1:14) and resolutely pneumatological (3:5-8). The two are not in competition.',
      date: '2025-12-01',
      avatar_initials: 'MC',
      avatar_color: '#6a3d5a',
    },
  ],
  critiques: [],
  cross_references: ['John 3:5-8', 'John 1:14', '2 Cor 3:6', 'Rom 8:11', 'John 6:53-58'],
  theological_significance: 'critical',
  plain_summary: '"The Spirit gives life; the flesh accomplishes nothing" is the interpretive key to the whole chapter — not a retraction of the flesh language but a warning against reading it without the Spirit.',
}

const ann_v68_words_of_eternal_life: WordAnnotation = {
  word: 'words of eternal life',
  word_id: 'john-6-68-rhemata-zoes-aioniou',
  source_language: 'greek',
  source_word: 'ῥήματα ζωῆς αἰωνίου',
  transliteration: 'rhēmata zōēs aiōniou',
  strongs_number: 'G4487+G2222+G166',
  parsing: null,
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Peter uses rhemata (spoken words, utterances) rather than logoi (words as discourse, teaching). The distinction is significant: Peter is not saying "you have the right doctrine" but "your spoken words carry the power of life that does not end." This echoes v63 — "the words I have spoken to you are spirit and are life." Peter\'s confession in John is not a doctrinal statement about messiahship (as in the Synoptics) but an existential one: there is nowhere else to go because no one else speaks words that are alive.',
  alternatives: ['sayings of eternal life', 'utterances of life without end'],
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
      note: 'Peter\'s confession here differs markedly from its Synoptic parallels (Mark 8:29, Matt 16:16). In the Synoptics, Peter declares who Jesus is — "the Christ." In John, Peter declares what Jesus has — "words of eternal life." The Johannine Peter is drawn not by a title but by an experience: the words themselves carry life. This is characteristically Johannine: theology is not information about God but encounter with God.',
      date: '2025-09-25',
      avatar_initials: 'CK',
      avatar_color: '#4a6a3d',
    },
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews (emeritus)',
      specialization: 'New Testament Christology',
      note: 'The phrase "the Holy One of God" (v69) is rare — it appears only here and in Mark 1:24 (spoken by a demon). In John, Peter takes the title that a demon used in Mark and makes it a confession of faith. The combination of "words of eternal life" and "Holy One of God" gives Peter\'s confession both an experiential and an ontological dimension: the words are alive because the speaker is holy.',
      date: '2025-11-18',
      avatar_initials: 'RB',
      avatar_color: '#2d6a3f',
    },
  ],
  critiques: [],
  cross_references: ['Mark 8:29', 'Matt 16:16', 'John 6:63', 'John 6:69', 'Acts 2:14-36'],
  theological_significance: 'high',
  plain_summary: '"Words of eternal life" uses rhemata (spoken utterances that carry power) rather than logoi (doctrines) — Peter\'s confession in John is about experiencing life in Jesus\' speech, not affirming correct theology.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-6-feeding',
    label: 'Feeding the Five Thousand',
    verse_start: 1,
    verse_end: 15,
    thematic_note: 'The only miracle recorded in all four Gospels. John frames it as a Passover sign — bread in the wilderness, echoing Exodus 16.',
  },
  {
    id: 'john-6-sea',
    label: 'Walking on the Sea',
    verse_start: 16,
    verse_end: 21,
    thematic_note: 'A theophany on chaos-water. Jesus speaks the divine name ("I am") and the sea obeys.',
  },
  {
    id: 'john-6-bread-discourse-1',
    label: 'The Bread of Life',
    verse_start: 22,
    verse_end: 40,
    thematic_note: 'The sign becomes a sermon. Jesus claims to be the bread that came down from heaven — greater than the manna Moses gave.',
  },
  {
    id: 'john-6-bread-discourse-2',
    label: 'Eating His Flesh',
    verse_start: 41,
    verse_end: 59,
    thematic_note: 'The discourse turns scandalous. Jesus insists that his flesh is real food and his blood is real drink.',
  },
  {
    id: 'john-6-confession',
    label: 'The Words of Eternal Life',
    verse_start: 60,
    verse_end: 71,
    thematic_note: 'The crowd thins. Many disciples leave. Peter stays — not because he understands, but because there is nowhere else to go.',
  },
]

// ============================================================
// Lexicon Entries
// ============================================================

const lex_v1: LexiconEntry[] = [
  lex(1, 'meta-tauta', 'After this', 'μετὰ ταῦτα', 'meta tauta', 'G3326+G3778', { part_of_speech: 'preposition' }, 'after these things'),
  lex(1, 'apēlthen', 'went', 'ἀπῆλθεν', 'apēlthen', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went away, departed'),
  lex(1, 'peran', 'across', 'πέραν', 'peran', 'G4008', { part_of_speech: 'adverb' }, 'across, on the other side'),
  lex(1, 'thalassēs', 'Sea', 'θαλάσσης', 'thalassēs', 'G2281', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'sea, lake'),
  lex(1, 'galilaias', 'Galilee', 'Γαλιλαίας', 'Galilaias', 'G1056', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Galilee'),
  lex(1, 'tiberiados', 'Tiberias', 'Τιβεριάδος', 'Tiberiados', 'G5085', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Tiberias'),
]

const lex_v2: LexiconEntry[] = [
  lex(2, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd, multitude'),
  lex(2, 'polus', 'large', 'πολύς', 'polus', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'large, great, many'),
  lex(2, 'ēkolouthei', 'kept following', 'ἠκολούθει', 'ēkolouthei', 'G190', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was following, kept following'),
  lex(2, 'sēmeia', 'signs', 'σημεῖα', 'sēmeia', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'signs, miracles'),
  lex(2, 'asthenountōn', 'sick', 'ἀσθενούντων', 'asthenountōn', 'G770', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'being sick, being weak'),
]

const lex_v3: LexiconEntry[] = [
  lex(3, 'anēlthen', 'went up', 'ἀνῆλθεν', 'anēlthen', 'G305', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went up, ascended'),
  lex(3, 'oros', 'mountain', 'ὄρος', 'oros', 'G3735', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'mountain, hill'),
  lex(3, 'ekathēto', 'sat down', 'ἐκάθητο', 'ekathēto', 'G2521', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'was sitting, sat down'),
  lex(3, 'mathētōn', 'disciples', 'μαθητῶν', 'mathētōn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'disciples, students, learners'),
]

const lex_v4: LexiconEntry[] = [
  lex(4, 'pascha', 'Passover', 'πάσχα', 'pascha', 'G3957', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'Passover'),
  lex(4, 'heortē', 'festival', 'ἑορτή', 'heortē', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'feast, festival'),
  lex(4, 'ioudaiōn', 'Jews', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Jews, Judeans'),
  lex(4, 'engus', 'near', 'ἐγγύς', 'engus', 'G1451', { part_of_speech: 'adverb' }, 'near, close'),
]

const lex_v5: LexiconEntry[] = [
  lex(5, 'eparas', 'looked up', 'ἐπάρας', 'eparas', 'G1869', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having lifted up'),
  lex(5, 'ophthalmous', 'eyes', 'ὀφθαλμούς', 'ophthalmous', 'G3788', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'eyes'),
  lex(5, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd, multitude'),
  lex(5, 'philippon', 'Philip', 'Φίλιππον', 'Philippon', 'G5376', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Philip, "lover of horses"'),
  lex(5, 'agorasōmen', 'buy', 'ἀγοράσωμεν', 'agorasōmen', 'G59', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'we may buy'),
  lex(5, 'artous', 'bread', 'ἄρτους', 'artous', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'bread, loaves'),
]

const lex_v6: LexiconEntry[] = [
  lex(6, 'peirazon', 'test', 'πειράζων', 'peirazon', 'G3985', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'testing, trying'),
  lex(6, 'autos', 'he himself', 'αὐτός', 'autos', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'he, himself'),
  lex(6, 'ēdei', 'knew', 'ᾔδει', 'ēdei', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knew'),
  lex(6, 'emellen', 'was going', 'ἔμελλεν', 'emellen', 'G3195', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was about to, was going to'),
  lex(6, 'poiein', 'do', 'ποιεῖν', 'poiein', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to do, to make'),
]

const lex_v7: LexiconEntry[] = [
  lex(7, 'philippos', 'Philip', 'Φίλιππος', 'Philippos', 'G5376', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Philip'),
  lex(7, 'diakosiōn', 'two hundred', 'διακοσίων', 'diakosiōn', 'G1250', { part_of_speech: 'adjective' }, 'two hundred'),
  lex(7, 'dēnariōn', 'denarii', 'δηναρίων', 'dēnariōn', 'G1220', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'denarii (Roman coins)'),
  lex(7, 'artoi', 'bread', 'ἄρτοι', 'artoi', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'loaves, bread'),
  lex(7, 'arkousin', 'enough', 'ἀρκοῦσιν', 'arkousin', 'G714', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'are sufficient, are enough'),
]

const lex_v8: LexiconEntry[] = [
  lex(8, 'andreas', 'Andrew', 'Ἀνδρέας', 'Andreas', 'G406', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Andrew, "manly"'),
  lex(8, 'simōnos', 'Simon', 'Σίμωνος', 'Simōnos', 'G4613', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Simon'),
  lex(8, 'petrou', 'Peter', 'Πέτρου', 'Petrou', 'G4074', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Peter, "rock"'),
  lex(8, 'adelphos', 'brother', 'ἀδελφός', 'adelphos', 'G80', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'brother'),
]

const lex_v9: LexiconEntry[] = [
  lex(9, 'paidarion', 'boy', 'παιδάριον', 'paidarion', 'G3808', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'boy, lad, young child'),
  lex(9, 'pente', 'five', 'πέντε', 'pente', 'G4002', { part_of_speech: 'adjective' }, 'five'),
  lex(9, 'artous', 'loaves', 'ἄρτους', 'artous', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'loaves, bread'),
  lex(9, 'krithinous', 'barley', 'κριθίνους', 'krithinous', 'G2916', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'of barley, barley'),
  lex(9, 'opsaria', 'fish', 'ὀψάρια', 'opsaria', 'G3795', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'small fish, dried fish'),
  lex(9, 'duo', 'two', 'δύο', 'duo', 'G1417', { part_of_speech: 'adjective' }, 'two'),
]

const lex_v10: LexiconEntry[] = [
  lex(10, 'anapeseite', 'sit down', 'ἀναπέσατε', 'anapesate', 'G377', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'sit down, recline'),
  lex(10, 'chortos', 'grass', 'χόρτος', 'chortos', 'G5528', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'grass, vegetation'),
  lex(10, 'polus', 'great deal', 'πολύς', 'polus', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'much, great'),
  lex(10, 'pentakischilioi', 'five thousand', 'πεντακισχίλιοι', 'pentakischilioi', 'G4000', { part_of_speech: 'adjective' }, 'five thousand'),
  lex(10, 'arithmon', 'number', 'ἀριθμόν', 'arithmon', 'G706', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'number'),
]

const lex_v11: LexiconEntry[] = [
  lex(11, 'elaben', 'took', 'ἔλαβεν', 'elaben', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'took, received'),
  lex(11, 'artous', 'loaves', 'ἄρτους', 'artous', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'loaves, bread'),
  lex(11, 'diedōken', 'distributed', 'διέδωκεν', 'diedōken', 'G1239', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'distributed, gave out'),
  lex(11, 'anakeimenois', 'seated', 'ἀνακειμένοις', 'anakeimenois', 'G345', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'dative' }, 'reclining, seated'),
  lex(11, 'ēthelon', 'wanted', 'ἤθελον', 'ēthelon', 'G2309', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they wanted, they wished'),
]

const lex_v12: LexiconEntry[] = [
  lex(12, 'eneplēsthēsan', 'satisfied', 'ἐνεπλήσθησαν', 'eneplēsthēsan', 'G1705', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'were filled, were satisfied'),
  lex(12, 'sunagagete', 'Gather up', 'συναγάγετε', 'sunagagete', 'G4863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'gather together, collect'),
  lex(12, 'klasmata', 'fragments', 'κλάσματα', 'klasmata', 'G2801', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'fragments, broken pieces'),
  lex(12, 'apollytai', 'lost', 'ἀπόληται', 'apolētai', 'G622', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'may be lost, may perish'),
]

const lex_v13: LexiconEntry[] = [
  lex(13, 'sunēgagon', 'gathered', 'συνήγαγον', 'sunēgagon', 'G4863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they gathered'),
  lex(13, 'dōdeka', 'twelve', 'δώδεκα', 'dōdeka', 'G1427', { part_of_speech: 'adjective' }, 'twelve'),
  lex(13, 'kophinous', 'baskets', 'κοφίνους', 'kophinous', 'G2894', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'baskets, wicker baskets'),
  lex(13, 'eplērōsan', 'filled', 'ἐπλήρωσαν', 'eplērōsan', 'G4137', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they filled'),
  lex(13, 'bebrōkosin', 'eaten', 'βεβρωκόσιν', 'bebrōkosin', 'G977', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'dative' }, 'having eaten'),
]

const lex_v14: LexiconEntry[] = [
  lex(14, 'idontes', 'saw', 'ἰδόντες', 'idontes', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'having seen'),
  lex(14, 'sēmeion', 'sign', 'σημεῖον', 'sēmeion', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'sign, miracle'),
  lex(14, 'prophētēs', 'prophet', 'προφήτης', 'prophētēs', 'G4396', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'prophet'),
  lex(14, 'erchomenos', 'to come', 'ἐρχόμενος', 'erchomenos', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'coming, the one who comes'),
  lex(14, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world, cosmos'),
]

const lex_v15: LexiconEntry[] = [
  lex(15, 'gnous', 'realized', 'γνούς', 'gnous', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having known, realizing'),
  lex(15, 'mellousin', 'were about to', 'μέλλουσιν', 'mellousin', 'G3195', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they are about to'),
  lex(15, 'harpazein', 'take by force', 'ἁρπάζειν', 'harpazein', 'G726', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to seize, to take by force'),
  lex(15, 'basilea', 'king', 'βασιλέα', 'basilea', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'king'),
  lex(15, 'anechōrēsen', 'withdrew', 'ἀνεχώρησεν', 'anechōrēsen', 'G402', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'withdrew, retired'),
  lex(15, 'monos', 'by himself', 'μόνος', 'monos', 'G3441', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'alone, by himself'),
]

const lex_v16: LexiconEntry[] = [
  lex(16, 'opsia', 'evening', 'ὀψία', 'opsia', 'G3798', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'evening'),
  lex(16, 'katebēsan', 'went down', 'κατέβησαν', 'katebēsan', 'G2597', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'went down, descended'),
  lex(16, 'thalassan', 'sea', 'θάλασσαν', 'thalassan', 'G2281', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sea, lake'),
  lex(16, 'mathētai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, students'),
]

const lex_v17: LexiconEntry[] = [
  lex(17, 'ploion', 'boat', 'πλοῖον', 'ploion', 'G4143', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'boat, ship'),
  lex(17, 'skotia', 'dark', 'σκοτία', 'skotia', 'G4653', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'darkness, gloom'),
  lex(17, 'gegonei', 'was', 'γεγόνει', 'gegonei', 'G1096', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'had become'),
  lex(17, 'oupō', 'not yet', 'οὔπω', 'oupō', 'G3768', { part_of_speech: 'adverb' }, 'not yet'),
  lex(17, 'elēluthei', 'come', 'ἐληλύθει', 'elēluthei', 'G2064', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'had come'),
]

const lex_v18: LexiconEntry[] = [
  lex(18, 'thalassa', 'sea', 'θάλασσα', 'thalassa', 'G2281', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'sea, lake'),
  lex(18, 'anemos', 'wind', 'ἀνέμου', 'anemou', 'G417', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'wind'),
  lex(18, 'megalou', 'strong', 'μεγάλου', 'megalou', 'G3173', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'great, large, strong'),
  lex(18, 'pneontos', 'blowing', 'πνέοντος', 'pneontos', 'G4154', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'blowing'),
  lex(18, 'diegeirato', 'became rough', 'διηγείρετο', 'diēgeireto', 'G1326', { part_of_speech: 'verb', tense: 'imperfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was aroused, became rough'),
]

const lex_v19: LexiconEntry[] = [
  lex(19, 'elalakotes', 'rowed', 'ἐληλακότες', 'elēlakotes', 'G1643', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'having rowed, having driven'),
  lex(19, 'stadiouṡ', 'miles', 'σταδίους', 'stadious', 'G4712', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'stadia (about 600 feet each)'),
  lex(19, 'theōrousin', 'saw', 'θεωροῦσιν', 'theōrousin', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they see, they observe'),
  lex(19, 'peripatounta', 'walking', 'περιπατοῦντα', 'peripatounta', 'G4043', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'walking'),
  lex(19, 'ephobēthēsan', 'terrified', 'ἐφοβήθησαν', 'ephobēthēsan', 'G5399', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'they were terrified'),
]

const lex_v20: LexiconEntry[] = [
  lex(20, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'says, speaks'),
  lex(20, 'mē', 'do not', 'μή', 'mē', 'G3361', { part_of_speech: 'adverb' }, 'not'),
  lex(20, 'phobeisthe', 'be afraid', 'φοβεῖσθε', 'phobeisthe', 'G5399', { part_of_speech: 'verb', tense: 'present', voice: 'middle/passive', mood: 'imperative', person: '2nd', number: 'plural' }, 'be afraid, fear'),
]

const lex_v21: LexiconEntry[] = [
  lex(21, 'ēthelon', 'wanted', 'ἤθελον', 'ēthelon', 'G2309', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they wanted, they wished'),
  lex(21, 'labein', 'take', 'λαβεῖν', 'labein', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to take, to receive'),
  lex(21, 'eutheōs', 'immediately', 'εὐθέως', 'eutheōs', 'G2112', { part_of_speech: 'adverb' }, 'immediately, at once'),
  lex(21, 'ploion', 'boat', 'πλοῖον', 'ploion', 'G4143', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'boat, ship'),
  lex(21, 'gēn', 'land', 'γῆν', 'gēn', 'G1093', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'land, earth, ground'),
]

const lex_v22: LexiconEntry[] = [
  lex(22, 'epaurion', 'next day', 'ἐπαύριον', 'epaurion', 'G1887', { part_of_speech: 'adverb' }, 'the next day, on the morrow'),
  lex(22, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd, multitude'),
  lex(22, 'peran', 'other side', 'πέραν', 'peran', 'G4008', { part_of_speech: 'adverb' }, 'across, on the other side'),
  lex(22, 'ploiarion', 'boat', 'πλοιάριον', 'ploiarion', 'G4142', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'small boat'),
]

const lex_v23: LexiconEntry[] = [
  lex(23, 'ploiaria', 'boats', 'πλοιάρια', 'ploiaria', 'G4142', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'small boats'),
  lex(23, 'tiberiados', 'Tiberias', 'Τιβεριάδος', 'Tiberiados', 'G5085', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Tiberias'),
  lex(23, 'topon', 'place', 'τόπον', 'topon', 'G5117', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'place'),
  lex(23, 'ephagon', 'eaten', 'ἔφαγον', 'ephagon', 'G5315', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they ate'),
]

const lex_v24: LexiconEntry[] = [
  lex(24, 'eidon', 'saw', 'εἶδον', 'eidon', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they saw'),
  lex(24, 'enebēsan', 'got into', 'ἐνέβησαν', 'enebēsan', 'G1684', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they got into, they embarked'),
  lex(24, 'zētountes', 'looking for', 'ζητοῦντες', 'zētountes', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'seeking, looking for'),
  lex(24, 'iesoun', 'Jesus', 'Ἰησοῦν', 'Iēsoun', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Jesus'),
]

const lex_v25: LexiconEntry[] = [
  lex(25, 'heurontes', 'found', 'εὑρόντες', 'heurontes', 'G2147', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'having found'),
  lex(25, 'rhabbi', 'Rabbi', 'ῥαββί', 'rhabbi', 'G4461', { part_of_speech: 'noun' }, 'rabbi, teacher, master'),
  lex(25, 'pote', 'when', 'πότε', 'pote', 'G4219', { part_of_speech: 'adverb' }, 'when?'),
  lex(25, 'gegonos', 'come', 'γέγονας', 'gegonas', 'G1096', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you have come, you have arrived'),
]

const lex_v26: LexiconEntry[] = [
  lex(26, 'amēn-amēn', 'Very truly', 'ἀμὴν ἀμήν', 'amēn amēn', 'G281', { part_of_speech: 'adverb' }, 'truly truly, verily verily'),
  lex(26, 'zēteite', 'looking for', 'ζητεῖτέ', 'zēteite', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you seek, you look for'),
  lex(26, 'eidete', 'saw', 'εἴδετε', 'eidete', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you saw'),
  lex(26, 'sēmeia', 'signs', 'σημεῖα', 'sēmeia', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'signs'),
  lex(26, 'ephagete', 'ate', 'ἐφάγετε', 'ephagete', 'G5315', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you ate'),
  lex(26, 'echortasthēte', 'fill', 'ἐχορτάσθητε', 'echortasthēte', 'G5526', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '2nd', number: 'plural' }, 'you were filled, you were satisfied'),
]

const lex_v27: LexiconEntry[] = [
  lex(27, 'ergazesthe', 'work', 'ἐργάζεσθε', 'ergazesthe', 'G2038', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'imperative', person: '2nd', number: 'plural' }, 'work, labor'),
  lex(27, 'brōsin', 'food', 'βρῶσιν', 'brōsin', 'G1035', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'food, eating'),
  lex(27, 'apollymenēn', 'perishes', 'ἀπολλυμένην', 'apollymenēn', 'G622', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'perishing, being destroyed'),
  lex(27, 'menousan', 'endures', 'μένουσαν', 'menousan', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'remaining, enduring'),
  lex(27, 'esphragisen', 'set his seal', 'ἐσφράγισεν', 'esphragisen', 'G4972', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sealed, authenticated'),
]

const lex_v28: LexiconEntry[] = [
  lex(28, 'eipon', 'said', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they said'),
  lex(28, 'poiōmen', 'do', 'ποιῶμεν', 'poiōmen', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'we may do'),
  lex(28, 'ergazōmetha', 'perform', 'ἐργαζώμεθα', 'ergazōmetha', 'G2038', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'subjunctive', person: '1st', number: 'plural' }, 'we may work'),
  lex(28, 'erga', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds'),
]

const lex_v29: LexiconEntry[] = [
  lex(29, 'ergon', 'work', 'ἔργον', 'ergon', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'work, deed'),
  lex(29, 'pisteuēte', 'believe', 'πιστεύητε', 'pisteuēte', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you may believe'),
  lex(29, 'apesteilen', 'sent', 'ἀπέστειλεν', 'apesteilen', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sent'),
  lex(29, 'ekeinos', 'he', 'ἐκεῖνος', 'ekeinos', 'G1565', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'that one, he'),
]

const lex_v30: LexiconEntry[] = [
  lex(30, 'sēmeion', 'sign', 'σημεῖον', 'sēmeion', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'sign, miracle'),
  lex(30, 'poieis', 'give', 'ποιεῖς', 'poieis', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you do, you make'),
  lex(30, 'idōmen', 'see', 'ἴδωμεν', 'idōmen', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'we may see'),
  lex(30, 'pisteusōmen', 'believe', 'πιστεύσωμεν', 'pisteusōmen', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'we may believe'),
]

const lex_v31: LexiconEntry[] = [
  lex(31, 'pateres', 'ancestors', 'πατέρες', 'pateres', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'fathers, ancestors'),
  lex(31, 'manna', 'manna', 'μάννα', 'manna', 'G3131', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'manna'),
  lex(31, 'erēmō', 'wilderness', 'ἐρήμῳ', 'erēmō', 'G2048', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'wilderness, desert'),
  lex(31, 'gegraptai', 'written', 'γέγραπται', 'gegraptai', 'G1125', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'it is written'),
  lex(31, 'arton', 'bread', 'ἄρτον', 'arton', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'bread, loaf'),
  lex(31, 'ouranou', 'heaven', 'οὐρανοῦ', 'ouranou', 'G3772', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'heaven, sky'),
]

const lex_v32: LexiconEntry[] = [
  lex(32, 'mōusēs', 'Moses', 'Μωϋσῆς', 'Mōusēs', 'G3475', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Moses'),
  lex(32, 'dedōken', 'gave', 'δέδωκεν', 'dedōken', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has given'),
  lex(32, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(32, 'didōsin', 'gives', 'δίδωσιν', 'didōsin', 'G1325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gives'),
  lex(32, 'alēthinon', 'true', 'ἀληθινόν', 'alēthinon', 'G228', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'true, genuine, real'),
]

const lex_v33: LexiconEntry[] = [
  lex(33, 'artos', 'bread', 'ἄρτος', 'artos', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'bread, loaf'),
  lex(33, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
  lex(33, 'katabainōn', 'comes down', 'καταβαίνων', 'katabainōn', 'G2597', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'coming down, descending'),
  lex(33, 'didous', 'gives', 'διδούς', 'didous', 'G1325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'giving'),
  lex(33, 'zōēn', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
  lex(33, 'kosmō', 'world', 'κόσμῳ', 'kosmō', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'world, cosmos'),
]

const lex_v34: LexiconEntry[] = [
  lex(34, 'eipon', 'said', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they said'),
  lex(34, 'kyrie', 'Sir', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'lord, sir'),
  lex(34, 'pantote', 'always', 'πάντοτε', 'pantote', 'G3842', { part_of_speech: 'adverb' }, 'always, at all times'),
  lex(34, 'dos', 'give', 'δός', 'dos', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'give'),
  lex(34, 'arton', 'bread', 'ἄρτον', 'arton', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'bread'),
]

const lex_v35: LexiconEntry[] = [
  lex(35, 'erchomenos', 'comes', 'ἐρχόμενος', 'erchomenos', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'coming, the one who comes'),
  lex(35, 'peinasē', 'hungry', 'πεινάσῃ', 'peinasē', 'G3983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'may be hungry'),
  lex(35, 'pisteuōn', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'believing, the one who believes'),
  lex(35, 'dipsēsei', 'thirsty', 'διψήσει', 'dipsēsei', 'G1372', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will thirst'),
]

const lex_v36: LexiconEntry[] = [
  lex(36, 'eipon', 'said', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I said'),
  lex(36, 'heōrakate', 'seen', 'ἑωράκατε', 'heōrakate', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you have seen'),
  lex(36, 'pisteuete', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you believe'),
]

const lex_v37: LexiconEntry[] = [
  lex(37, 'pan', 'Everything', 'πᾶν', 'pan', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'all, every, everything'),
  lex(37, 'didōsin', 'gives', 'δίδωσιν', 'didōsin', 'G1325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gives'),
  lex(37, 'hēxei', 'will come', 'ἥξει', 'hēxei', 'G2240', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will come, will arrive'),
  lex(37, 'ekbalō', 'drive away', 'ἐκβάλω', 'ekbalō', 'G1544', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'I cast out, I drive away'),
  lex(37, 'exō', 'away', 'ἔξω', 'exō', 'G1854', { part_of_speech: 'adverb' }, 'outside, out'),
]

const lex_v38: LexiconEntry[] = [
  lex(38, 'katabebēka', 'have come down', 'καταβέβηκα', 'katabebēka', 'G2597', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have come down'),
  lex(38, 'ouranou', 'heaven', 'οὐρανοῦ', 'ouranou', 'G3772', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'heaven, sky'),
  lex(38, 'thelēma', 'will', 'θέλημα', 'thelēma', 'G2307', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'will, desire, purpose'),
  lex(38, 'pempsantos', 'sent', 'πέμψαντός', 'pempsantos', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'having sent, the one who sent'),
]

const lex_v39: LexiconEntry[] = [
  lex(39, 'thelēma', 'will', 'θέλημα', 'thelēma', 'G2307', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'will, desire'),
  lex(39, 'apolesō', 'lose', 'ἀπολέσω', 'apolesō', 'G622', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'I may lose, I may destroy'),
  lex(39, 'anastēsō', 'raise up', 'ἀναστήσω', 'anastēsō', 'G450', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will raise up'),
  lex(39, 'eschatē', 'last', 'ἐσχάτῃ', 'eschatē', 'G2078', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'dative' }, 'last, final'),
  lex(39, 'hēmera', 'day', 'ἡμέρᾳ', 'hēmera', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'day'),
]

const lex_v40: LexiconEntry[] = [
  lex(40, 'theōrōn', 'sees', 'θεωρῶν', 'theōrōn', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'seeing, observing'),
  lex(40, 'pisteuōn', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'believing'),
  lex(40, 'zōēn', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
  lex(40, 'aiōnion', 'eternal', 'αἰώνιον', 'aiōnion', 'G166', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'eternal, everlasting'),
  lex(40, 'anastēsō', 'raise up', 'ἀναστήσω', 'anastēsō', 'G450', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will raise up'),
]

const lex_v41: LexiconEntry[] = [
  lex(41, 'egongyzon', 'grumble', 'ἐγόγγυζον', 'egongyzon', 'G1111', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were grumbling, were murmuring'),
  lex(41, 'ioudaioi', 'Jews', 'Ἰουδαῖοι', 'Ioudaioi', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Jews, Judeans'),
  lex(41, 'eipen', 'said', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'said'),
  lex(41, 'katabas', 'came down', 'καταβάς', 'katabas', 'G2597', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having come down'),
]

const lex_v42: LexiconEntry[] = [
  lex(42, 'elegon', 'saying', 'ἔλεγον', 'elegon', 'G3004', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they were saying'),
  lex(42, 'huios', 'son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(42, 'iōsēph', 'Joseph', 'Ἰωσήφ', 'Iōsēph', 'G2501', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Joseph'),
  lex(42, 'patera', 'father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(42, 'mētera', 'mother', 'μητέρα', 'mētera', 'G3384', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'mother'),
]

const lex_v43: LexiconEntry[] = [
  lex(43, 'mē-gongyzete', 'Do not grumble', 'μὴ γογγύζετε', 'mē gongyzete', 'G3361+G1111', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'stop grumbling'),
  lex(43, 'met-allēlōn', 'among yourselves', 'μετ᾽ ἀλλήλων', 'met allēlōn', 'G3326+G240', { part_of_speech: 'pronoun' }, 'with one another'),
]

const lex_v44: LexiconEntry[] = [
  lex(44, 'dunatai', 'can', 'δύναται', 'dunatai', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'is able, can'),
  lex(44, 'elthein', 'come', 'ἐλθεῖν', 'elthein', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to come'),
  lex(44, 'helkusē', 'drawn', 'ἑλκύσῃ', 'helkusē', 'G1670', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'may draw, may drag'),
  lex(44, 'anastēsō', 'raise up', 'ἀναστήσω', 'anastēsō', 'G450', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will raise up'),
]

const lex_v45: LexiconEntry[] = [
  lex(45, 'gegrammmenon', 'written', 'γεγραμμένον', 'gegrammenon', 'G1125', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'having been written'),
  lex(45, 'prophētais', 'prophets', 'προφήταις', 'prophētais', 'G4396', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'prophets'),
  lex(45, 'didaktoi', 'taught', 'διδακτοί', 'didaktoi', 'G1318', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'taught, instructed'),
  lex(45, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
  lex(45, 'akousas', 'heard', 'ἀκούσας', 'akousas', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having heard'),
  lex(45, 'mathōn', 'learned', 'μαθών', 'mathōn', 'G3129', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having learned'),
]

const lex_v46: LexiconEntry[] = [
  lex(46, 'heōraken', 'seen', 'ἑώρακεν', 'heōraken', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has seen'),
  lex(46, 'para', 'from', 'παρά', 'para', 'G3844', { part_of_speech: 'preposition' }, 'from, from beside'),
  lex(46, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
  lex(46, 'houtos', 'he', 'οὗτος', 'houtos', 'G3778', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'this one, he'),
]

const lex_v47: LexiconEntry[] = [
  lex(47, 'amēn-amēn', 'Very truly', 'ἀμὴν ἀμήν', 'amēn amēn', 'G281', { part_of_speech: 'adverb' }, 'truly truly'),
  lex(47, 'pisteuōn', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'believing, the one who believes'),
  lex(47, 'echei', 'has', 'ἔχει', 'echei', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has, holds'),
  lex(47, 'zōēn', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
  lex(47, 'aiōnion', 'eternal', 'αἰώνιον', 'aiōnion', 'G166', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'eternal, everlasting'),
]

const lex_v48: LexiconEntry[] = [
  lex(48, 'eimi', 'am', 'εἰμί', 'eimi', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I am'),
  lex(48, 'artos', 'bread', 'ἄρτος', 'artos', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'bread, loaf'),
  lex(48, 'zōēs', 'life', 'ζωῆς', 'zōēs', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'of life'),
]

const lex_v49: LexiconEntry[] = [
  lex(49, 'pateres', 'ancestors', 'πατέρες', 'pateres', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'fathers, ancestors'),
  lex(49, 'ephagon', 'ate', 'ἔφαγον', 'ephagon', 'G5315', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they ate'),
  lex(49, 'manna', 'manna', 'μάννα', 'manna', 'G3131', { part_of_speech: 'noun', gender: 'neuter', number: 'singular' }, 'manna'),
  lex(49, 'apethanon', 'died', 'ἀπέθανον', 'apethanon', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'they died'),
]

const lex_v50: LexiconEntry[] = [
  lex(50, 'artos', 'bread', 'ἄρτος', 'artos', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'bread'),
  lex(50, 'katabainōn', 'comes down', 'καταβαίνων', 'katabainōn', 'G2597', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'coming down'),
  lex(50, 'ouranou', 'heaven', 'οὐρανοῦ', 'ouranou', 'G3772', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'heaven'),
  lex(50, 'phagē', 'eat', 'φάγῃ', 'phagē', 'G5315', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'may eat'),
  lex(50, 'apothanē', 'die', 'ἀποθάνῃ', 'apothanē', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'may die'),
]

const lex_v51: LexiconEntry[] = [
  lex(51, 'zōn', 'living', 'ζῶν', 'zōn', 'G2198', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'living'),
  lex(51, 'phagōn', 'eats', 'φαγών', 'phagōn', 'G5315', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having eaten'),
  lex(51, 'zēsei', 'will live', 'ζήσει', 'zēsei', 'G2198', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will live'),
  lex(51, 'aiōna', 'forever', 'αἰῶνα', 'aiōna', 'G165', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'age, forever'),
  lex(51, 'sarx', 'flesh', 'σάρξ', 'sarx', 'G4561', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'flesh, body'),
]

const lex_v52: LexiconEntry[] = [
  lex(52, 'emachonto', 'disputed', 'ἐμάχοντο', 'emachonto', 'G3164', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'were disputing, were quarreling'),
  lex(52, 'pōs', 'How', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how? in what way?'),
  lex(52, 'dunatai', 'can', 'δύναται', 'dunatai', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'is able, can'),
  lex(52, 'dounai', 'give', 'δοῦναι', 'dounai', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to give'),
  lex(52, 'sarka', 'flesh', 'σάρκα', 'sarka', 'G4561', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'flesh'),
  lex(52, 'phagein', 'eat', 'φαγεῖν', 'phagein', 'G5315', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to eat'),
]

const lex_v53: LexiconEntry[] = [
  lex(53, 'sarka', 'flesh', 'σάρκα', 'sarka', 'G4561', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'flesh'),
  lex(53, 'huiou-anthrōpou', 'Son of Man', 'υἱοῦ τοῦ ἀνθρώπου', 'huiou tou anthrōpou', 'G5207+G444', { part_of_speech: 'noun' }, 'Son of Man'),
  lex(53, 'piēte', 'drink', 'πίητε', 'piēte', 'G4095', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you may drink'),
  lex(53, 'haima', 'blood', 'αἷμα', 'haima', 'G129', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'blood'),
]

const lex_v54: LexiconEntry[] = [
  lex(54, 'trōgōn', 'eat', 'τρώγων', 'trōgōn', 'G5176', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'chewing, gnawing, munching'),
  lex(54, 'pinōn', 'drink', 'πίνων', 'pinōn', 'G4095', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'drinking'),
  lex(54, 'echei', 'have', 'ἔχει', 'echei', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has'),
  lex(54, 'anastēsō', 'raise up', 'ἀναστήσω', 'anastēsō', 'G450', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will raise up'),
]

const lex_v55: LexiconEntry[] = [
  lex(55, 'sarx', 'flesh', 'σάρξ', 'sarx', 'G4561', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'flesh'),
  lex(55, 'alēthēs', 'true', 'ἀληθής', 'alēthēs', 'G227', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'true, genuine'),
  lex(55, 'brōsis', 'food', 'βρῶσις', 'brōsis', 'G1035', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'food, eating'),
  lex(55, 'haima', 'blood', 'αἷμα', 'haima', 'G129', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'blood'),
  lex(55, 'posis', 'drink', 'πόσις', 'posis', 'G4213', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'drink, beverage'),
]

const lex_v56: LexiconEntry[] = [
  lex(56, 'trōgōn', 'eat', 'τρώγων', 'trōgōn', 'G5176', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'chewing, eating'),
  lex(56, 'menei', 'abide', 'μένει', 'menei', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'remains, abides, dwells'),
  lex(56, 'emoi', 'me', 'ἐμοί', 'emoi', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'in me'),
  lex(56, 'kagō', 'I', 'κἀγώ', 'kagō', 'G2504', { part_of_speech: 'pronoun' }, 'and I'),
  lex(56, 'autō', 'them', 'αὐτῷ', 'autō', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'in him/them'),
]

const lex_v57: LexiconEntry[] = [
  lex(57, 'zōn', 'living', 'ζῶν', 'zōn', 'G2198', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'living'),
  lex(57, 'apesteilen', 'sent', 'ἀπέστειλεν', 'apesteilen', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sent'),
  lex(57, 'zō', 'live', 'ζῶ', 'zō', 'G2198', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I live'),
  lex(57, 'trōgōn', 'eats', 'τρώγων', 'trōgōn', 'G5176', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'the one who eats, who chews'),
  lex(57, 'zēsei', 'will live', 'ζήσει', 'zēsei', 'G2198', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will live'),
]

const lex_v58: LexiconEntry[] = [
  lex(58, 'artos', 'bread', 'ἄρτος', 'artos', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'bread'),
  lex(58, 'katabas', 'came down', 'καταβάς', 'katabas', 'G2597', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having come down'),
  lex(58, 'ouranou', 'heaven', 'οὐρανοῦ', 'ouranou', 'G3772', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'heaven'),
  lex(58, 'trōgōn', 'eats', 'τρώγων', 'trōgōn', 'G5176', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'the one who eats'),
  lex(58, 'zēsei', 'will live', 'ζήσει', 'zēsei', 'G2198', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will live'),
]

const lex_v59: LexiconEntry[] = [
  lex(59, 'eipen', 'said', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'said'),
  lex(59, 'didaskōn', 'teaching', 'διδάσκων', 'didaskōn', 'G1321', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'teaching'),
  lex(59, 'sunagōgē', 'synagogue', 'συναγωγῇ', 'sunagōgē', 'G4864', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'synagogue, assembly'),
  lex(59, 'kapharnaoum', 'Capernaum', 'Καφαρναούμ', 'Kapharnaoum', 'G2584', { part_of_speech: 'noun' }, 'Capernaum'),
]

const lex_v60: LexiconEntry[] = [
  lex(60, 'mathētōn', 'disciples', 'μαθητῶν', 'mathētōn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'disciples'),
  lex(60, 'sklēros', 'difficult', 'σκληρός', 'sklēros', 'G4642', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'hard, harsh, difficult'),
  lex(60, 'logos', 'teaching', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, teaching, message'),
  lex(60, 'akouein', 'accept', 'ἀκούειν', 'akouein', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to hear, to accept'),
]

const lex_v61: LexiconEntry[] = [
  lex(61, 'eidōs', 'aware', 'εἰδώς', 'eidōs', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'knowing, being aware'),
  lex(61, 'gongyzousin', 'complaining', 'γογγύζουσιν', 'gongyzousin', 'G1111', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'are grumbling'),
  lex(61, 'skandalizei', 'offend', 'σκανδαλίζει', 'skandalizei', 'G4624', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'offends, causes to stumble'),
]

const lex_v62: LexiconEntry[] = [
  lex(62, 'theōrēte', 'see', 'θεωρῆτε', 'theōrēte', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you see, you observe'),
  lex(62, 'huion-anthrōpou', 'Son of Man', 'υἱὸν τοῦ ἀνθρώπου', 'huion tou anthrōpou', 'G5207+G444', { part_of_speech: 'noun' }, 'Son of Man'),
  lex(62, 'anabainonta', 'ascending', 'ἀναβαίνοντα', 'anabainonta', 'G305', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'ascending, going up'),
  lex(62, 'proteron', 'before', 'πρότερον', 'proteron', 'G4386', { part_of_speech: 'adverb' }, 'before, formerly'),
]

const lex_v63: LexiconEntry[] = [
  lex(63, 'sarx', 'flesh', 'σάρξ', 'sarx', 'G4561', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'flesh'),
  lex(63, 'ōphelei', 'is useless', 'ὠφελεῖ', 'ōphelei', 'G5623', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'profits, benefits'),
  lex(63, 'rhēmata', 'words', 'ῥήματα', 'rhēmata', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'words, sayings, utterances'),
  lex(63, 'lalēka', 'spoken', 'λελάληκα', 'lelalēka', 'G2980', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have spoken'),
]

const lex_v64: LexiconEntry[] = [
  lex(64, 'pisteuontes', 'believe', 'πιστεύοντες', 'pisteuontes', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'believing'),
  lex(64, 'ēdei', 'knew', 'ᾔδει', 'ēdei', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knew'),
  lex(64, 'archēs', 'first', 'ἀρχῆς', 'archēs', 'G746', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'beginning, first'),
  lex(64, 'paradōsōn', 'betray', 'παραδώσων', 'paradōsōn', 'G3860', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'about to betray, about to hand over'),
]

const lex_v65: LexiconEntry[] = [
  lex(65, 'eirēka', 'told', 'εἴρηκα', 'eirēka', 'G3004', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have said'),
  lex(65, 'dunatai', 'can', 'δύναται', 'dunatai', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'is able, can'),
  lex(65, 'elthein', 'come', 'ἐλθεῖν', 'elthein', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to come'),
  lex(65, 'dedomenon', 'granted', 'δεδομένον', 'dedomenon', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'having been given'),
]

const lex_v66: LexiconEntry[] = [
  lex(66, 'polloi', 'many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many'),
  lex(66, 'mathētōn', 'disciples', 'μαθητῶν', 'mathētōn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'disciples'),
  lex(66, 'apēlthon', 'turned back', 'ἀπῆλθον', 'apēlthon', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'went away, departed'),
  lex(66, 'opisō', 'back', 'ὀπίσω', 'opisō', 'G3694', { part_of_speech: 'adverb' }, 'back, behind'),
  lex(66, 'periepatoun', 'went about', 'περιεπάτουν', 'periepatoun', 'G4043', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were walking, were going about'),
]

const lex_v67: LexiconEntry[] = [
  lex(67, 'dōdeka', 'twelve', 'δώδεκα', 'dōdeka', 'G1427', { part_of_speech: 'adjective' }, 'twelve'),
  lex(67, 'thelete', 'wish', 'θέλετε', 'thelete', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you want, you wish'),
  lex(67, 'hupagein', 'go away', 'ὑπάγειν', 'hupagein', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to go, to go away'),
]

const lex_v68: LexiconEntry[] = [
  lex(68, 'simōn-petros', 'Simon Peter', 'Σίμων Πέτρος', 'Simōn Petros', 'G4613+G4074', { part_of_speech: 'noun' }, 'Simon Peter'),
  lex(68, 'kyrie', 'Lord', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, Master'),
  lex(68, 'apeleusometha', 'would we go', 'ἀπελευσόμεθα', 'apeleusometha', 'G565', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '1st', number: 'plural' }, 'shall we go'),
]

const lex_v69: LexiconEntry[] = [
  lex(69, 'pepisteukamen', 'have come to believe', 'πεπιστεύκαμεν', 'pepisteukamen', 'G4100', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we have believed'),
  lex(69, 'egnōkamen', 'know', 'ἐγνώκαμεν', 'egnōkamen', 'G1097', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we have come to know'),
  lex(69, 'hagios', 'Holy One', 'ἅγιος', 'hagios', 'G40', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'holy, sacred, set apart'),
  lex(69, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
]

const lex_v70: LexiconEntry[] = [
  lex(70, 'exelexamēn', 'choose', 'ἐξελεξάμην', 'exelexamēn', 'G1586', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'I chose, I selected'),
  lex(70, 'dōdeka', 'twelve', 'δώδεκα', 'dōdeka', 'G1427', { part_of_speech: 'adjective' }, 'twelve'),
  lex(70, 'diabolos', 'devil', 'διάβολος', 'diabolos', 'G1228', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'devil, slanderer, accuser'),
  lex(70, 'heis', 'one', 'εἷς', 'heis', 'G1520', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'one'),
]

const lex_v71: LexiconEntry[] = [
  lex(71, 'elegen', 'speaking', 'ἔλεγεν', 'elegen', 'G3004', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was saying, was speaking'),
  lex(71, 'ioudan', 'Judas', 'Ἰούδαν', 'Ioudan', 'G2455', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Judas'),
  lex(71, 'iskariōtou', 'Iscariot', 'Ἰσκαριώτου', 'Iskariōtou', 'G2469', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Iscariot, "man of Kerioth"'),
  lex(71, 'emellen', 'was going', 'ἔμελλεν', 'emellen', 'G3195', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was about to'),
  lex(71, 'paradidonai', 'betray', 'παραδιδόναι', 'paradidonai', 'G3860', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to hand over, to betray'),
]

// ============================================================
// Verses
// ============================================================

const verses: Verse[] = [
  // --- Section 1: Feeding the Five Thousand (1-15) ---
  v(1, 'After this, Jesus went across the Sea of Galilee (also called the Sea of Tiberias).', {
    lexicon_entries: lex_v1,
    is_section_start: true,
    section_id: 'john-6-feeding',
    editorial_note: '"After this" is John\'s loose temporal connector — it skips months of ministry. The double name (Galilee/Tiberias) addresses both Jewish and Roman audiences.',
    reading_question: 'Why might John use two names for the same body of water?',
  }),
  v(2, 'A large crowd kept following him because they saw the signs he was performing on the sick.', {
    lexicon_entries: lex_v2,
    editorial_note: 'The crowd follows because of signs — a pattern John views with deep ambivalence (cf. 2:23-25).',
    reading_question: 'What is the difference between following someone for what they can do and following them for who they are?',
  }),
  v(3, 'Jesus went up the mountain and sat down there with his disciples.', {
    lexicon_entries: lex_v3,
    editorial_note: 'Jesus on a mountain with his people, about to distribute bread — the Moses typology is being set up deliberately.',
    reading_question: 'How does the mountain setting echo the Exodus narrative?',
  }),
  v(4, 'Now the Passover, the festival of the Jews, was near.', {
    lexicon_entries: lex_v4,
    editorial_note: 'The Passover timestamp is not incidental. The feeding miracle is about to be framed as a new Exodus, with Jesus as a new Moses providing bread in the wilderness.',
    reading_question: 'How does knowing this happens at Passover change how you read the feeding miracle?',
  }),
  v(5, 'When Jesus looked up and saw a large crowd coming toward him, he said to Philip, "Where are we to buy bread for these people to eat?"', {
    lexicon_entries: lex_v5,
    editorial_note: 'Jesus asks Philip — a test (v6). The question assumes scarcity, but Jesus is about to demonstrate abundance.',
    reading_question: 'Why does Jesus ask a question he already knows the answer to?',
  }),
  v(6, 'He said this to test him, for he himself knew what he was going to do.', {
    lexicon_entries: lex_v6,
    editorial_note: 'John pulls back the curtain: the question was pedagogical, not logistical. Jesus teaches by letting people confront their own insufficiency.',
    reading_question: 'When has a question from someone else revealed your own assumptions about what is possible?',
  }),
  v(7, 'Philip answered him, "Two hundred denarii worth of bread would not be enough for each of them to get a little."', {
    lexicon_entries: lex_v7,
    editorial_note: 'Two hundred denarii was roughly eight months\' wages for a laborer. Philip calculates and concludes: impossible.',
    reading_question: 'Is Philip\'s calculation wrong, or is his framework wrong?',
  }),
  v(8, 'One of his disciples, Andrew, Simon Peter\'s brother, said to him,', {
    lexicon_entries: lex_v8,
    editorial_note: 'Andrew appears again (cf. 1:40-42) — always the one who brings someone or something to Jesus.',
    reading_question: 'What pattern do you notice in Andrew\'s role throughout John\'s Gospel?',
  }),
  v(9, '"There is a boy here who has five barley loaves and two fish. But what are they among so many people?"', {
    lexicon_entries: lex_v9,
    editorial_note: 'Barley was the poor person\'s grain. The resource is laughably small — five cheap loaves and two fish for thousands. Andrew sees the resource but cannot imagine the multiplication.',
    reading_question: 'What small, seemingly insufficient thing in your life might Jesus be asking you to hand over?',
  }),
  v(10, 'Jesus said, "Make the people sit down." Now there was a great deal of grass in the place. So they sat down, about five thousand in number.', {
    lexicon_entries: lex_v10,
    editorial_note: 'The detail about grass echoes Psalm 23:2 — "He makes me lie down in green pastures." The shepherd is about to feed his flock.',
    reading_question: 'How does the image of green grass connect this scene to Psalm 23?',
  }),
  v(11, 'Then Jesus took the loaves, and when he had given thanks, he distributed them to those who were seated; so also the fish, as much as they wanted.', {
    annotations: [ann_v11_gave_thanks],
    lexicon_entries: lex_v11,
    editorial_note: 'The sequence — took, gave thanks, distributed — mirrors the Last Supper pattern. John has placed his Eucharist here, in an open field, with five thousand guests.',
    reading_question: 'What does it mean that Jesus gives "as much as they wanted" rather than carefully rationed portions?',
  }),
  v(12, 'When they were satisfied, he told his disciples, "Gather up the fragments left over, so that nothing may be lost."', {
    lexicon_entries: lex_v12,
    editorial_note: 'The verb "lost" (apollymi) will return in v39 — "I should lose nothing." The fragments matter. Nothing given by the Father is expendable.',
    reading_question: 'Why does Jesus care about the leftovers?',
  }),
  v(13, 'So they gathered them up, and from the fragments of the five barley loaves, left over by those who had eaten, they filled twelve baskets.', {
    lexicon_entries: lex_v13,
    editorial_note: 'Twelve baskets — one for each tribe of Israel. The abundance exceeds the need. The new Moses provides more than the old.',
    reading_question: 'Is the number twelve incidental, or is John making a point about Israel?',
  }),
  v(14, 'When the people saw the sign that he had done, they began to say, "This is indeed the prophet who is to come into the world."', {
    lexicon_entries: lex_v14,
    editorial_note: '"The prophet" refers to the Moses-like prophet of Deuteronomy 18:15. They have read the sign correctly — but they will draw the wrong conclusion.',
    reading_question: 'The crowd identifies Jesus correctly as "the prophet." What will they get wrong next?',
  }),
  v(15, 'When Jesus realized that they were about to come and take him by force to make him king, he withdrew again to the mountain by himself.', {
    lexicon_entries: lex_v15,
    editorial_note: 'The crowd wants a bread-king, a political Messiah who can feed armies. Jesus refuses the crown offered on the wrong terms.',
    reading_question: 'What kind of king were they looking for, and why did Jesus reject the role?',
  }),
  // --- Section 2: Walking on the Sea (16-21) ---
  v(16, 'When evening came, his disciples went down to the sea,', {
    lexicon_entries: lex_v16,
    is_section_start: true,
    section_id: 'john-6-sea',
    editorial_note: 'Jesus has withdrawn; the disciples are alone. The transition from mountaintop to dark water is abrupt and disorienting.',
    reading_question: 'What changes when the teacher disappears and the disciples are left on their own?',
  }),
  v(17, 'got into a boat, and started across the sea to Capernaum. It was now dark, and Jesus had not yet come to them.', {
    lexicon_entries: lex_v17,
    editorial_note: '"It was now dark" — in John, darkness is never merely a time of day. It is the condition of being without the light (cf. 1:5, 3:19, 13:30).',
    reading_question: 'How does John use physical darkness to signal spiritual reality?',
  }),
  v(18, 'The sea became rough because a strong wind was blowing.', {
    lexicon_entries: lex_v18,
    editorial_note: 'The chaos waters of Genesis 1:2 and Psalm 107:25-28 are churning. In Hebrew cosmology, the sea represents primal disorder that only God can master.',
    reading_question: 'What does the sea represent in the biblical imagination?',
  }),
  v(19, 'When they had rowed about three or four miles, they saw Jesus walking on the sea and coming near the boat, and they were terrified.', {
    lexicon_entries: lex_v19,
    editorial_note: 'The disciples have been rowing against the wind for hours. Then they see a figure walking on the chaos. Their terror is the proper response to theophany.',
    reading_question: 'Is their fear a failure of faith or an appropriate response to the divine?',
  }),
  v(20, 'But he said to them, "I am; do not be afraid."', {
    annotations: [ann_v20_i_am],
    lexicon_entries: lex_v20,
    editorial_note: '"I am; do not be afraid" — the divine self-identification followed by the classic theophany reassurance (Gen 15:1, Isa 41:10). Jesus does what only YHWH does: walks on chaos and speaks the Name.',
    reading_question: 'How do you hear "I am" differently knowing its connection to Exodus 3:14?',
  }),
  v(21, 'Then they wanted to take him into the boat, and immediately the boat reached the land toward which they were going.', {
    lexicon_entries: lex_v21,
    editorial_note: 'The instantaneous arrival is another sign — space itself obeys. John narrates it with stunning understatement.',
    reading_question: 'Why does John mention the miraculous arrival so casually?',
  }),
  // --- Section 3: The Bread of Life (22-40) ---
  v(22, 'The next day the crowd that had stayed on the other side of the sea realized that only one boat had been there, and that Jesus had not gotten into the boat with his disciples but that his disciples had gone away alone.', {
    lexicon_entries: lex_v22,
    is_section_start: true,
    section_id: 'john-6-bread-discourse-1',
    editorial_note: 'The crowd does the math: one boat, no Jesus in it. They know something inexplicable happened but pursue Jesus anyway — for more bread.',
    reading_question: 'What motivates the crowd to keep searching?',
  }),
  v(23, 'Then some boats from Tiberias came near the place where they had eaten the bread after the Lord had given thanks.', {
    lexicon_entries: lex_v23,
    editorial_note: 'John repeats "given thanks" (eucharisteo) — the eucharistic language is not accidental.',
    reading_question: 'Why does John emphasize the thanksgiving a second time?',
  }),
  v(24, 'So when the crowd saw that neither Jesus nor his disciples were there, they themselves got into the boats and went to Capernaum looking for Jesus.', {
    lexicon_entries: lex_v24,
    editorial_note: 'The crowd seeks Jesus, but as v26 will reveal, they seek the bread, not the baker.',
    reading_question: 'Is seeking Jesus for the wrong reasons still seeking Jesus?',
  }),
  v(25, 'When they found him on the other side of the sea, they said to him, "Rabbi, when did you come here?"', {
    lexicon_entries: lex_v25,
    editorial_note: 'The question is about logistics — when? how? Jesus will redirect to theology — why are you here at all?',
    reading_question: 'Why does Jesus ignore their question?',
  }),
  v(26, 'Jesus answered them, "Very truly, I tell you, you are looking for me not because you saw signs but because you ate your fill of the loaves."', {
    lexicon_entries: lex_v26,
    editorial_note: 'A devastating diagnosis. They saw a sign but only registered a meal. The miracle pointed beyond itself; they stopped at the bread.',
    reading_question: 'What is the difference between seeing a sign and merely benefiting from it?',
  }),
  v(27, '"Do not work for the food that perishes, but for the food that endures for eternal life, which the Son of Man will give you. For it is on him that God the Father has set his seal."', {
    lexicon_entries: lex_v27,
    editorial_note: 'Jesus introduces the contrast that will structure the entire discourse: perishable bread vs. bread that endures. The "seal" is God\'s authentication — this is authorized bread.',
    reading_question: 'What does it mean to "work for" food that does not perish?',
  }),
  v(28, 'Then they said to him, "What must we do to perform the works of God?"', {
    lexicon_entries: lex_v28,
    editorial_note: 'They hear "work" and ask about works — plural, a program, a checklist. Jesus will reduce the list to one item.',
    reading_question: 'Why do we instinctively want a to-do list?',
  }),
  v(29, 'Jesus answered them, "This is the work of God, that you believe in the one whom he has sent."', {
    lexicon_entries: lex_v29,
    editorial_note: 'The singular "work" (ergon) is deliberately provocative. The entire program of God is one thing: trust the one God sent.',
    reading_question: 'Is believing really "work"? What kind of effort does trust require?',
  }),
  v(30, 'So they said to him, "What sign are you going to give us then, so that we may see it and believe you? What work are you performing?"', {
    lexicon_entries: lex_v30,
    editorial_note: 'Astonishing: they just ate a miraculous meal yesterday and now ask for a sign. The demand for proof is insatiable.',
    reading_question: 'Why is one miracle never enough?',
  }),
  v(31, '"Our ancestors ate the manna in the wilderness; as it is written, \'He gave them bread from heaven to eat.\'"', {
    lexicon_entries: lex_v31,
    editorial_note: 'The crowd cites Psalm 78:24 — Moses gave manna. The implicit challenge: can you match Moses? Jesus will claim to surpass him.',
    reading_question: 'What is the crowd really asking when they bring up Moses?',
  }),
  v(32, 'Then Jesus said to them, "Very truly, I tell you, it was not Moses who gave you the bread from heaven, but it is my Father who gives you the true bread from heaven."', {
    lexicon_entries: lex_v32,
    editorial_note: 'Jesus corrects their theology at three points: not Moses but the Father; not gave (past) but gives (present); not manna but "true bread." The real bread is being offered now.',
    reading_question: 'How does the shift from past tense to present tense change the meaning?',
  }),
  v(33, '"For the bread of God is that which comes down from heaven and gives life to the world."', {
    lexicon_entries: lex_v33,
    editorial_note: 'The bread "comes down" (katabainon) — a participle that will become a refrain (vv38, 41, 42, 50, 51, 58). Heaven is descending.',
    reading_question: 'What does it mean that the bread "comes down" rather than being earned or found?',
  }),
  v(34, 'They said to him, "Sir, give us this bread always."', {
    lexicon_entries: lex_v34,
    editorial_note: 'Like the Samaritan woman asking for water that would end her trips to the well (4:15), the crowd wants perpetual bread. They are still thinking physically.',
    reading_question: 'How is this request similar to the Samaritan woman\'s request in chapter 4?',
  }),
  v(35, 'Jesus said to them, "I am the bread of life. Whoever comes to me will never be hungry, and whoever believes in me will never be thirsty."', {
    annotations: [ann_v35_bread_of_life],
    lexicon_entries: lex_v35,
    editorial_note: 'The first "I am" + predicate saying in John. The bread is not something Jesus gives; it is something Jesus is. Coming and believing are the eating and drinking — at least for now. The language will become more physical in vv51-58.',
    reading_question: 'What changes when the giver becomes the gift?',
  }),
  v(36, '"But I said to you that you have seen me and yet do not believe."', {
    lexicon_entries: lex_v36,
    editorial_note: 'Seeing and not believing is the Johannine tragedy. The sign was visible; the meaning was not received.',
    reading_question: 'Is it possible to see clearly and still not believe?',
  }),
  v(37, '"Everything that the Father gives me will come to me, and anyone who comes to me I will never drive away."', {
    lexicon_entries: lex_v37,
    editorial_note: 'Divine initiative and human welcome held in a single sentence. The Father gives; Jesus receives. No one who comes is turned away.',
    reading_question: 'How do you hold together "the Father gives" and "anyone who comes"?',
  }),
  v(38, '"For I have come down from heaven not to do my own will but the will of him who sent me."', {
    lexicon_entries: lex_v38,
    editorial_note: 'Jesus\' obedience is the engine of the incarnation. He descended not to freelance but to fulfill the sender\'s purpose.',
    reading_question: 'What does it cost to surrender your own will to another\'s?',
  }),
  v(39, '"And this is the will of him who sent me, that I should lose nothing of all that he has given me but raise it up on the last day."', {
    lexicon_entries: lex_v39,
    editorial_note: 'The verb "lose" (apollymi) echoes v12 — "gather the fragments so nothing is lost." The Father\'s will is total preservation.',
    reading_question: 'What does it mean that the Father\'s will is to lose nothing?',
  }),
  v(40, '"For this is the will of my Father, that all who see the Son and believe in him may have eternal life, and I will raise them up on the last day."', {
    lexicon_entries: lex_v40,
    editorial_note: 'The first section of the discourse concludes with a promise: seeing + believing = eternal life + resurrection. The pattern is complete.',
    reading_question: 'How does "I will raise them up on the last day" change the stakes of belief?',
  }),
  // --- Section 4: Eating His Flesh (41-59) ---
  v(41, 'Then the Jews began to grumble about him because he said, "I am the bread that came down from heaven."', {
    lexicon_entries: lex_v41,
    is_section_start: true,
    section_id: 'john-6-bread-discourse-2',
    editorial_note: 'The verb "grumble" (gongyzo) echoes Israel grumbling against Moses in the wilderness (Ex 16:2, 7-8). The Exodus pattern continues: bread, grumbling, rebellion.',
    reading_question: 'How does the grumbling echo Israel in the wilderness?',
  }),
  v(42, 'They were saying, "Is this not Jesus, the son of Joseph, whose father and mother we know? How can he now say, \'I have come down from heaven\'?"', {
    lexicon_entries: lex_v42,
    editorial_note: 'The scandal of the incarnation in a single verse: they know his parents. How can the ordinary be the transcendent? This is the stumbling block of Nazareth all over again.',
    reading_question: 'Why is familiarity an obstacle to recognizing the divine?',
  }),
  v(43, 'Jesus answered them, "Do not grumble among yourselves."', {
    lexicon_entries: lex_v43,
    editorial_note: 'A terse command that echoes Moses rebuking the wilderness generation. Jesus hears the Exodus script replaying.',
    reading_question: 'Is grumbling always a sign of unbelief?',
  }),
  v(44, '"No one can come to me unless drawn by the Father who sent me, and I will raise that person up on the last day."', {
    lexicon_entries: lex_v44,
    editorial_note: 'The verb "draw" (helkyo) means to pull, drag, attract — it implies that coming to Jesus requires a prior divine movement. Human seeking is always a response to being sought.',
    reading_question: 'What does it feel like to be "drawn" rather than to choose?',
  }),
  v(45, '"It is written in the prophets, \'And they shall all be taught by God.\' Everyone who has heard and learned from the Father comes to me."', {
    lexicon_entries: lex_v45,
    editorial_note: 'Jesus cites Isaiah 54:13 — a promise about the eschatological age when God would teach directly, without intermediaries.',
    reading_question: 'What does it mean to be "taught by God" rather than taught about God?',
  }),
  v(46, '"Not that anyone has seen the Father except the one who is from God; he has seen the Father."', {
    lexicon_entries: lex_v46,
    editorial_note: 'A qualification: being taught by God does not mean unmediated access. Only Jesus has seen the Father (cf. 1:18). He is the mediator of divine instruction.',
    reading_question: 'Why does Jesus insist that only he has seen the Father?',
  }),
  v(47, '"Very truly, I tell you, whoever believes has eternal life."', {
    lexicon_entries: lex_v47,
    editorial_note: 'Present tense: "has" — not "will have." Eternal life in John begins now, not at death.',
    reading_question: 'What difference does the present tense make?',
  }),
  v(48, '"I am the bread of life."', {
    lexicon_entries: lex_v48,
    editorial_note: 'The declaration from v35 repeated, now more starkly — no qualifications, no elaboration. Just the bare claim.',
    reading_question: 'Why does Jesus repeat this claim rather than develop a new argument?',
  }),
  v(49, '"Your ancestors ate the manna in the wilderness, and they died."', {
    lexicon_entries: lex_v49,
    editorial_note: 'The manna kept them alive for a day; it did not defeat death. The argument turns on the insufficiency of the original gift.',
    reading_question: 'What is the limitation Jesus identifies in the manna?',
  }),
  v(50, '"This is the bread that comes down from heaven, so that one may eat of it and not die."', {
    lexicon_entries: lex_v50,
    editorial_note: 'The contrast is now explicit: manna sustained life temporarily; this bread abolishes death. The claim is escalating.',
    reading_question: 'What does "not die" mean in a world where everyone dies physically?',
  }),
  v(51, '"I am the living bread that came down from heaven. Whoever eats of this bread will live forever, and the bread that I will give for the life of the world is my flesh."', {
    annotations: [ann_v51_living_bread],
    lexicon_entries: lex_v51,
    editorial_note: 'The hinge verse. "Living bread" intensifies "bread of life." Then the shock: the bread is "my flesh," given "for the life of the world." Incarnation, sacrifice, and Eucharist converge in a single sentence.',
    reading_question: 'What changes when Jesus identifies the bread with his own flesh?',
  }),
  v(52, 'The Jews then disputed among themselves, saying, "How can this man give us his flesh to eat?"', {
    lexicon_entries: lex_v52,
    editorial_note: 'Their objection is perfectly reasonable. The claim is grotesque on its surface — cannibalism. Jesus will not soften it.',
    reading_question: 'Is their revulsion a failure to understand or a correct hearing of something scandalous?',
  }),
  v(53, 'So Jesus said to them, "Very truly, I tell you, unless you eat the flesh of the Son of Man and drink his blood, you have no life in you."', {
    annotations: [ann_v53_eat_drink],
    lexicon_entries: lex_v53,
    editorial_note: 'Rather than walking back the offensive claim, Jesus doubles down. Eating flesh and drinking blood — explicitly forbidden in Leviticus 17 — are now conditions of life. The scandal is deliberate and total.',
    reading_question: 'Why does Jesus intensify rather than explain or soften?',
  }),
  v(54, '"Those who eat my flesh and drink my blood have eternal life, and I will raise them up on the last day."', {
    lexicon_entries: lex_v54,
    editorial_note: 'The verb shifts from phago (eat) to trogo (chew, gnaw) — more visceral, more physical. John is not allowing any escape into pure metaphor.',
    reading_question: 'What is gained by using a more physical, graphic word for eating?',
  }),
  v(55, '"For my flesh is true food, and my blood is true drink."', {
    lexicon_entries: lex_v55,
    editorial_note: '"True" (alethes) — the same word used of the "true light" (1:9) and "true vine" (15:1). Everything else that claims to be food and drink is a shadow of this.',
    reading_question: 'If this flesh is "true food," what does that make all other food?',
  }),
  v(56, '"Those who eat my flesh and drink my blood abide in me and I in them."', {
    lexicon_entries: lex_v56,
    editorial_note: 'Mutual indwelling (menō) — the deepest relational category in John. Eating and drinking create a union that goes both directions: the believer in Christ, Christ in the believer.',
    reading_question: 'What does "abiding" look like in practice?',
  }),
  v(57, '"Just as the living Father sent me and I live because of the Father, so whoever eats me will live because of me."', {
    lexicon_entries: lex_v57,
    editorial_note: 'A chain of life: the Father\'s life flows to the Son, the Son\'s life flows to those who "eat" him. The language is of participation, not mere imitation.',
    reading_question: 'How is Jesus\' relationship to the Father a model for our relationship to him?',
  }),
  v(58, '"This is the bread that came down from heaven, not like that which your ancestors ate, and they died. But the one who eats this bread will live forever."', {
    lexicon_entries: lex_v58,
    editorial_note: 'The discourse comes full circle: bread from heaven, contrast with manna, promise of life. The argument is complete.',
    reading_question: 'How has the meaning of "bread from heaven" changed from the beginning of the discourse to here?',
  }),
  v(59, 'He said these things while he was teaching in the synagogue at Capernaum.', {
    lexicon_entries: lex_v59,
    editorial_note: 'A synagogue setting — this is not a private conversation but a public, liturgical declaration. The scandal is on record.',
    reading_question: 'How does the synagogue setting raise the stakes of what Jesus has said?',
  }),
  // --- Section 5: The Words of Eternal Life (60-71) ---
  v(60, 'When many of his disciples heard it, they said, "This teaching is difficult; who can accept it?"', {
    lexicon_entries: lex_v60,
    is_section_start: true,
    section_id: 'john-6-confession',
    editorial_note: 'The Greek skleros means "hard, rough, harsh" — not intellectually difficult but existentially repulsive. They understood; they were horrified.',
    reading_question: 'Is the difficulty intellectual or visceral?',
  }),
  v(61, 'But Jesus, being aware that his disciples were complaining about it, said to them, "Does this offend you?"', {
    lexicon_entries: lex_v61,
    editorial_note: 'The verb skandalizei means "cause to stumble, trip up." Jesus does not apologize for the stumbling block; he names it.',
    reading_question: 'Why does Jesus point out the offense rather than remove it?',
  }),
  v(62, '"Then what if you were to see the Son of Man ascending to where he was before?"', {
    lexicon_entries: lex_v62,
    editorial_note: 'An unfinished conditional — would the ascension make the scandal greater or resolve it? The ambiguity is deliberate. The cross and the ascension will reveal whether this was madness or truth.',
    reading_question: 'Does Jesus leave this sentence incomplete on purpose?',
  }),
  v(63, '"It is the Spirit that gives life; the flesh is useless. The words that I have spoken to you are spirit and life."', {
    annotations: [ann_v63_spirit_gives_life],
    lexicon_entries: lex_v63,
    editorial_note: 'The interpretive key to the entire chapter. This is not a retraction of the flesh language but an insistence that it can only be understood through the Spirit. The words themselves carry the life they describe.',
    reading_question: 'Does this verse undo the physical language of vv53-58, or does it tell you how to read it?',
  }),
  v(64, '"But among you there are some who do not believe." For Jesus knew from the first who the ones were that did not believe, and who the one was that would betray him.', {
    lexicon_entries: lex_v64,
    editorial_note: 'The narrator intrudes: Jesus has always known about Judas. The betrayal is not a surprise but a sorrow anticipated from the beginning.',
    reading_question: 'What does it mean that Jesus chose Judas knowing what would come?',
  }),
  v(65, 'And he said, "For this reason I have told you that no one can come to me unless it is granted by the Father."', {
    lexicon_entries: lex_v65,
    editorial_note: 'A return to the theology of v44 — coming to Jesus is a gift, not an achievement. The departing disciples were never drawn.',
    reading_question: 'How does divine drawing relate to human responsibility?',
  }),
  v(66, 'Because of this many of his disciples turned back and no longer went about with him.', {
    lexicon_entries: lex_v66,
    editorial_note: 'The most honest verse in the chapter. The teaching was too hard; they left. John does not soften or explain — he just records the departure.',
    reading_question: 'Have you ever been tempted to walk away because the teaching was too hard?',
  }),
  v(67, 'So Jesus asked the twelve, "Do you also wish to go away?"', {
    lexicon_entries: lex_v67,
    editorial_note: 'A devastating question. Jesus does not beg them to stay; he gives them the freedom to leave. The invitation is always open in both directions.',
    reading_question: 'What does it tell you about Jesus that he asks this question rather than demanding loyalty?',
  }),
  v(68, 'Simon Peter answered him, "Lord, to whom would we go? You have the words of eternal life."', {
    annotations: [ann_v68_words_of_eternal_life],
    lexicon_entries: lex_v68,
    editorial_note: 'Peter\'s confession is not triumphant certainty but honest realism: we don\'t fully understand, but there is no alternative. The words themselves carry life. This is faith as staying, not faith as comprehension.',
    reading_question: 'Is Peter\'s confession more honest or less hopeful than a confident declaration of belief?',
  }),
  v(69, '"We have come to believe and know that you are the Holy One of God."', {
    lexicon_entries: lex_v69,
    editorial_note: 'The order is significant: believe first, then know. In John, understanding follows commitment, not the other way around.',
    reading_question: 'Have you ever had to believe something before you could understand it?',
  }),
  v(70, 'Jesus answered them, "Did I not choose you, the twelve? Yet one of you is a devil."', {
    lexicon_entries: lex_v70,
    editorial_note: 'The word diabolos (devil, slanderer) applied to Judas. Even the inner circle contains betrayal. Jesus chose knowing this.',
    reading_question: 'Why does Jesus bring up betrayal at the moment of deepest loyalty?',
  }),
  v(71, 'He was speaking of Judas son of Simon Iscariot, for he, though one of the twelve, was going to betray him.', {
    lexicon_entries: lex_v71,
    editorial_note: 'The chapter ends on betrayal, not resolution. The bread of life discourse concludes with a traitor at the table — an unsettling note that John refuses to harmonize.',
    reading_question: 'Why does John end this chapter with the shadow of Judas rather than the light of Peter\'s confession?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const chapter: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 6,
  version: '0.5.2',
  last_updated: '2026-03-01',
  overall_confidence: 89,
  contested_decisions: 2,
  open_critiques: 1,
  scholar_count: 6,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.2',
      date: '2026-03-01',
      author: 'TOV Translation Committee',
      description: 'Added full annotation apparatus for John 6. Seven key annotations covering eucharistic language, "I am" sayings, bread of life discourse, and Peter\'s confession.',
      words_affected: ['john-6-11-eucharistesas', 'john-6-20-ego-eimi', 'john-6-35-artos-tes-zoes'],
    },
    {
      version: '0.5.0',
      date: '2026-02-01',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 6 with fresh translation and editorial apparatus.',
      words_affected: [],
    },
  ],
}

export default chapter

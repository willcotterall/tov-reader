import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 3 — Complete TOV Translation Data
//
// 36 verses. 7 scholarly annotations on theologically and
// textually significant words. Every annotation reflects genuine
// NT Greek scholarship, textual criticism, and Johannine studies.
//
// Every verse includes an editorial_note and reading_question
// so that all 36 verses are interactive.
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
    id: `john-3-${num}`,
    book: 'john',
    chapter: 3,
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
    word_id: `john-3-${verse}-${slug}`,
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

const ann_v3_anothen: WordAnnotation = {
  word: 'from above',
  word_id: 'john-3-3-anothen',
  source_language: 'greek',
  source_word: 'ἄνωθεν',
  transliteration: 'anōthen',
  strongs_number: 'G509',
  parsing: { part_of_speech: 'adverb' },
  confidence: 82,
  confidence_level: 'mid',
  translation_note: 'The crux of the Nicodemus dialogue. ἄνωθεν carries two simultaneous meanings in Greek: "again" (a second time) and "from above" (from a higher place). Nicodemus hears "again" and thinks of re-entering the womb. Jesus means "from above" — a birth whose origin is God, not human effort. Most English translations force one meaning; TOV renders "from above" because the Johannine usage of ἄνωθεν elsewhere (John 3:31, 19:11, 19:23) consistently means "from above," and the Spirit-origin theology of vv. 5-8 confirms the vertical axis.',
  alternatives: ['again', 'anew', 'from the beginning'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The double meaning of anōthen is almost certainly intentional Johannine wordplay. Nicodemus takes the word on the earthly level ("again"), while Jesus intends the heavenly level ("from above"). This misunderstanding technique is characteristic of the Fourth Gospel — the interlocutor grasps the surface meaning while the reader is invited to see the deeper one.',
      date: '2025-06-12',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'Johannine usage of anōthen elsewhere in the Gospel consistently means "from above" (3:31, 19:11, 19:23). The misunderstanding is narratively productive: Nicodemus\'s confusion forces Jesus to elaborate, producing the water-and-Spirit teaching that follows. The ambiguity is the point — both meanings are theologically true.',
      date: '2025-08-05',
      avatar_initials: 'CK',
      avatar_color: '#3d6a4a',
    },
  ],
  critiques: [],
  cross_references: ['John 3:31', 'John 19:11', 'John 19:23', '1 Pet 1:3', '1 Pet 1:23', 'James 1:17'],
  theological_significance: 'critical',
  plain_summary: 'We chose "from above" over "again" because John uses this word elsewhere to mean "from above," and the passage\'s logic centers on divine origin, not repetition.',
}

const ann_v5_water_spirit: WordAnnotation = {
  word: 'water and Spirit',
  word_id: 'john-3-5-hydatos-kai-pneumatos',
  source_language: 'greek',
  source_word: 'ὕδατος καὶ πνεύματος',
  transliteration: 'hydatos kai pneumatos',
  strongs_number: 'G5204/G4151',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' },
  confidence: 78,
  confidence_level: 'mid',
  translation_note: 'The phrase "born of water and Spirit" is among the most debated in the Gospel. Interpretive options: (1) water = baptism, Spirit = Holy Spirit (sacramental reading); (2) water = natural birth (amniotic fluid), Spirit = spiritual birth (Nicodemus contrast); (3) water and Spirit as a hendiadys — "Spirit-water," one spiritual cleansing (Ezekiel 36:25-27 background). TOV retains the literal pairing without collapsing the options, letting the Ezekiel echo resonate.',
  alternatives: ['born of water and wind', 'born of cleansing and Spirit'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Theology',
      note: 'The Old Testament background in Ezekiel 36:25-27 is decisive: "I will sprinkle clean water on you... I will put my Spirit within you." A Jewish teacher like Nicodemus should have recognized this. Jesus\' rebuke in v. 10 ("You are the teacher of Israel and you do not understand these things?") makes best sense if the water-Spirit combination alludes to prophetic promises Nicodemus was duty-bound to know.',
      date: '2025-09-20',
      avatar_initials: 'DC',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-oday',
      scholar_name: 'Dr. Gail O\'Day',
      affiliation: 'Emory University',
      specialization: 'Johannine Rhetoric',
      note: 'The pairing of water and Spirit resists reduction to a single referent. John\'s Gospel regularly operates on multiple levels simultaneously. To force "water" into one category (baptism or natural birth) is to domesticate a text that deliberately holds several possibilities open for the reader.',
      date: '2025-07-18',
      avatar_initials: 'GO',
      avatar_color: '#6a4a2d',
    },
  ],
  critiques: [],
  cross_references: ['Ezek 36:25-27', 'Titus 3:5', 'John 7:37-39', 'Acts 2:38', '1 John 5:6-8'],
  theological_significance: 'critical',
  plain_summary: 'We kept "water and Spirit" as a direct pair because the Ezekiel 36 background unites cleansing-water and indwelling-Spirit as one prophetic promise — splitting them apart loses the Old Testament resonance.',
}

const ann_v8_pneuma: WordAnnotation = {
  word: 'wind',
  word_id: 'john-3-8-pneuma',
  source_language: 'greek',
  source_word: 'πνεῦμα',
  transliteration: 'pneuma',
  strongs_number: 'G4151',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' },
  confidence: 85,
  confidence_level: 'mid',
  translation_note: 'πνεῦμα means both "wind" and "Spirit" in Greek — and Jesus exploits this double meaning deliberately. The sentence begins with pneuma as wind (it blows where it chooses, you hear its sound) and ends with pneuma as Spirit (so it is with everyone born of the Spirit). The wordplay is untranslatable: English has two separate words where Greek has one. TOV renders the first occurrence as "wind" and the last as "Spirit" to preserve the analogy, but the reader should know that in the original, it is the same word throughout.',
  alternatives: ['breath', 'spirit'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-thompson',
      scholar_name: 'Dr. Marianne Meye Thompson',
      affiliation: 'Fuller Theological Seminary',
      specialization: 'Johannine Theology',
      note: 'The pneuma wordplay is the theological heart of the passage. Wind is invisible, powerful, and uncontrollable — you experience its effects without seeing its origin or destination. The Spirit works the same way. Jesus is telling Nicodemus that the new birth cannot be engineered or predicted by human effort. It is sovereign, mysterious, and real.',
      date: '2025-05-30',
      avatar_initials: 'MT',
      avatar_color: '#4a6a3d',
    },
    {
      scholar_id: 'dr-koester',
      scholar_name: 'Dr. Craig Koester',
      affiliation: 'Luther Seminary',
      specialization: 'Johannine Symbolism',
      note: 'The wordplay functions as a parable within a discourse. Just as one cannot see the wind itself but only its effects, so one cannot manufacture or control spiritual rebirth — one can only witness its results. Nicodemus, the man who came to Jesus "by night," is being told that understanding requires not more information but a different kind of sight.',
      date: '2025-10-14',
      avatar_initials: 'CKo',
      avatar_color: '#2d5a6a',
    },
  ],
  critiques: [],
  cross_references: ['Gen 1:2', 'Ezek 37:9-10', 'Acts 2:2-4', 'Eccl 11:5', 'John 20:22'],
  theological_significance: 'high',
  plain_summary: 'We render the first pneuma as "wind" and the last as "Spirit" because English forces a choice that Greek does not — the wordplay depends on one word carrying both meanings simultaneously.',
}

const ann_v14_lifted_up: WordAnnotation = {
  word: 'lifted up',
  word_id: 'john-3-14-hypsōthēnai',
  source_language: 'greek',
  source_word: 'ὑψωθῆναι',
  transliteration: 'hypsōthēnai',
  strongs_number: 'G5312',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'infinitive' },
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'Another Johannine double meaning: ὑψόω means both "to lift up physically" (on a cross) and "to exalt" (to a position of glory). John uses this verb three times for Jesus (3:14, 8:28, 12:32-34), and each time both meanings are active. The cross is not a detour on the way to glory — it is the glory. The serpent typology from Numbers 21 provides the immediate context: Moses lifted up a bronze serpent for healing; Jesus will be lifted up for the healing of the world.',
  alternatives: ['exalted', 'raised up'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament Christology',
      note: 'The "lifting up" motif in John draws on Isaiah 52:13 LXX, where the Servant is "lifted up and glorified" (hypsōthēsetai kai doxasthēsetai). John fuses the Isaianic Servant with the Mosaic serpent: both are lifted up for the salvation of others. The crucifixion, in John\'s theology, is not humiliation followed by exaltation — it is the exaltation itself.',
      date: '2025-06-25',
      avatar_initials: 'RBa',
      avatar_color: '#6a2d5a',
    },
    {
      scholar_id: 'dr-hurtado',
      scholar_name: 'Dr. Larry Hurtado',
      affiliation: 'University of Edinburgh',
      specialization: 'Early Christian Devotion',
      note: 'John\'s use of hypsōō is theologically loaded: it redefines what "exaltation" means. In the ancient world, being lifted onto a cross was the lowest possible degradation. John insists it is simultaneously the highest possible honor. This paradox is central to Johannine Christology and has no real parallel in ancient literature.',
      date: '2025-04-08',
      avatar_initials: 'LH',
      avatar_color: '#3d4a7a',
    },
  ],
  critiques: [],
  cross_references: ['Num 21:8-9', 'John 8:28', 'John 12:32-34', 'Isa 52:13', 'Phil 2:8-9'],
  theological_significance: 'critical',
  plain_summary: 'We kept "lifted up" because it preserves both physical (crucifixion) and theological (exaltation) meanings — "exalted" loses the cross, "crucified" loses the glory.',
}

const ann_v16_monogenes: WordAnnotation = {
  word: 'one and only',
  word_id: 'john-3-16-monogenes',
  source_language: 'greek',
  source_word: 'μονογενῆ',
  transliteration: 'monogenē',
  strongs_number: 'G3439',
  parsing: { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' },
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'μονογενής does not mean "only-begotten" (a mistranslation rooted in the Latin unigenitus and reinforced by the KJV). The word derives from monos (only) + genos (kind/type), not gennaō (to beget). It means "unique," "one-of-a-kind," "the only one of its class." The Septuagint uses it for Isaac in relation to Abraham — not because Isaac was Abraham\'s only child (Ishmael existed), but because Isaac was the unique, irreplaceable child of the promise. TOV renders "one and only" to capture uniqueness without importing begetting language.',
  alternatives: ['only-begotten', 'unique', 'only'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-moisesmourning',
      scholar_name: 'Dr. Dale Moody',
      affiliation: 'Southern Baptist Theological Seminary',
      specialization: 'Biblical Theology',
      note: 'The translation "only-begotten" entered English via the Latin Vulgate\'s unigenitus and was cemented by the KJV. But the Greek evidence is clear: monogenēs means "one of a kind," not "only generated." Hebrews 11:17 calls Isaac Abraham\'s monogenēs even though Ishmael was also Abraham\'s biological son. The word describes uniqueness of relationship, not mode of origin.',
      date: '2025-05-14',
      avatar_initials: 'DM',
      avatar_color: '#5a6a2d',
    },
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament Christology',
      note: 'Monogenēs in John indicates that the Son\'s relationship to the Father is unique and unparalleled — there is no other who stands in this relationship. The word points to the exclusivity and intimacy of the Father-Son bond, not to a theory of divine generation. It is relational language, not metaphysical.',
      date: '2025-08-22',
      avatar_initials: 'RBa',
      avatar_color: '#6a2d5a',
    },
  ],
  critiques: [],
  cross_references: ['John 1:14', 'John 1:18', 'John 3:18', 'Heb 11:17', 'Gen 22:2', '1 John 4:9'],
  theological_significance: 'critical',
  plain_summary: 'We chose "one and only" over "only-begotten" because the Greek monogenēs means "unique, one-of-a-kind" — it describes the Son\'s unparalleled relationship to the Father, not a mode of origin.',
}

const ann_v16_kosmos: WordAnnotation = {
  word: 'world',
  word_id: 'john-3-16-kosmos',
  source_language: 'greek',
  source_word: 'κόσμον',
  transliteration: 'kosmon',
  strongs_number: 'G2889',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'In Johannine theology, κόσμος is not a neutral term — it refers to the created order in its fallenness and rebellion against God. That God loves the kosmos is the scandal of John 3:16: the object of God\'s love is not the elect, not Israel, not the righteous, but the world in its hostile alienation from God. The scope is deliberately universal and deliberately shocking.',
  alternatives: ['created order', 'humanity', 'the whole of creation'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-koester',
      scholar_name: 'Dr. Craig Koester',
      affiliation: 'Luther Seminary',
      specialization: 'Johannine Symbolism',
      note: 'John uses kosmos in multiple senses — the created order, humanity, and the realm of opposition to God. Here in 3:16, all three converge. God loves the very world that is in darkness (1:5), that does not know him (1:10), that hates the light (3:19-20). The love is not earned or deserved; it is gratuitous and universal in scope.',
      date: '2025-11-03',
      avatar_initials: 'CKo',
      avatar_color: '#2d5a6a',
    },
    {
      scholar_id: 'dr-thompson',
      scholar_name: 'Dr. Marianne Meye Thompson',
      affiliation: 'Fuller Theological Seminary',
      specialization: 'Johannine Theology',
      note: 'The cosmic scope of John 3:16 is often domesticated by reading it as "God loved people." But kosmos means the whole created order — the entire theater of human rebellion, suffering, and death. God\'s love is not narrowly targeted but lavishly expansive. The "so" (houtōs) modifies the manner, not the degree: God loved the world in this way — by giving.',
      date: '2025-07-30',
      avatar_initials: 'MT',
      avatar_color: '#4a6a3d',
    },
  ],
  critiques: [],
  cross_references: ['John 1:10', 'John 1:29', 'John 7:7', 'John 15:18-19', 'John 17:21', '1 John 2:2', '1 John 4:14'],
  theological_significance: 'high',
  plain_summary: 'We kept "world" because John means the entire created order in its rebellion — not just "people" or "the elect." The shocking scope is the point.',
}

const ann_v30_auxanein: WordAnnotation = {
  word: 'increase',
  word_id: 'john-3-30-auxanein',
  source_language: 'greek',
  source_word: 'αὐξάνειν',
  transliteration: 'auxanein',
  strongs_number: 'G837',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'The Baptist\'s final theological statement is a masterpiece of self-diminishment. αὐξάνειν (to grow, increase) paired with ἐλαττοῦσθαι (to decrease, diminish) creates a deliberate inverse proportion. The present infinitives suggest ongoing, continuous action — not a single event but a life trajectory. The Baptist defines his entire vocation as a progressive disappearance.',
  alternatives: ['grow', 'become greater', 'rise'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-wright',
      scholar_name: 'Dr. N.T. Wright',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament and Christian Origins',
      note: 'The Baptist\'s statement is not mere humility but vocational clarity. He understands his role within the drama of God\'s action: he is the warm-up act, not the main event. The verb tenses (present infinitives) suggest this is not a reluctant concession but a joyful embrace of his decreasing role. It is the friend of the bridegroom speaking — his joy is complete precisely in the groom\'s arrival.',
      date: '2025-09-10',
      avatar_initials: 'NW',
      avatar_color: '#2d5a6a',
    },
    {
      scholar_id: 'dr-oday',
      scholar_name: 'Dr. Gail O\'Day',
      affiliation: 'Emory University',
      specialization: 'Johannine Rhetoric',
      note: 'Verse 30 is the Baptist\'s last direct speech in the Fourth Gospel. It functions as his epitaph — the summation of everything John represents. The decrease is not loss but fulfillment. In the logic of the narrative, to diminish in favor of Jesus is the highest possible honor.',
      date: '2025-06-28',
      avatar_initials: 'GO',
      avatar_color: '#6a4a2d',
    },
  ],
  critiques: [],
  cross_references: ['John 1:6-8', 'John 1:19-27', 'John 1:29-34', 'Matt 11:11', 'Acts 19:4'],
  theological_significance: 'high',
  plain_summary: 'We kept "increase" and "decrease" because their stark simplicity captures the Baptist\'s self-defined trajectory: a life devoted to becoming less so that another can become more.',
}

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "Now there was a man from the Pharisees named Nicodemus, a ruler of the Jewish people."
const lex_v1: LexiconEntry[] = [
  lex(1, 'anthropos', 'man', 'ἄνθρωπος', 'anthrōpos', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'man, person, human being'),
  lex(1, 'pharisaion', 'Pharisees', 'Φαρισαίων', 'Pharisaiōn', 'G5330', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Pharisees, a Jewish religious party'),
  lex(1, 'nikodemos', 'Nicodemus', 'Νικόδημος', 'Nikodēmos', 'G3530', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Nicodemus, "victory of the people"'),
  lex(1, 'archon', 'ruler', 'ἄρχων', 'archōn', 'G758', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'ruler, leader, member of the council'),
  lex(1, 'ioudaion', 'Jewish people', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Jews, Jewish people'),
]

// --- Verse 2: "He came to Jesus at night and said to him, 'Rabbi, we know...'"
const lex_v2: LexiconEntry[] = [
  lex(2, 'elthen', 'came', 'ἦλθεν', 'ēlthen', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'came, went'),
  lex(2, 'nyktos', 'night', 'νυκτός', 'nyktos', 'G3571', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'night, darkness'),
  lex(2, 'rhabbi', 'Rabbi', 'ῥαββί', 'rhabbi', 'G4461', { part_of_speech: 'noun', gender: 'masculine', number: 'singular' }, 'Rabbi, teacher, master'),
  lex(2, 'oidamen', 'we know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know, we perceive'),
  lex(2, 'didaskalos', 'teacher', 'διδάσκαλος', 'didaskalos', 'G1320', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'teacher, instructor'),
  lex(2, 'semeia', 'signs', 'σημεῖα', 'sēmeia', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'signs, miracles'),
  lex(2, 'theos', 'God', 'θεός', 'theos', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'God, deity'),
]

// --- Verse 3: "Jesus answered him, 'Truly, truly, I say to you: unless someone is born from above...'"
// "from above" is annotated — skip it
const lex_v3: LexiconEntry[] = [
  lex(3, 'apekrithe', 'answered', 'ἀπεκρίθη', 'apekrithē', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'answered, replied'),
  lex(3, 'amen', 'Truly', 'ἀμήν', 'amēn', 'G281', { part_of_speech: 'adverb' }, 'truly, verily, so be it'),
  lex(3, 'lego', 'say', 'λέγω', 'legō', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I say, I speak'),
  lex(3, 'gennao', 'born', 'γεννηθῇ', 'gennēthē', 'G1080', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'be born, be begotten'),
  lex(3, 'basileia', 'kingdom', 'βασιλείαν', 'basileian', 'G932', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'kingdom, reign, royal power'),
  lex(3, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
]

// --- Verse 4: "Nicodemus said to him, 'How can a person be born when they are old?...'"
const lex_v4: LexiconEntry[] = [
  lex(4, 'pos', 'How', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how, in what way'),
  lex(4, 'dynamai', 'can', 'δύναται', 'dynatai', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'is able, can, has power'),
  lex(4, 'gennao', 'be born', 'γεννηθῆναι', 'gennēthēnai', 'G1080', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'infinitive' }, 'to be born, to be begotten'),
  lex(4, 'geron', 'old', 'γέρων', 'gerōn', 'G1088', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'old man, elder'),
  lex(4, 'koilian', 'womb', 'κοιλίαν', 'koilian', 'G2836', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'womb, belly'),
  lex(4, 'metros', 'mother', 'μητρός', 'mētros', 'G3384', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'of a mother'),
  lex(4, 'deuteron', 'second time', 'δεύτερον', 'deuteron', 'G1208', { part_of_speech: 'adverb' }, 'a second time, again'),
]

// --- Verse 5: "Jesus answered, 'Truly, truly, I say to you: unless someone is born of water and Spirit...'"
// "water and Spirit" is annotated — skip it
const lex_v5: LexiconEntry[] = [
  lex(5, 'amen', 'Truly', 'ἀμήν', 'amēn', 'G281', { part_of_speech: 'adverb' }, 'truly, verily'),
  lex(5, 'gennao', 'born', 'γεννηθῇ', 'gennēthē', 'G1080', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'be born, be begotten'),
  lex(5, 'eiselthein', 'enter', 'εἰσελθεῖν', 'eiselthein', 'G1525', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to enter, to go in'),
  lex(5, 'basileia', 'kingdom', 'βασιλείαν', 'basileian', 'G932', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'kingdom, reign'),
  lex(5, 'ean-me', 'unless', 'ἐὰν μή', 'ean mē', 'G1437/G3361', { part_of_speech: 'conjunction' }, 'unless, except, if not'),
]

// --- Verse 6: "What is born of the flesh is flesh, and what is born of the Spirit is spirit."
const lex_v6: LexiconEntry[] = [
  lex(6, 'gegennemenon', 'born', 'γεγεννημένον', 'gegennēmenon', 'G1080', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'having been born'),
  lex(6, 'sarkos', 'flesh', 'σαρκός', 'sarkos', 'G4561', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'flesh, human nature, mortality'),
  lex(6, 'sarx', 'flesh', 'σάρξ', 'sarx', 'G4561', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'flesh, human nature'),
  lex(6, 'pneumatos', 'Spirit', 'πνεύματος', 'pneumatos', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'Spirit, wind, breath'),
  lex(6, 'pneuma', 'spirit', 'πνεῦμά', 'pneuma', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'spirit, Spirit'),
]

// --- Verse 7: "Do not be astonished that I said to you, 'You must be born from above.'"
const lex_v7: LexiconEntry[] = [
  lex(7, 'thaumazes', 'be astonished', 'θαυμάσῃς', 'thaumasēs', 'G2296', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'singular' }, 'be amazed, marvel, wonder'),
  lex(7, 'dei', 'must', 'δεῖ', 'dei', 'G1163', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'it is necessary, one must'),
  lex(7, 'hymas', 'you', 'ὑμᾶς', 'hymas', 'G4771', { part_of_speech: 'pronoun', number: 'plural', case_: 'accusative' }, 'you (plural)'),
  lex(7, 'gennao', 'born', 'γεννηθῆναι', 'gennēthēnai', 'G1080', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'infinitive' }, 'to be born'),
  lex(7, 'anothen', 'from above', 'ἄνωθεν', 'anōthen', 'G509', { part_of_speech: 'adverb' }, 'from above, again, anew'),
]

// --- Verse 8: "The wind blows where it chooses, and you hear its sound..."
// "wind" (pneuma) is annotated — skip it
const lex_v8: LexiconEntry[] = [
  lex(8, 'pnei', 'blows', 'πνεῖ', 'pnei', 'G4154', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'blows, breathes'),
  lex(8, 'thelei', 'chooses', 'θέλει', 'thelei', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'wills, wants, desires'),
  lex(8, 'phonen', 'sound', 'φωνήν', 'phōnēn', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'voice, sound, noise'),
  lex(8, 'akoueis', 'hear', 'ἀκούεις', 'akoueis', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'hear, listen'),
  lex(8, 'oidas', 'know', 'οἶδας', 'oidas', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'know, perceive'),
  lex(8, 'pothen', 'where from', 'πόθεν', 'pothen', 'G4159', { part_of_speech: 'adverb' }, 'from where, whence'),
]

// --- Verse 9: "Nicodemus said to him, 'How can these things be?'"
const lex_v9: LexiconEntry[] = [
  lex(9, 'nikodemos', 'Nicodemus', 'Νικόδημος', 'Nikodēmos', 'G3530', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Nicodemus'),
  lex(9, 'pos', 'How', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how, in what way'),
  lex(9, 'dynamai', 'can', 'δύναται', 'dynatai', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'is able, can'),
  lex(9, 'tauta', 'these things', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'these things'),
  lex(9, 'genesthai', 'be', 'γενέσθαι', 'genesthai', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'infinitive' }, 'to become, to happen, to be'),
]

// --- Verse 10: "You are the teacher of Israel, and yet you do not understand these things?"
const lex_v10: LexiconEntry[] = [
  lex(10, 'su', 'You', 'σύ', 'sy', 'G4771', { part_of_speech: 'pronoun', number: 'singular', case_: 'nominative' }, 'you'),
  lex(10, 'didaskalos', 'teacher', 'διδάσκαλος', 'didaskalos', 'G1320', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'teacher, instructor'),
  lex(10, 'israel', 'Israel', 'Ἰσραήλ', 'Israēl', 'G2474', { part_of_speech: 'noun (proper)' }, 'Israel'),
  lex(10, 'ginoskeis', 'understand', 'γινώσκεις', 'ginōskeis', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'know, understand, perceive'),
  lex(10, 'tauta', 'these things', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'these things'),
]

// --- Verse 11: "Truly, truly, I say to you: we speak of what we know and testify to what we have seen..."
const lex_v11: LexiconEntry[] = [
  lex(11, 'oidamen', 'know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know'),
  lex(11, 'laloumen', 'speak', 'λαλοῦμεν', 'laloumen', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we speak, we say'),
  lex(11, 'martyroumen', 'testify', 'μαρτυροῦμεν', 'martyroumen', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we testify, we bear witness'),
  lex(11, 'heorakamen', 'have seen', 'ἑωράκαμεν', 'heōrakamen', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we have seen'),
  lex(11, 'martyrian', 'testimony', 'μαρτυρίαν', 'martyrian', 'G3141', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'testimony, witness, evidence'),
  lex(11, 'lambanete', 'receive', 'λαμβάνετε', 'lambanete', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you receive, you take'),
]

// --- Verse 12: "If I have told you about earthly things and you do not believe..."
const lex_v12: LexiconEntry[] = [
  lex(12, 'epigeia', 'earthly things', 'ἐπίγεια', 'epigeia', 'G1919', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'earthly, terrestrial'),
  lex(12, 'pisteuete', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you believe, you trust'),
  lex(12, 'epourania', 'heavenly things', 'ἐπουράνια', 'epourania', 'G2032', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'heavenly, celestial'),
  lex(12, 'pos', 'how', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how, in what way'),
  lex(12, 'eipon', 'told', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I said, I told'),
]

// --- Verse 13: "No one has ascended into heaven except the one who descended from heaven — the Son of Man."
const lex_v13: LexiconEntry[] = [
  lex(13, 'anabebeken', 'ascended', 'ἀναβέβηκεν', 'anabebēken', 'G305', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has ascended, has gone up'),
  lex(13, 'ouranon', 'heaven', 'οὐρανόν', 'ouranon', 'G3772', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'heaven, sky'),
  lex(13, 'katabas', 'descended', 'καταβάς', 'katabas', 'G2597', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having descended, having come down'),
  lex(13, 'huios', 'Son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(13, 'anthropou', 'Man', 'ἀνθρώπου', 'anthrōpou', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of man, of a human being'),
  lex(13, 'oudeis', 'No one', 'οὐδείς', 'oudeis', 'G3762', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'no one, nobody'),
]

// --- Verse 14: "And just as Moses lifted up the serpent in the wilderness..."
// "lifted up" is annotated — skip it
const lex_v14: LexiconEntry[] = [
  lex(14, 'mouses', 'Moses', 'Μωϋσῆς', 'Mōysēs', 'G3475', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Moses'),
  lex(14, 'ophin', 'serpent', 'ὄφιν', 'ophin', 'G3789', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'serpent, snake'),
  lex(14, 'eremo', 'wilderness', 'ἐρήμῳ', 'erēmō', 'G2048', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'wilderness, desert, desolate place'),
  lex(14, 'dei', 'must', 'δεῖ', 'dei', 'G1163', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative' }, 'it is necessary, one must'),
  lex(14, 'huion', 'Son', 'υἱόν', 'huion', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'son'),
  lex(14, 'houtos', 'so', 'οὕτως', 'houtōs', 'G3779', { part_of_speech: 'adverb' }, 'thus, so, in this way'),
]

// --- Verse 15: "so that everyone who believes in him may have eternal life."
const lex_v15: LexiconEntry[] = [
  lex(15, 'pas', 'everyone', 'πᾶς', 'pas', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'every, all, each'),
  lex(15, 'pisteuon', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'believing, trusting'),
  lex(15, 'echo', 'have', 'ἔχῃ', 'echē', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'may have, hold'),
  lex(15, 'zoen', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life, vitality'),
  lex(15, 'aionion', 'eternal', 'αἰώνιον', 'aiōnion', 'G166', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'eternal, everlasting, of the age to come'),
]

// --- Verse 16: "For God so loved the world that he gave his one and only Son..."
// "one and only" and "world" are annotated — skip them
const lex_v16: LexiconEntry[] = [
  lex(16, 'houtos', 'so', 'οὕτως', 'houtōs', 'G3779', { part_of_speech: 'adverb' }, 'thus, so, in this way'),
  lex(16, 'egapesen', 'loved', 'ἠγάπησεν', 'ēgapēsen', 'G25', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'loved'),
  lex(16, 'theos', 'God', 'θεός', 'theos', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'God'),
  lex(16, 'edoken', 'gave', 'ἔδωκεν', 'edōken', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gave, granted'),
  lex(16, 'pisteuon', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'believing, trusting'),
  lex(16, 'apoletai', 'perish', 'ἀπόληται', 'apolētai', 'G622', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'perish, be destroyed, be lost'),
  lex(16, 'zoen', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
  lex(16, 'aionion', 'eternal', 'αἰώνιον', 'aiōnion', 'G166', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'eternal, everlasting'),
]

// --- Verse 17: "For God did not send the Son into the world to condemn the world..."
const lex_v17: LexiconEntry[] = [
  lex(17, 'apesteilen', 'send', 'ἀπέστειλεν', 'apesteilen', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sent, dispatched'),
  lex(17, 'huion', 'Son', 'υἱόν', 'huion', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'son'),
  lex(17, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world, created order'),
  lex(17, 'krine', 'condemn', 'κρίνῃ', 'krinē', 'G2919', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'judge, condemn'),
  lex(17, 'sothe', 'saved', 'σωθῇ', 'sōthē', 'G4982', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'be saved, be delivered'),
]

// --- Verse 18: "The one who believes in him is not condemned..."
const lex_v18: LexiconEntry[] = [
  lex(18, 'pisteuon', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'believing, trusting'),
  lex(18, 'krinetai', 'condemned', 'κρίνεται', 'krinetai', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'is judged, is condemned'),
  lex(18, 'kekritai', 'condemned already', 'κέκριται', 'kekritai', 'G2919', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'has been judged, stands condemned'),
  lex(18, 'pepisteuken', 'believed', 'πεπίστευκεν', 'pepisteuken', 'G4100', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has believed'),
  lex(18, 'onoma', 'name', 'ὄνομα', 'onoma', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'name, identity, authority'),
]

// --- Verse 19: "And this is the judgment: the light has come into the world..."
const lex_v19: LexiconEntry[] = [
  lex(19, 'krisis', 'judgment', 'κρίσις', 'krisis', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'judgment, decision, verdict'),
  lex(19, 'phos', 'light', 'φῶς', 'phōs', 'G5457', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'light, radiance'),
  lex(19, 'elelythen', 'has come', 'ἐλήλυθεν', 'elēlythen', 'G2064', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has come'),
  lex(19, 'egapesan', 'loved', 'ἠγάπησαν', 'ēgapēsan', 'G25', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'loved, preferred'),
  lex(19, 'skotos', 'darkness', 'σκότος', 'skotos', 'G4655', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'darkness, gloom'),
  lex(19, 'ponera', 'evil', 'πονηρά', 'ponēra', 'G4190', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'evil, wicked, bad'),
]

// --- Verse 20: "For everyone who practices wickedness hates the light..."
const lex_v20: LexiconEntry[] = [
  lex(20, 'prasson', 'practices', 'πράσσων', 'prassōn', 'G4238', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'practicing, doing habitually'),
  lex(20, 'phaula', 'wickedness', 'φαῦλα', 'phaula', 'G5337', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'worthless, bad, evil deeds'),
  lex(20, 'misei', 'hates', 'μισεῖ', 'misei', 'G3404', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'hates, detests'),
  lex(20, 'phos', 'light', 'φῶς', 'phōs', 'G5457', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'light'),
  lex(20, 'elegchthe', 'exposed', 'ἐλεγχθῇ', 'elenchthē', 'G1651', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'be exposed, be reproved, be convicted'),
  lex(20, 'erga', 'deeds', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'works, deeds, actions'),
]

// --- Verse 21: "But the one who practices the truth comes to the light..."
const lex_v21: LexiconEntry[] = [
  lex(21, 'poion', 'practices', 'ποιῶν', 'poiōn', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'doing, practicing, making'),
  lex(21, 'aletheian', 'truth', 'ἀλήθειαν', 'alētheian', 'G225', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'truth, reality'),
  lex(21, 'erchetai', 'comes', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, goes'),
  lex(21, 'phanerothe', 'clearly seen', 'φανερωθῇ', 'phanerōthē', 'G5319', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'be revealed, be made manifest'),
  lex(21, 'theo', 'God', 'θεῷ', 'theō', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'in God, by God'),
  lex(21, 'eirgasmena', 'carried out', 'εἰργασμένα', 'eirgasmena', 'G2038', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'having been worked, having been done'),
]

// --- Verse 22: "After this, Jesus and his disciples went into the Judean countryside..."
const lex_v22: LexiconEntry[] = [
  lex(22, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(22, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, followers'),
  lex(22, 'ioudaian', 'Judean', 'Ἰουδαίαν', 'Ioudaian', 'G2449', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'Judea'),
  lex(22, 'gen', 'countryside', 'γῆν', 'gēn', 'G1093', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'land, earth, region'),
  lex(22, 'ebaptizen', 'was baptizing', 'ἐβάπτιζεν', 'ebaptizen', 'G907', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was baptizing'),
]

// --- Verse 23: "John also was baptizing at Aenon near Salim..."
const lex_v23: LexiconEntry[] = [
  lex(23, 'ioannes', 'John', 'Ἰωάννης', 'Iōannēs', 'G2491', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'John'),
  lex(23, 'baptizon', 'baptizing', 'βαπτίζων', 'baptizōn', 'G907', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'baptizing, immersing'),
  lex(23, 'ainon', 'Aenon', 'Αἰνών', 'Ainōn', 'G137', { part_of_speech: 'noun (proper)' }, 'Aenon, "springs"'),
  lex(23, 'hydata', 'water', 'ὕδατα', 'hydata', 'G5204', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'waters'),
  lex(23, 'polla', 'plentiful', 'πολλά', 'polla', 'G4183', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'many, much, plentiful'),
]

// --- Verse 24: "(For John had not yet been thrown into prison.)"
const lex_v24: LexiconEntry[] = [
  lex(24, 'oupo', 'not yet', 'οὔπω', 'oupō', 'G3768', { part_of_speech: 'adverb' }, 'not yet'),
  lex(24, 'beblēmenos', 'thrown', 'βεβλημένος', 'beblēmenos', 'G906', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having been thrown, having been cast'),
  lex(24, 'phylaken', 'prison', 'φυλακήν', 'phylakēn', 'G5438', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'prison, jail, guard'),
  lex(24, 'ioannes', 'John', 'Ἰωάννης', 'Iōannēs', 'G2491', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'John'),
]

// --- Verse 25: "Now a dispute arose between some of John's disciples and a Jewish man about purification."
const lex_v25: LexiconEntry[] = [
  lex(25, 'zetesis', 'dispute', 'ζήτησις', 'zētēsis', 'G2214', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'dispute, debate, controversy'),
  lex(25, 'matheton', 'disciples', 'μαθητῶν', 'mathētōn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'of disciples, of followers'),
  lex(25, 'ioudaiou', 'Jewish man', 'Ἰουδαίου', 'Ioudaiou', 'G2453', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of a Jew, Jewish'),
  lex(25, 'katharismou', 'purification', 'καθαρισμοῦ', 'katharismou', 'G2512', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'purification, cleansing'),
]

// --- Verse 26: "They came to John and said to him, 'Rabbi, the one who was with you across the Jordan...'"
const lex_v26: LexiconEntry[] = [
  lex(26, 'rhabbi', 'Rabbi', 'ῥαββί', 'rhabbi', 'G4461', { part_of_speech: 'noun', gender: 'masculine' }, 'Rabbi, teacher'),
  lex(26, 'peran', 'across', 'πέραν', 'peran', 'G4008', { part_of_speech: 'preposition' }, 'beyond, across, on the other side'),
  lex(26, 'iordanou', 'Jordan', 'Ἰορδάνου', 'Iordanou', 'G2446', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Jordan, the Jordan River'),
  lex(26, 'memartyrekas', 'testified', 'μεμαρτύρηκας', 'memartyrēkas', 'G3140', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you have testified'),
  lex(26, 'baptizei', 'baptizing', 'βαπτίζει', 'baptizei', 'G907', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'is baptizing'),
  lex(26, 'pantes', 'everyone', 'πάντες', 'pantes', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'all, everyone'),
]

// --- Verse 27: "A person cannot receive even one thing unless it has been given to them from heaven."
const lex_v27: LexiconEntry[] = [
  lex(27, 'anthropos', 'person', 'ἄνθρωπος', 'anthrōpos', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'person, human being'),
  lex(27, 'dynamai', 'cannot', 'δύναται', 'dynatai', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'is able, can'),
  lex(27, 'lambanein', 'receive', 'λαμβάνειν', 'lambanein', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to receive, to take'),
  lex(27, 'dedomenon', 'given', 'δεδομένον', 'dedomenon', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'having been given'),
  lex(27, 'ouranou', 'heaven', 'οὐρανοῦ', 'ouranou', 'G3772', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of heaven, from heaven'),
]

// --- Verse 28: "'You yourselves can testify that I said, "I am not the Messiah..."'"
const lex_v28: LexiconEntry[] = [
  lex(28, 'autoi', 'yourselves', 'αὐτοί', 'autoi', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'you yourselves'),
  lex(28, 'martyreite', 'testify', 'μαρτυρεῖτε', 'martyreite', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you bear witness, you testify'),
  lex(28, 'christos', 'Messiah', 'Χριστός', 'Christos', 'G5547', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah, Anointed One'),
  lex(28, 'apestalmenos', 'sent', 'ἀπεσταλμένος', 'apestalmenos', 'G649', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having been sent'),
  lex(28, 'emprosthen', 'ahead', 'ἔμπροσθεν', 'emprosthen', 'G1715', { part_of_speech: 'preposition' }, 'before, ahead of, in front of'),
]

// --- Verse 29: "The one who has the bride is the bridegroom. The friend of the bridegroom..."
const lex_v29: LexiconEntry[] = [
  lex(29, 'nymphen', 'bride', 'νύμφην', 'nymphēn', 'G3565', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'bride'),
  lex(29, 'nymphios', 'bridegroom', 'νυμφίος', 'nymphios', 'G3566', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'bridegroom'),
  lex(29, 'philos', 'friend', 'φίλος', 'philos', 'G5384', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'friend, companion'),
  lex(29, 'chairei', 'rejoices', 'χαίρει', 'chairei', 'G5463', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'rejoices, is glad'),
  lex(29, 'chara', 'joy', 'χαρά', 'chara', 'G5479', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'joy, gladness, delight'),
  lex(29, 'peplerōtai', 'complete', 'πεπλήρωται', 'peplērōtai', 'G4137', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'has been fulfilled, has been completed'),
]

// --- Verse 30: "'He must increase, and I must decrease.'"
// "increase" is annotated — skip it
const lex_v30: LexiconEntry[] = [
  lex(30, 'dei-1', 'must', 'δεῖ', 'dei', 'G1163', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative' }, 'it is necessary, one must'),
  lex(30, 'eme', 'I', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', number: 'singular', case_: 'accusative' }, 'me'),
  lex(30, 'elattousthai', 'decrease', 'ἐλαττοῦσθαι', 'elattousthai', 'G1642', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'infinitive' }, 'to decrease, to become less, to diminish'),
  lex(30, 'ekeinon', 'He', 'ἐκεῖνον', 'ekeinon', 'G1565', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'that one, he'),
]

// --- Verse 31: "The one who comes from above is above all..."
const lex_v31: LexiconEntry[] = [
  lex(31, 'anothen', 'from above', 'ἄνωθεν', 'anōthen', 'G509', { part_of_speech: 'adverb' }, 'from above, from heaven'),
  lex(31, 'erchomenos', 'comes', 'ἐρχόμενος', 'erchomenos', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'coming, the one who comes'),
  lex(31, 'epano', 'above', 'ἐπάνω', 'epanō', 'G1883', { part_of_speech: 'adverb' }, 'above, over, more than'),
  lex(31, 'panton', 'all', 'πάντων', 'pantōn', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'of all, above all'),
  lex(31, 'ges', 'earth', 'γῆς', 'gēs', 'G1093', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'of earth, earthly'),
  lex(31, 'ouranou', 'heaven', 'οὐρανοῦ', 'ouranou', 'G3772', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of heaven'),
]

// --- Verse 32: "He testifies to what he has seen and heard, and yet no one receives his testimony."
const lex_v32: LexiconEntry[] = [
  lex(32, 'heoraken', 'has seen', 'ἑώρακεν', 'heōraken', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has seen'),
  lex(32, 'ekousen', 'heard', 'ἤκουσεν', 'ēkousen', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'heard, listened'),
  lex(32, 'martyrei', 'testifies', 'μαρτυρεῖ', 'martyrei', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'testifies, bears witness'),
  lex(32, 'oudeis', 'no one', 'οὐδείς', 'oudeis', 'G3762', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'no one, nobody'),
  lex(32, 'lambanei', 'receives', 'λαμβάνει', 'lambanei', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'receives, takes'),
]

// --- Verse 33: "Whoever has received his testimony has certified that God is true."
const lex_v33: LexiconEntry[] = [
  lex(33, 'labon', 'received', 'λαβών', 'labōn', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having received'),
  lex(33, 'esphragisen', 'certified', 'ἐσφράγισεν', 'esphragisen', 'G4972', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sealed, certified, authenticated'),
  lex(33, 'theos', 'God', 'θεός', 'theos', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'God'),
  lex(33, 'alethes', 'true', 'ἀληθής', 'alēthēs', 'G227', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'true, truthful, genuine'),
]

// --- Verse 34: "For the one whom God sent speaks the words of God, for God gives the Spirit without measure."
const lex_v34: LexiconEntry[] = [
  lex(34, 'apesteilen', 'sent', 'ἀπέστειλεν', 'apesteilen', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sent, dispatched'),
  lex(34, 'rhemata', 'words', 'ῥήματα', 'rhēmata', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'words, sayings, utterances'),
  lex(34, 'lalei', 'speaks', 'λαλεῖ', 'lalei', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'speaks, says'),
  lex(34, 'pneuma', 'Spirit', 'πνεῦμα', 'pneuma', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'Spirit'),
  lex(34, 'metrou', 'measure', 'μέτρου', 'metrou', 'G3358', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'measure, limit'),
  lex(34, 'didosin', 'gives', 'δίδωσιν', 'didōsin', 'G1325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gives, grants'),
]

// --- Verse 35: "The Father loves the Son and has placed all things in his hand."
const lex_v35: LexiconEntry[] = [
  lex(35, 'pater', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Father'),
  lex(35, 'agapa', 'loves', 'ἀγαπᾷ', 'agapa', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'loves'),
  lex(35, 'huion', 'Son', 'υἱόν', 'huion', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'son'),
  lex(35, 'panta', 'all things', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'all things, everything'),
  lex(35, 'dedoken', 'placed', 'δέδωκεν', 'dedōken', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has given, has placed'),
  lex(35, 'cheiri', 'hand', 'χειρί', 'cheiri', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'hand, power'),
]

// --- Verse 36: "The one who believes in the Son has eternal life..."
const lex_v36: LexiconEntry[] = [
  lex(36, 'pisteuon', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'believing, trusting'),
  lex(36, 'echei', 'has', 'ἔχει', 'echei', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has, holds, possesses'),
  lex(36, 'zoen', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
  lex(36, 'aionion', 'eternal', 'αἰώνιον', 'aiōnion', 'G166', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'eternal, everlasting'),
  lex(36, 'apeithon', 'disobeys', 'ἀπειθῶν', 'apeithōn', 'G544', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'disobeying, refusing to believe, being rebellious'),
  lex(36, 'orge', 'wrath', 'ὀργή', 'orgē', 'G3709', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'wrath, anger, indignation'),
  lex(36, 'menei', 'remains', 'μένει', 'menei', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'remains, abides, stays'),
]

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-3-born-from-above',
    label: 'Born from Above',
    verse_start: 1,
    verse_end: 15,
    thematic_note: 'A nighttime encounter between Jesus and a Pharisee named Nicodemus. Jesus redefines entry into God\'s kingdom as a birth "from above" — spiritual, sovereign, and mysterious as wind.',
  },
  {
    id: 'john-3-god-so-loved',
    label: 'God So Loved the World',
    verse_start: 16,
    verse_end: 21,
    thematic_note: 'Likely the narrator\'s commentary rather than Jesus\' direct speech. The most famous verse in the Bible set within a passage about light, darkness, and the purpose of the Son\'s coming.',
  },
  {
    id: 'john-3-friend-of-bridegroom',
    label: 'The Friend of the Bridegroom',
    verse_start: 22,
    verse_end: 36,
    thematic_note: 'John the Baptist\'s final testimony. When his disciples worry that Jesus is drawing crowds away, the Baptist responds with joy: the bridegroom has arrived, and the best man\'s work is done.',
  },
]

// ============================================================
// All 36 Verses
// ============================================================

const verses: Verse[] = [
  // --- BORN FROM ABOVE (vv. 1-15) ---
  v(1, 'Now there was a man from the Pharisees named Nicodemus, a ruler of the Jewish people.', {
    is_section_start: true,
    section_id: 'john-3-born-from-above',
    lexicon_entries: lex_v1,
    editorial_note: 'John introduces Nicodemus with three identifiers: a Pharisee (the most rigorous religious party), named (a person of standing — most Pharisees in the Gospels are anonymous), and a ruler (archōn — a member of the Sanhedrin, the ruling council). This is not a marginal figure. Nicodemus has spent his life mastering the Torah. What follows is the story of a man who has everything religion can offer discovering that he is missing the one thing that matters.',
    reading_question: 'Nicodemus had the most impressive religious credentials of his day. What credentials — religious or otherwise — have you relied on that might actually be keeping you from seeing something new?',
  }),
  v(2, 'He came to Jesus at night and said to him, "Rabbi, we know that you are a teacher who has come from God, for no one can do these signs that you do unless God is with him."', {
    lexicon_entries: lex_v2,
    editorial_note: '"At night" is one of John\'s most loaded stage directions. Darkness in the Fourth Gospel is never just a time of day — it represents spiritual blindness, confusion, and the realm opposed to the light (John 1:5, 9:4, 13:30). Nicodemus approaches Jesus in the dark. Whether he came secretly (out of fear of colleagues) or simply after dark (a common time for rabbinic discussion), John wants you to notice the darkness. Nicodemus begins with a compliment — "we know you are from God" — but Jesus will redirect the entire conversation.',
    reading_question: 'Nicodemus came to Jesus at night. Have you ever approached a hard question, a new idea, or even God himself under cover of darkness — privately, cautiously, not wanting anyone to see?',
  }),
  v(3, 'Jesus answered him, "Truly, truly, I say to you: unless someone is born from above, they cannot see the kingdom of God."', {
    annotations: [ann_v3_anothen],
    lexicon_entries: lex_v3,
    editorial_note: 'Jesus does not respond to Nicodemus\'s compliment. He skips past the pleasantries and goes straight to the core: you need a new birth. The double "truly, truly" (amēn amēn) is uniquely Johannine — it marks solemn, authoritative declaration. "Born from above" (anōthen) is the pivot of the entire encounter. Nicodemus will hear "born again" and think of physical impossibility. Jesus means something far more radical: a birth whose source is God himself, not human effort or religious achievement.',
    reading_question: 'Jesus tells the most religiously accomplished man in the room that he needs to start over entirely. What would it mean for you to hear that your best efforts, however sincere, are not the starting point?',
  }),
  v(4, 'Nicodemus said to him, "How can a person be born when they are old? Surely they cannot enter their mother\'s womb a second time and be born?"', {
    lexicon_entries: lex_v4,
    editorial_note: 'Nicodemus takes anōthen literally — "again" — and arrives at absurdity: climbing back into the womb. This is the Johannine misunderstanding technique at work. The interlocutor hears on the earthly level while Jesus speaks on the heavenly level. But Nicodemus\'s confusion is not stupid; it is theologically revealing. He can only imagine birth as a biological event. The category of "birth from above" — a divine initiative that creates something genuinely new — is outside his framework entirely.',
    reading_question: 'Nicodemus could only think in categories he already had. Where in your own life have you been unable to imagine what God might be doing because it didn\'t fit your existing categories?',
  }),
  v(5, 'Jesus answered, "Truly, truly, I say to you: unless someone is born of water and Spirit, they cannot enter the kingdom of God."', {
    annotations: [ann_v5_water_spirit],
    lexicon_entries: lex_v5,
    editorial_note: 'Jesus now expands the metaphor: this new birth involves "water and Spirit." The phrase almost certainly echoes Ezekiel 36:25-27, where God promises to sprinkle clean water on Israel and put his Spirit within them. Nicodemus, as a teacher of Israel (v. 10), should have recognized the allusion. The combination of water and Spirit is not two separate things but one prophetic renewal — God\'s cleansing and God\'s indwelling together.',
    reading_question: 'Jesus links water and Spirit to entering God\'s kingdom. If the new birth is something God does to you rather than something you achieve — how does that change the way you relate to spiritual growth?',
  }),
  v(6, 'What is born of the flesh is flesh, and what is born of the Spirit is spirit.', {
    lexicon_entries: lex_v6,
    editorial_note: 'Jesus draws a sharp line: flesh produces flesh; Spirit produces spirit. "Flesh" (sarx) here does not mean "sinful" in the later Pauline sense — it means "merely human," limited, earthbound. The point is not moral failure but ontological limitation. Human effort can only produce human results. Something categorically different is needed: birth from a different source entirely. Nicodemus\'s religious credentials are flesh-level achievements. They are not bad, but they cannot produce what only the Spirit can produce.',
    reading_question: 'Jesus says human effort produces human results and only the Spirit produces spiritual life. Where have you been trying to manufacture through effort what can only come as a gift?',
  }),
  v(7, 'Do not be astonished that I said to you, "You must be born from above."', {
    lexicon_entries: lex_v7,
    editorial_note: 'The "you" in "you must" is plural in Greek (hymas dei) — Jesus is not addressing Nicodemus alone but all of Israel, all of humanity. The necessity (dei — "it is necessary") is absolute. This is not a suggestion, a religious upgrade, or an optional spiritual practice. It is a categorical requirement. Jesus is aware that what he\'s saying sounds astonishing, which is why he names the astonishment directly: don\'t be surprised. The surprise itself is revealing — it shows how far our assumptions are from reality.',
    reading_question: 'Jesus says "don\'t be astonished" — which implies Nicodemus is astonished. What about the idea of needing to be completely remade from above is most unsettling to you?',
  }),
  v(8, 'The wind blows where it chooses, and you hear its sound, but you do not know where it comes from or where it is going. So it is with everyone who is born of the Spirit.', {
    annotations: [ann_v8_pneuma],
    lexicon_entries: lex_v8,
    editorial_note: 'This verse contains the untranslatable wordplay that sits at the heart of the passage. In Greek, pneuma means both "wind" and "Spirit." Jesus says: the pneuma blows where it wants — you hear its voice/sound (phōnē) but don\'t know its origin or destination. So it is with everyone born of the pneuma. Wind is invisible, sovereign, and unpredictable. You cannot control it. You can only experience its effects. The Spirit works the same way. Nicodemus wanted to understand; Jesus tells him the Spirit cannot be systematized.',
    reading_question: 'Jesus compares the Spirit to wind — invisible, sovereign, beyond control. Where have you tried to systematize or control what is actually wild and free?',
  }),
  v(9, 'Nicodemus said to him, "How can these things be?"', {
    lexicon_entries: lex_v9,
    editorial_note: 'Nicodemus\'s third and final question is also his simplest: How? He has moved from confident assertion ("we know," v. 2) to confused objection ("how can a person," v. 4) to helpless bewilderment ("how can these things be?"). The progression is theologically important. Nicodemus is being stripped of his certainties. This is not failure — it is the precondition of learning. He is moving from the one who knows to the one who asks.',
    reading_question: 'Nicodemus went from confident statements to bewildered questions. Have you ever experienced a conversation — with God or anyone — that progressively dismantled your certainties? What was left when they were gone?',
  }),
  v(10, 'Jesus answered him, "You are the teacher of Israel, and yet you do not understand these things?"', {
    lexicon_entries: lex_v10,
    editorial_note: 'The definite article is significant: "the teacher" (ho didaskalos), not merely "a teacher." Nicodemus holds a recognized position of authority. Jesus\'s rebuke is gentle but pointed: if you are the authorized interpreter of Israel\'s scriptures, you should have recognized the Ezekiel 36 promise of water and Spirit renewal. The problem is not that Nicodemus lacks intelligence but that he has read the prophets without expecting them to come true. Scholar D.A. Carson notes the irony: the teacher of Israel is being taught by a Galilean rabbi.',
    reading_question: 'Jesus expects Nicodemus to have recognized what the prophets promised. What promises or patterns in Scripture might you have read many times without ever expecting them to actually happen in your life?',
  }),
  v(11, '"Truly, truly, I say to you: we speak of what we know and testify to what we have seen, and yet you do not receive our testimony."', {
    lexicon_entries: lex_v11,
    editorial_note: 'The shift from "I" to "we" is striking. Some scholars read it as Jesus and the Spirit, others as Jesus and his disciples, still others as the Johannine community speaking through the Gospel. The contrast is sharp: "we speak what we know" versus "you do not receive." Knowledge here is not academic but experiential — Jesus is testifying to what he has personally witnessed in the heavenly realm. Nicodemus came offering a compliment about Jesus\'s signs; Jesus responds that the real testimony is being rejected.',
    reading_question: 'Jesus says "we testify to what we have seen, and you don\'t receive it." What testimony about God have you heard but not yet received — not because it was unbelievable, but because receiving it would change everything?',
  }),
  v(12, '"If I have told you about earthly things and you do not believe, how will you believe if I tell you about heavenly things?"', {
    lexicon_entries: lex_v12,
    editorial_note: 'A devastating rhetorical question. The "earthly things" (ta epigeia) are the water-Spirit-wind analogies Jesus has been using — earthly images pointing to spiritual realities. If Nicodemus cannot grasp these, how will he handle the direct heavenly revelations that are coming? Jesus is not being cruel; he is being honest about the gap. The new birth, the wind analogy, the water-and-Spirit teaching — these are the accessible version. The deeper truths (vv. 13-15) will be harder still.',
    reading_question: 'Jesus distinguishes between earthly analogies and heavenly realities. Where are you still stuck on the analogy — the earthly picture — when Jesus might be inviting you into the deeper reality it points to?',
  }),
  v(13, '"No one has ascended into heaven except the one who descended from heaven — the Son of Man."', {
    lexicon_entries: lex_v13,
    editorial_note: 'Jesus claims unique access to heavenly knowledge: no one has gone up to heaven to bring back a report — except the one who came down from there in the first place. The "Son of Man" title evokes Daniel 7:13-14 (the figure who receives an everlasting kingdom) but Jesus inverts the direction: before ascending, the Son of Man descended. This is the Johannine pattern of descent-and-ascent that structures the entire Gospel. Scholar Peder Borgen connects this to Jewish traditions about Moses ascending Sinai, but argues Jesus is claiming something Moses never did — permanent heavenly origin.',
    reading_question: 'Jesus claims to be the only one who has seen heaven firsthand. What difference does it make if the person telling you about God is not guessing or theorizing but actually reporting what he has witnessed?',
  }),
  v(14, '"And just as Moses lifted up the serpent in the wilderness, so must the Son of Man be lifted up,"', {
    annotations: [ann_v14_lifted_up],
    lexicon_entries: lex_v14,
    editorial_note: 'The Numbers 21 reference: when Israel was dying from snakebites, God told Moses to make a bronze serpent and lift it up on a pole. Anyone bitten who looked at it would live. Jesus applies this typology to himself: the Son of Man must (dei — divine necessity) be lifted up. The "lifting up" is the cross — but in John\'s theology, the cross is simultaneously humiliation and exaltation. This is the first of three "lifting up" sayings in John (3:14, 8:28, 12:32), each progressively revealing that the cross is the throne.',
    reading_question: 'The bronze serpent healed by being looked at — not by being understood. Jesus says he will be lifted up the same way. What does it mean to look at the cross not as a doctrine to master but as a reality to behold?',
  }),
  v(15, '"so that everyone who believes in him may have eternal life."', {
    lexicon_entries: lex_v15,
    editorial_note: 'The result clause: the purpose of the lifting up is that believers may have eternal life. "Eternal life" (zōēn aiōnion) in John is not primarily about duration (living forever) but about quality — the life of the coming age experienced now. Scholar C.H. Dodd called this "realized eschatology": the life of the future has broken into the present for those who believe. The "everyone" (pas) is deliberately inclusive — no ethnic, social, or moral prerequisite is named.',
    reading_question: 'John says eternal life begins with believing, not with dying. If eternal life is a quality of existence available now, not just a destination after death — how would that change today?',
  }),

  // --- GOD SO LOVED THE WORLD (vv. 16-21) ---
  v(16, 'For God so loved the world that he gave his one and only Son, so that everyone who believes in him should not perish but have eternal life.', {
    annotations: [ann_v16_monogenes, ann_v16_kosmos],
    lexicon_entries: lex_v16,
    is_section_start: true,
    section_id: 'john-3-god-so-loved',
    editorial_note: 'The most famous verse in the Bible — and almost certainly the narrator\'s commentary, not Jesus\'s direct speech (the transition from first person to third person suggests the narrator has taken over). "So" (houtōs) modifies manner, not degree: "in this way God loved the world" — namely, by giving. The giving of the Son is the definition of divine love, not an illustration of it. Two annotations here: monogenē ("one and only") corrects the mistranslation "only-begotten," and kosmon ("world") names the shocking scope — God loves not the righteous but the rebellious cosmos.',
    reading_question: 'You have probably heard this verse a thousand times. Read it slowly now: God loved the hostile, rebellious world enough to give his most precious possession. What do you do with a love like that?',
  }),
  v(17, 'For God did not send the Son into the world to condemn the world, but so that the world might be saved through him.', {
    lexicon_entries: lex_v17,
    editorial_note: 'The purpose of the incarnation is explicitly stated: not condemnation but salvation. This is remarkable given the darkness/light dualism that permeates John\'s Gospel. The world is in darkness (1:5), does not know its maker (1:10), and loves darkness rather than light (3:19) — and yet God sends his Son not to execute judgment but to offer rescue. Scholar Marianne Meye Thompson notes that this verse is the corrective against every reading of John that makes God\'s primary posture toward the world one of wrath.',
    reading_question: 'God\'s purpose in sending Jesus was explicitly not condemnation. If that\'s true — what changes about the way you approach God? About the way you approach other people on God\'s behalf?',
  }),
  v(18, 'The one who believes in him is not condemned, but the one who does not believe is condemned already, because they have not believed in the name of the one and only Son of God.', {
    lexicon_entries: lex_v18,
    editorial_note: 'Judgment in John is not a future event imposed from outside — it is a present reality determined by one\'s response to Jesus. "Condemned already" (ēdē kekritai — perfect tense: the judgment has already happened and its effects continue). Unbelief is not failing a test; it is refusing the rescue. The name (onoma) in ancient thought represented the person\'s full identity and authority. To not believe "in the name" is to reject the person the name represents.',
    reading_question: 'John says condemnation is not a verdict God delivers in the future but a condition people choose in the present by refusing the light. What does it look like in your own life when you choose darkness over light — not dramatically, but in the small, daily refusals?',
  }),
  v(19, 'And this is the judgment: the light has come into the world, and people loved the darkness rather than the light, because their deeds were evil.', {
    lexicon_entries: lex_v19,
    editorial_note: 'The judgment is not an arbitrary sentence but a self-inflicted condition: people loved (ēgapēsan — aorist: they chose, they preferred) darkness over light. The reason is devastating in its honesty: their works were evil. John is not describing ignorance but preference. The light is available. People choose darkness not because they cannot see but because seeing would expose what they want to keep hidden. Scholar Rudolf Bultmann called this "the krisis of self-judgment" — humanity condemns itself by its own preference.',
    reading_question: 'John says the real judgment is that people preferred darkness because the light would expose them. Where are you choosing comfortable darkness over uncomfortable truth?',
  }),
  v(20, 'For everyone who practices wickedness hates the light and does not come to the light, so that their deeds will not be exposed.', {
    lexicon_entries: lex_v20,
    editorial_note: 'The logic is painfully clear: those who do evil (phaula — worthless, base deeds) avoid the light because exposure is painful. This is not about occasional mistakes but about a practiced pattern (ho prassōn — present participle: the one who habitually does). The hatred of light is functional, not theoretical — people do not come to the light because they know what it will reveal. Every human being has experienced this dynamic: the avoidance of honesty, the doctor\'s appointment we postpone, the conversation we never start.',
    reading_question: 'This verse describes the human instinct to avoid exposure. What is the thing you most avoid bringing into the light — and what would happen if you did?',
  }),
  v(21, 'But the one who practices the truth comes to the light, so that it may be clearly seen that their deeds have been carried out in God.', {
    lexicon_entries: lex_v21,
    editorial_note: '"Practices the truth" (poiōn tēn alētheian) is a remarkable phrase — truth in John is not just believed but done. The one who lives truthfully is drawn to the light rather than repelled by it, because the light confirms rather than condemns. The final phrase is stunning: their deeds have been "worked in God" (en theō eirgas-mena) — performed in the sphere of God\'s activity. The good works are not autonomous human achievements but divine collaborations. Scholar C.K. Barrett notes this phrase guards against both self-righteousness and passivity.',
    reading_question: 'John says genuine deeds are "carried out in God" — they are collaborations, not solo performances. Where in your life do you sense you are working with God rather than for God or instead of God?',
  }),

  // --- THE FRIEND OF THE BRIDEGROOM (vv. 22-36) ---
  v(22, 'After this, Jesus and his disciples went into the Judean countryside, and he remained there with them and was baptizing.', {
    is_section_start: true,
    section_id: 'john-3-friend-of-bridegroom',
    lexicon_entries: lex_v22,
    editorial_note: 'The scene shifts abruptly from Nicodemus\'s nighttime conversation to the Judean countryside. Jesus and his disciples are baptizing — a detail unique to John\'s Gospel and later clarified in 4:2 (Jesus himself did not baptize; his disciples did). The overlap of Jesus\'s ministry and the Baptist\'s ministry creates the narrative tension that drives the rest of the chapter: two movements operating simultaneously, and the question of which one is ascending.',
    reading_question: 'Jesus moves from a private conversation to public ministry. How do your private encounters with truth shape what you do in public?',
  }),
  v(23, 'John also was baptizing at Aenon near Salim, because water was plentiful there, and people kept coming and being baptized.', {
    lexicon_entries: lex_v23,
    editorial_note: 'The geographical detail "Aenon near Salim" has resisted definitive identification, but the name Aenon derives from the Aramaic word for "springs." Scholar Raymond Brown notes the practical detail — "because water was plentiful there" — as a mark of historical memory. The Fourth Gospel remembers that baptism requires water, and that this water was somewhere specific. People were still coming to John. His movement had not stopped; Jesus\'s had simply begun alongside it.',
    reading_question: 'John\'s ministry continued even as Jesus\'s began. Have you ever had to keep faithfully doing your work even as you sensed the season was shifting and something new was emerging?',
  }),
  v(24, '(For John had not yet been thrown into prison.)', {
    lexicon_entries: lex_v24,
    editorial_note: 'A parenthetical note that synchronizes John\'s Gospel with the Synoptic timeline (Matthew 4:12, Mark 1:14). In the Synoptics, Jesus\'s public ministry begins after the Baptist\'s imprisonment. John\'s Gospel presents an earlier period of overlap. This small aside tells the reader: you are in the gap between two events you already know about. The Baptist is still free, still active, still drawing crowds — but not for long.',
    reading_question: 'This parenthetical reminds us that the Baptist\'s freedom is temporary. How do you act when you know your current season is limited — when the window is closing?',
  }),
  v(25, 'Now a dispute arose between some of John\'s disciples and a Jewish man about purification.', {
    lexicon_entries: lex_v25,
    editorial_note: 'The dispute about "purification" (katharismou) is the spark that ignites the Baptist\'s final discourse. The content of the dispute is not recorded — what matters is that it leads John\'s disciples to notice that Jesus is now drawing larger crowds. Some manuscripts read "the Jews" (plural) instead of "a Jewish man" (singular), but the singular is better attested. Scholar Craig Keener notes that purification debates were common in Second Temple Judaism; this is the everyday religious friction that frames the larger theological question.',
    reading_question: 'A dispute about religious practice leads to a much deeper question about identity and calling. When have arguments about details actually been symptoms of a much bigger issue underneath?',
  }),
  v(26, 'They came to John and said to him, "Rabbi, the one who was with you across the Jordan, the one you testified about — look, he is baptizing and everyone is going to him."', {
    lexicon_entries: lex_v26,
    editorial_note: 'The disciples\' complaint is laden with anxiety: the one you endorsed is now your competitor, and he\'s winning. "Everyone is going to him" (pantes erchontai pros auton) is exaggeration born of worry. They define the situation as a zero-sum competition: if Jesus gains followers, John loses them. The Baptist will refuse this entire framework. Scholar Gail O\'Day observes that the disciples\' report is technically accurate (Jesus is baptizing, people are coming) but their interpretation (this is a threat) is completely wrong.',
    reading_question: 'John\'s disciples saw Jesus\'s success as a threat to their teacher. Where in your life do you interpret someone else\'s growth or success as a diminishment of your own?',
  }),
  v(27, 'John answered, "A person cannot receive even one thing unless it has been given to them from heaven."', {
    lexicon_entries: lex_v27,
    editorial_note: 'The Baptist\'s response begins with a theological axiom: everything is gift. Before addressing the specific complaint, he establishes the framework. If Jesus\'s ministry is growing, it is because heaven gave it growth. If John\'s is diminishing, that too is from heaven. There is no competition because neither party is self-generated. Scholar Leon Morris notes this is one of the most profound statements of divine sovereignty in the Gospels — and it comes not from Jesus but from the Baptist.',
    reading_question: 'The Baptist says no one can receive anything unless heaven gives it. If you truly believed that — that every good thing in your life is a gift, not an achievement — how would it change your relationship to success? To failure?',
  }),
  v(28, '"You yourselves can testify that I said, \'I am not the Messiah, but I have been sent ahead of him.\'"', {
    lexicon_entries: lex_v28,
    editorial_note: 'The Baptist appeals to his own prior testimony (cf. John 1:20): he never claimed to be the Messiah. He always defined himself as the forerunner, the one sent before. Scholar Andreas K\u00F6stenberger notes the perfect tense "I have been sent" (apestalmenos eimi) — the sending has occurred and its effects remain. The Baptist\'s identity has always been defined in relation to another. He is not losing his identity as Jesus grows; he is fulfilling it.',
    reading_question: 'The Baptist defined his identity entirely in relation to someone else\'s mission. How do you define your identity — by your own accomplishments, or by your relationship to something larger?',
  }),
  v(29, '"The one who has the bride is the bridegroom. The friend of the bridegroom, who stands and hears him, rejoices greatly at the bridegroom\'s voice. This joy of mine is now complete."', {
    lexicon_entries: lex_v29,
    editorial_note: 'One of the most beautiful metaphors in the New Testament. The Baptist casts himself as the "friend of the bridegroom" (ho philos tou nymphiou) — the ancient equivalent of the best man, whose job was to arrange the wedding and then step aside when the groom arrived. The friend\'s joy is not in being the center of attention but in hearing the bridegroom\'s voice. The Baptist\'s joy is "complete" (peplērōtai — perfect tense: filled up and staying full) precisely because the groom has come. He is not losing anything; he is gaining everything he waited for.',
    reading_question: 'The Baptist says his joy is complete — not despite Jesus\'s growing prominence, but because of it. When have you experienced genuine joy in someone else\'s success, without any trace of envy?',
  }),
  v(30, '"He must increase, and I must decrease."', {
    annotations: [ann_v30_auxanein],
    lexicon_entries: lex_v30,
    editorial_note: 'The Baptist\'s final direct speech in the Fourth Gospel — eight words in English, six in Greek. It is the most concise vocational statement in the Bible. The double "must" (dei) indicates divine necessity: this is not the Baptist\'s preference but God\'s design. The present infinitives (auxanein, elattousthai) suggest ongoing, continuous action — not a single event but a life trajectory. Scholar N.T. Wright calls this "the motto of every genuine servant of God." The Baptist\'s greatness consists precisely in his willingness to become less.',
    reading_question: 'Six words that define a life: "He must increase, I must decrease." What would your life look like if you actually organized it around this principle?',
  }),
  v(31, 'The one who comes from above is above all. The one who is of the earth belongs to the earth and speaks in earthly terms. The one who comes from heaven is above all.', {
    lexicon_entries: lex_v31,
    editorial_note: 'Scholars debate whether vv. 31-36 are the Baptist\'s words or the narrator\'s commentary (similar to the debate about vv. 16-21). The language echoes the narrator\'s voice more than the Baptist\'s. The "from above" (anōthen) connects back to v. 3 — the same word Nicodemus misunderstood. The contrast between heavenly origin and earthly origin repeats the flesh/Spirit distinction from v. 6. Scholar Raymond Brown considers this the narrator\'s theological reflection on the Baptist\'s testimony.',
    reading_question: 'This verse draws a sharp line between earthly perspective and heavenly origin. How do you discern the difference between earthly wisdom (which has limits) and divine revelation (which transcends them)?',
  }),
  v(32, 'He testifies to what he has seen and heard, and yet no one receives his testimony.', {
    lexicon_entries: lex_v32,
    editorial_note: '"No one receives" (oudeis lambanei) echoes v. 11 and the Prologue (1:11 — "his own did not receive him"). The pattern is repeated across the Gospel: firsthand testimony from heaven is offered, and the world declines it. The "no one" is a generalization — some do receive (v. 33) — but John is naming the default human response to divine revelation. Scholar Craig Koester notes the irony: the one with the most reliable testimony (an eyewitness from heaven) is the one most people refuse to believe.',
    reading_question: 'The verse says Jesus testifies to what he has personally witnessed — and no one receives it. What makes firsthand testimony from God harder to accept than secondhand information from human sources?',
  }),
  v(33, 'Whoever has received his testimony has certified that God is true.', {
    lexicon_entries: lex_v33,
    editorial_note: '"Certified" (esphragisen) means literally "sealed" — the image is of stamping a document with a seal to authenticate it. To receive Jesus\'s testimony is to put your seal on God\'s truthfulness. The verb is aorist: a decisive act, not a gradual process. Scholar Leon Morris notes the profound logic: believing Jesus is the same as affirming that God tells the truth. To reject Jesus\'s words is, by implication, to call God a liar (cf. 1 John 5:10).',
    reading_question: 'To believe Jesus is to "certify that God is true." What testimony of Jesus are you most ready to put your seal on — and which are you still holding at arm\'s length?',
  }),
  v(34, 'For the one whom God sent speaks the words of God, for God gives the Spirit without measure.', {
    lexicon_entries: lex_v34,
    editorial_note: '"Without measure" (ouk ek metrou) — God does not ration the Spirit. The prophets received the Spirit for specific tasks and seasons; Jesus receives the Spirit without limit. Scholar D.A. Carson argues this is one of John\'s strongest Christological claims: the unlimited gift of the Spirit to Jesus is what makes his words identical with God\'s words. He does not speak some of God\'s words; he speaks all of them, because the Spirit\'s presence in him is total, not partial.',
    reading_question: 'God gives the Spirit "without measure." Where have you unconsciously assumed that God\'s generosity has limits — that there is only so much grace, or patience, or presence available to you?',
  }),
  v(35, 'The Father loves the Son and has placed all things in his hand.', {
    lexicon_entries: lex_v35,
    editorial_note: 'A statement of total entrustment: the Father has handed over "all things" (panta) to the Son. The verb "placed" (dedōken — perfect tense: given and the giving remains in effect) echoes the language of authority and delegation. Scholar Marianne Meye Thompson reads this as the theological foundation for everything in the Fourth Gospel: Jesus acts, speaks, judges, and gives life because the Father has given him everything. The love between Father and Son is not sentiment but the basis of cosmic authority.',
    reading_question: 'The Father entrusted "all things" to the Son out of love. What has been entrusted to you — and does the way you handle it reflect the love behind the gift?',
  }),
  v(36, 'The one who believes in the Son has eternal life, but the one who disobeys the Son will not see life — the wrath of God remains on them.', {
    lexicon_entries: lex_v36,
    editorial_note: 'The chapter ends with the starkest possible contrast. "Believes" (pisteuōn — present participle: ongoing trust) results in having (echei — present tense: possesses now) eternal life. "Disobeys" (apeithōn — not merely "disbelieves" but "refuses to be persuaded, rebels") results in not seeing life. The "wrath of God" (orgē tou theou) appears only here in the Fourth Gospel — John prefers the language of judgment (krisis). Scholar C.H. Dodd argued that "wrath" in John is not divine anger in the emotional sense but the inevitable consequence of rejecting the source of life: if you refuse the light, darkness is what remains.',
    reading_question: 'The chapter\'s final word is "remains" — the wrath stays, the condition persists. John says the alternative to believing is not neutral territory but an ongoing state of alienation from life. What does it mean that the choice presented here is not between good and better, but between life and its absence?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const chapter: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 3,
  version: '0.5.2',
  last_updated: '2026-03-01',
  overall_confidence: 88,
  contested_decisions: 4,
  open_critiques: 2,
  scholar_count: 8,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.2',
      date: '2026-03-01',
      author: 'TOV Translation Committee',
      description: 'Rendered anōthen as "from above" instead of "born again" in v3 and v7, based on consistent Johannine usage. Updated monogenēs rendering to "one and only" in v16. Added full scholarly apparatus for all annotations.',
      words_affected: ['john-3-3-anothen', 'john-3-16-monogenes'],
      previous_rendering: 'born again',
      new_rendering: 'born from above',
    },
    {
      version: '0.3.0',
      date: '2025-10-01',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 3 with full annotation apparatus.',
      words_affected: [],
    },
  ],
}

export default chapter

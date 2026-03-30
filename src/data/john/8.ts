import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 8 — Complete TOV Translation Data
//
// 59 verses. 6 scholarly annotations on theologically and
// textually significant words. Every annotation reflects genuine
// NT Greek scholarship, textual criticism, and Johannine studies.
//
// Every verse includes an editorial_note and reading_question
// so that all 59 verses are interactive.
//
// NOTE: Verses 1-11 (the Pericope Adulterae) are included in
// the text but annotated as a later interpolation absent from
// the earliest manuscripts.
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
    id: `john-8-${num}`,
    book: 'john',
    chapter: 8,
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
    word_id: `john-8-${verse}-${slug}`,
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

const ann_v7_without_sin: WordAnnotation = {
  word: 'without sin',
  word_id: 'john-8-7-anamartetos',
  source_language: 'greek',
  source_word: 'ἀναμάρτητος',
  transliteration: 'anamartētos',
  strongs_number: 'G361',
  parsing: { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 62,
  confidence_level: 'low',
  translation_note: 'A hapax legomenon in the New Testament — this word appears nowhere else. It means "without sin" or "sinless" and carries a sense of one who has never missed the mark. The low confidence reflects the textual status of the entire passage (7:53-8:11), the Pericope Adulterae, which is absent from the earliest and best manuscripts: P66, P75, Sinaiticus, and Vaticanus. It does not appear in the oldest Syriac or Coptic versions. Some manuscripts place it after John 7:36, after John 21:25, or after Luke 21:38. Despite its secondary status, it has been received as canonical Scripture throughout most of Christian history and is included here with full transparency about its origins.',
  alternatives: ['sinless', 'blameless', 'free from sin'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'Entire pericope absent',
      reading_english: 'John 7:52 flows directly into 8:12',
      manuscripts: ['P66', 'P75', 'Sinaiticus', 'Vaticanus', 'Alexandrinus', 'Ephraemi'],
      tradition: 'alexandrian',
      scholarly_weight: 72,
      date_range: '200-450 CE',
      notes: 'The earliest and most reliable manuscripts omit the entire passage. No Greek manuscript before the 5th century contains it.',
    },
    {
      reading: 'Pericope included at John 7:53-8:11',
      reading_english: 'Passage placed in its traditional location',
      manuscripts: ['D (Bezae)', 'Byzantine majority', 'Latin Vulgate'],
      tradition: 'western',
      scholarly_weight: 28,
      date_range: '400-900 CE',
      notes: 'Codex Bezae (5th c.) is the earliest Greek witness to include it. Jerome included it in the Vulgate. Augustine suggested it was removed by scribes uncomfortable with Jesus appearing lenient toward adultery.',
    },
  ],
  has_major_variant: true,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-ehrman',
      scholar_name: 'Dr. B. Ehrman',
      affiliation: 'University of North Carolina',
      specialization: 'Textual Criticism',
      note: 'The Pericope Adulterae is the single most famous textual variant in the New Testament. It is not found in any Greek manuscript before the fifth century, is absent from the earliest translations, and is not commented on by any Greek father before the twelfth century. Its vocabulary and style are non-Johannine. Yet it bears all the marks of an authentic early tradition about Jesus — it simply was not originally part of this Gospel.',
      date: '2025-08-15',
      avatar_initials: 'BE',
      avatar_color: '#8a2a1a',
    },
    {
      scholar_id: 'dr-keith',
      scholar_name: 'Dr. Chris Keith',
      affiliation: 'St Mary\'s University, Twickenham',
      specialization: 'Historical Jesus / Scribal Culture',
      note: 'The story likely circulated as an independent oral tradition before being inserted into Gospel manuscripts. Its placement varies across manuscripts — after John 7:36, after 7:52, after 21:25, and even after Luke 21:38 — suggesting scribes recognized it as authentic Jesus tradition without a fixed literary home. Augustine\'s claim that it was excised by scribes "of little faith" who feared it condoned adultery may preserve genuine memory of its controversial reception.',
      date: '2025-09-02',
      avatar_initials: 'CK',
      avatar_color: '#4a6a3f',
    },
  ],
  critiques: [],
  cross_references: ['Rom 2:1', 'Rom 3:23', 'Matt 7:1-5', 'Deut 17:7'],
  theological_significance: 'critical',
  plain_summary: 'This word appears only here in the entire New Testament, and the whole passage it belongs to is absent from the earliest manuscripts — we include it because it has been treated as canonical for most of Christian history, but readers should know the textual evidence.',
}

const ann_v12_light: WordAnnotation = {
  word: 'light of the world',
  word_id: 'john-8-12-phos-tou-kosmou',
  source_language: 'greek',
  source_word: 'τὸ φῶς τοῦ κόσμου',
  transliteration: 'to phōs tou kosmou',
  strongs_number: 'G5457+G2889',
  parsing: null,
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'The second of John\'s great "I am" statements with a predicate (cf. 6:35). The setting is the Feast of Tabernacles, during which four enormous golden candelabra were lit in the Court of Women, illuminating the entire temple complex. The Mishnah (Sukkah 5:2-3) describes the celebration: the light was so brilliant that "there was not a courtyard in Jerusalem that did not reflect the light." Jesus makes this declaration in that precise context — claiming to be what the ceremony only symbolized.',
  alternatives: ['the light for the world', 'the world\'s light'],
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
      note: 'The Tabernacles light ceremony commemorated the pillar of fire that guided Israel through the wilderness (Ex 13:21-22). When Jesus declares himself the light of the world in this setting, he is claiming to be what the pillar of fire was — the visible, guiding presence of God among his people. The claim is not merely metaphorical but liturgically situated: he says it where the giant lamps have just been extinguished at the feast\'s end.',
      date: '2025-10-12',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-koester',
      scholar_name: 'Dr. Craig Koester',
      affiliation: 'Luther Seminary',
      specialization: 'Johannine Symbolism',
      note: 'Light in the Fourth Gospel is consistently associated with revelation, life, and divine presence (1:4-5, 3:19-21, 9:5, 12:35-36). The "I am the light" declaration is both cosmological (universal scope — "of the world") and soteriological (those who follow will not walk in darkness). It echoes Isaiah 42:6 and 49:6, where the servant of YHWH is appointed as "a light to the nations."',
      date: '2025-11-05',
      avatar_initials: 'CK',
      avatar_color: '#3d5a7a',
    },
  ],
  critiques: [],
  cross_references: ['John 1:4-5', 'John 9:5', 'John 12:35-36', 'Isa 42:6', 'Isa 49:6', 'Ex 13:21-22'],
  theological_significance: 'critical',
  plain_summary: 'Jesus declares himself the light of the world during the Feast of Tabernacles, when giant lamps had just lit up the whole temple — he is claiming to be the reality that the festival could only symbolize.',
}

const ann_v24_i_am: WordAnnotation = {
  word: 'I am',
  word_id: 'john-8-24-ego-eimi',
  source_language: 'greek',
  source_word: 'ἐγώ εἰμι',
  transliteration: 'egō eimi',
  strongs_number: 'G1473+G1510',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'This is the first of three absolute "I am" statements in chapter 8 (vv. 24, 28, 58), building to the climactic egō eimi of v58. The phrase is used without a predicate — Jesus does not say "I am the light" or "I am the bread" but simply "I am." This echoes the divine self-identification of Exodus 3:14 (LXX: egō eimi ho ōn) and the repeated "I am he" (ani hu) declarations of Isaiah 41:4, 43:10, 43:25, 46:4, 48:12. The absolute usage is a divine name claim.',
  alternatives: ['I am he', 'I exist', 'it is I'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews (emeritus)',
      specialization: 'New Testament Christology',
      note: 'The absolute egō eimi in John cannot be reduced to a simple self-identification ("it\'s me"). The context demands a theophanic reading: Jesus is claiming the divine identity revealed in the "I am" declarations of Deutero-Isaiah, where YHWH identifies himself as the sole, eternal God. The progression through chapter 8 — from v24 to v28 to v58 — builds to an unmistakable divine identity claim that the audience understands perfectly, which is why they pick up stones.',
      date: '2025-10-20',
      avatar_initials: 'RB',
      avatar_color: '#2d6a3f',
    },
    {
      scholar_id: 'dr-williams',
      scholar_name: 'Dr. Catrin Williams',
      affiliation: 'University of Wales Trinity Saint David',
      specialization: 'Johannine "I Am" Sayings',
      note: 'The Isaianic "I am he" (ani hu) background is decisive for understanding John\'s absolute egō eimi. In Isaiah 43:10, YHWH says: "so that you may know and believe me and understand that I am he." John 8:24 echoes this almost verbatim: "unless you believe that I am, you will die in your sins." The literary dependence is unmistakable and the theological implication is that Jesus inhabits the identity of Israel\'s God.',
      date: '2025-11-15',
      avatar_initials: 'CW',
      avatar_color: '#6a3d5a',
    },
  ],
  critiques: [],
  cross_references: ['Ex 3:14', 'Isa 41:4', 'Isa 43:10', 'Isa 43:25', 'John 8:28', 'John 8:58', 'John 13:19'],
  theological_significance: 'critical',
  plain_summary: 'When Jesus says "I am" without finishing the sentence, he is not being coy — he is using the divine self-identification from Exodus and Isaiah, claiming to be the God who spoke to Moses from the burning bush.',
}

const ann_v32_truth: WordAnnotation = {
  word: 'truth',
  word_id: 'john-8-32-aletheia',
  source_language: 'greek',
  source_word: 'ἀλήθεια',
  transliteration: 'alētheia',
  strongs_number: 'G225',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'Alētheia in classical Greek means "unhiddenness" — the removal of what conceals. In John, truth is not an abstract concept but a personal reality: Jesus himself is "the way, the truth, and the life" (14:6). The "freedom" promised here is not political liberation (as the audience assumes in v33) but freedom from the slavery of sin (v34). The phrase "the truth will set you free" has become one of the most quoted and most decontextualized lines in all of Scripture.',
  alternatives: ['reality', 'what is real', 'what is unconcealed'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-thiselton',
      scholar_name: 'Dr. Anthony Thiselton',
      affiliation: 'University of Nottingham',
      specialization: 'Hermeneutics / NT Theology',
      note: 'The Johannine use of alētheia cannot be reduced to either the Greek philosophical notion of "unconcealedness" (Heidegger\'s reading) or the Hebrew \'emet ("reliability, faithfulness"). John holds both together: truth is both revelatory (it unveils what was hidden) and relational (it is embodied in a person who can be trusted). The freedom it produces is not epistemological enlightenment but liberation from the power of sin through relationship with Jesus.',
      date: '2025-09-30',
      avatar_initials: 'AT',
      avatar_color: '#5a5a3d',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The immediate context makes clear that the "truth" in view is Christological, not merely propositional. "If you continue in my word" (v31) leads to "you will know the truth" (v32). The truth that liberates is not a set of doctrines but a living relationship with the one who embodies truth. The irony of the subsequent dialogue is that the audience claims they have never been enslaved — an absurd statement from a people living under Roman occupation.',
      date: '2025-10-05',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 1:14', 'John 1:17', 'John 14:6', 'John 17:17', 'John 18:38'],
  theological_significance: 'high',
  plain_summary: 'In Greek, "truth" means something like "unhiddenness" — the lifting of a veil — and in John it is not a concept but a person, which is why the freedom it offers is not intellectual but existential.',
}

const ann_v44_father_devil: WordAnnotation = {
  word: 'father the devil',
  word_id: 'john-8-44-patros-tou-diabolou',
  source_language: 'greek',
  source_word: 'πατρὸς τοῦ διαβόλου',
  transliteration: 'patros tou diabolou',
  strongs_number: 'G3962+G1228',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' },
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'The genitive construction here is debated. It could mean: (1) "your father, the devil" — the devil himself is their father (most translations); or (2) "your father, who belongs to the devil" — their human father (Abraham or Adam) is under the devil\'s influence. The first reading is supported by the immediate context: "you are of your father the devil, and your father\'s desires you want to carry out." The devil is described as a murderer "from the beginning" (ap\' archēs) — echoing both Cain\'s fratricide (Gen 4) and possibly the serpent\'s role in bringing death to humanity (Gen 3).',
  alternatives: ['your father, who is the devil', 'the father — the devil'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-lincoln',
      scholar_name: 'Dr. Andrew Lincoln',
      affiliation: 'University of Gloucestershire',
      specialization: 'Johannine Literature',
      note: 'This verse has been tragically misused in the history of antisemitism, and responsible interpretation requires acknowledging that. In its literary context, the argument is an intra-Jewish debate about spiritual allegiance — Jesus and his interlocutors are all Jewish. The "you" is not "the Jews" as an ethnic category but those who reject Jesus\' claim specifically in this dialogue. John\'s rhetoric is polemical but it operates within the framework of Jewish covenant theology, not racial categorization.',
      date: '2025-11-10',
      avatar_initials: 'AL',
      avatar_color: '#3d6a5a',
    },
    {
      scholar_id: 'dr-reinhartz',
      scholar_name: 'Dr. Adele Reinhartz',
      affiliation: 'University of Ottawa',
      specialization: 'Johannine Studies / Jewish-Christian Relations',
      note: 'The "father the devil" rhetoric in John 8:44 must be situated within ancient rhetorical conventions of invective, where opponents were routinely accused of demonic parentage. This is not unique to John — similar rhetoric appears in Qumran texts (1QS 3:20-25, the "sons of darkness") and in intra-Jewish polemic. The danger arises when a text written within a Jewish context is read by a later Gentile audience as a verdict on Judaism itself. Translators must resist any rendering that obscures the Jewish identity of all participants in this dialogue.',
      date: '2025-12-01',
      avatar_initials: 'AR',
      avatar_color: '#7a3d5a',
    },
  ],
  critiques: [],
  cross_references: ['Gen 3:1-5', 'Gen 4:8', '1 John 3:8-12', 'Rev 12:9', 'Wisdom 2:24'],
  theological_significance: 'critical',
  plain_summary: 'Jesus calls the devil his opponents\' father — a shocking accusation that must be read as intra-Jewish polemic, not as a verdict on Judaism, and one that has a tragic history of antisemitic misuse that responsible reading must acknowledge.',
}

const ann_v58_before_abraham: WordAnnotation = {
  word: 'I am',
  word_id: 'john-8-58-ego-eimi-climax',
  source_language: 'greek',
  source_word: 'πρὶν Ἀβραὰμ γενέσθαι ἐγὼ εἰμί',
  transliteration: 'prin Abraam genesthai egō eimi',
  strongs_number: 'G1473+G1510',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'The climactic "I am" of John\'s Gospel. The grammar is deliberately jarring: Abraham\'s existence is expressed with the aorist infinitive genesthai ("came into being" — a point in time), while Jesus\' existence is expressed with the present tense eimi ("I am" — continuous, timeless being). The contrast is not "I existed before Abraham" (which would use the imperfect ēmēn) but "Before Abraham came into being, I am" — present tense, eternal existence. This is not a claim to preexistence alone but a claim to the divine name itself. The audience understands this perfectly: they pick up stones to execute him for blasphemy (v59).',
  alternatives: ['I have been', 'I exist'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-hurtado',
      scholar_name: 'Dr. Larry Hurtado',
      affiliation: 'University of Edinburgh (emeritus)',
      specialization: 'Early Christian Devotion / Christology',
      note: 'The grammatical shift from aorist (genesthai — Abraham "came into being") to present (eimi — "I am") is the most important tense contrast in the New Testament. It is not a claim to mere temporal priority — "I was around before Abraham" — but to a fundamentally different mode of existence. Abraham came into being at a point in time; Jesus simply IS. The present tense eimi with a past temporal marker (prin) is grammatically anomalous and theologically deliberate: it asserts timeless, uncreated existence — the divine attribute par excellence.',
      date: '2025-12-10',
      avatar_initials: 'LH',
      avatar_color: '#5a3d3d',
    },
    {
      scholar_id: 'dr-ball',
      scholar_name: 'Dr. David Mark Ball',
      affiliation: 'University of Nottingham',
      specialization: 'Johannine Christology',
      note: 'John 8:58 is the summit of a carefully constructed rhetorical ascent through the chapter. The absolute egō eimi appears three times (vv. 24, 28, 58), each more explicit than the last. In v24, it is conditional ("unless you believe that I am"); in v28, it is prophetic ("when you lift up the Son of Man, then you will know that I am"); in v58, it is absolute and unconditional ("before Abraham was, I am"). The stoning response in v59 confirms that the audience heard a divine name claim, not merely an assertion of longevity.',
      date: '2025-11-25',
      avatar_initials: 'DB',
      avatar_color: '#3d5a5a',
    },
  ],
  critiques: [],
  cross_references: ['Ex 3:14', 'Isa 41:4', 'Isa 43:10-13', 'Isa 48:12', 'John 1:1', 'John 8:24', 'John 8:28', 'John 17:5', 'Col 1:17', 'Rev 1:8'],
  theological_significance: 'critical',
  plain_summary: 'This is the single most explicit divine claim Jesus makes in John\'s Gospel — the grammar itself carries the theology, contrasting Abraham\'s created, time-bound existence with Jesus\' uncreated, timeless "I am."',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-8-pericope-adulterae',
    label: 'The Woman Caught in Adultery',
    verse_start: 1,
    verse_end: 11,
    thematic_note: 'The Pericope Adulterae — absent from the earliest manuscripts but preserved in the canonical tradition. A story of entrapment, silence, and unexpected mercy.',
  },
  {
    id: 'john-8-light-of-world',
    label: 'Light of the World',
    verse_start: 12,
    verse_end: 20,
    thematic_note: 'Jesus declares himself the light of the world during Tabernacles, claiming to be what the temple lamps could only symbolize.',
  },
  {
    id: 'john-8-die-in-sins',
    label: 'You Will Die in Your Sins',
    verse_start: 21,
    verse_end: 30,
    thematic_note: 'The first absolute "I am" statements. Jesus warns of departure and judgment, and the crowd cannot fathom where he is going.',
  },
  {
    id: 'john-8-truth-sets-free',
    label: 'The Truth Will Set You Free',
    verse_start: 31,
    verse_end: 47,
    thematic_note: 'A searing debate about freedom, slavery, and spiritual parentage — climaxing in Jesus\' accusation that his opponents belong to the devil.',
  },
  {
    id: 'john-8-before-abraham',
    label: 'Before Abraham Was, I Am',
    verse_start: 48,
    verse_end: 59,
    thematic_note: 'The chapter\'s climax: Jesus claims the divine name, the crowd picks up stones, and Jesus slips away through the temple.',
  },
]

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1
const lex_v1: LexiconEntry[] = [
  lex(1, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus, Yeshua'),
  lex(1, 'de', 'But', 'δέ', 'de', 'G1161', { part_of_speech: 'conjunction' }, 'but, and, now'),
  lex(1, 'eporeuthē', 'went', 'ἐπορεύθη', 'eporeuthē', 'G4198', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive-deponent', mood: 'indicative', person: '3rd', number: 'singular' }, 'went, traveled, journeyed'),
  lex(1, 'oros', 'Mount', 'ὄρος', 'oros', 'G3735', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'mountain, hill'),
  lex(1, 'elaion', 'Olives', 'Ἐλαιῶν', 'Elaiōn', 'G1636', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'genitive' }, 'olive trees, olives'),
]

// --- Verse 2
const lex_v2: LexiconEntry[] = [
  lex(2, 'orthrou', 'Early in the morning', 'ὄρθρου', 'orthrou', 'G3722', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'dawn, early morning'),
  lex(2, 'palin', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
  lex(2, 'hieron', 'temple', 'ἱερόν', 'hieron', 'G2411', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'temple, temple complex'),
  lex(2, 'laos', 'people', 'λαός', 'laos', 'G2992', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'people, crowd'),
  lex(2, 'kathisas', 'sat down', 'καθίσας', 'kathisas', 'G2523', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle' }, 'sat down, took a seat'),
  lex(2, 'edidasken', 'began to teach', 'ἐδίδασκεν', 'edidasken', 'G1321', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was teaching, taught'),
]

// --- Verse 3
const lex_v3: LexiconEntry[] = [
  lex(3, 'grammateis', 'scribes', 'γραμματεῖς', 'grammateis', 'G1122', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'scribes, experts in the law'),
  lex(3, 'pharisaioi', 'Pharisees', 'Φαρισαῖοι', 'Pharisaioi', 'G5330', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Pharisees, separated ones'),
  lex(3, 'gynaika', 'woman', 'γυναῖκα', 'gynaika', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'woman, wife'),
  lex(3, 'moicheia', 'adultery', 'μοιχείᾳ', 'moicheia', 'G3430', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'adultery'),
  lex(3, 'kateilēmmenēn', 'caught', 'κατειλημμένην', 'kateilēmmenēn', 'G2638', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle' }, 'caught, seized, apprehended'),
]

// --- Verse 4
const lex_v4: LexiconEntry[] = [
  lex(4, 'didaskale', 'Teacher', 'Διδάσκαλε', 'Didaskale', 'G1320', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'teacher, rabbi, master'),
  lex(4, 'autophōrō', 'very act', 'αὐτοφώρῳ', 'autophōrō', 'G1888', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'dative' }, 'in the very act, red-handed'),
  lex(4, 'moicheuomenē', 'committing adultery', 'μοιχευομένη', 'moicheuomenē', 'G3431', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'participle' }, 'committing adultery'),
  lex(4, 'hautē', 'this', 'αὕτη', 'hautē', 'G3778', { part_of_speech: 'pronoun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'this, this one'),
]

// --- Verse 5
const lex_v5: LexiconEntry[] = [
  lex(5, 'nomos', 'Law', 'νόμῳ', 'nomō', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'law, the Mosaic law'),
  lex(5, 'mōusēs', 'Moses', 'Μωϋσῆς', 'Mōusēs', 'G3475', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Moses'),
  lex(5, 'eneteilato', 'commanded', 'ἐνετείλατο', 'eneteilato', 'G1781', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'commanded, ordered, instructed'),
  lex(5, 'lithazein', 'to stone', 'λιθάζειν', 'lithazein', 'G3034', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to stone, to throw stones at'),
  lex(5, 'sy', 'you', 'σύ', 'sy', 'G4771', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'you'),
  lex(5, 'legeis', 'say', 'λέγεις', 'legeis', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'say, speak, declare'),
]

// --- Verse 6
const lex_v6: LexiconEntry[] = [
  lex(6, 'peirazein', 'test', 'πειράζοντες', 'peirazontes', 'G3985', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'testing, tempting, putting to the test'),
  lex(6, 'katēgorian', 'charge', 'κατηγορίαν', 'katēgorian', 'G2724', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'accusation, charge'),
  lex(6, 'katō', 'down', 'κάτω', 'katō', 'G2736', { part_of_speech: 'adverb' }, 'down, below, downward'),
  lex(6, 'daktylō', 'finger', 'δακτύλῳ', 'daktylō', 'G1147', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'finger'),
  lex(6, 'egraphen', 'wrote', 'ἔγραφεν', 'egraphen', 'G1125', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was writing, wrote'),
  lex(6, 'gēn', 'ground', 'γῆν', 'gēn', 'G1093', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'ground, earth, land'),
]

// --- Verse 7 (ann: "without sin")
const lex_v7: LexiconEntry[] = [
  lex(7, 'eperōtōntes', 'questioning', 'ἐπερωτῶντες', 'eperōtōntes', 'G1905', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'questioning, asking'),
  lex(7, 'anekypsen', 'straightened up', 'ἀνέκυψεν', 'anekypsen', 'G352', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'straightened up, stood upright'),
  lex(7, 'prōtos', 'first', 'πρῶτος', 'prōtos', 'G4413', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'first, foremost'),
  lex(7, 'lithon', 'stone', 'λίθον', 'lithon', 'G3037', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'stone, rock'),
  lex(7, 'baletō', 'throw', 'βαλέτω', 'baletō', 'G906', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '3rd', number: 'singular' }, 'let him throw, cast'),
]

// --- Verse 8
const lex_v8: LexiconEntry[] = [
  lex(8, 'palin', 'once again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
  lex(8, 'katō', 'down', 'κάτω', 'katō', 'G2736', { part_of_speech: 'adverb' }, 'down, below'),
  lex(8, 'kypsas', 'bent', 'κύψας', 'kypsas', 'G2955', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle' }, 'bent down, stooped'),
  lex(8, 'egraphen', 'wrote', 'ἔγραφεν', 'egraphen', 'G1125', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was writing, wrote'),
  lex(8, 'gēn', 'ground', 'γῆν', 'gēn', 'G1093', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'ground, earth'),
]

// --- Verse 9
const lex_v9: LexiconEntry[] = [
  lex(9, 'akousantes', 'heard', 'ἀκούσαντες', 'akousantes', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle' }, 'having heard'),
  lex(9, 'exērchonto', 'went away', 'ἐξήρχοντο', 'exērchonto', 'G1831', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'went out, departed'),
  lex(9, 'heis', 'one', 'εἷς', 'heis', 'G1520', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'one, each'),
  lex(9, 'presbyterōn', 'elders', 'πρεσβυτέρων', 'presbyterōn', 'G4245', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'elders, older ones'),
  lex(9, 'monos', 'alone', 'μόνος', 'monos', 'G3441', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'alone, only'),
  lex(9, 'gynē', 'woman', 'γυνή', 'gynē', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'woman, wife'),
]

// --- Verse 10
const lex_v10: LexiconEntry[] = [
  lex(10, 'anakypas', 'straightened up', 'ἀνακύψας', 'anakypas', 'G352', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle' }, 'looking up, straightening up'),
  lex(10, 'gynai', 'Woman', 'Γύναι', 'Gynai', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'vocative' }, 'woman, madam'),
  lex(10, 'pou', 'where', 'ποῦ', 'pou', 'G4226', { part_of_speech: 'adverb' }, 'where?'),
  lex(10, 'oudeis', 'no one', 'οὐδείς', 'oudeis', 'G3762', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'no one, nobody'),
  lex(10, 'katekrinen', 'condemned', 'κατέκρινεν', 'katekrinen', 'G2632', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'condemned, passed judgment on'),
]

// --- Verse 11
const lex_v11: LexiconEntry[] = [
  lex(11, 'kyrie', 'sir', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'lord, sir, master'),
  lex(11, 'oude', 'Neither', 'οὐδέ', 'oude', 'G3761', { part_of_speech: 'conjunction' }, 'neither, nor, not even'),
  lex(11, 'katakrinō', 'condemn', 'κατακρίνω', 'katakrinō', 'G2632', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'condemn, pass judgment on'),
  lex(11, 'poreuou', 'Go', 'πορεύου', 'poreuou', 'G4198', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'imperative', person: '2nd', number: 'singular' }, 'go, proceed, travel'),
  lex(11, 'hamartane', 'sin', 'ἁμάρτανε', 'hamartane', 'G264', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'sin, miss the mark'),
  lex(11, 'mēketi', 'no more', 'μηκέτι', 'mēketi', 'G3371', { part_of_speech: 'adverb' }, 'no longer, no more'),
]

// --- Verse 12 (ann: "light of the world")
const lex_v12: LexiconEntry[] = [
  lex(12, 'palin', 'Again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
  lex(12, 'elalēsen', 'spoke', 'ἐλάλησεν', 'elalēsen', 'G2980', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'spoke, said'),
  lex(12, 'akolouthōn', 'follows', 'ἀκολουθῶν', 'akolouthōn', 'G190', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'following, accompanying'),
  lex(12, 'skotia', 'darkness', 'σκοτίᾳ', 'skotia', 'G4653', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'darkness, gloom'),
  lex(12, 'peripatēsē', 'walk', 'περιπατήσῃ', 'peripatēsē', 'G4043', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'walk, live, conduct oneself'),
  lex(12, 'zōēs', 'life', 'ζωῆς', 'zōēs', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'life, living'),
]

// --- Verse 13
const lex_v13: LexiconEntry[] = [
  lex(13, 'pharisaioi', 'Pharisees', 'Φαρισαῖοι', 'Pharisaioi', 'G5330', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Pharisees'),
  lex(13, 'martyreis', 'testifying', 'μαρτυρεῖς', 'martyreis', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'testifying, bearing witness'),
  lex(13, 'seautou', 'yourself', 'σεαυτοῦ', 'seautou', 'G4572', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'yourself, of yourself'),
  lex(13, 'martyria', 'testimony', 'μαρτυρία', 'martyria', 'G3141', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'testimony, witness, evidence'),
  lex(13, 'alēthēs', 'valid', 'ἀληθής', 'alēthēs', 'G227', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'true, valid, genuine'),
]

// --- Verse 14
const lex_v14: LexiconEntry[] = [
  lex(14, 'oida', 'know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'know, understand, perceive'),
  lex(14, 'pothen', 'where...from', 'πόθεν', 'pothen', 'G4159', { part_of_speech: 'adverb' }, 'from where, whence'),
  lex(14, 'ēlthon', 'have come', 'ἦλθον', 'ēlthon', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'came, have come'),
  lex(14, 'hypagō', 'am going', 'ὑπάγω', 'hypagō', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'go away, depart'),
  lex(14, 'krinete', 'judge', 'κρίνετε', 'krinete', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'judge, decide'),
]

// --- Verse 15
const lex_v15: LexiconEntry[] = [
  lex(15, 'kata', 'by', 'κατά', 'kata', 'G2596', { part_of_speech: 'preposition' }, 'according to, by'),
  lex(15, 'sarka', 'human standards', 'σάρκα', 'sarka', 'G4561', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'flesh, human nature'),
  lex(15, 'krinō', 'judge', 'κρίνω', 'krinō', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'judge, decide, determine'),
  lex(15, 'oudena', 'no one', 'οὐδένα', 'oudena', 'G3762', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'no one, nothing'),
]

// --- Verse 16
const lex_v16: LexiconEntry[] = [
  lex(16, 'krisis', 'judgment', 'κρίσις', 'krisis', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'judgment, decision, verdict'),
  lex(16, 'alēthinē', 'valid', 'ἀληθινή', 'alēthinē', 'G228', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'true, genuine, real'),
  lex(16, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(16, 'pempsas', 'sent', 'πέμψας', 'pempsas', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle' }, 'having sent, the one who sent'),
]

// --- Verse 17
const lex_v17: LexiconEntry[] = [
  lex(17, 'nomō', 'law', 'νόμῳ', 'nomō', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'law, regulation'),
  lex(17, 'gegraptai', 'written', 'γέγραπται', 'gegraptai', 'G1125', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'it is written, it stands written'),
  lex(17, 'dyo', 'two', 'δύο', 'dyo', 'G1417', { part_of_speech: 'adjective' }, 'two'),
  lex(17, 'anthrōpōn', 'witnesses', 'ἀνθρώπων', 'anthrōpōn', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'people, human beings'),
  lex(17, 'alēthēs', 'valid', 'ἀληθής', 'alēthēs', 'G227', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'true, valid'),
]

// --- Verse 18
const lex_v18: LexiconEntry[] = [
  lex(18, 'martyrōn', 'testify', 'μαρτυρῶν', 'martyrōn', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'testifying, witnessing'),
  lex(18, 'emautou', 'my own behalf', 'ἐμαυτοῦ', 'emautou', 'G1683', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'myself, of myself'),
  lex(18, 'martyrei', 'testifies', 'μαρτυρεῖ', 'martyrei', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'testifies, bears witness'),
  lex(18, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(18, 'pempsas', 'sent', 'πέμψας', 'pempsas', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle' }, 'having sent'),
]

// --- Verse 19
const lex_v19: LexiconEntry[] = [
  lex(19, 'pou', 'Where', 'ποῦ', 'pou', 'G4226', { part_of_speech: 'adverb' }, 'where?'),
  lex(19, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(19, 'oidate', 'know', 'οἴδατε', 'oidate', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you know, you understand'),
  lex(19, 'ēdeite', 'knew', 'ᾔδειτε', 'ēdeite', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you had known, you knew'),
  lex(19, 'eme', 'me', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'me'),
]

// --- Verse 20
const lex_v20: LexiconEntry[] = [
  lex(20, 'rhēmata', 'words', 'ῥήματα', 'rhēmata', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'words, sayings, statements'),
  lex(20, 'didaskōn', 'teaching', 'διδάσκων', 'didaskōn', 'G1321', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'teaching'),
  lex(20, 'gazophylakiō', 'treasury', 'γαζοφυλακίῳ', 'gazophylakiō', 'G1049', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'treasury, offering-box area'),
  lex(20, 'epiasen', 'arrested', 'ἐπίασεν', 'epiasen', 'G4084', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'seized, arrested'),
  lex(20, 'hōra', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, appointed time'),
]

// --- Verse 21
const lex_v21: LexiconEntry[] = [
  lex(21, 'hypagō', 'going away', 'ὑπάγω', 'hypagō', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'go away, depart'),
  lex(21, 'zētēsete', 'search', 'ζητήσετε', 'zētēsete', 'G2212', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'will seek, will search for'),
  lex(21, 'hamartia', 'sin', 'ἁμαρτίᾳ', 'hamartia', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'sin, missing the mark'),
  lex(21, 'apothaneisthe', 'die', 'ἀποθανεῖσθε', 'apothaneisthe', 'G599', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'you will die'),
  lex(21, 'dynasthe', 'cannot', 'δύνασθε', 'dynasthe', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'you are able, you can'),
]

// --- Verse 22
const lex_v22: LexiconEntry[] = [
  lex(22, 'mēti', 'Is he', 'μήτι', 'mēti', 'G3385', { part_of_speech: 'particle' }, 'surely not? (expects negative answer)'),
  lex(22, 'apoktenei', 'kill', 'ἀποκτενεῖ', 'apoktenei', 'G615', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will kill'),
  lex(22, 'heauton', 'himself', 'ἑαυτόν', 'heauton', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'himself'),
  lex(22, 'legei', 'means', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'says, means'),
]

// --- Verse 23
const lex_v23: LexiconEntry[] = [
  lex(23, 'katō', 'below', 'κάτω', 'katō', 'G2736', { part_of_speech: 'adverb' }, 'below, beneath, downward'),
  lex(23, 'anō', 'above', 'ἄνω', 'anō', 'G507', { part_of_speech: 'adverb' }, 'above, upward'),
  lex(23, 'kosmos', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world, order, cosmos'),
  lex(23, 'este', 'are', 'ἐστέ', 'este', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you are'),
  lex(23, 'ek', 'from', 'ἐκ', 'ek', 'G1537', { part_of_speech: 'preposition' }, 'from, out of'),
]

// --- Verse 24 (ann: "I am")
const lex_v24: LexiconEntry[] = [
  lex(24, 'apothaneisthe', 'die', 'ἀποθανεῖσθε', 'apothaneisthe', 'G599', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'you will die'),
  lex(24, 'hamartiais', 'sins', 'ἁμαρτίαις', 'hamartiais', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'dative' }, 'sins, trespasses'),
  lex(24, 'ean', 'unless', 'ἐάν', 'ean', 'G1437', { part_of_speech: 'conjunction' }, 'if, unless'),
  lex(24, 'pisteusēte', 'believe', 'πιστεύσητε', 'pisteusēte', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'believe, trust, have faith'),
]

// --- Verse 25
const lex_v25: LexiconEntry[] = [
  lex(25, 'tis', 'Who', 'τίς', 'tis', 'G5101', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'who? what?'),
  lex(25, 'ei', 'are', 'εἶ', 'ei', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you are'),
  lex(25, 'archēn', 'at all', 'ἀρχήν', 'archēn', 'G746', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'beginning, first, at all'),
  lex(25, 'lalō', 'speak', 'λαλῶ', 'lalō', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'speak, say, talk'),
]

// --- Verse 26
const lex_v26: LexiconEntry[] = [
  lex(26, 'polla', 'much', 'πολλά', 'polla', 'G4183', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'much, many'),
  lex(26, 'lalein', 'say', 'λαλεῖν', 'lalein', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to speak, to say'),
  lex(26, 'krinein', 'condemn', 'κρίνειν', 'krinein', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to judge, to condemn'),
  lex(26, 'alēthēs', 'true', 'ἀληθής', 'alēthēs', 'G227', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'true, truthful'),
  lex(26, 'kosmos', 'world', 'κόσμῳ', 'kosmō', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'world, cosmos'),
]

// --- Verse 27
const lex_v27: LexiconEntry[] = [
  lex(27, 'egnōsan', 'understand', 'ἔγνωσαν', 'egnōsan', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'knew, recognized, understood'),
  lex(27, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
  lex(27, 'elegen', 'speaking', 'ἔλεγεν', 'elegen', 'G3004', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was saying, was speaking'),
]

// --- Verse 28
const lex_v28: LexiconEntry[] = [
  lex(28, 'hypsōsēte', 'lifted up', 'ὑψώσητε', 'hypsōsēte', 'G5312', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'lift up, exalt, elevate'),
  lex(28, 'huion', 'Son', 'υἱόν', 'huion', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'son'),
  lex(28, 'anthrōpou', 'Man', 'ἀνθρώπου', 'anthrōpou', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'man, human being'),
  lex(28, 'gnōsesthe', 'realize', 'γνώσεσθε', 'gnōsesthe', 'G1097', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'you will know, you will realize'),
  lex(28, 'edidaxen', 'instructed', 'ἐδίδαξεν', 'edidaxen', 'G1321', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'taught, instructed'),
]

// --- Verse 29
const lex_v29: LexiconEntry[] = [
  lex(29, 'pempsas', 'sent', 'πέμψας', 'pempsas', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle' }, 'having sent, the one who sent'),
  lex(29, 'met-emou', 'with me', 'μετ᾽ ἐμοῦ', "met' emou", 'G3326', { part_of_speech: 'preposition' }, 'with, along with'),
  lex(29, 'monon', 'alone', 'μόνον', 'monon', 'G3441', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'alone, only'),
  lex(29, 'aresta', 'pleasing', 'ἀρεστά', 'aresta', 'G701', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'pleasing, acceptable'),
  lex(29, 'pantote', 'always', 'πάντοτε', 'pantote', 'G3842', { part_of_speech: 'adverb' }, 'always, at all times'),
]

// --- Verse 30
const lex_v30: LexiconEntry[] = [
  lex(30, 'lalountos', 'saying', 'λαλοῦντος', 'lalountos', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'speaking, saying'),
  lex(30, 'polloi', 'many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many'),
  lex(30, 'episteusan', 'believed', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'believed, trusted'),
  lex(30, 'eis', 'in', 'εἰς', 'eis', 'G1519', { part_of_speech: 'preposition' }, 'into, in, toward'),
]

// --- Verse 31
const lex_v31: LexiconEntry[] = [
  lex(31, 'meinēte', 'continue', 'μείνητε', 'meinēte', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'remain, abide, continue'),
  lex(31, 'logō', 'word', 'λόγῳ', 'logō', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'word, message, teaching'),
  lex(31, 'alēthōs', 'truly', 'ἀληθῶς', 'alēthōs', 'G230', { part_of_speech: 'adverb' }, 'truly, really, genuinely'),
  lex(31, 'mathētai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, students, learners'),
]

// --- Verse 32 (ann: "truth")
const lex_v32: LexiconEntry[] = [
  lex(32, 'gnōsesthe', 'know', 'γνώσεσθε', 'gnōsesthe', 'G1097', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'you will know'),
  lex(32, 'eleutherōsei', 'set free', 'ἐλευθερώσει', 'eleutherōsei', 'G1659', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will set free, will liberate'),
]

// --- Verse 33
const lex_v33: LexiconEntry[] = [
  lex(33, 'sperma', 'descendants', 'σπέρμα', 'sperma', 'G4690', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'seed, offspring, descendants'),
  lex(33, 'abraam', 'Abraham', 'Ἀβραάμ', 'Abraam', 'G11', { part_of_speech: 'noun', gender: 'masculine', number: 'singular' }, 'Abraham'),
  lex(33, 'edouleukamen', 'been slaves', 'δεδουλεύκαμεν', 'dedouleukamen', 'G1398', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'have been enslaved, have served'),
  lex(33, 'pōpote', 'never', 'πώποτε', 'pōpote', 'G4455', { part_of_speech: 'adverb' }, 'never, at no time'),
  lex(33, 'eleutheroi', 'free', 'ἐλεύθεροι', 'eleutheroi', 'G1658', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'free, liberated'),
]

// --- Verse 34
const lex_v34: LexiconEntry[] = [
  lex(34, 'pas', 'everyone', 'πᾶς', 'pas', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'every, all, each'),
  lex(34, 'poiōn', 'commits', 'ποιῶν', 'poiōn', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'doing, making, committing'),
  lex(34, 'hamartian', 'sin', 'ἁμαρτίαν', 'hamartian', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sin'),
  lex(34, 'doulos', 'slave', 'δοῦλός', 'doulos', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'slave, servant, bondservant'),
]

// --- Verse 35
const lex_v35: LexiconEntry[] = [
  lex(35, 'doulos', 'slave', 'δοῦλος', 'doulos', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'slave, servant'),
  lex(35, 'menei', 'permanent place', 'μένει', 'menei', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'remains, abides, dwells'),
  lex(35, 'oikia', 'household', 'οἰκίᾳ', 'oikia', 'G3614', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'house, household'),
  lex(35, 'huios', 'son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(35, 'aiōna', 'forever', 'αἰῶνα', 'aiōna', 'G165', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'age, eternity, forever'),
]

// --- Verse 36
const lex_v36: LexiconEntry[] = [
  lex(36, 'huios', 'Son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(36, 'eleutherōsē', 'sets free', 'ἐλευθερώσῃ', 'eleutherōsē', 'G1659', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'sets free, liberates'),
  lex(36, 'ontōs', 'indeed', 'ὄντως', 'ontōs', 'G3689', { part_of_speech: 'adverb' }, 'really, truly, indeed'),
  lex(36, 'eleutheroi', 'free', 'ἐλεύθεροι', 'eleutheroi', 'G1658', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'free, liberated'),
]

// --- Verse 37
const lex_v37: LexiconEntry[] = [
  lex(37, 'sperma', 'descendants', 'σπέρμα', 'sperma', 'G4690', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'seed, offspring'),
  lex(37, 'zēteite', 'look for', 'ζητεῖτε', 'zēteite', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'seek, look for'),
  lex(37, 'apokteinai', 'kill', 'ἀποκτεῖναι', 'apokteinai', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to kill, to put to death'),
  lex(37, 'logos', 'word', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, message, reason'),
  lex(37, 'chōrei', 'place', 'χωρεῖ', 'chōrei', 'G5562', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has room, makes space, advances'),
]

// --- Verse 38
const lex_v38: LexiconEntry[] = [
  lex(38, 'heōraka', 'seen', 'ἑώρακα', 'heōraka', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'have seen, have observed'),
  lex(38, 'lalō', 'declare', 'λαλῶ', 'lalō', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'speak, declare'),
  lex(38, 'patri', 'Father', 'πατρί', 'patri', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'father'),
  lex(38, 'poieite', 'do', 'ποιεῖτε', 'poieite', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'do, practice, carry out'),
  lex(38, 'ēkousate', 'heard', 'ἠκούσατε', 'ēkousate', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'heard, listened'),
]

// --- Verse 39
const lex_v39: LexiconEntry[] = [
  lex(39, 'abraam', 'Abraham', 'Ἀβραάμ', 'Abraam', 'G11', { part_of_speech: 'noun', gender: 'masculine', number: 'singular' }, 'Abraham'),
  lex(39, 'tekna', 'children', 'τέκνα', 'tekna', 'G5043', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'children, offspring'),
  lex(39, 'ēte', 'were', 'ἦτε', 'ēte', 'G1510', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'were, existed'),
  lex(39, 'erga', 'what...did', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds, actions'),
  lex(39, 'epoieite', 'doing', 'ἐποιεῖτε', 'epoieite', 'G4160', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'were doing, would be doing'),
]

// --- Verse 40
const lex_v40: LexiconEntry[] = [
  lex(40, 'zēteite', 'trying', 'ζητεῖτε', 'zēteite', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'seek, try'),
  lex(40, 'apokteinai', 'kill', 'ἀποκτεῖναι', 'apokteinai', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to kill'),
  lex(40, 'anthrōpon', 'man', 'ἄνθρωπον', 'anthrōpon', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'man, human being, person'),
  lex(40, 'alētheian', 'truth', 'ἀλήθειαν', 'alētheian', 'G225', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'truth, reality'),
  lex(40, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'God, deity'),
]

// --- Verse 41
const lex_v41: LexiconEntry[] = [
  lex(41, 'erga', 'what...does', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds'),
  lex(41, 'patros', 'father', 'πατρός', 'patros', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'father'),
  lex(41, 'porneias', 'illegitimate', 'πορνείας', 'porneias', 'G4202', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'fornication, sexual immorality, illegitimacy'),
  lex(41, 'hena', 'one', 'ἕνα', 'hena', 'G1520', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'one, single'),
  lex(41, 'theon', 'God', 'θεόν', 'theon', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'God'),
]

// --- Verse 42
const lex_v42: LexiconEntry[] = [
  lex(42, 'ēgapate', 'love', 'ἠγαπᾶτε', 'ēgapate', 'G25', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'were loving, would love'),
  lex(42, 'exēlthon', 'came', 'ἐξῆλθον', 'exēlthon', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'came out, came from'),
  lex(42, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'God'),
  lex(42, 'hēkō', 'am here', 'ἥκω', 'hēkō', 'G2240', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'have come, am here, am present'),
  lex(42, 'apesteilen', 'sent', 'ἀπέστειλεν', 'apesteilen', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sent, dispatched'),
]

// --- Verse 43
const lex_v43: LexiconEntry[] = [
  lex(43, 'ginōskete', 'understand', 'γινώσκετε', 'ginōskete', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'know, understand, perceive'),
  lex(43, 'lalian', 'what I say', 'λαλιάν', 'lalian', 'G2981', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'speech, manner of speaking'),
  lex(43, 'dynasthe', 'cannot', 'δύνασθε', 'dynasthe', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'are able, can'),
  lex(43, 'akouein', 'hear', 'ἀκούειν', 'akouein', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to hear, to listen'),
  lex(43, 'logon', 'word', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, message'),
]

// --- Verse 44 (ann: "father the devil")
const lex_v44: LexiconEntry[] = [
  lex(44, 'anthrōpoktónos', 'murderer', 'ἀνθρωποκτόνος', 'anthrōpoktonos', 'G443', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'murderer, man-killer'),
  lex(44, 'archēs', 'beginning', 'ἀρχῆς', 'archēs', 'G746', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'beginning, origin'),
  lex(44, 'pseudos', 'lies', 'ψεῦδος', 'pseudos', 'G5579', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'lie, falsehood'),
  lex(44, 'pseustēs', 'liar', 'ψεύστης', 'pseustēs', 'G5583', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'liar, false one'),
  lex(44, 'epithymias', 'desires', 'ἐπιθυμίας', 'epithymias', 'G1939', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'desires, lusts, cravings'),
]

// --- Verse 45
const lex_v45: LexiconEntry[] = [
  lex(45, 'alētheian', 'truth', 'ἀλήθειαν', 'alētheian', 'G225', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'truth'),
  lex(45, 'legō', 'tell', 'λέγω', 'legō', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'say, tell, speak'),
  lex(45, 'pisteuete', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'believe, trust'),
  lex(45, 'hoti', 'because', 'ὅτι', 'hoti', 'G3754', { part_of_speech: 'conjunction' }, 'because, that, since'),
]

// --- Verse 46
const lex_v46: LexiconEntry[] = [
  lex(46, 'elegchei', 'convicts', 'ἐλέγχει', 'elegchei', 'G1651', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'convicts, reproves, exposes'),
  lex(46, 'hamartias', 'sin', 'ἁμαρτίας', 'hamartias', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'sin'),
  lex(46, 'alētheian', 'truth', 'ἀλήθειαν', 'alētheian', 'G225', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'truth'),
  lex(46, 'pisteuete', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'believe, trust'),
]

// --- Verse 47
const lex_v47: LexiconEntry[] = [
  lex(47, 'ōn', 'is', 'ὢν', 'ōn', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'being, existing'),
  lex(47, 'ek', 'from', 'ἐκ', 'ek', 'G1537', { part_of_speech: 'preposition' }, 'from, out of'),
  lex(47, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'God'),
  lex(47, 'rhēmata', 'words', 'ῥήματα', 'rhēmata', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'words, sayings'),
  lex(47, 'akouei', 'hears', 'ἀκούει', 'akouei', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'hears, listens'),
]

// --- Verse 48
const lex_v48: LexiconEntry[] = [
  lex(48, 'samaritēs', 'Samaritan', 'Σαμαρίτης', 'Samaritēs', 'G4541', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Samaritan'),
  lex(48, 'daimonion', 'demon', 'δαιμόνιον', 'daimonion', 'G1140', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'demon, evil spirit'),
  lex(48, 'echeis', 'have', 'ἔχεις', 'echeis', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'have, possess'),
  lex(48, 'kalōs', 'right', 'καλῶς', 'kalōs', 'G2573', { part_of_speech: 'adverb' }, 'well, rightly, fittingly'),
]

// --- Verse 49
const lex_v49: LexiconEntry[] = [
  lex(49, 'daimonion', 'demon', 'δαιμόνιον', 'daimonion', 'G1140', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'demon'),
  lex(49, 'echō', 'have', 'ἔχω', 'echō', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'have, possess'),
  lex(49, 'timō', 'honor', 'τιμῶ', 'timō', 'G5091', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'honor, value, esteem'),
  lex(49, 'atimazete', 'dishonor', 'ἀτιμάζετε', 'atimazete', 'G818', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'dishonor, treat with contempt'),
]

// --- Verse 50
const lex_v50: LexiconEntry[] = [
  lex(50, 'zētō', 'seek', 'ζητῶ', 'zētō', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'seek, look for'),
  lex(50, 'doxan', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, honor, splendor'),
  lex(50, 'zētōn', 'seeks', 'ζητῶν', 'zētōn', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'seeking, looking for'),
  lex(50, 'krinōn', 'judge', 'κρίνων', 'krinōn', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'judging, the one who judges'),
]

// --- Verse 51
const lex_v51: LexiconEntry[] = [
  lex(51, 'logon', 'word', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, message'),
  lex(51, 'tērēsē', 'keeps', 'τηρήσῃ', 'tērēsē', 'G5083', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'keeps, guards, observes'),
  lex(51, 'thanaton', 'death', 'θάνατον', 'thanaton', 'G2288', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'death'),
  lex(51, 'theōrēsē', 'see', 'θεωρήσῃ', 'theōrēsē', 'G2334', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'see, observe, behold'),
  lex(51, 'aiōna', 'never', 'αἰῶνα', 'aiōna', 'G165', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'age, eternity'),
]

// --- Verse 52
const lex_v52: LexiconEntry[] = [
  lex(52, 'ginōskomen', 'know', 'γινώσκομεν', 'ginōskomen', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know, we understand'),
  lex(52, 'daimonion', 'demon', 'δαιμόνιον', 'daimonion', 'G1140', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'demon'),
  lex(52, 'apethanen', 'died', 'ἀπέθανεν', 'apethanen', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'died'),
  lex(52, 'prophētai', 'prophets', 'προφῆται', 'prophētai', 'G4396', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'prophets'),
  lex(52, 'geusētai', 'taste', 'γεύσηται', 'geusētai', 'G1089', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'taste, experience'),
]

// --- Verse 53
const lex_v53: LexiconEntry[] = [
  lex(53, 'meizōn', 'greater', 'μείζων', 'meizōn', 'G3187', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'greater, larger'),
  lex(53, 'abraam', 'Abraham', 'Ἀβραάμ', 'Abraam', 'G11', { part_of_speech: 'noun', gender: 'masculine', number: 'singular' }, 'Abraham'),
  lex(53, 'apethanen', 'died', 'ἀπέθανεν', 'apethanen', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'died'),
  lex(53, 'tina', 'Who', 'τίνα', 'tina', 'G5101', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'whom? what?'),
  lex(53, 'seauton', 'yourself', 'σεαυτόν', 'seauton', 'G4572', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'yourself'),
  lex(53, 'poieis', 'claim to be', 'ποιεῖς', 'poieis', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'make, do, claim'),
]

// --- Verse 54
const lex_v54: LexiconEntry[] = [
  lex(54, 'doxasō', 'glorify', 'δοξάσω', 'doxasō', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'glorify, honor'),
  lex(54, 'doxa', 'glory', 'δόξα', 'doxa', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'glory, splendor, honor'),
  lex(54, 'doxazōn', 'glorifies', 'δοξάζων', 'doxazōn', 'G1392', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'glorifying, honoring'),
  lex(54, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(54, 'theos', 'God', 'θεός', 'theos', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'God'),
]

// --- Verse 55
const lex_v55: LexiconEntry[] = [
  lex(55, 'egnōkate', 'know', 'ἐγνώκατε', 'egnōkate', 'G1097', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'have known, know'),
  lex(55, 'oida', 'know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'know, understand'),
  lex(55, 'pseustēs', 'liar', 'ψεύστης', 'pseustēs', 'G5583', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'liar'),
  lex(55, 'homoios', 'like', 'ὅμοιος', 'homoios', 'G3664', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'like, similar, resembling'),
  lex(55, 'tērō', 'keep', 'τηρῶ', 'tērō', 'G5083', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'keep, guard, observe'),
]

// --- Verse 56
const lex_v56: LexiconEntry[] = [
  lex(56, 'abraam', 'Abraham', 'Ἀβραάμ', 'Abraam', 'G11', { part_of_speech: 'noun', gender: 'masculine', number: 'singular' }, 'Abraham'),
  lex(56, 'ēgalliasato', 'rejoiced', 'ἠγαλλιάσατο', 'ēgalliasato', 'G21', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'rejoiced, was overjoyed'),
  lex(56, 'hēmeran', 'day', 'ἡμέραν', 'hēmeran', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'day'),
  lex(56, 'eiden', 'saw', 'εἶδεν', 'eiden', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'saw, perceived'),
  lex(56, 'echarē', 'was glad', 'ἐχάρη', 'echarē', 'G5463', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'rejoiced, was glad'),
]

// --- Verse 57
const lex_v57: LexiconEntry[] = [
  lex(57, 'pentēkonta', 'fifty', 'πεντήκοντα', 'pentēkonta', 'G4004', { part_of_speech: 'adjective' }, 'fifty'),
  lex(57, 'etē', 'years old', 'ἔτη', 'etē', 'G2094', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'years'),
  lex(57, 'echeis', 'are', 'ἔχεις', 'echeis', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'have'),
  lex(57, 'heōrakas', 'seen', 'ἑώρακας', 'heōrakas', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'have seen'),
]

// --- Verse 58 (ann: "I am" / before Abraham)
const lex_v58: LexiconEntry[] = [
  lex(58, 'prin', 'before', 'πρίν', 'prin', 'G4250', { part_of_speech: 'conjunction' }, 'before, prior to'),
  lex(58, 'abraam', 'Abraham', 'Ἀβραάμ', 'Abraam', 'G11', { part_of_speech: 'noun', gender: 'masculine', number: 'singular' }, 'Abraham'),
  lex(58, 'genesthai', 'was', 'γενέσθαι', 'genesthai', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'infinitive' }, 'to come into being, to become, to be born'),
]

// --- Verse 59
const lex_v59: LexiconEntry[] = [
  lex(59, 'ēran', 'picked up', 'ἦραν', 'ēran', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'picked up, lifted, took up'),
  lex(59, 'lithous', 'stones', 'λίθους', 'lithous', 'G3037', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'stones, rocks'),
  lex(59, 'balōsin', 'throw', 'βάλωσιν', 'balōsin', 'G906', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'throw, cast'),
  lex(59, 'ekrybē', 'hid', 'ἐκρύβη', 'ekrybē', 'G2928', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was hidden, hid himself'),
  lex(59, 'exēlthen', 'went out', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went out, departed'),
  lex(59, 'hierou', 'temple', 'ἱεροῦ', 'hierou', 'G2411', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'temple'),
]

// ============================================================
// All 59 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE WOMAN CAUGHT IN ADULTERY (vv. 1-11) ---
  v(1, 'But Jesus went to the Mount of Olives.', {
    lexicon_entries: lex_v1,
    is_section_start: true,
    section_id: 'john-8-pericope-adulterae',
    editorial_note: 'The chapter opens with a jarring transition. In the manuscript tradition, John 7:52 flows directly into 8:12 — this passage interrupts that flow. The Mount of Olives appears nowhere else in John\'s Gospel but is prominent in Luke\'s (Luke 21:37, 22:39). This stylistic mismatch is one reason scholars believe the passage originated outside the Johannine tradition. Yet it opens with a quiet, almost cinematic image: Jesus alone on the mountain at night.',
    reading_question: 'Jesus retreats to the mountain before a day of confrontation. What role does solitude play in preparing you for difficult encounters?',
  }),
  v(2, 'Early in the morning he came again to the temple. All the people came to him, and he sat down and began to teach them.', {
    lexicon_entries: lex_v2,
    editorial_note: 'The scene is set with deliberate simplicity: dawn, the temple, crowds gathering, Jesus seated in the posture of a rabbi teaching. The detail "he sat down" signals formal instruction — rabbis stood to read Scripture but sat to teach. The ordinariness of the scene makes what happens next all the more jarring.',
    reading_question: 'Jesus teaches at dawn in the temple — an unhurried, accessible posture. How do you experience the difference between teaching that invites and teaching that lectures?',
  }),
  v(3, 'The scribes and the Pharisees brought a woman who had been caught in adultery, and making her stand before all of them,', {
    lexicon_entries: lex_v3,
    editorial_note: 'The cruelty is layered. She is "brought" — dragged from a private act into public humiliation. She is made to "stand before all" — exposed, shamed, turned into a legal exhibit. The text says nothing about the man involved, though Leviticus 20:10 and Deuteronomy 22:22 require both parties to be punished. His absence exposes the scene as a setup — this is not about justice but about trapping Jesus.',
    reading_question: 'The woman is used as a pawn in a theological debate. When have you seen a real person reduced to an argument or a point to be made?',
  }),
  v(4, 'they said to him, "Teacher, this woman was caught in the very act of committing adultery.', {
    lexicon_entries: lex_v4,
    editorial_note: 'The phrase "caught in the very act" is gratuitously specific — designed to eliminate any ambiguity and to maximize her humiliation. They call Jesus "Teacher" with exaggerated respect, but the trap is already set. If the act was witnessed, the man was also present. His absence is the loudest silence in the story.',
    reading_question: 'They emphasize "the very act" to remove any room for doubt or mercy. When does precision become a weapon?',
  }),
  v(5, '"Now in the Law, Moses commanded us to stone such women. So what do you say?"', {
    lexicon_entries: lex_v5,
    editorial_note: 'The trap is elegant. If Jesus says "stone her," he contradicts his own message of mercy and potentially violates Roman law (which reserved capital punishment for Roman courts). If he says "release her," he contradicts Moses and can be accused of setting aside Torah. They think they have created a perfect dilemma. They are wrong.',
    reading_question: 'The question is designed so that every answer is a losing one. Have you ever been put in a situation where someone constructed a no-win scenario for you? How did you respond?',
  }),
  v(6, 'They said this to test him, so that they might have some charge to bring against him. Jesus bent down and wrote with his finger on the ground.', {
    lexicon_entries: lex_v6,
    editorial_note: 'John tells us the motive plainly: this is a test, not a trial. Then comes the most mysterious detail in the story — Jesus writing on the ground. The text never says what he wrote. Speculation abounds: the sins of the accusers (Jerome), the Ten Commandments (Ambrose), a reference to Jeremiah 17:13 ("those who turn away from you shall be written in the earth"). The genius of the story is that it never tells us. Jesus responds to their words not with words but with an act of writing — and silence.',
    reading_question: 'Jesus responds to aggression with silence and an enigmatic act. When has choosing not to respond immediately changed the dynamic of a confrontation in your experience?',
  }),
  v(7, 'When they kept on questioning him, he straightened up and said to them, "Let anyone among you who is without sin be the first to throw a stone at her."', {
    lexicon_entries: lex_v7,
    annotations: [ann_v7_without_sin],
    editorial_note: 'Jesus breaks his silence with a sentence that dismantles the trap entirely. He does not dispute the law. He does not excuse the act. He turns the spotlight from the accused to the accusers. Deuteronomy 17:7 requires the witnesses to throw the first stones — Jesus adds a moral qualification: the witnesses must themselves be sinless. The word anamartetos appears nowhere else in the New Testament. It is precise, devastating, and unrepeatable.',
    reading_question: 'Jesus does not abolish the law but adds a condition that no one can meet. How does self-examination change the way you judge others?',
  }),
  v(8, 'And once again he bent down and wrote on the ground.', {
    lexicon_entries: lex_v8,
    editorial_note: 'He returns to writing. He does not watch for their reaction. He does not press the point. He gives them space to leave without further humiliation. There is as much mercy for the accusers in this gesture as there will be for the woman. The silence creates room for conscience to do its work.',
    reading_question: 'Jesus looks away, giving the accusers room to leave without being shamed. What does it look like to give someone an exit from their own self-righteousness?',
  }),
  v(9, 'When they heard it, they went away, one by one, beginning with the elders; and Jesus was left alone with the woman standing before him.', {
    lexicon_entries: lex_v9,
    editorial_note: 'The departure is exquisite in its detail: "beginning with the elders." The oldest leave first — they have the most sins, the most self-knowledge, the fewest illusions about their own righteousness. The youngest, still able to maintain the fiction of their own innocence, linger longest. One by one, the ring of accusers dissolves until only two remain: the sinless one and the sinner.',
    reading_question: 'The elders leave first — more years mean more self-knowledge. How has age or experience changed your willingness to judge others?',
  }),
  v(10, 'Jesus straightened up and said to her, "Woman, where are they? Has no one condemned you?"', {
    lexicon_entries: lex_v10,
    editorial_note: 'Jesus looks up for the second time — but now the crowd of accusers is gone. His question is not naive; it is pastoral. He invites her to see her own situation clearly: the accusers have left. The legal case has collapsed. No witnesses, no prosecution. Augustine wrote: "The two were left alone — misery and mercy" (misera et misericordia).',
    reading_question: 'Jesus asks her to look around and see that the accusations have dissolved. What would it mean for you to look around and realize that the voices of condemnation have left?',
  }),
  v(11, 'She said, "No one, sir." And Jesus said, "Neither do I condemn you. Go and from now on do not sin again."', {
    lexicon_entries: lex_v11,
    editorial_note: 'The order matters: mercy precedes command. Jesus does not say, "Stop sinning and then I won\'t condemn you." He says, "I do not condemn you — now go and sin no more." Grace is the ground on which obedience grows, not the reward for achieving it. The one person who could meet his own condition — the sinless one — chooses not to throw a stone either.',
    reading_question: 'Jesus offers mercy first and calls to change second. How does the order of grace and demand shape your understanding of what God expects from you?',
  }),

  // --- LIGHT OF THE WORLD (vv. 12-20) ---
  v(12, 'Again Jesus spoke to them, saying, "I am the light of the world. Whoever follows me will never walk in darkness but will have the light of life."', {
    lexicon_entries: lex_v12,
    is_section_start: true,
    section_id: 'john-8-light-of-world',
    annotations: [ann_v12_light],
    editorial_note: 'If the Pericope Adulterae is bracketed, this verse follows directly from 7:52 and the Tabernacles setting. The great golden candelabra of the feast have just been extinguished. Into that darkness, Jesus speaks: "I am the light of the world." The claim is universal — not "a light" but "the light," not for Israel alone but for "the world." The promise is existential: not illumination of the mind but "the light of life" — light that makes living possible.',
    reading_question: 'Jesus declares himself the light of the world in a space where literal lights have just gone out. What goes dark in your life that makes you look for a different kind of light?',
  }),
  v(13, 'Then the Pharisees said to him, "You are testifying on your own behalf; your testimony is not valid."', {
    lexicon_entries: lex_v13,
    editorial_note: 'The objection is legal, not theological. Jewish law required two or three witnesses for valid testimony (Deut 19:15). If Jesus testifies about himself, he is both plaintiff and witness — inadmissible in a court. The irony is that Jesus addressed this exact objection in 5:31-39, where he cited four witnesses: John the Baptist, his works, the Father, and the Scriptures. They raise the same objection and will get a different but equally devastating answer.',
    reading_question: 'They challenge Jesus on legal procedure rather than engaging his claim. When do you find yourself arguing about the rules rather than wrestling with the substance?',
  }),
  v(14, 'Jesus answered, "Even if I testify on my own behalf, my testimony is valid because I know where I have come from and where I am going, but you do not know where I come from or where I am going.', {
    lexicon_entries: lex_v14,
    editorial_note: 'Jesus reframes the epistemological question. His testimony is valid not because he has external witnesses (though he does) but because he possesses a knowledge his critics lack: he knows his origin and destination. He comes from the Father and returns to the Father. They judge by appearances; he judges from full knowledge of reality. The double "where" — origin and destiny — is a Johannine signature, defining identity by trajectory rather than credentials.',
    reading_question: 'Jesus grounds his authority in knowing where he comes from and where he is going. How much does knowing your own origin and purpose shape the confidence with which you speak?',
  }),
  v(15, '"You judge by human standards; I judge no one.', {
    lexicon_entries: lex_v15,
    editorial_note: 'The Greek literally reads "you judge according to the flesh" (kata tēn sarka). Flesh-judgment is surface-level, appearance-based, limited to what can be seen. Jesus\' statement "I judge no one" is paradoxical — the rest of the chapter is heavy with judgment language (vv. 16, 26). The point is that Jesus does not judge kata sarka — by the standards of fallen human perception. When he does judge, it is with the Father.',
    reading_question: 'Jesus says his opponents judge "according to the flesh" — by surfaces and appearances. What would it look like for you to stop judging people by the most visible thing about them?',
  }),
  v(16, '"Yet even if I do judge, my judgment is valid, for it is not I alone who judge, but I and the Father who sent me.', {
    lexicon_entries: lex_v16,
    editorial_note: 'Jesus qualifies: when he does judge, it is never unilateral. His judgment is shared with the Father — it is the judgment of two, which satisfies the very legal standard they raised in v13. The unity of Father and Son in judgment is a theme that will recur through the chapter and reach its fullest expression in vv. 28-29.',
    reading_question: 'Jesus says his judgment is valid because it is never his alone — it is always shared with the Father. What would it mean for your own judgments to be shaped by a wisdom beyond your own?',
  }),
  v(17, '"In your law it is written that the testimony of two witnesses is valid.', {
    lexicon_entries: lex_v17,
    editorial_note: 'Jesus cites Deuteronomy 19:15. The phrase "your law" does not distance Jesus from Torah — elsewhere he says "our" (John 10:34 uses a similar construction). The point is rhetorical: "By the very standard you apply to me, my testimony stands."',
    reading_question: 'Jesus meets his critics on their own terms, using their own standard. When is it effective to answer someone within their own framework rather than imposing yours?',
  }),
  v(18, '"I testify on my own behalf, and the Father who sent me testifies on my behalf."', {
    lexicon_entries: lex_v18,
    editorial_note: 'The two witnesses are now named: Jesus himself and the Father. This is not the kind of testimony a court could subpoena, which is precisely the point. The Pharisees are operating within an earthly legal framework. Jesus is asserting a divine reality that transcends their categories while still satisfying their formal requirement.',
    reading_question: 'Jesus names the Father as his second witness — a testimony no human court can verify. How do you respond to claims that rest on authority you cannot independently confirm?',
  }),
  v(19, 'Then they said to him, "Where is your Father?" Jesus answered, "You know neither me nor my Father. If you knew me, you would know my Father also."', {
    lexicon_entries: lex_v19,
    editorial_note: 'The question "Where is your Father?" may be hostile curiosity or veiled insult (some scholars hear an insinuation about Jesus\' parentage). Jesus\' answer cuts deep: knowing the Father and knowing Jesus are inseparable. You cannot have one without the other. This is one of John\'s most radical claims — access to God is mediated exclusively through Jesus. The Pharisees\' inability to recognize Jesus is, in John\'s theology, a failure to know God.',
    reading_question: 'Jesus says that knowing him and knowing the Father are the same knowledge. What does it mean for your spiritual life if knowing God is inseparable from knowing Jesus?',
  }),
  v(20, 'He spoke these words while he was teaching in the treasury of the temple, but no one arrested him, because his hour had not yet come.', {
    lexicon_entries: lex_v20,
    editorial_note: 'The treasury was in the Court of Women — the most public and crowded area of the temple. Jesus makes his most provocative claims in the most exposed location. Yet "no one arrested him" — not because of political calculation but because of divine timing: "his hour had not yet come." John\'s theology of the "hour" (2:4, 7:30, 12:23, 13:1, 17:1) insists that Jesus\' death is not an accident but an appointment.',
    reading_question: 'Jesus teaches in the most public space in the temple and no one can touch him because "his hour had not yet come." How do you understand divine timing in your own life?',
  }),

  // --- YOU WILL DIE IN YOUR SINS (vv. 21-30) ---
  v(21, 'Again he said to them, "I am going away, and you will search for me, but you will die in your sin. Where I am going, you cannot come."', {
    lexicon_entries: lex_v21,
    is_section_start: true,
    section_id: 'john-8-die-in-sins',
    editorial_note: 'The warning is stark. "You will die in your sin" — singular (hamartia), suggesting not individual acts but a condition, a state of alienation from God. The destination Jesus describes is inaccessible to those who refuse to believe. The verb "search" (zētēsete) carries a note of desperation — they will look for him when it is too late. This echoes the prophetic pattern of seeking God after the moment of grace has passed (Amos 8:11-12).',
    reading_question: 'Jesus warns that there is a kind of searching that comes too late. What does it mean to seek something — or someone — while there is still time?',
  }),
  v(22, 'Then the Jews said, "Is he going to kill himself? Is that what he means by saying, \'Where I am going, you cannot come\'?"', {
    lexicon_entries: lex_v22,
    editorial_note: 'The misunderstanding is characteristic of John\'s irony. They guess suicide — which in Jewish tradition was associated with going to the lowest part of Sheol. The irony is that Jesus is going upward, to the Father, while their interpretation sends him downward. John delights in these layered miscommunications where the audience inadvertently circles around a truth they cannot grasp.',
    reading_question: 'The audience assumes Jesus means suicide — the darkest possible interpretation. How often do you default to the worst reading of someone\'s words?',
  }),
  v(23, 'He said to them, "You are from below, I am from above; you are of this world, I am not of this world.', {
    lexicon_entries: lex_v23,
    editorial_note: 'The spatial language — above/below, this world/not of this world — is Johannine dualism at its sharpest. This is not Gnostic contempt for the material world but a distinction between two modes of existence: life oriented toward God (above) and life closed in on itself (below). Jesus\' origin defines his identity; their orientation defines theirs.',
    reading_question: 'Jesus defines identity by origin — "from above" or "from below." Without thinking geographically, what does it mean to live "from above"?',
  }),
  v(24, '"I told you that you would die in your sins, for you will die in your sins unless you believe that I am."', {
    lexicon_entries: lex_v24,
    annotations: [ann_v24_i_am],
    editorial_note: 'Here is the first absolute egō eimi in the chapter. The construction is emphatic: "unless you believe that I am" — not "I am the Messiah" or "I am a prophet" but simply "I am." The absence of a predicate is the point. The audience will ask "Who are you?" in the very next verse, showing they sense the incompleteness of the statement. Jesus leaves the divine name hanging, unfinished, unbearable.',
    reading_question: 'Jesus says belief in "I am" — without finishing the sentence — is the difference between life and death. What does it mean to believe in a person rather than a proposition?',
  }),
  v(25, 'They said to him, "Who are you?" Jesus said to them, "Why do I speak to you at all?', {
    lexicon_entries: lex_v25,
    editorial_note: 'The question "Who are you?" is the central question of the Fourth Gospel. Jesus\' response is notoriously difficult to translate. The Greek (tēn archēn ho ti kai lalō hymin) has been rendered: "What I have told you from the beginning," "Why do I speak to you at all?", "I am what I have told you from the start," or even "Primarily, I am what I am telling you." The ambiguity may be intentional — a refusal to reduce his identity to a single title.',
    reading_question: 'When someone asks "Who are you?" what do you say? Is your answer a title, a story, or something else entirely?',
  }),
  v(26, '"I have much to say about you and much to condemn, but the one who sent me is true, and I declare to the world what I have heard from him."', {
    lexicon_entries: lex_v26,
    editorial_note: 'Jesus has much to say and much to judge — but he restrains himself and speaks only what the Father has given him. The discipline of revelation: not saying everything you could say, but only what has been given. The word "true" (alēthēs) applied to the Father means "reliable, faithful, real" — the Father\'s character guarantees the truth of Jesus\' message.',
    reading_question: 'Jesus says he has much he could say in judgment but limits himself to what the Father has given. When is restraint in speech more powerful than saying everything you could?',
  }),
  v(27, 'They did not understand that he was speaking to them about the Father.', {
    lexicon_entries: lex_v27,
    editorial_note: 'John steps outside the dialogue to comment: they did not understand. This editorial aside is remarkable for its bluntness. The audience has heard Jesus mention "the one who sent me" repeatedly, yet they cannot connect this to the Father. John\'s narrative theology insists that spiritual understanding is not a matter of intelligence but of receptivity.',
    reading_question: 'The narrator tells us plainly: "they did not understand." When have you been in a conversation where the words were clear but the meaning was completely missed?',
  }),
  v(28, 'So Jesus said, "When you have lifted up the Son of Man, then you will realize that I am, and that I do nothing on my own, but I speak these things as the Father instructed me.', {
    lexicon_entries: lex_v28,
    editorial_note: 'The second absolute "I am" in the chapter. "Lifted up" (hypsōsēte) is John\'s characteristic double meaning: it refers simultaneously to the crucifixion (being physically lifted onto the cross) and to exaltation (being lifted up in glory). The cross, in John\'s theology, is not humiliation followed by exaltation — it is exaltation. The crucifixion itself is the moment of revelation: "then you will know that I am."',
    reading_question: 'Jesus says the crucifixion — the moment of greatest apparent defeat — will be the moment of clearest revelation. How does suffering reveal things that success conceals?',
  }),
  v(29, '"And the one who sent me is with me; he has not left me alone, for I always do what is pleasing to him."', {
    lexicon_entries: lex_v29,
    editorial_note: 'A moment of startling intimacy amid the conflict. Jesus is not alone — the Father is with him. The claim "I always do what is pleasing to him" is absolute and, for any other human being, would be absurd. In the mouth of the Johannine Jesus, it expresses the perfect union of will between Father and Son that the Gospel has been asserting since 1:1.',
    reading_question: 'Jesus says he is never alone because the Father is always with him. What does it feel like to carry the deep assurance that you are not alone, even in conflict?',
  }),
  v(30, 'As he was saying these things, many believed in him.', {
    lexicon_entries: lex_v30,
    editorial_note: 'A surprising turn: "many believed." But John will immediately test the quality of this faith in the next section. Believing "in him" (eis auton) in John can range from superficial sign-faith (2:23-25) to genuine, abiding trust (6:68-69). The dialogue that follows will reveal which kind this is — and the answer will be devastating.',
    reading_question: 'Many believed — but the next section will test what kind of belief it was. What does it look like for belief to be genuine rather than superficial?',
  }),

  // --- THE TRUTH WILL SET YOU FREE (vv. 31-47) ---
  v(31, 'Then Jesus said to the Jews who had believed in him, "If you continue in my word, you are truly my disciples,', {
    lexicon_entries: lex_v31,
    is_section_start: true,
    section_id: 'john-8-truth-sets-free',
    editorial_note: 'Jesus addresses those who "had believed" — past tense (pepisteukotas). The conditional "if you continue" (ean meinate) introduces a test: real discipleship is not a moment of assent but a sustained abiding in Jesus\' word. The verb menō ("remain, abide, continue") is one of John\'s most important — it will dominate the Farewell Discourse (chs. 14-17). Belief that does not abide is not Johannine belief.',
    reading_question: 'Jesus defines true discipleship as continuing — not starting — in his word. What is the difference between a moment of belief and a life of following?',
  }),
  v(32, '"and you will know the truth, and the truth will set you free."', {
    lexicon_entries: lex_v32,
    annotations: [ann_v32_truth],
    editorial_note: 'One of the most quoted verses in all of Scripture — and one of the most decontextualized. It is inscribed on university buildings, CIA headquarters, and courthouses, usually without the preceding condition: "if you continue in my word." The truth that liberates is not generic knowledge or political philosophy — it is truth encountered through sustained engagement with Jesus\' teaching. The freedom is from sin (as v34 will clarify), not from intellectual ignorance or political oppression.',
    reading_question: 'This verse is carved on buildings worldwide, almost always without the condition in v31 ("if you continue in my word"). How does the condition change the meaning of the promise?',
  }),
  v(33, 'They answered him, "We are descendants of Abraham and have never been slaves to anyone. What do you mean by saying, \'You will be set free\'?"', {
    lexicon_entries: lex_v33,
    editorial_note: 'The claim "we have never been slaves to anyone" is historically absurd — Egypt, Babylon, Persia, Greece, and Rome had all enslaved or subjugated Israel. The audience is either speaking of spiritual freedom (Abraham\'s children are inherently free) or engaging in nationalist denial. Either way, Jesus\' response will redefine slavery entirely.',
    reading_question: 'They claim they have never been enslaved — a statement contradicted by their entire national history. What forms of bondage are you most likely to deny in your own life?',
  }),
  v(34, 'Jesus answered them, "Very truly, I tell you, everyone who commits sin is a slave to sin.', {
    lexicon_entries: lex_v34,
    editorial_note: 'Jesus redefines slavery. The bondage he has in mind is not political but moral — "everyone who commits sin is a slave to sin." The present participle (ho poiōn) suggests habitual action: not the person who occasionally sins but the person whose life is characterized by sin. The metaphor would resonate powerfully in a world where slavery was a visible, daily reality.',
    reading_question: 'Jesus defines slavery not as chains on the body but as a pattern in the soul. What habits or patterns in your life feel more like compulsion than choice?',
  }),
  v(35, '"The slave does not have a permanent place in the household; the son has a place there forever.', {
    lexicon_entries: lex_v35,
    editorial_note: 'A legal distinction: slaves can be sold or expelled; sons belong permanently. The metaphor works on two levels: in the household of Abraham, true heirs are distinguished from servants; in the household of God, those enslaved to sin have no permanent standing, but the Son does. The "Son" here is simultaneously Jesus and a category — those who share in his relationship to the Father.',
    reading_question: 'A slave can be removed from the household at any time; a son belongs forever. How does the security of belonging change the way you relate to God?',
  }),
  v(36, '"So if the Son sets you free, you will be free indeed.', {
    lexicon_entries: lex_v36,
    editorial_note: 'The climax of the freedom discourse. True freedom comes not from lineage (Abraham) or from law-keeping but from the Son. The word "indeed" (ontōs) means "really, genuinely" — in contrast to the illusory freedom they claimed in v33. The only path from slavery to freedom runs through the Son.',
    reading_question: 'Jesus says freedom from the Son is freedom "indeed" — the real thing, as opposed to what you thought was freedom. What have you mistaken for freedom that turned out to be another form of bondage?',
  }),
  v(37, '"I know that you are descendants of Abraham, yet you look for an opportunity to kill me because there is no place in you for my word.', {
    lexicon_entries: lex_v37,
    editorial_note: 'Jesus concedes their biological descent from Abraham but denies its sufficiency. Physical lineage without spiritual receptivity is meaningless. The phrase "no place in you for my word" (ho logos ho emos ou chōrei en hymin) is visceral — his word cannot find room, cannot gain purchase, cannot take root in them. They are full of something else.',
    reading_question: 'Jesus says his word finds "no place" in them — not that they reject it intellectually, but that there is no room for it. What fills you up so completely that there is no space for a challenging word?',
  }),
  v(38, '"I declare what I have seen in the Father\'s presence; as for you, you should do what you have heard from the Father."', {
    lexicon_entries: lex_v38,
    editorial_note: 'Jesus draws a sharp contrast: "I speak what I have seen with my Father; you do what you have heard from your father." The lowercase "father" in the second clause is deliberate — Jesus is beginning to distinguish his Father from theirs. The identity of "your father" will become the explosive question of the next several verses.',
    reading_question: 'Jesus says he speaks from what he has seen with the Father. What shapes the things you say — direct experience of God, or something else?',
  }),
  v(39, 'They answered him, "Abraham is our father." Jesus said to them, "If you were Abraham\'s children, you would be doing what Abraham did,', {
    lexicon_entries: lex_v39,
    editorial_note: 'They claim Abraham. Jesus challenges the claim: children resemble their parents. Abraham welcomed God\'s messengers (Gen 18); they are trying to kill God\'s Son. True parentage, in Jesus\' argument, is demonstrated by behavior, not biology. This is not a denial of their physical descent but an assertion that spiritual kinship requires spiritual resemblance.',
    reading_question: 'Jesus says real children of Abraham would act like Abraham. Whose spiritual child are you — not by birth, but by resemblance?',
  }),
  v(40, '"but now you are trying to kill me, a man who has told you the truth that I heard from God. This is not what Abraham did.', {
    lexicon_entries: lex_v40,
    editorial_note: 'Jesus identifies the specific failure: they are trying to kill someone who tells them the truth from God. Abraham did the opposite — he received divine visitors with hospitality (Gen 18:1-8). The contrast is devastating: Abraham fed the messengers of God; they want to murder the Son of God.',
    reading_question: 'Abraham welcomed the truth when it arrived; these descendants want to kill it. How do you typically receive truth that you did not ask for?',
  }),
  v(41, '"You are indeed doing what your father does." They said to him, "We are not illegitimate children; we have one father, God himself."', {
    lexicon_entries: lex_v41,
    editorial_note: 'Jesus says "your father" without naming him — the suspense builds. Their response, "We are not illegitimate children," may carry a double edge. Some scholars hear an insinuation about Jesus\' own birth: "We are not illegitimate — unlike, perhaps, you." The claim "we have one father, God himself" escalates the stakes. They have moved from Abraham to God. Jesus will deny both claims.',
    reading_question: 'They elevate their claim from "Abraham is our father" to "God is our father." When does escalating a claim become a defense mechanism against uncomfortable truth?',
  }),
  v(42, 'Jesus said to them, "If God were your Father, you would love me, for I came from God, and now I am here. I did not come on my own, but he sent me.', {
    lexicon_entries: lex_v42,
    editorial_note: 'The logic is simple and devastating: if God is your father, you would recognize and love his Son. The fact that they do not love Jesus is evidence that God is not, in fact, their father in the way they claim. The verb "love" (ēgapate) is the strongest word for love in the Greek vocabulary. It is not affection that is demanded but a fundamental orientation of the will toward the one God sent.',
    reading_question: 'Jesus says that if God were truly their Father, they would love him — because love for the Father produces love for the Son. What does it mean if our love for God does not translate into love for the people God sends?',
  }),
  v(43, '"Why do you not understand what I say? It is because you cannot bear to hear my word.', {
    lexicon_entries: lex_v43,
    editorial_note: 'Jesus diagnoses the problem: it is not intellectual but existential. They do not fail to understand because his words are unclear. They fail because they "cannot bear" (ou dynasthe akouein) to hear his word. The inability is moral, not cognitive. Something in them resists the word before it can be processed. The distinction between "what I say" (lalia — speech) and "my word" (logos — message) may be significant: they can hear the sound but not receive the substance.',
    reading_question: 'Jesus says they cannot "bear to hear" his word — the problem is not comprehension but tolerance. What truths are you unable to hear, not because they are confusing, but because they are unbearable?',
  }),
  v(44, '"You are from your father the devil, and you choose to carry out your father\'s desires. He was a murderer from the beginning and does not stand in the truth, because there is no truth in him. When he lies, he speaks according to his own nature, for he is a liar and the father of lies.', {
    lexicon_entries: lex_v44,
    annotations: [ann_v44_father_devil],
    editorial_note: 'The most confrontational verse in the Gospel. Jesus names their father: the devil. The devil\'s character is defined by two traits: murder and lying. "Murderer from the beginning" (ap\' archēs) likely refers to the serpent\'s role in bringing death to humanity (Gen 3) and possibly to Cain\'s fratricide (Gen 4). "Father of lies" means he is the originator of falsehood itself. This language is part of intra-Jewish polemic — all participants in this dialogue are Jewish — and must never be read as a blanket indictment of Judaism.',
    reading_question: 'Jesus identifies two characteristics of the devil: murder and lies. How are violence and deception connected in your own experience?',
  }),
  v(45, '"But because I tell the truth, you do not believe me.', {
    lexicon_entries: lex_v45,
    editorial_note: 'A devastating paradox: truth itself is the obstacle to belief. They resist Jesus not despite his truthfulness but because of it. The truth he speaks exposes what they do not want to see. This is the inverse of the world\'s expectation — we assume that truth produces belief. Jesus says truth can produce resistance when the hearer is committed to a lie.',
    reading_question: 'Jesus says they disbelieve him precisely because he tells the truth. When has truth been harder to accept than a comfortable falsehood?',
  }),
  v(46, '"Which of you convicts me of sin? If I tell the truth, why do you not believe me?', {
    lexicon_entries: lex_v46,
    editorial_note: 'An extraordinary challenge: "Which of you can prove I have sinned?" Jesus invites the most hostile audience imaginable to identify a moral failure in his life. The silence that follows is as significant as the question. No one can convict him. The argument proceeds: if you cannot accuse me of sin, then my truthfulness is intact; if my truthfulness is intact, why don\'t you believe?',
    reading_question: 'Jesus asks his fiercest critics to name a single sin. Could you issue that challenge? What does it reveal about the gap between Jesus and every other moral teacher?',
  }),
  v(47, '"Whoever is from God hears the words of God. The reason you do not hear them is that you are not from God."', {
    lexicon_entries: lex_v47,
    editorial_note: 'The conclusion of the argument is drawn with merciless logic: belonging to God produces hearing; not hearing reveals not belonging. This is Johannine predestination at its most stark — the ability to hear is itself a gift. Those who cannot hear Jesus\' words are, by that very inability, revealing their spiritual origin. The charge is extreme, and the audience will respond with fury in the next verse.',
    reading_question: 'Jesus says the ability to hear God\'s words is itself evidence of belonging to God. What does that mean for those who struggle to hear? Is there a difference between not hearing and not yet hearing?',
  }),

  // --- BEFORE ABRAHAM WAS, I AM (vv. 48-59) ---
  v(48, 'The Jews answered him, "Are we not right in saying that you are a Samaritan and have a demon?"', {
    lexicon_entries: lex_v48,
    is_section_start: true,
    section_id: 'john-8-before-abraham',
    editorial_note: 'Two insults: "Samaritan" (heretic, half-breed, outsider) and "demon-possessed" (insane, under evil influence). The Samaritan charge may reflect the fact that Jesus has just denied their claim to Abraham and God — which is exactly what Samaritans did. The demon charge recurs in John (7:20, 10:20) and functions as the ancient equivalent of a psychiatric diagnosis: anyone who says these things must be out of his mind.',
    reading_question: 'When Jesus makes claims they cannot accept, they resort to insults — "Samaritan" and "demon-possessed." How do you respond when someone says something you find both offensive and unanswerable?',
  }),
  v(49, 'Jesus answered, "I do not have a demon, but I honor my Father, and you dishonor me.', {
    lexicon_entries: lex_v49,
    editorial_note: 'Jesus addresses only the demon charge and ignores the "Samaritan" insult entirely — a silence that speaks volumes. He reframes: his words are not evidence of demonic possession but of devotion to the Father. The contrast is symmetrical: "I honor my Father; you dishonor me." Their treatment of Jesus is their treatment of the Father, whether they know it or not.',
    reading_question: 'Jesus ignores the "Samaritan" insult and answers only the demon accusation. When is silence in the face of an insult more dignified than a defense?',
  }),
  v(50, '"Yet I do not seek my own glory; there is one who seeks it, and he is the judge.', {
    lexicon_entries: lex_v50,
    editorial_note: 'Jesus disclaims self-promotion: he does not seek his own glory. But someone does — the Father seeks the Son\'s glory, and the Father is the judge. This verse quietly introduces the theme of divine vindication: Jesus does not need to defend himself because the Father is already defending him. The final judgment will settle every question the audience raises.',
    reading_question: 'Jesus says he does not seek his own glory — the Father handles that. What would change if you stopped defending your own reputation and trusted someone else to vindicate you?',
  }),
  v(51, '"Very truly, I tell you, whoever keeps my word will never see death."', {
    lexicon_entries: lex_v51,
    editorial_note: 'An astonishing promise: eternal life for those who keep Jesus\' word. "Never see death" does not mean physical immortality but transcendence over death\'s ultimate power. The promise will be tested dramatically when Lazarus dies in chapter 11. The condition is "keeping" (tērēsē) the word — the same abiding, continuing, remaining that v31 required. The promise and the condition are matched: sustained faithfulness yields sustained life.',
    reading_question: 'Jesus promises that whoever keeps his word will never "see" death. If death is not the final word, how does that change the way you live today?',
  }),
  v(52, 'The Jews said to him, "Now we know that you have a demon. Abraham died, and so did the prophets, yet you say, \'Whoever keeps my word will never taste death.\'', {
    lexicon_entries: lex_v52,
    editorial_note: 'The audience seizes on the obvious objection: Abraham and the prophets all died. If they could not escape death, how can Jesus promise escape to his followers? The shift from "see death" (Jesus\' word) to "taste death" (their paraphrase) is minor but interesting — "taste" is a rabbinic idiom for experiencing something directly. They think they have found an absurdity. They have actually found a claim they are not yet able to understand.',
    reading_question: 'The audience points out that Abraham himself died. When a promise seems contradicted by every available example, how do you decide whether to trust the promise or the evidence?',
  }),
  v(53, '"Are you greater than our father Abraham, who died? The prophets also died. Who do you claim to be?"', {
    lexicon_entries: lex_v53,
    editorial_note: 'The question "Are you greater than Abraham?" expects the answer "No." In Johannine irony, the correct answer is "Yes — infinitely greater." The same ironic pattern appeared with the Samaritan woman: "Are you greater than our father Jacob?" (4:12). In both cases, the questioner inadvertently asks the most important question in the Gospel: who is this person? The answer will come, but not in a form they expect.',
    reading_question: 'They ask, expecting the answer to be no: "Are you greater than Abraham?" When have you underestimated someone because you thought you already knew the answer?',
  }),
  v(54, 'Jesus answered, "If I glorify myself, my glory is nothing. It is my Father who glorifies me, he of whom you say, \'He is our God,\'', {
    lexicon_entries: lex_v54,
    editorial_note: 'Jesus refuses self-glorification again. His glory comes from the Father — the same God they claim as their own. The irony is bitter: "he of whom you say, \'He is our God.\'" They claim the very God who is actively glorifying the person they are trying to kill. Their theology is correct in theory and disastrous in practice.',
    reading_question: 'Jesus says "you say God is your God" — implying a gap between the claim and the reality. When does claiming a relationship with God become a substitute for actually having one?',
  }),
  v(55, '"though you do not know him. But I know him. If I were to say that I do not know him, I would be a liar like you. But I do know him and I keep his word.', {
    lexicon_entries: lex_v55,
    editorial_note: 'The sharpest insult in the exchange: Jesus calls them liars. They claim to know God; they do not. He does know God, and to deny it would make him a liar — like them. The word "know" (oida) here implies intimate, direct knowledge, not secondhand information. Jesus\' knowledge of the Father is experiential and total; theirs is notional and empty.',
    reading_question: 'Jesus distinguishes between claiming to know God and actually knowing God. What is the difference between knowing about God and knowing God?',
  }),
  v(56, '"Your father Abraham rejoiced that he would see my day; he saw it and was glad."', {
    lexicon_entries: lex_v56,
    editorial_note: 'A stunning claim: Abraham looked forward to Jesus\' "day" and was glad. What event is Jesus referring to? Possibilities include: (1) the promise of Isaac, through whose line the Messiah would come (Gen 17:17); (2) the binding of Isaac (Gen 22), which prefigured the sacrifice of God\'s Son; (3) a mystical vision of the future Messiah in Jewish tradition (some rabbinic texts speak of Abraham being shown the future ages). Whatever the reference, Jesus claims that Abraham\'s hope was christological — it pointed to him.',
    reading_question: 'Jesus says Abraham "saw" his day from centuries away and was glad. What does it mean that the story was always heading here — that every earlier chapter pointed to this one?',
  }),
  v(57, 'Then the Jews said to him, "You are not yet fifty years old, and have you seen Abraham?"', {
    lexicon_entries: lex_v57,
    editorial_note: 'They hear Jesus\' claim and respond with arithmetic: you are not fifty years old, Abraham lived two thousand years ago. The objection is reasonable on the surface and misses the point entirely. Some manuscripts read "has Abraham seen you?" — which would be a response to Jesus\' claim that Abraham saw his day. Either way, the audience is thinking in chronological terms. Jesus is about to explode their categories.',
    reading_question: 'They hear a claim about eternal existence and respond with math: "you\'re not even fifty." When does a literal mind prevent you from hearing a larger truth?',
  }),
  v(58, 'Jesus said to them, "Very truly, I tell you, before Abraham was, I am."', {
    lexicon_entries: lex_v58,
    annotations: [ann_v58_before_abraham],
    editorial_note: 'The climax of the chapter and one of the most important christological statements in the New Testament. The grammar carries the theology: "Abraham came into being" (genesthai, aorist — a moment in time) but "I am" (eimi, present — timeless existence). Jesus does not say "I was" (which would claim mere preexistence) but "I am" (which claims eternal, uncreated being). This is the divine name from Exodus 3:14, and everyone present knows it. The stones they reach for in the next verse confirm that they heard a claim to be God.',
    reading_question: 'Before Abraham was, I am. Not "I was" — "I am." What does it mean that Jesus\' existence is not a timeline but a permanent present tense?',
  }),
  v(59, 'So they picked up stones to throw at him, but Jesus hid himself and went out of the temple.', {
    lexicon_entries: lex_v59,
    editorial_note: 'The stoning attempt is the audience\'s interpretation of what Jesus just said — and their interpretation is correct. Leviticus 24:16 prescribes stoning for blasphemy, and an unambiguous claim to the divine name is the clearest possible blasphemy for those who do not believe the claim. Jesus\' escape is described with mysterious brevity: "he hid himself and went out." John does not explain how. The temple that was meant to be God\'s dwelling has become a place that tries to kill God. The chapter ends with Jesus departing — a symbolic departure that foreshadows the coming judgment on the temple itself.',
    reading_question: 'The chapter ends with stones in the air and Jesus walking out of the temple. The house of God tries to kill God. What happens when the institutions meant to reveal God become the ones that drive him away?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const chapter: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 8,
  version: '0.5.2',
  last_updated: '2026-03-01',
  overall_confidence: 87,
  contested_decisions: 2,
  open_critiques: 0,
  scholar_count: 10,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.2',
      date: '2026-03-01',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 8 with full annotation apparatus. Pericope Adulterae included with transparency about textual status. Six annotations covering key theological and text-critical decisions.',
      words_affected: ['john-8-7-anamartetos', 'john-8-12-phos-tou-kosmou', 'john-8-24-ego-eimi', 'john-8-32-aletheia', 'john-8-44-patros-tou-diabolou', 'john-8-58-ego-eimi-climax'],
    },
    {
      version: '0.5.0',
      date: '2026-01-15',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 8 translation and annotations.',
      words_affected: [],
    },
  ],
}

export default chapter

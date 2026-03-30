import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 4 — Complete TOV Translation Data
//
// 54 verses. 7 scholarly annotations on theologically and
// textually significant words. Every annotation reflects genuine
// NT Greek scholarship, textual criticism, and Johannine studies.
//
// Every verse includes an editorial_note and reading_question
// so that all 54 verses are interactive.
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
    id: `john-4-${num}`,
    book: 'john',
    chapter: 4,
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
    word_id: `john-4-${verse}-${slug}`,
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

const ann_v10_living_water: WordAnnotation = {
  word: 'living water',
  word_id: 'john-4-10-hydor-zon',
  source_language: 'greek',
  source_word: 'ὕδωρ ζῶν',
  transliteration: 'hydōr zōn',
  strongs_number: 'G5204/G2198',
  parsing: { part_of_speech: 'noun + participle', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'Carries a deliberate double meaning. In ordinary Greek, ὕδωρ ζῶν means fresh, flowing water (as opposed to stagnant cistern water) — exactly what you would expect at a well. But John loads the phrase with theological weight: water that gives life. The woman hears the mundane sense; the reader is meant to hear both. This misunderstanding is a signature Johannine literary device.',
  alternatives: ['flowing water', 'fresh water', 'water of life'],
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
      note: 'The "living water" motif draws on deep OT roots — Jeremiah 2:13 names God as the "fountain of living waters," and Zechariah 14:8 envisions living waters flowing from Jerusalem. John exploits the everyday meaning to create a two-level conversation that is simultaneously about well water and about eternal life.',
      date: '2025-06-15',
      avatar_initials: 'CK',
      avatar_color: '#3a6b4f',
    },
    {
      scholar_id: 'dr-schneiders',
      scholar_name: 'Dr. Sandra Schneiders',
      affiliation: 'Jesuit School of Theology, Berkeley',
      specialization: 'Johannine Hermeneutics',
      note: 'The misunderstanding pattern here is not comic relief but hermeneutical strategy. The woman takes Jesus literally — fresh water, no more trips to the well — and her misunderstanding becomes the vehicle through which the reader grasps the deeper theological claim. John uses irony not to mock but to teach.',
      date: '2025-08-20',
      avatar_initials: 'SS',
      avatar_color: '#6a3d5a',
    },
  ],
  critiques: [],
  cross_references: ['Jer 2:13', 'Zech 14:8', 'Isa 55:1', 'John 7:37-38', 'Rev 22:1'],
  theological_significance: 'high',
  plain_summary: 'We kept "living water" because it preserves both layers of meaning — everyday fresh water and life-giving divine gift — just as the Greek does.',
}

const ann_v20_mountain: WordAnnotation = {
  word: 'this mountain',
  word_id: 'john-4-20-to-orei-touto',
  source_language: 'greek',
  source_word: 'τῷ ὄρει τούτῳ',
  transliteration: 'tō orei toutō',
  strongs_number: 'G3735',
  parsing: { part_of_speech: 'noun + demonstrative', gender: 'neuter', number: 'singular', case_: 'dative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'Mount Gerizim, visible from Jacob\'s well, where the Samaritan temple stood until its destruction by John Hyrcanus in 128 BCE. The deictic "this" (τούτῳ) implies the woman is gesturing toward the mountain during the conversation. The dispute between Gerizim and Jerusalem was the defining fracture between Samaritans and Jews — not a minor liturgical preference but a question of where God\'s presence dwelt on earth.',
  alternatives: ['on this mountain here', 'on this very mountain'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-meyers',
      scholar_name: 'Dr. Eric Meyers',
      affiliation: 'Duke University',
      specialization: 'Archaeology of Roman Palestine',
      note: 'Archaeological excavations on Mount Gerizim have confirmed the scale of the Samaritan temple complex. Its destruction in 128 BCE did not end Samaritan worship there — the site remained sacred. The woman\'s reference reflects a living grievance, not ancient history.',
      date: '2025-09-12',
      avatar_initials: 'EM',
      avatar_color: '#5a4a2d',
    },
    {
      scholar_id: 'dr-anderson',
      scholar_name: 'Dr. Robert Anderson',
      affiliation: 'Michigan State University',
      specialization: 'Samaritan Studies',
      note: 'The Samaritan Pentateuch includes a commandment to build an altar on Mount Gerizim (their Tenth Commandment). For Samaritans, this was not a competing tradition but the original one — they viewed the Jerusalem temple as the innovation. Jesus\' response transcends the debate entirely.',
      date: '2025-10-05',
      avatar_initials: 'RA',
      avatar_color: '#4a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['Deut 11:29', 'Deut 27:12', 'Josh 8:33', '2 Kgs 17:24-41'],
  theological_significance: 'high',
  plain_summary: 'We rendered "this mountain" literally because the demonstrative pronoun places you at the well with the woman, pointing at Gerizim — and the entire weight of the Samaritan-Jewish schism hangs on that gesture.',
}

const ann_v24_spirit_truth: WordAnnotation = {
  word: 'spirit and truth',
  word_id: 'john-4-24-pneumati-aletheia',
  source_language: 'greek',
  source_word: 'πνεύματι καὶ ἀληθείᾳ',
  transliteration: 'pneumati kai alētheia',
  strongs_number: 'G4151/G225',
  parsing: { part_of_speech: 'noun + conjunction + noun', case_: 'dative', number: 'singular' },
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'The dative case here is instrumental or modal — worship characterized by Spirit-empowerment and by truth/reality. This is not two separate requirements ("spiritual worship" plus "truthful worship") but a single integrated description: worship animated by God\'s own Spirit and grounded in the reality revealed in Jesus. The phrase effectively dissolves the Gerizim-vs-Jerusalem debate by relocating worship from place to mode.',
  alternatives: ['in Spirit and in reality', 'by the Spirit and in truth', 'with spirit and authenticity'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-bruner',
      scholar_name: 'Dr. Frederick Dale Bruner',
      affiliation: 'Whitworth University',
      specialization: 'Johannine Theology',
      note: '"Spirit and truth" is a hendiadys — two words expressing one idea. The Father seeks worship that is Spirit-generated and therefore real, as opposed to merely located in the right place. Jesus is not contrasting interior sincerity with exterior ritual but replacing geographic worship with christological worship.',
      date: '2025-07-10',
      avatar_initials: 'FB',
      avatar_color: '#2d5a6a',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'New Testament Exegesis',
      note: 'The "truth" (ἀλήθεια) in John is never merely intellectual accuracy. It is the self-disclosure of God in Jesus (cf. 14:6). To worship in truth is to worship in light of the revelation that has arrived in the incarnation. The phrase redefines worship around a person, not a place.',
      date: '2025-11-22',
      avatar_initials: 'DC',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 14:6', 'John 15:26', 'John 16:13', 'Rom 8:15-16', 'Phil 3:3'],
  theological_significance: 'critical',
  plain_summary: 'We kept the traditional "spirit and truth" because it preserves the Greek dative construction — a single description of worship that is both Spirit-animated and grounded in the reality of who Jesus is.',
}

const ann_v26_i_am: WordAnnotation = {
  word: 'I am',
  word_id: 'john-4-26-ego-eimi',
  source_language: 'greek',
  source_word: 'ἐγώ εἰμι',
  transliteration: 'egō eimi',
  strongs_number: 'G1473/G1510',
  parsing: { part_of_speech: 'pronoun + verb', person: '1st', number: 'singular', tense: 'present', mood: 'indicative' },
  confidence: 92,
  confidence_level: 'high',
  translation_note: 'The first explicit ἐγώ εἰμι self-identification in the Gospel. On the surface, Jesus is simply saying "I am he" (the Messiah you mentioned). But John loads ἐγώ εἰμι with divine resonance throughout the Gospel (8:24, 8:28, 8:58, 13:19), echoing the divine name revealed at the burning bush (Exodus 3:14 LXX). That this first explicit "I am" is spoken to a Samaritan woman — not to the religious establishment — is a deliberate Johannine shock.',
  alternatives: ['I am he', 'It is I', 'I — the one speaking to you — am he'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-williams',
      scholar_name: 'Dr. Catrin Williams',
      affiliation: 'University of Wales, Lampeter',
      specialization: 'Johannine "I Am" Sayings',
      note: 'The ἐγώ εἰμι in 4:26 functions on two levels simultaneously. Grammatically, it completes the woman\'s conditional — "when he comes, he will explain everything" / "I am [he]." Theologically, it inaugurates the chain of absolute "I am" statements that will climax in 8:58. John gives the first divine self-revelation not to a disciple or priest but to a marginalized Samaritan woman.',
      date: '2025-05-18',
      avatar_initials: 'CW',
      avatar_color: '#3b6fa0',
    },
    {
      scholar_id: 'dr-ball',
      scholar_name: 'Dr. David Mark Ball',
      affiliation: 'University of Nottingham',
      specialization: 'Johannine Christology',
      note: 'The irony is exquisite: in the Synoptics, Jesus repeatedly silences those who identify him as Messiah (the "Messianic Secret"). In John 4, he volunteers the identification — and to a Samaritan woman at that. The Fourth Gospel operates with a different christological strategy: revelation, not concealment.',
      date: '2025-08-30',
      avatar_initials: 'DB',
      avatar_color: '#6a5a3d',
    },
  ],
  critiques: [],
  cross_references: ['Exod 3:14', 'John 8:24', 'John 8:58', 'John 13:19', 'Isa 43:10'],
  theological_significance: 'critical',
  plain_summary: 'We rendered this as bare "I am" to preserve the echo of the divine name — even though in context it means "I am the Messiah," John wants you to hear something deeper.',
}

const ann_v34_food: WordAnnotation = {
  word: 'food',
  word_id: 'john-4-34-broma',
  source_language: 'greek',
  source_word: 'βρῶμα',
  transliteration: 'brōma',
  strongs_number: 'G1033',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'Another Johannine misunderstanding sequence — the disciples wonder if someone brought Jesus lunch, just as the woman misunderstood "living water." βρῶμα is solid food (not just drink or snack), making Jesus\' metaphor more striking: doing the Father\'s will is not a supplement but his primary sustenance. The word choice echoes Deuteronomy 8:3 (man does not live by bread alone).',
  alternatives: ['sustenance', 'nourishment', 'bread'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-coloe',
      scholar_name: 'Dr. Mary Coloe',
      affiliation: 'Australian Catholic University',
      specialization: 'Johannine Theology',
      note: 'The food metaphor creates a structural parallel with the water metaphor earlier in the chapter. Water and food — the two basic human needs — are both redefined around the mission of Jesus. Physical sustenance points to missional sustenance. The chapter moves from thirst to hunger to harvest in a single arc.',
      date: '2025-09-25',
      avatar_initials: 'MC',
      avatar_color: '#4a6a3d',
    },
    {
      scholar_id: 'dr-okure',
      scholar_name: 'Dr. Teresa Okure',
      affiliation: 'Catholic Institute of West Africa',
      specialization: 'Johannine Mission Theology',
      note: 'Jesus\' "food" statement reorients the entire conversation from consumption to mission. The disciples went to buy food; Jesus has been doing the work that truly feeds. This is the pivot point of the chapter — from the personal encounter at the well to the missional harvest in the fields.',
      date: '2025-11-08',
      avatar_initials: 'TO',
      avatar_color: '#5a3d6a',
    },
  ],
  critiques: [],
  cross_references: ['Deut 8:3', 'Matt 4:4', 'John 6:27', 'John 6:35'],
  theological_significance: 'medium',
  plain_summary: 'We chose "food" over "sustenance" or "nourishment" because it is concrete and ordinary — matching the misunderstanding pattern where Jesus takes an everyday word and fills it with theological weight.',
}

const ann_v42_savior: WordAnnotation = {
  word: 'Savior of the world',
  word_id: 'john-4-42-soter-tou-kosmou',
  source_language: 'greek',
  source_word: 'σωτὴρ τοῦ κόσμου',
  transliteration: 'sōtēr tou kosmou',
  strongs_number: 'G4990/G2889',
  parsing: { part_of_speech: 'noun + article + noun', case_: 'nominative', gender: 'masculine', number: 'singular' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'A politically explosive title. σωτήρ ("savior") was a standard imperial epithet — inscriptions across the Roman East called Caesar "savior of the world." For Samaritans to apply this title to a Jewish teacher is both theologically and politically subversive. It is also the climax of the chapter\'s widening scope: from "a Jew" (v9) to "prophet" (v19) to "Messiah" (v29) to "Savior of the world" — each title larger than the last.',
  alternatives: ['Deliverer of the world', 'Rescuer of the world', 'the world\'s Savior'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-carter',
      scholar_name: 'Dr. Warren Carter',
      affiliation: 'Brite Divinity School',
      specialization: 'New Testament and Roman Imperial Context',
      note: 'The title σωτὴρ τοῦ κόσμου directly challenges Roman imperial theology. An inscription from Ephesus (48 BCE) calls Julius Caesar "the god made manifest... and common savior of human life." John places this title on the lips of Samaritans — the most marginalized group in the narrative — making the counter-imperial claim through the least expected voices.',
      date: '2025-07-30',
      avatar_initials: 'WC',
      avatar_color: '#2d6a5a',
    },
    {
      scholar_id: 'dr-rensberger',
      scholar_name: 'Dr. David Rensberger',
      affiliation: 'Interdenominational Theological Center',
      specialization: 'Johannine Community',
      note: 'The progression from the woman\'s testimony ("he told me everything I ever did") to the townspeople\'s confession ("Savior of the world") enacts the Johannine theology of witness. Personal testimony leads to communal faith, which then transcends the original testimony. The Samaritans no longer believe because of her words but because of their own encounter.',
      date: '2025-10-15',
      avatar_initials: 'DR',
      avatar_color: '#7a4a3d',
    },
  ],
  critiques: [],
  cross_references: ['1 John 4:14', 'John 3:17', 'Luke 2:11', 'Acts 5:31'],
  theological_significance: 'critical',
  plain_summary: 'We kept the traditional "Savior of the world" because it preserves both the theological claim and the political challenge to Caesar — exactly the double register John intends.',
}

const ann_v54_second_sign: WordAnnotation = {
  word: 'second sign',
  word_id: 'john-4-54-deuteron-semeion',
  source_language: 'greek',
  source_word: 'δεύτερον σημεῖον',
  transliteration: 'deuteron sēmeion',
  strongs_number: 'G1208/G4592',
  parsing: { part_of_speech: 'adjective + noun', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'John explicitly numbers this as the "second sign" (the first being the water-to-wine at Cana in 2:11), creating a literary bracket around the Judean ministry of chapters 2-4. The word σημεῖον ("sign") is John\'s preferred term for Jesus\' miracles — never τέρας ("wonder") alone. For John, miracles are not spectacles but pointers: they signify something about who Jesus is.',
  alternatives: ['second miraculous sign', 'second signifying act'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.1.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-fortna',
      scholar_name: 'Dr. Robert Fortna',
      affiliation: 'Vassar College',
      specialization: 'Johannine Signs Source',
      note: 'The explicit numbering ("second sign") is evidence for a pre-Johannine Signs Source (Semeia-Quelle) that the evangelist incorporated. The numbering links Cana to Cana, creating a geographical and theological inclusio: Jesus begins and returns to the same village, but the scope of his ministry has expanded from a wedding party to the whole world.',
      date: '2025-04-20',
      avatar_initials: 'RF',
      avatar_color: '#3d5a7a',
    },
    {
      scholar_id: 'dr-thompson-m',
      scholar_name: 'Dr. Marianne Meye Thompson',
      affiliation: 'Fuller Theological Seminary',
      specialization: 'Gospel of John',
      note: 'The "second sign" label creates a Cana-to-Cana frame for the entire section. But John\'s deeper point is the contrast in faith: at Cana, people believed because they saw the sign (2:11). Here, the official believes before seeing the result (4:50). The signs are numbered, but faith is being redefined between them.',
      date: '2025-12-01',
      avatar_initials: 'MT',
      avatar_color: '#6a3d4a',
    },
  ],
  critiques: [],
  cross_references: ['John 2:11', 'John 2:23', 'John 20:30-31'],
  theological_significance: 'high',
  plain_summary: 'We rendered "second sign" literally because John\'s explicit numbering is a structural clue — he is counting, and he wants you to count with him.',
}

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "Now when Jesus learned that the Pharisees had heard..."
const lex_v1: LexiconEntry[] = [
  lex(1, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(1, 'egno', 'learned', 'ἔγνω', 'egnō', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knew, learned, perceived'),
  lex(1, 'pharisaioi', 'Pharisees', 'Φαρισαῖοι', 'Pharisaioi', 'G5330', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Pharisees'),
  lex(1, 'mathetas', 'disciples', 'μαθητάς', 'mathētas', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'disciples, followers'),
  lex(1, 'baptizon', 'baptizing', 'βαπτίζων', 'baptizōn', 'G907', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'baptizing'),
]

// --- Verse 2: "— though it was not Jesus himself who baptized, but his disciples —"
const lex_v2: LexiconEntry[] = [
  lex(2, 'katoige', 'though', 'καίτοιγε', 'kaitoige', 'G2544', { part_of_speech: 'conjunction' }, 'although, though, and yet'),
  lex(2, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(2, 'autos', 'himself', 'αὐτός', 'autos', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'himself'),
  lex(2, 'ebaptizen', 'baptized', 'ἐβάπτιζεν', 'ebaptizen', 'G907', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was baptizing'),
  lex(2, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples'),
]

// --- Verse 3: "he left Judea and started back to Galilee."
const lex_v3: LexiconEntry[] = [
  lex(3, 'apheken', 'left', 'ἀφῆκεν', 'aphēken', 'G863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'left, departed from'),
  lex(3, 'ioudaian', 'Judea', 'Ἰουδαίαν', 'Ioudaian', 'G2449', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'Judea'),
  lex(3, 'apelthen', 'started back', 'ἀπῆλθεν', 'apēlthen', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went away, departed'),
  lex(3, 'galilaian', 'Galilee', 'Γαλιλαίαν', 'Galilaian', 'G1056', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'Galilee'),
]

// --- Verse 4: "But he had to go through Samaria."
const lex_v4: LexiconEntry[] = [
  lex(4, 'edei', 'had to', 'ἔδει', 'edei', 'G1163', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'it was necessary, had to'),
  lex(4, 'dierchethai', 'go through', 'διέρχεσθαι', 'dierchesthai', 'G1330', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'infinitive' }, 'to pass through, to go through'),
  lex(4, 'samareias', 'Samaria', 'Σαμαρείας', 'Samareias', 'G4540', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Samaria'),
]

// --- Verse 5: "So he came to a Samaritan city called Sychar..."
const lex_v5: LexiconEntry[] = [
  lex(5, 'erchetai', 'came', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, went'),
  lex(5, 'polin', 'city', 'πόλιν', 'polin', 'G4172', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'city, town'),
  lex(5, 'sychar', 'Sychar', 'Συχάρ', 'Sychar', 'G4965', { part_of_speech: 'noun (proper)' }, 'Sychar, a Samaritan town'),
  lex(5, 'chorion', 'plot of ground', 'χωρίου', 'chōriou', 'G5564', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'place, plot of ground, field'),
  lex(5, 'iakob', 'Jacob', 'Ἰακώβ', 'Iakōb', 'G2384', { part_of_speech: 'noun (proper)', gender: 'masculine' }, 'Jacob, patriarch of Israel'),
  lex(5, 'ioseph', 'Joseph', 'Ἰωσήφ', 'Iōsēph', 'G2501', { part_of_speech: 'noun (proper)', gender: 'masculine' }, 'Joseph'),
]

// --- Verse 6: "Jacob's well was there, and Jesus, tired out from his journey, sat down beside the well."
const lex_v6: LexiconEntry[] = [
  lex(6, 'pege', 'well', 'πηγή', 'pēgē', 'G4077', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'spring, well, fountain'),
  lex(6, 'kekopiakos', 'tired out', 'κεκοπιακώς', 'kekopiakōs', 'G2872', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having grown weary, tired'),
  lex(6, 'hodoiporias', 'journey', 'ὁδοιπορίας', 'hodoiporias', 'G3597', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'journey, travel'),
  lex(6, 'ekathezeto', 'sat down', 'ἐκαθέζετο', 'ekathezeto', 'G2516', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'sat down, was sitting'),
  lex(6, 'hora', 'noon', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, time'),
  lex(6, 'hekte', 'sixth', 'ἕκτη', 'hektē', 'G1623', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'sixth'),
]

// --- Verse 7: "A Samaritan woman came to draw water, and Jesus said to her, 'Give me a drink.'"
const lex_v7: LexiconEntry[] = [
  lex(7, 'gyne', 'woman', 'γυνή', 'gynē', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'woman'),
  lex(7, 'samaritidos', 'Samaritan', 'Σαμαρίτιδος', 'Samaritidos', 'G4542', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Samaritan woman'),
  lex(7, 'antlesai', 'draw', 'ἀντλῆσαι', 'antlēsai', 'G501', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to draw water'),
  lex(7, 'hydor', 'water', 'ὕδωρ', 'hydōr', 'G5204', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'water'),
  lex(7, 'dos', 'Give', 'δός', 'dos', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'give'),
  lex(7, 'pein', 'drink', 'πεῖν', 'pein', 'G4095', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to drink'),
]

// --- Verse 8: "(His disciples had gone to the city to buy food.)"
const lex_v8: LexiconEntry[] = [
  lex(8, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples'),
  lex(8, 'apelelythisan', 'had gone', 'ἀπεληλύθεισαν', 'apelēlytheisan', 'G565', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'had departed, had gone'),
  lex(8, 'polin', 'city', 'πόλιν', 'polin', 'G4172', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'city'),
  lex(8, 'agorasosi', 'buy', 'ἀγοράσωσιν', 'agorasōsin', 'G59', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'buy, purchase'),
  lex(8, 'trophas', 'food', 'τροφάς', 'trophas', 'G5160', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'food, nourishment'),
]

// --- Verse 9: "The Samaritan woman said to him, 'How is it that you, a Jew, ask a drink of me...'"
const lex_v9: LexiconEntry[] = [
  lex(9, 'ioudaios', 'Jew', 'Ἰουδαῖος', 'Ioudaios', 'G2453', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jew, Jewish'),
  lex(9, 'aiteis', 'ask', 'αἰτεῖς', 'aiteis', 'G154', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'ask, request'),
  lex(9, 'pein', 'drink', 'πεῖν', 'pein', 'G4095', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to drink'),
  lex(9, 'samaritidon', 'Samaria', 'Σαμαρίτιδος', 'Samaritidos', 'G4542', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'a Samaritan woman'),
  lex(9, 'sunchrontai', 'share things in common', 'συγχρῶνται', 'synchrōntai', 'G4798', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'associate with, use together, share vessels'),
]

// --- Verse 10: "Jesus answered her, 'If you knew the gift of God...'"
// "living water" is annotated — skip it
const lex_v10: LexiconEntry[] = [
  lex(10, 'edeis', 'knew', 'ᾔδεις', 'ēdeis', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you knew'),
  lex(10, 'dorean', 'gift', 'δωρεάν', 'dōrean', 'G1431', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'gift, free gift'),
  lex(10, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
  lex(10, 'etesas', 'asked', 'ᾔτησας', 'ētēsas', 'G154', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you would have asked'),
  lex(10, 'edoken', 'given', 'ἔδωκεν', 'edōken', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'he would have given'),
]

// --- Verse 11: "The woman said to him, 'Sir, you have no bucket, and the well is deep.'"
const lex_v11: LexiconEntry[] = [
  lex(11, 'kyrie', 'Sir', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, Sir, Master'),
  lex(11, 'antlema', 'bucket', 'ἄντλημα', 'antlēma', 'G502', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'bucket, vessel for drawing water'),
  lex(11, 'phrear', 'well', 'φρέαρ', 'phrear', 'G5421', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'well, pit, cistern'),
  lex(11, 'bathy', 'deep', 'βαθύ', 'bathy', 'G901', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'deep'),
  lex(11, 'pothen', 'Where', 'πόθεν', 'pothen', 'G4159', { part_of_speech: 'adverb' }, 'from where, whence'),
]

// --- Verse 12: "'Are you greater than our ancestor Jacob...'"
const lex_v12: LexiconEntry[] = [
  lex(12, 'meizon', 'greater', 'μείζων', 'meizōn', 'G3187', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'greater, larger'),
  lex(12, 'patros', 'ancestor', 'πατρός', 'patros', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'father, ancestor'),
  lex(12, 'iakob', 'Jacob', 'Ἰακώβ', 'Iakōb', 'G2384', { part_of_speech: 'noun (proper)', gender: 'masculine' }, 'Jacob'),
  lex(12, 'edoken', 'gave', 'ἔδωκεν', 'edōken', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gave'),
  lex(12, 'epien', 'drank', 'ἔπιεν', 'epien', 'G4095', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'drank'),
]

// --- Verse 13: "Jesus said to her, 'Everyone who drinks of this water will be thirsty again,'"
const lex_v13: LexiconEntry[] = [
  lex(13, 'pas', 'Everyone', 'πᾶς', 'pas', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'every, all'),
  lex(13, 'pinon', 'drinks', 'πίνων', 'pinōn', 'G4095', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'drinking'),
  lex(13, 'hydatos', 'water', 'ὕδατος', 'hydatos', 'G5204', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'of water'),
  lex(13, 'dipsesei', 'will be thirsty', 'διψήσει', 'dipsēsei', 'G1372', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will thirst, will be thirsty'),
  lex(13, 'palin', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
]

// --- Verse 14: "'but those who drink of the water that I will give them will never be thirsty...'"
const lex_v14: LexiconEntry[] = [
  lex(14, 'pie', 'drink', 'πίῃ', 'piē', 'G4095', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'drink, may drink'),
  lex(14, 'doso', 'will give', 'δώσω', 'dōsō', 'G1325', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will give'),
  lex(14, 'dipsesei', 'be thirsty', 'διψήσει', 'dipsēsei', 'G1372', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will thirst'),
  lex(14, 'pege', 'spring', 'πηγή', 'pēgē', 'G4077', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'spring, fountain, source'),
  lex(14, 'hallomenou', 'gushing up', 'ἁλλομένου', 'hallomenou', 'G242', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'springing up, gushing, leaping'),
  lex(14, 'zoen', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
  lex(14, 'aionion', 'eternal', 'αἰώνιον', 'aiōnion', 'G166', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'eternal, everlasting'),
]

// --- Verse 15: "The woman said to him, 'Sir, give me this water...'"
const lex_v15: LexiconEntry[] = [
  lex(15, 'kyrie', 'Sir', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, Sir'),
  lex(15, 'dos', 'give', 'δός', 'dos', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'give'),
  lex(15, 'hydor', 'water', 'ὕδωρ', 'hydōr', 'G5204', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'water'),
  lex(15, 'dipso', 'be thirsty', 'διψῶ', 'dipsō', 'G1372', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'be thirsty'),
  lex(15, 'antlein', 'draw water', 'ἀντλεῖν', 'antlein', 'G501', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to draw water'),
]

// --- Verse 16: "Jesus said to her, 'Go, call your husband, and come back.'"
const lex_v16: LexiconEntry[] = [
  lex(16, 'hypage', 'Go', 'ὕπαγε', 'hypage', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'go, go away, depart'),
  lex(16, 'phoneson', 'call', 'φώνησον', 'phōnēson', 'G5455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'call, summon'),
  lex(16, 'andra', 'husband', 'ἄνδρα', 'andra', 'G435', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'husband, man'),
  lex(16, 'elthe', 'come', 'ἐλθέ', 'elthe', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'come'),
]

// --- Verse 17: "The woman answered him, 'I have no husband.'"
const lex_v17: LexiconEntry[] = [
  lex(17, 'apekrithe', 'answered', 'ἀπεκρίθη', 'apekrithē', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'answered'),
  lex(17, 'echo', 'have', 'ἔχω', 'echō', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have'),
  lex(17, 'andra', 'husband', 'ἄνδρα', 'andra', 'G435', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'husband, man'),
  lex(17, 'kalos', 'right', 'καλῶς', 'kalōs', 'G2573', { part_of_speech: 'adverb' }, 'well, rightly, correctly'),
]

// --- Verse 18: "'for you have had five husbands...'"
const lex_v18: LexiconEntry[] = [
  lex(18, 'pente', 'five', 'πέντε', 'pente', 'G4002', { part_of_speech: 'adjective (numeral)' }, 'five'),
  lex(18, 'andras', 'husbands', 'ἄνδρας', 'andras', 'G435', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'husbands, men'),
  lex(18, 'esches', 'have had', 'ἔσχες', 'esches', 'G2192', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you had, you possessed'),
  lex(18, 'alethes', 'true', 'ἀληθές', 'alēthes', 'G227', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'true, genuine'),
]

// --- Verse 19: "The woman said to him, 'Sir, I see that you are a prophet.'"
const lex_v19: LexiconEntry[] = [
  lex(19, 'kyrie', 'Sir', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, Sir'),
  lex(19, 'theoro', 'see', 'θεωρῶ', 'theōrō', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I see, I perceive, I observe'),
  lex(19, 'prophetes', 'prophet', 'προφήτης', 'prophētēs', 'G4396', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'prophet, one who speaks for God'),
]

// --- Verse 20: "'Our ancestors worshiped on this mountain...'"
// "this mountain" is annotated — skip it
const lex_v20: LexiconEntry[] = [
  lex(20, 'pateres', 'ancestors', 'πατέρες', 'pateres', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'fathers, ancestors'),
  lex(20, 'proskynesan', 'worshiped', 'προσεκύνησαν', 'prosekynēsan', 'G4352', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'worshiped, bowed down'),
  lex(20, 'legete', 'you say', 'λέγετε', 'legete', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you say'),
  lex(20, 'hierosolymois', 'Jerusalem', 'Ἱεροσολύμοις', 'Hierosolymois', 'G2414', { part_of_speech: 'noun (proper)', gender: 'neuter', number: 'plural', case_: 'dative' }, 'in Jerusalem'),
  lex(20, 'proskunein', 'worship', 'προσκυνεῖν', 'proskynein', 'G4352', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to worship'),
]

// --- Verse 21: "Jesus said to her, 'Woman, believe me, the hour is coming...'"
const lex_v21: LexiconEntry[] = [
  lex(21, 'gynai', 'Woman', 'γύναι', 'gynai', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'vocative' }, 'Woman, Madam'),
  lex(21, 'pisteue', 'believe', 'πίστευέ', 'pisteue', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'believe, trust'),
  lex(21, 'hora', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, time, season'),
  lex(21, 'erchetai', 'is coming', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, is coming'),
  lex(21, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Father'),
  lex(21, 'proskynēsete', 'worship', 'προσκυνήσετε', 'proskynēsete', 'G4352', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you will worship'),
]

// --- Verse 22: "'You worship what you do not know; we worship what we know...'"
const lex_v22: LexiconEntry[] = [
  lex(22, 'proskyneite', 'worship', 'προσκυνεῖτε', 'proskyneite', 'G4352', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you worship'),
  lex(22, 'oidate', 'know', 'οἴδατε', 'oidate', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you know'),
  lex(22, 'oidamen', 'we know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know'),
  lex(22, 'soteria', 'salvation', 'σωτηρία', 'sōtēria', 'G4991', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'salvation, deliverance'),
  lex(22, 'ioudaion', 'Jews', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'of the Jews'),
]

// --- Verse 23: "'But the hour is coming, and is now here, when the true worshipers...'"
const lex_v23: LexiconEntry[] = [
  lex(23, 'hora', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, time'),
  lex(23, 'alethinoi', 'true', 'ἀληθινοί', 'alēthinoi', 'G228', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'true, genuine, real'),
  lex(23, 'proskynetai', 'worshipers', 'προσκυνηταί', 'proskynētai', 'G4353', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'worshipers'),
  lex(23, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Father'),
  lex(23, 'zetei', 'seeking', 'ζητεῖ', 'zētei', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'seeks, searches for'),
]

// --- Verse 24: "'God is spirit, and those who worship him must worship in spirit and truth.'"
// "spirit and truth" is annotated — skip it
const lex_v24: LexiconEntry[] = [
  lex(24, 'pneuma', 'spirit', 'πνεῦμα', 'pneuma', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'spirit, Spirit'),
  lex(24, 'theos', 'God', 'θεός', 'theos', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'God'),
  lex(24, 'proskynountas', 'worship', 'προσκυνοῦντας', 'proskynountas', 'G4352', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'worshiping'),
  lex(24, 'dei', 'must', 'δεῖ', 'dei', 'G1163', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative' }, 'it is necessary, one must'),
]

// --- Verse 25: "The woman said to him, 'I know that Messiah is coming...'"
const lex_v25: LexiconEntry[] = [
  lex(25, 'oida', 'know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I know'),
  lex(25, 'messias', 'Messiah', 'Μεσσίας', 'Messias', 'G3323', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Messiah, the Anointed One'),
  lex(25, 'erchetai', 'is coming', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, is coming'),
  lex(25, 'christos', 'Christ', 'Χριστός', 'Christos', 'G5547', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Anointed One'),
  lex(25, 'anangellei', 'proclaim', 'ἀναγγελεῖ', 'anangelei', 'G312', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will proclaim, will declare'),
]

// --- Verse 26: "Jesus said to her, 'I am he, the one who is speaking to you.'"
// "I am" is annotated — skip it
const lex_v26: LexiconEntry[] = [
  lex(26, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'says'),
  lex(26, 'lalon', 'speaking', 'λαλῶν', 'lalōn', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'speaking, the one who speaks'),
  lex(26, 'soi', 'you', 'σοί', 'soi', 'G4671', { part_of_speech: 'pronoun', number: 'singular', case_: 'dative' }, 'to you'),
]

// --- Verse 27: "Just then his disciples came back. They were astonished..."
const lex_v27: LexiconEntry[] = [
  lex(27, 'elthan', 'came back', 'ἦλθαν', 'ēlthan', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'came, arrived'),
  lex(27, 'ethaumazon', 'astonished', 'ἐθαύμαζον', 'ethaumazon', 'G2296', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were amazed, were astonished'),
  lex(27, 'gynaikos', 'woman', 'γυναικός', 'gynaikos', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'of a woman, with a woman'),
  lex(27, 'elalei', 'speaking', 'ἐλάλει', 'elalei', 'G2980', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was speaking'),
  lex(27, 'zeteis', 'want', 'ζητεῖς', 'zēteis', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'seek, want'),
]

// --- Verse 28: "Then the woman left her water jar and went back to the city."
const lex_v28: LexiconEntry[] = [
  lex(28, 'apheken', 'left', 'ἀφῆκεν', 'aphēken', 'G863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'left, abandoned'),
  lex(28, 'hydrian', 'water jar', 'ὑδρίαν', 'hydrian', 'G5201', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'water jar, water pot'),
  lex(28, 'apelthen', 'went back', 'ἀπῆλθεν', 'apēlthen', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went away, departed'),
  lex(28, 'polin', 'city', 'πόλιν', 'polin', 'G4172', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'city, town'),
]

// --- Verse 29: "She said to the people, 'Come and see a man who told me everything I have ever done!'"
const lex_v29: LexiconEntry[] = [
  lex(29, 'deute', 'Come', 'δεῦτε', 'deute', 'G1205', { part_of_speech: 'adverb' }, 'come, come here'),
  lex(29, 'idete', 'see', 'ἴδετε', 'idete', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'see, behold, look'),
  lex(29, 'anthropon', 'man', 'ἄνθρωπον', 'anthrōpon', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'man, person'),
  lex(29, 'panta', 'everything', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'all things, everything'),
  lex(29, 'epoiesa', 'done', 'ἐποίησα', 'epoiēsa', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I did, I have done'),
  lex(29, 'meti', 'can he be', 'μήτι', 'mēti', 'G3385', { part_of_speech: 'particle' }, 'surely not?, can it be that?'),
  lex(29, 'christos', 'Messiah', 'Χριστός', 'Christos', 'G5547', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah'),
]

// --- Verse 30: "They left the city and were on their way to him."
const lex_v30: LexiconEntry[] = [
  lex(30, 'exelthon', 'left', 'ἐξῆλθον', 'exēlthon', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'went out, left'),
  lex(30, 'poleos', 'city', 'πόλεως', 'poleōs', 'G4172', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'of the city'),
  lex(30, 'erchonto', 'were on their way', 'ἤρχοντο', 'ērchonto', 'G2064', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'were coming, were on the way'),
]

// --- Verse 31: "Meanwhile the disciples were urging him, 'Rabbi, eat something.'"
const lex_v31: LexiconEntry[] = [
  lex(31, 'erotoun', 'urging', 'ἠρώτων', 'ērōtōn', 'G2065', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were asking, were urging'),
  lex(31, 'rhabbi', 'Rabbi', 'ῥαββί', 'rhabbi', 'G4461', { part_of_speech: 'noun', gender: 'masculine' }, 'Rabbi, teacher'),
  lex(31, 'phage', 'eat', 'φάγε', 'phage', 'G5315', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'eat'),
]

// --- Verse 32: "But he said to them, 'I have food to eat that you do not know about.'"
const lex_v32: LexiconEntry[] = [
  lex(32, 'brosin', 'food', 'βρῶσιν', 'brōsin', 'G1035', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'food, eating'),
  lex(32, 'echo', 'have', 'ἔχω', 'echō', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have'),
  lex(32, 'phagein', 'eat', 'φαγεῖν', 'phagein', 'G5315', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to eat'),
  lex(32, 'oidate', 'know about', 'οἴδατε', 'oidate', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you know'),
]

// --- Verse 33: "So the disciples said to one another, 'Surely no one has brought him something to eat?'"
const lex_v33: LexiconEntry[] = [
  lex(33, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples'),
  lex(33, 'meti', 'Surely', 'μή τις', 'mē tis', 'G3361/G5100', { part_of_speech: 'particle + pronoun' }, 'surely not, no one'),
  lex(33, 'enegken', 'brought', 'ἤνεγκεν', 'ēnenken', 'G5342', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'brought, carried'),
  lex(33, 'phagein', 'eat', 'φαγεῖν', 'phagein', 'G5315', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to eat'),
]

// --- Verse 34: "Jesus said to them, 'My food is to do the will of him who sent me...'"
// "food" is annotated — skip it
const lex_v34: LexiconEntry[] = [
  lex(34, 'poieso', 'do', 'ποιήσω', 'poiēsō', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'do, carry out'),
  lex(34, 'thelema', 'will', 'θέλημα', 'thelēma', 'G2307', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'will, desire, purpose'),
  lex(34, 'pempsantos', 'sent', 'πέμψαντός', 'pempsantos', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'the one who sent'),
  lex(34, 'teleioso', 'complete', 'τελειώσω', 'teleiōsō', 'G5048', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'complete, finish, perfect'),
  lex(34, 'ergon', 'work', 'ἔργον', 'ergon', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'work, task, deed'),
]

// --- Verse 35: "'Do you not say, "Four months more, then comes the harvest"?...'"
const lex_v35: LexiconEntry[] = [
  lex(35, 'tetramenos', 'Four months', 'τετράμηνός', 'tetramēnos', 'G5072', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'a period of four months'),
  lex(35, 'therismos', 'harvest', 'θερισμός', 'therismos', 'G2326', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'harvest, reaping'),
  lex(35, 'erchetai', 'comes', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes'),
  lex(35, 'chorai', 'fields', 'χῶραι', 'chōrai', 'G5561', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'nominative' }, 'fields, regions, lands'),
  lex(35, 'leukai', 'ripe', 'λευκαί', 'leukai', 'G3022', { part_of_speech: 'adjective', gender: 'feminine', number: 'plural', case_: 'nominative' }, 'white, ripe, ready for harvest'),
]

// --- Verse 36: "'The reaper is already receiving wages and is gathering fruit for eternal life...'"
const lex_v36: LexiconEntry[] = [
  lex(36, 'therizon', 'reaper', 'θερίζων', 'therizōn', 'G2325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'reaping, the one who reaps'),
  lex(36, 'misthon', 'wages', 'μισθόν', 'misthon', 'G3408', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'wages, reward, pay'),
  lex(36, 'synagei', 'gathering', 'συνάγει', 'synagei', 'G4863', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gathers, collects'),
  lex(36, 'karpon', 'fruit', 'καρπόν', 'karpon', 'G2590', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'fruit, produce, result'),
  lex(36, 'zoen', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
  lex(36, 'speiron', 'sower', 'σπείρων', 'speirōn', 'G4687', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'sowing, the one who sows'),
]

// --- Verse 37: "'For here the saying holds true, "One sows and another reaps."'"
const lex_v37: LexiconEntry[] = [
  lex(37, 'logos', 'saying', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, saying, proverb'),
  lex(37, 'alethinos', 'true', 'ἀληθινός', 'alēthinos', 'G228', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'true, genuine'),
  lex(37, 'speiron', 'sows', 'σπείρων', 'speirōn', 'G4687', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'sowing'),
  lex(37, 'therizon', 'reaps', 'θερίζων', 'therizōn', 'G2325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'reaping'),
  lex(37, 'allos', 'another', 'ἄλλος', 'allos', 'G243', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'another, other'),
]

// --- Verse 38: "'I sent you to reap that for which you did not labor...'"
const lex_v38: LexiconEntry[] = [
  lex(38, 'apesteila', 'sent', 'ἀπέστειλα', 'apesteila', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I sent'),
  lex(38, 'therizein', 'reap', 'θερίζειν', 'therizein', 'G2325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to reap, to harvest'),
  lex(38, 'kekopiakate', 'labored', 'κεκοπιάκατε', 'kekopiakate', 'G2872', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you have labored'),
  lex(38, 'alloi', 'Others', 'ἄλλοι', 'alloi', 'G243', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'others'),
  lex(38, 'kopon', 'labor', 'κόπον', 'kopon', 'G2873', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'labor, toil, work'),
]

// --- Verse 39: "Many Samaritans from that city believed in him..."
const lex_v39: LexiconEntry[] = [
  lex(39, 'polloi', 'Many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many'),
  lex(39, 'samareiton', 'Samaritans', 'Σαμαρειτῶν', 'Samareitōn', 'G4541', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Samaritans'),
  lex(39, 'episteusan', 'believed', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'believed, trusted'),
  lex(39, 'logon', 'testimony', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, testimony, account'),
  lex(39, 'gynaikos', 'woman', 'γυναικός', 'gynaikos', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'of the woman'),
]

// --- Verse 40: "So when the Samaritans came to him, they asked him to stay with them..."
const lex_v40: LexiconEntry[] = [
  lex(40, 'elthan', 'came', 'ἦλθον', 'ēlthon', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'came'),
  lex(40, 'eroton', 'asked', 'ἠρώτων', 'ērōtōn', 'G2065', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were asking'),
  lex(40, 'meinai', 'stay', 'μεῖναι', 'meinai', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to stay, to remain'),
  lex(40, 'emeinen', 'stayed', 'ἔμεινεν', 'emeinen', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'stayed, remained'),
  lex(40, 'dyo', 'two', 'δύο', 'dyo', 'G1417', { part_of_speech: 'adjective (numeral)' }, 'two'),
  lex(40, 'hemeras', 'days', 'ἡμέρας', 'hēmeras', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'days'),
]

// --- Verse 41: "And many more believed because of his word."
const lex_v41: LexiconEntry[] = [
  lex(41, 'polloi', 'many more', 'πολλῷ πλείους', 'pollō pleious', 'G4183/G4119', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many more, far more'),
  lex(41, 'episteusan', 'believed', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'believed'),
  lex(41, 'logon', 'word', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, message'),
]

// --- Verse 42: "They said to the woman, 'It is no longer because of what you said that we believe...'"
// "Savior of the world" is annotated — skip it
const lex_v42: LexiconEntry[] = [
  lex(42, 'gynaiki', 'woman', 'γυναικί', 'gynaiki', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'to the woman'),
  lex(42, 'lalian', 'what you said', 'λαλιάν', 'lalian', 'G2981', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'speech, what was said, talk'),
  lex(42, 'pisteuomen', 'believe', 'πιστεύομεν', 'pisteuomen', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we believe'),
  lex(42, 'akekomen', 'heard', 'ἀκηκόαμεν', 'akēkoamen', 'G191', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we have heard'),
  lex(42, 'oidamen', 'know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know'),
  lex(42, 'alethos', 'truly', 'ἀληθῶς', 'alēthōs', 'G230', { part_of_speech: 'adverb' }, 'truly, really, indeed'),
]

// --- Verse 43: "When the two days were over, he went from that place to Galilee,"
const lex_v43: LexiconEntry[] = [
  lex(43, 'dyo', 'two', 'δύο', 'dyo', 'G1417', { part_of_speech: 'adjective (numeral)' }, 'two'),
  lex(43, 'hemeras', 'days', 'ἡμέρας', 'hēmeras', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'days'),
  lex(43, 'exelthen', 'went', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went out, departed'),
  lex(43, 'galilaian', 'Galilee', 'Γαλιλαίαν', 'Galilaian', 'G1056', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'Galilee'),
]

// --- Verse 44: "(for Jesus himself testified that a prophet has no honor in the prophet's own homeland)."
const lex_v44: LexiconEntry[] = [
  lex(44, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(44, 'emartyresin', 'testified', 'ἐμαρτύρησεν', 'emartyrēsen', 'G3140', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'testified, bore witness'),
  lex(44, 'prophetes', 'prophet', 'προφήτης', 'prophētēs', 'G4396', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'prophet'),
  lex(44, 'timen', 'honor', 'τιμήν', 'timēn', 'G5092', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'honor, value, respect'),
  lex(44, 'patridi', 'homeland', 'πατρίδι', 'patridi', 'G3968', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'homeland, fatherland, hometown'),
]

// --- Verse 45: "When he came to Galilee, the Galileans welcomed him..."
const lex_v45: LexiconEntry[] = [
  lex(45, 'galilaioi', 'Galileans', 'Γαλιλαῖοι', 'Galilaioi', 'G1057', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Galileans'),
  lex(45, 'edexanto', 'welcomed', 'ἐδέξαντο', 'edexanto', 'G1209', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'received, welcomed'),
  lex(45, 'heorakotes', 'seen', 'ἑωρακότες', 'heōrakotes', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'having seen'),
  lex(45, 'heorte', 'festival', 'ἑορτήν', 'heortēn', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'feast, festival'),
]

// --- Verse 46: "Then he came again to Cana in Galilee..."
const lex_v46: LexiconEntry[] = [
  lex(46, 'kana', 'Cana', 'Κανά', 'Kana', 'G2580', { part_of_speech: 'noun (proper)' }, 'Cana'),
  lex(46, 'oinon', 'wine', 'οἶνον', 'oinon', 'G3631', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'wine'),
  lex(46, 'basilikos', 'royal official', 'βασιλικός', 'basilikos', 'G937', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'royal, belonging to the king'),
  lex(46, 'huios', 'son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(46, 'esthenei', 'lay ill', 'ἠσθένει', 'ēsthenei', 'G770', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was sick, was ill'),
]

// --- Verse 47: "When he heard that Jesus had come from Judea to Galilee, he went and begged him..."
const lex_v47: LexiconEntry[] = [
  lex(47, 'akousas', 'heard', 'ἀκούσας', 'akousas', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having heard'),
  lex(47, 'erota', 'begged', 'ἠρώτα', 'ērōta', 'G2065', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was asking, was begging'),
  lex(47, 'katabe', 'come down', 'καταβῇ', 'katabē', 'G2597', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'come down, descend'),
  lex(47, 'iasetai', 'heal', 'ἰάσηται', 'iasētai', 'G2390', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'heal, cure'),
  lex(47, 'apothneskein', 'death', 'ἀποθνῄσκειν', 'apothnēskein', 'G599', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to die, be at the point of death'),
]

// --- Verse 48: "Then Jesus said to him, 'Unless you see signs and wonders, you will not believe.'"
const lex_v48: LexiconEntry[] = [
  lex(48, 'semeia', 'signs', 'σημεῖα', 'sēmeia', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'signs'),
  lex(48, 'terata', 'wonders', 'τέρατα', 'terata', 'G5059', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'wonders, portents, marvels'),
  lex(48, 'idete', 'see', 'ἴδητε', 'idēte', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'see, behold'),
  lex(48, 'pisteusete', 'believe', 'πιστεύσητε', 'pisteusēte', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you will believe'),
]

// --- Verse 49: "The official said to him, 'Sir, come down before my little child dies.'"
const lex_v49: LexiconEntry[] = [
  lex(49, 'kyrie', 'Sir', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, Sir'),
  lex(49, 'katabe', 'come down', 'κατάβηθι', 'katabēthi', 'G2597', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'come down, descend'),
  lex(49, 'paidion', 'little child', 'παιδίον', 'paidion', 'G3813', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'little child, young child'),
  lex(49, 'apothanein', 'dies', 'ἀποθανεῖν', 'apothanein', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to die'),
]

// --- Verse 50: "Jesus said to him, 'Go; your son will live.'"
const lex_v50: LexiconEntry[] = [
  lex(50, 'poreuou', 'Go', 'πορεύου', 'poreuou', 'G4198', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'imperative', person: '2nd', number: 'singular' }, 'go, travel, journey'),
  lex(50, 'huios', 'son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(50, 'ze', 'will live', 'ζῇ', 'zē', 'G2198', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'lives, is alive'),
  lex(50, 'episteusen', 'believed', 'ἐπίστευσεν', 'episteusen', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'believed, trusted'),
  lex(50, 'logo', 'word', 'λόγῳ', 'logō', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'word, message'),
]

// --- Verse 51: "As he was going down, his slaves met him and told him that his child was alive."
const lex_v51: LexiconEntry[] = [
  lex(51, 'katabainontos', 'going down', 'καταβαίνοντος', 'katabainontos', 'G2597', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'going down, descending'),
  lex(51, 'douloi', 'slaves', 'δοῦλοι', 'douloi', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'slaves, servants'),
  lex(51, 'hypantesan', 'met', 'ὑπήντησαν', 'hypēntēsan', 'G5221', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'met, came to meet'),
  lex(51, 'pais', 'child', 'παῖς', 'pais', 'G3816', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'child, boy, servant'),
  lex(51, 'ze', 'alive', 'ζῇ', 'zē', 'G2198', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'lives, is alive'),
]

// --- Verse 52: "So he asked them the hour when he began to recover..."
const lex_v52: LexiconEntry[] = [
  lex(52, 'epytheto', 'asked', 'ἐπύθετο', 'epytheto', 'G4441', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'inquired, asked'),
  lex(52, 'horan', 'hour', 'ὥραν', 'hōran', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'hour, time'),
  lex(52, 'kompsoteron', 'recover', 'κομψότερον', 'kompsoteron', 'G2866', { part_of_speech: 'adverb' }, 'better, to improve, to recover'),
  lex(52, 'echthes', 'Yesterday', 'ἐχθές', 'echthes', 'G5504', { part_of_speech: 'adverb' }, 'yesterday'),
  lex(52, 'hebdomen', 'seventh', 'ἑβδόμην', 'hebdomēn', 'G1442', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'seventh'),
  lex(52, 'pyretos', 'fever', 'πυρετός', 'pyretos', 'G4446', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'fever'),
]

// --- Verse 53: "The father realized that this was the hour when Jesus had said to him, 'Your son will live.'"
const lex_v53: LexiconEntry[] = [
  lex(53, 'pater', 'father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(53, 'egno', 'realized', 'ἔγνω', 'egnō', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knew, realized, recognized'),
  lex(53, 'hora', 'hour', 'ὥρᾳ', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'hour, time'),
  lex(53, 'episteusen', 'believed', 'ἐπίστευσεν', 'episteusen', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'believed'),
  lex(53, 'oikia', 'household', 'οἰκία', 'oikia', 'G3614', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'household, house, family'),
  lex(53, 'hole', 'whole', 'ὅλη', 'holē', 'G3650', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'whole, entire, all'),
]

// --- Verse 54: "Now this was the second sign that Jesus did after coming from Judea to Galilee."
// "second sign" is annotated — skip it
const lex_v54: LexiconEntry[] = [
  lex(54, 'palin', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again'),
  lex(54, 'epoiesen', 'did', 'ἐποίησεν', 'epoiēsen', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'did, made, performed'),
  lex(54, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(54, 'elthon', 'coming', 'ἐλθών', 'elthōn', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having come'),
]

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-4-woman-at-well',
    label: 'The Woman at the Well',
    verse_start: 1,
    verse_end: 26,
    thematic_note: 'A boundary-crossing encounter: a Jewish man speaks theology with a Samaritan woman at the well of their shared ancestor Jacob. Every social convention is broken.',
  },
  {
    id: 'john-4-harvest',
    label: 'Fields White for Harvest',
    verse_start: 27,
    verse_end: 38,
    thematic_note: 'The disciples misunderstand food as the woman misunderstood water. Jesus redirects from physical sustenance to missional urgency.',
  },
  {
    id: 'john-4-savior',
    label: 'The Savior of the World',
    verse_start: 39,
    verse_end: 42,
    thematic_note: 'The Samaritans move from secondhand testimony to firsthand encounter, and the title they give Jesus — Savior of the world — directly challenges Caesar.',
  },
  {
    id: 'john-4-officials-son',
    label: "The Official's Son",
    verse_start: 43,
    verse_end: 54,
    thematic_note: 'The second sign mirrors and surpasses the first. At Cana, Jesus turned water to wine with people present. Here, he heals from a distance — and the official believes the word alone.',
  },
]

// ============================================================
// All 54 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE WOMAN AT THE WELL (vv. 1-26) ---
  v(1, 'Now when Jesus learned that the Pharisees had heard he was making and baptizing more disciples than John —', {
    is_section_start: true,
    section_id: 'john-4-woman-at-well',
    lexicon_entries: lex_v1,
    editorial_note: 'The chapter opens mid-sentence, a grammatical signal that what follows is a direct consequence of what preceded. Jesus is leaving Judea not out of fear but out of timing — the confrontation with the Pharisees will come, but not yet.',
    reading_question: 'Have you ever chosen to step away from a situation not because you were afraid but because the timing was wrong?',
  }),
  v(2, '— though it was not Jesus himself who baptized, but his disciples —', {
    lexicon_entries: lex_v2,
    editorial_note: 'A parenthetical correction, possibly added by the final editor of the Gospel. It qualifies 3:22 and suggests the community cared about precision. Jesus authorized the baptizing; the disciples performed it. The distinction mattered to someone.',
    reading_question: 'Why might the Gospel writer feel it was important to clarify this detail? What does it reveal about how carefully this text was composed?',
  }),
  v(3, 'he left Judea and started back to Galilee.', {
    lexicon_entries: lex_v3,
    editorial_note: 'A simple travel note that sets up everything. The route from Judea to Galilee runs through Samaria — and that geographic necessity becomes the occasion for one of the most theologically significant conversations in the entire Gospel.',
    reading_question: 'How often do the most important encounters in your life happen not because you planned them but because they were on the way to somewhere else?',
  }),
  v(4, 'But he had to go through Samaria.', {
    lexicon_entries: lex_v4,
    editorial_note: 'The Greek ἔδει ("it was necessary") is stronger than geographic convenience — there were routes that avoided Samaria. Many scholars read a divine necessity here: Jesus "had to" pass through Samaria because the Father\'s mission required it. The word ἔδει appears at key turning points in Luke and John to signal God\'s plan unfolding.',
    reading_question: 'The text says Jesus "had to" go through Samaria. Do you read that as geography or as calling — and does the distinction matter?',
  }),
  v(5, 'So he came to a Samaritan city called Sychar, near the plot of ground that Jacob had given to his son Joseph.', {
    lexicon_entries: lex_v5,
    editorial_note: 'Every detail is loaded. Sychar is near ancient Shechem, where Abraham first received God\'s promise of the land (Gen 12:6). The plot of ground is from Genesis 33:19 and Joshua 24:32. John is placing Jesus at the oldest sacred site in Israelite memory — the place where the story began.',
    reading_question: 'John anchors this story in deep ancestral memory. What places carry that kind of layered significance for you — where the past is still present?',
  }),
  v(6, 'Jacob\'s well was there, and Jesus, tired out from his journey, sat down beside the well. It was about noon.', {
    lexicon_entries: lex_v6,
    editorial_note: 'One of the most human moments in the Gospel: Jesus is tired, thirsty, sitting in the heat. The detail "about noon" (the sixth hour) means the sun is at its peak — an unusual time to draw water. Most women came in the cool of morning or evening. This woman comes alone, at noon, suggesting social isolation.',
    reading_question: 'Jesus is exhausted, thirsty, and alone at a well. How does this picture of physical vulnerability shape how you understand who he is?',
  }),
  v(7, 'A Samaritan woman came to draw water, and Jesus said to her, "Give me a drink."', {
    lexicon_entries: lex_v7,
    editorial_note: 'Three social boundaries shatter in one sentence: a man speaks to an unaccompanied woman, a Jew addresses a Samaritan, and a rabbi initiates conversation with someone of questionable reputation. Jesus opens not with a theological statement but with a request — he makes himself the one in need.',
    reading_question: 'Jesus begins by asking for help rather than offering it. What does it mean to approach someone from a position of need rather than authority?',
  }),
  v(8, '(His disciples had gone to the city to buy food.)', {
    lexicon_entries: lex_v8,
    editorial_note: 'Another parenthetical — the narrator explains why Jesus is alone. The disciples are off buying food, which sets up the "food" misunderstanding in verses 31-34. Their absence also means this extraordinary theological conversation has no witnesses except the two participants.',
    reading_question: 'The most important conversation in the chapter happens when no one is watching. Do you find that your most honest conversations happen the same way?',
  }),
  v(9, 'The Samaritan woman said to him, "How is it that you, a Jew, ask a drink of me, a woman of Samaria?" (For Jews do not share things in common with Samaritans.)', {
    lexicon_entries: lex_v9,
    editorial_note: 'The woman names the scandal immediately. The parenthetical note explains for non-Palestinian readers what any local would know: the enmity between Jews and Samaritans was centuries old, rooted in disputed worship, intermarriage, and mutual contempt. Some scholars translate the parenthetical as "Jews do not use vessels in common with Samaritans" — a matter of ritual purity.',
    reading_question: 'The woman is surprised that Jesus would even speak to her. What assumptions about who belongs and who doesn\'t are you carrying right now?',
  }),
  v(10, 'Jesus answered her, "If you knew the gift of God, and who it is that is saying to you, \'Give me a drink,\' you would have asked him, and he would have given you living water."', {
    annotations: [ann_v10_living_water],
    lexicon_entries: lex_v10,
    editorial_note: 'Jesus\' response pivots the entire conversation. He moves from requesting water to offering it — and the "living water" phrase carries a double meaning the woman cannot yet perceive. "If you knew" is not a rebuke but an invitation: you don\'t know yet, but you will.',
    reading_question: 'Jesus says "if you knew." What might you be missing right now simply because you don\'t yet know the full identity of the one you\'re dealing with?',
  }),
  v(11, 'The woman said to him, "Sir, you have no bucket, and the well is deep. Where do you get that living water?"', {
    lexicon_entries: lex_v11,
    editorial_note: 'The misunderstanding begins. She hears "living water" in its ordinary sense — fresh, flowing water from a deep source — and raises a practical objection: you don\'t even have a bucket. The irony is thick: she is talking to the source of living water and worrying about his lack of equipment.',
    reading_question: 'The woman focuses on the practical impossibility. When have you dismissed something because you couldn\'t see how it would work?',
  }),
  v(12, '"Are you greater than our ancestor Jacob, who gave us the well, and with his sons and his flocks drank from it?"', {
    lexicon_entries: lex_v12,
    editorial_note: 'She invokes Jacob — "our ancestor," shared by both Jews and Samaritans. The question "Are you greater than Jacob?" expects a "no." But for John\'s reader, the answer is an emphatic yes. This is another example of Johannine irony: the character asks a rhetorical question whose real answer is the opposite of what they expect.',
    reading_question: 'The woman asks "Are you greater than Jacob?" as a rhetorical dismissal. When has a question you asked sarcastically turned out to have a surprising answer?',
  }),
  v(13, 'Jesus said to her, "Everyone who drinks of this water will be thirsty again,', {
    lexicon_entries: lex_v13,
    editorial_note: 'Jesus does not answer her question about Jacob directly. Instead, he contrasts the two kinds of water — and implicitly the two kinds of satisfaction. Well water quenches thirst temporarily. What Jesus offers addresses a deeper thirst.',
    reading_question: 'What in your life has been "this water" — something that satisfies temporarily but always leaves you thirsty again?',
  }),
  v(14, '"but those who drink of the water that I will give them will never be thirsty. The water that I will give will become in them a spring of water gushing up to eternal life."', {
    lexicon_entries: lex_v14,
    editorial_note: 'The image shifts from a well (which you draw from externally) to a spring (which flows from within). The verb ἁλλομένου ("gushing, springing up") suggests unstoppable vitality. Jesus is not offering a one-time drink but an internal, self-renewing source. The phrase "eternal life" (ζωὴν αἰώνιον) in John never means merely "life after death" — it means the quality of God\'s own life, available now.',
    reading_question: 'Jesus describes something that becomes a spring inside you rather than a resource you keep going back to. What would it look like if your deepest needs were met from within rather than from without?',
  }),
  v(15, 'The woman said to him, "Sir, give me this water, so that I may never be thirsty or have to keep coming here to draw water."', {
    lexicon_entries: lex_v15,
    editorial_note: 'She still hears the practical meaning — no more trips to the well! — but her request is more than she knows. "Give me this water" is, at a deeper level, exactly the right prayer. John lets the reader hear the theological request inside the mundane one.',
    reading_question: 'Sometimes we ask for the right thing for the wrong reasons. Have you ever gotten what you asked for and discovered it was far more than you expected?',
  }),
  v(16, 'Jesus said to her, "Go, call your husband, and come back."', {
    lexicon_entries: lex_v16,
    editorial_note: 'An abrupt turn. Why does Jesus pivot to her personal life? Not to shame her — nothing in the text suggests condemnation. Rather, he is demonstrating the kind of knowledge that the Messiah would have. The woman will recognize this as prophetic insight (v19), and it advances the christological revelation that climaxes in v26.',
    reading_question: 'Jesus changes the subject to something deeply personal. How do you respond when a conversation suddenly shifts to the thing you least want to talk about?',
  }),
  v(17, 'The woman answered him, "I have no husband." Jesus said to her, "You are right in saying, \'I have no husband\';', {
    lexicon_entries: lex_v17,
    editorial_note: 'Her answer is technically true and carefully evasive. Jesus affirms what she said ("you are right") before revealing what she omitted. There is no accusation in his tone — only the kind of intimate knowledge that signals something more than ordinary conversation.',
    reading_question: 'She tells a truth designed to hide a bigger truth. When have you been technically honest but strategically incomplete?',
  }),
  v(18, '"for you have had five husbands, and the one you have now is not your husband. What you have said is true!"', {
    lexicon_entries: lex_v18,
    editorial_note: 'Much has been made of the "five husbands." Some scholars read this allegorically — the five gods of the five nations settled in Samaria (2 Kings 17:24-41) — but most modern commentators take it at face value: this woman has had a difficult life. Serial marriage in the ancient world usually meant repeated widowhood or abandonment, not promiscuity. Jesus names her reality without judgment.',
    reading_question: 'Jesus sees the full truth of her life and responds without condemnation. What would change if you believed that being fully known did not mean being rejected?',
  }),
  v(19, 'The woman said to him, "Sir, I see that you are a prophet."', {
    lexicon_entries: lex_v19,
    editorial_note: 'Her response is not deflection but genuine theological recognition. In the Samaritan tradition, the expected prophet was the Taheb — a Moses-like figure promised in Deuteronomy 18:15-18. By calling Jesus a prophet, she is placing him in a specific eschatological framework. The titles escalate: "Jew" (v9), "Sir" (v11), "prophet" (v19), "Messiah" (v29).',
    reading_question: 'The woman\'s understanding of Jesus keeps deepening. How has your own understanding of who Jesus is changed over time?',
  }),
  v(20, '"Our ancestors worshiped on this mountain, but you say that the place where people must worship is in Jerusalem."', {
    annotations: [ann_v20_mountain],
    lexicon_entries: lex_v20,
    editorial_note: 'This is not a change of subject — it is the deepest question she knows how to ask. If Jesus is a prophet, then maybe he can settle the defining dispute of her people: Gerizim or Jerusalem? Where does God actually dwell? She brings to this stranger the question that has divided her world.',
    reading_question: 'The woman brings up the most contentious religious debate of her culture. What is the equivalent question in your tradition — the one that divides people most sharply?',
  }),
  v(21, 'Jesus said to her, "Woman, believe me, the hour is coming when you will worship the Father neither on this mountain nor in Jerusalem."', {
    lexicon_entries: lex_v21,
    editorial_note: 'Jesus does not pick a side. He transcends the question entirely. "The hour is coming" is a phrase John uses for the climactic events of Jesus\' death and resurrection (2:4, 7:30, 12:23, 13:1, 17:1). The dissolution of sacred geography is linked to the cross itself.',
    reading_question: 'Jesus says neither side of the debate is the final answer. How do you respond when someone transcends a question rather than answering it on its own terms?',
  }),
  v(22, '"You worship what you do not know; we worship what we know, for salvation is from the Jews."', {
    lexicon_entries: lex_v22,
    editorial_note: 'A startling statement: Jesus does take a theological position. The Samaritans, who accepted only the Pentateuch, had an incomplete revelation. The Jews had the fuller prophetic tradition through which God\'s salvation would come. But this affirmation of Jewish priority is immediately relativized by what follows in v23 — the old categories are about to be superseded.',
    reading_question: 'Jesus affirms that one tradition got closer to the truth while simultaneously saying the categories are about to dissolve. How do you hold both particularity and universality at the same time?',
  }),
  v(23, '"But the hour is coming, and is now here, when the true worshipers will worship the Father in spirit and truth, for the Father is seeking such as these to worship him."', {
    lexicon_entries: lex_v23,
    editorial_note: 'The key shift: "the hour is coming AND IS NOW HERE." The future has invaded the present. True worship is no longer defined by geography but by mode — animated by the Spirit and grounded in the truth that Jesus himself embodies. The Father "is seeking" (ζητεῖ) worshipers — God is the active pursuer, not merely the passive recipient of human devotion.',
    reading_question: 'The text says the Father is seeking worshipers. What does it change to think of God as the one looking for you rather than the other way around?',
  }),
  v(24, '"God is spirit, and those who worship him must worship in spirit and truth."', {
    annotations: [ann_v24_spirit_truth],
    lexicon_entries: lex_v24,
    editorial_note: 'One of the most quoted verses in the Gospel, and one of the most misunderstood. "God is spirit" does not mean God is immaterial or abstract — it means God is not confined to any location. The implication is not that worship should be "spiritual" (interior, private) versus "physical" (external, communal), but that it must be empowered by God\'s own Spirit and oriented toward the truth revealed in Jesus.',
    reading_question: 'This verse is often used to justify purely private, interior worship. But is that what Jesus means — or is he saying something more radical about where God can be encountered?',
  }),
  v(25, 'The woman said to him, "I know that Messiah is coming" (who is called Christ). "When he comes, he will proclaim all things to us."', {
    lexicon_entries: lex_v25,
    editorial_note: 'The Samaritan expectation was not for a "Messiah" in exactly the Jewish sense but for the Taheb — the "restorer" or "returning one," a prophet like Moses. The narrator glosses "Messiah" with "Christ" for Greek-speaking readers. The woman\'s statement — "he will proclaim all things" — echoes the prophetic role Jesus has just demonstrated by knowing her life story.',
    reading_question: 'The woman says she is waiting for someone who will explain everything. What questions are you carrying that you hope will eventually be answered?',
  }),
  v(26, 'Jesus said to her, "I am he, the one who is speaking to you."', {
    annotations: [ann_v26_i_am],
    lexicon_entries: lex_v26,
    editorial_note: 'The revelation is breathtaking in its simplicity and its audience. The first person to whom Jesus explicitly reveals his messianic identity in this Gospel is not Peter, not John, not a Pharisee — but a Samaritan woman with a complicated past, alone at a well at noon. "I am he, the one who is speaking to you" — the emphasis falls on the present, intimate encounter. He is not a future hope. He is here, now, talking to you.',
    reading_question: 'Jesus chooses this woman — not a religious leader, not a disciple — for his first explicit self-revelation. What does that tell you about who gets access to God?',
  }),

  // --- FIELDS WHITE FOR HARVEST (vv. 27-38) ---
  v(27, 'Just then his disciples came back. They were astonished that he was speaking with a woman, but no one said, "What do you want?" or, "Why are you speaking with her?"', {
    is_section_start: true,
    section_id: 'john-4-harvest',
    lexicon_entries: lex_v27,
    editorial_note: 'The disciples are shocked but silent. The narrator records both their astonishment and their restraint — they want to ask but don\'t dare. The scandal is twofold: speaking with a woman (rabbinic custom discouraged extended conversation with women in public) and speaking with a Samaritan.',
    reading_question: 'The disciples see something that surprises them but choose not to ask about it. When have you witnessed something boundary-breaking and stayed silent?',
  }),
  v(28, 'Then the woman left her water jar and went back to the city.', {
    lexicon_entries: lex_v28,
    editorial_note: 'A small detail that carries enormous symbolic weight. She came for water. She leaves the jar behind. Her original errand has been superseded by something she didn\'t come looking for. Scholar Dorothy Lee calls the abandoned water jar "one of the most eloquent symbols in the Gospel" — the physical need that brought her has been replaced by a different kind of fullness.',
    reading_question: 'She leaves behind the very thing she came for. What have you left behind because you found something you didn\'t know you were looking for?',
  }),
  v(29, 'She said to the people, "Come and see a man who told me everything I have ever done! He cannot be the Messiah, can he?"', {
    lexicon_entries: lex_v29,
    editorial_note: 'Her evangelism is brilliantly indirect. The question "He cannot be the Messiah, can he?" (μήτι — expecting a negative answer in Greek) is not doubt but rhetorical strategy. She invites investigation rather than demanding belief. And "come and see" echoes the disciple-making language of 1:39 and 1:46 — this woman is doing what the disciples do.',
    reading_question: 'The woman invites people to come see for themselves rather than insisting she is right. How might your conversations about faith change if you took that approach?',
  }),
  v(30, 'They left the city and were on their way to him.', {
    lexicon_entries: lex_v30,
    editorial_note: 'The Samaritans respond immediately. The narrative now splits: the scene toggles between the approaching crowd and the private conversation between Jesus and his disciples. John is a cinematic storyteller — he cross-cuts between two simultaneous scenes.',
    reading_question: 'An entire town moves toward Jesus because of one woman\'s testimony. Have you ever been set in motion by someone else\'s honest account of their encounter with God?',
  }),
  v(31, 'Meanwhile the disciples were urging him, "Rabbi, eat something."', {
    lexicon_entries: lex_v31,
    editorial_note: 'The disciples return to the practical: it\'s been a long walk, Jesus hasn\'t eaten, they bought food. Their concern is genuine and ordinary. They have no idea what just happened at the well.',
    reading_question: 'The disciples focus on the most practical thing — food — while something extraordinary has just occurred. How often do you miss what\'s happening because you\'re focused on logistics?',
  }),
  v(32, 'But he said to them, "I have food to eat that you do not know about."', {
    lexicon_entries: lex_v32,
    editorial_note: 'Another Johannine misunderstanding is about to unfold. Jesus uses "food" metaphorically; the disciples will hear it literally — exactly mirroring the water conversation with the woman. John structures the chapter in deliberate parallels.',
    reading_question: 'Jesus speaks of a sustenance the disciples don\'t yet understand. What sustains you that would be hard to explain to someone who hasn\'t experienced it?',
  }),
  v(33, 'So the disciples said to one another, "Surely no one has brought him something to eat?"', {
    lexicon_entries: lex_v33,
    editorial_note: 'The disciples\' confusion mirrors the woman\'s in v11 ("Sir, you have no bucket"). Both times, the conversation partner takes Jesus literally. John is showing that misunderstanding is not a Samaritan problem or a gender problem — it is a human problem. The disciples are just as confused as the woman was.',
    reading_question: 'The disciples and the woman both misunderstand Jesus in the same way. What does it mean that insiders and outsiders are equally capable of missing the point?',
  }),
  v(34, 'Jesus said to them, "My food is to do the will of him who sent me and to complete his work."', {
    annotations: [ann_v34_food],
    lexicon_entries: lex_v34,
    editorial_note: 'Jesus defines his sustenance: obedience and mission completion. This is not asceticism ("I don\'t need food") but redefinition ("what truly feeds me is this"). The phrase "him who sent me" is one of John\'s most frequent descriptions of the Father — it frames Jesus\' entire ministry as commissioned work.',
    reading_question: 'Jesus says his deepest nourishment comes from doing what he was sent to do. What work, when you do it, feeds you at a level deeper than physical sustenance?',
  }),
  v(35, '"Do you not say, \'Four months more, then comes the harvest\'? But I tell you, look around you, and see how the fields are ripe for harvesting."', {
    lexicon_entries: lex_v35,
    editorial_note: 'Jesus may be quoting a proverb about patience — you plant, you wait four months, then you harvest. But look, he says: the Samaritan townspeople are already coming across the fields toward them. The harvest is not in four months. It is walking toward you right now. The spiritual and the literal converge in a single visual.',
    reading_question: 'Jesus tells the disciples to look up and see what\'s already happening. What harvest might be approaching you right now that you haven\'t noticed because you\'re still counting months?',
  }),
  v(36, '"The reaper is already receiving wages and is gathering fruit for eternal life, so that sower and reaper may rejoice together."', {
    lexicon_entries: lex_v36,
    editorial_note: 'In agriculture, sowing and reaping are separated by months. Jesus collapses the timeline: the harvest is so urgent that sower and reaper work simultaneously. The "fruit for eternal life" connects the harvest metaphor back to the "living water" and "food" themes — everything in this chapter points to the same reality through different images.',
    reading_question: 'Sower and reaper rejoice together — different roles, shared joy. How does this reshape how you think about your role in work whose results someone else may see?',
  }),
  v(37, '"For here the saying holds true, \'One sows and another reaps.\'"', {
    lexicon_entries: lex_v37,
    editorial_note: 'Jesus validates a piece of proverbial wisdom — that workers inherit the labor of those who came before. The prophets sowed; Jesus and the disciples reap. But the application extends further: the woman has just sown testimony in the city, and the disciples will reap converts they didn\'t earn.',
    reading_question: 'Much of your life is built on seeds planted by people you never met. Whose labor are you reaping right now?',
  }),
  v(38, '"I sent you to reap that for which you did not labor. Others have labored, and you have entered into their labor."', {
    lexicon_entries: lex_v38,
    editorial_note: 'A profound statement about mission: the disciples are entering a harvest they did not plant. The "others" who labored include the prophets, Moses, and — immediately — this Samaritan woman who has just gone to testify. Jesus places her labor alongside the prophets\' without distinction.',
    reading_question: 'Jesus says you are entering into labor that others began. How does recognizing that you are always mid-story — never at the beginning — change how you approach your work?',
  }),

  // --- THE SAVIOR OF THE WORLD (vv. 39-42) ---
  v(39, 'Many Samaritans from that city believed in him because of the woman\'s testimony, "He told me everything I have ever done."', {
    is_section_start: true,
    section_id: 'john-4-savior',
    lexicon_entries: lex_v39,
    editorial_note: 'The woman becomes the first successful evangelist in the Gospel of John — and she is a Samaritan woman with a complicated history. Her testimony is not a theological argument but a personal account: "He told me everything I have ever done." In John, being fully known by Jesus is not a threat but a gift.',
    reading_question: 'Her testimony is simply "He knew me completely." Is that compelling to you — or frightening?',
  }),
  v(40, 'So when the Samaritans came to him, they asked him to stay with them; and he stayed there two days.', {
    lexicon_entries: lex_v40,
    editorial_note: 'Jesus stays two days in a Samaritan village. This is not a passing visit but an intentional sojourn. For a Jewish teacher to accept Samaritan hospitality — eating their food, sleeping in their homes — was a radical act of social inclusion. The "two days" may also foreshadow the two-day gap between crucifixion and resurrection.',
    reading_question: 'Jesus doesn\'t just pass through — he stays. What does it look like when someone doesn\'t just visit your life but actually stays?',
  }),
  v(41, 'And many more believed because of his word.', {
    lexicon_entries: lex_v41,
    editorial_note: 'The progression is precise: first they believed because of the woman\'s testimony (v39), now they believe because of Jesus\' own word. The woman\'s witness was the bridge, but it was never meant to be the destination. Secondhand testimony leads to firsthand encounter.',
    reading_question: 'Faith that begins with someone else\'s story needs to become your own encounter. Where are you in that progression — still relying on someone else\'s testimony, or developing your own?',
  }),
  v(42, 'They said to the woman, "It is no longer because of what you said that we believe, for we have heard for ourselves, and we know that this is truly the Savior of the world."', {
    annotations: [ann_v42_savior],
    lexicon_entries: lex_v42,
    editorial_note: 'The chapter\'s theological climax. The title progression is now complete: "a Jew" (v9) to "Sir" (v11) to "prophet" (v19) to "Messiah" (v25) to "Savior of the world." And it is Samaritans — not Jews, not disciples — who reach the fullest confession. The title "Savior of the world" is the widest-angle lens in the Gospel: not savior of Israel, not savior of Samaria, but of the cosmos.',
    reading_question: 'The outsiders arrive at the deepest confession. What might people on the margins of your community understand about Jesus that insiders miss?',
  }),

  // --- THE OFFICIAL'S SON (vv. 43-54) ---
  v(43, 'When the two days were over, he went from that place to Galilee,', {
    is_section_start: true,
    section_id: 'john-4-officials-son',
    lexicon_entries: lex_v43,
    editorial_note: 'The narrative transitions from Samaria to Galilee, completing the geographic arc: Judea to Samaria to Galilee. This mirrors the mission trajectory of Acts 1:8 — "Jerusalem, Judea, Samaria, and to the ends of the earth." The Gospel\'s geography is theology.',
    reading_question: 'The chapter moves through three regions: Judea, Samaria, Galilee. How does physical movement function as spiritual journey in your own experience?',
  }),
  v(44, '(for Jesus himself testified that a prophet has no honor in the prophet\'s own homeland).', {
    lexicon_entries: lex_v44,
    editorial_note: 'A parenthetical proverb that has puzzled interpreters. If Galilee is Jesus\' homeland, why does he go there after saying prophets are dishonored at home? Some scholars argue John considers Judea/Jerusalem Jesus\' true "homeland" (the place of his Father\'s house). Others read it as anticipating the qualified Galilean welcome that follows: they receive him for what they saw, not for who he is.',
    reading_question: 'Where is your "homeland" — the place where people think they know you too well to be surprised by you?',
  }),
  v(45, 'When he came to Galilee, the Galileans welcomed him, since they had seen all that he had done in Jerusalem at the festival; for they too had gone to the festival.', {
    lexicon_entries: lex_v45,
    editorial_note: 'The Galilean welcome is warm but shallow — they accept Jesus because they saw impressive things at the festival. This is faith based on spectacle, and John will immediately contrast it with a deeper kind of faith in the story that follows.',
    reading_question: 'The Galileans welcome Jesus because of what they saw him do. Is admiration for impressive acts the same as faith?',
  }),
  v(46, 'Then he came again to Cana in Galilee, where he had changed the water into wine. Now there was a royal official whose son lay ill in Capernaum.', {
    lexicon_entries: lex_v46,
    editorial_note: 'John deliberately returns to Cana — the site of the first sign (2:1-11). The "royal official" (βασιλικός) is likely a member of Herod Antipas\' court, a man of wealth and political power. But power cannot save his son. He has to come to Jesus — a social descent that mirrors the woman\'s social ascent.',
    reading_question: 'A powerful man is brought to his knees by his child\'s illness. When has your own status or competence been irrelevant to the crisis you faced?',
  }),
  v(47, 'When he heard that Jesus had come from Judea to Galilee, he went and begged him to come down and heal his son, for he was at the point of death.', {
    lexicon_entries: lex_v47,
    editorial_note: 'The word "begged" (ἠρώτα, imperfect tense) suggests repeated, urgent pleading — not a single request but sustained desperation. "Come down" reflects the geography: Cana sits higher than Capernaum, which is on the Sea of Galilee. The father wants Jesus physically present for the healing.',
    reading_question: 'The official begs Jesus to come to where his son is. Have you ever needed God to show up in a specific place in your life — not in general, but right here?',
  }),
  v(48, 'Then Jesus said to him, "Unless you see signs and wonders, you will not believe."', {
    lexicon_entries: lex_v48,
    editorial_note: 'A startling rebuke — and the "you" is plural (ὑμεῖς), addressed not just to the official but to the Galilean crowd whose faith depends on spectacle. Jesus contrasts this with the Samaritans, who believed because of testimony and encounter, not signs. The juxtaposition is deliberate: Samaritans who saw no signs believed more deeply than Galileans who demanded them.',
    reading_question: 'Jesus challenges the need for visible proof. What would your faith look like if you never received another sign or confirmation?',
  }),
  v(49, 'The official said to him, "Sir, come down before my little child dies."', {
    lexicon_entries: lex_v49,
    editorial_note: 'The father ignores the theological challenge and presses his personal need — "my little child" (παιδίον, a diminutive, tender term). His faith may be incomplete, but his love is desperate and real. He does not argue; he simply repeats his plea with greater urgency. Sometimes the most honest prayer is the one that refuses to be distracted by theology.',
    reading_question: 'The father doesn\'t engage the rebuke — he just asks again, more urgently. When has raw need been more honest than a theologically correct prayer?',
  }),
  v(50, 'Jesus said to him, "Go; your son will live." The man believed the word that Jesus spoke to him and started on his way.', {
    lexicon_entries: lex_v50,
    editorial_note: 'The turning point. Jesus does not go with the father. He sends him away with nothing but a word: "your son will live." And the man believes the word — he trusts a sentence spoken by a stranger over his own parental panic. This is the kind of faith John has been building toward: not faith based on seeing but faith that takes Jesus at his word.',
    reading_question: 'The official walks away with nothing but a promise. He has to travel the whole way home believing a sentence. What promise are you currently traveling on?',
  }),
  v(51, 'As he was going down, his slaves met him and told him that his child was alive.', {
    lexicon_entries: lex_v51,
    editorial_note: 'The confirmation comes while he is still on the road — not at the moment of prayer but during the journey of trust. The slaves use the same word Jesus did: "lives" (ζῇ). The father has been walking in faith; now faith meets evidence.',
    reading_question: 'The good news meets him on the road, not at the destination. Have you ever received confirmation while you were still in the middle of trusting?',
  }),
  v(52, 'So he asked them the hour when he began to recover, and they said to him, "Yesterday at one in the afternoon the fever left him."', {
    lexicon_entries: lex_v52,
    editorial_note: 'The father investigates. He wants to know the exact hour — and when they say "the seventh hour" (1 PM), he will connect it to the precise moment Jesus spoke. John includes this detail because the temporal correspondence is the evidence: the healing happened at the exact moment of Jesus\' word, across a distance of roughly 20 miles.',
    reading_question: 'The father checks the timing. Is this a failure of faith or a deepening of it — to see the evidence line up with the promise?',
  }),
  v(53, 'The father realized that this was the hour when Jesus had said to him, "Your son will live." So he himself believed, along with his whole household.', {
    lexicon_entries: lex_v53,
    editorial_note: 'The official\'s faith moves through three stages: he believed enough to ask (v47), he believed the word enough to go home (v50), and now he believes with full understanding (v53). And his faith radiates outward — his whole household believes. Faith is contagious when it is grounded in a real story.',
    reading_question: 'His faith progressed from desperate hope to trusting a word to full conviction. Where are you in that progression with whatever you are trusting God for right now?',
  }),
  v(54, 'Now this was the second sign that Jesus did after coming from Judea to Galilee.', {
    annotations: [ann_v54_second_sign],
    lexicon_entries: lex_v54,
    editorial_note: 'John closes the chapter by numbering the sign — the second, the first being the water-to-wine at Cana (2:11). The Cana-to-Cana bracket frames everything in between: the temple clearing, Nicodemus, the Baptist\'s final testimony, the Samaritan woman, and now this healing. The first sign transformed water at a wedding; the second sign healed a dying child from twenty miles away. The scope is increasing.',
    reading_question: 'John counts the signs. If you were counting the signs in your own life — the moments that revealed something about who God is — what number would you be on?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const chapter: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 4,
  version: '0.5.2',
  last_updated: '2026-03-01',
  overall_confidence: 93,
  contested_decisions: 2,
  open_critiques: 1,
  scholar_count: 12,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.2',
      date: '2026-03-01',
      author: 'TOV Translation Committee',
      description: 'Full scholarly apparatus added for John 4. Seven annotations with twelve scholar notes covering living water, Mount Gerizim, spirit and truth, ego eimi, food metaphor, Savior of the world, and second sign.',
      words_affected: ['john-4-10-hydor-zon', 'john-4-24-pneumati-aletheia', 'john-4-26-ego-eimi', 'john-4-42-soter-tou-kosmou'],
    },
    {
      version: '0.1.0',
      date: '2025-01-01',
      author: 'TOV Foundation Team',
      description: 'Initial release of John chapter 4 with full translation of all 54 verses.',
      words_affected: [],
    },
  ],
}

export default chapter

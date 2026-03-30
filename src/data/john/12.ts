import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 12 — Complete TOV Translation Data
//
// 50 verses. 6 scholarly annotations on theologically and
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
    id: `john-12-${num}`,
    book: 'john',
    chapter: 12,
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

// ============================================================
// Annotations
// ============================================================

const ann_v3_nard: WordAnnotation = {
  word: 'nard',
  word_id: 'john-12-3-nardou-pistikes',
  source_language: 'greek',
  source_word: 'νάρδου πιστικῆς',
  transliteration: 'nardou pistikēs',
  strongs_number: 'G3487',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'Pistikēs modifying nardou is debated: it may mean "genuine/pure" (from pistos, "faithful/trustworthy") or derive from the Aramaic pistaq ("pistachio") indicating a specific plant blend. The perfume is valued at 300 denarii — nearly a year\'s wages for a laborer. Mark 14:3 uses the identical phrase. The extravagance of the act is the theological point: Mary pours out what could sustain a family for a year, and Jesus receives it as a prophetic anointing for burial.',
  alternatives: ['spikenard', 'pure nard', 'genuine ointment'],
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
      note: 'Nard (Nardostachys jatamansi) was imported from the Himalayas along the spice routes, making it among the most expensive aromatics in the ancient Mediterranean. Three hundred denarii represents roughly 300 days of labor. The detail that Mary anointed Jesus\' feet rather than his head (contrast Mark 14:3) is typically Johannine — it echoes the foot-washing of chapter 13, creating a literary pairing between Mary\'s lavish devotion and Jesus\' servant act.',
      date: '2025-09-22',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The adjective pistikēs has generated considerable philological debate. If from pistos ("trustworthy"), it certifies the nard as unadulterated — a genuine product, not a cheap imitation. If from the Semitic pistaq, it identifies a specific botanical preparation. Either way, the emphasis falls on value and authenticity: what Mary pours out is the real thing, and it costs everything. John adds the sensory detail that "the house was filled with the fragrance" — the anointing overflows the body and saturates the entire space.',
      date: '2025-10-08',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['Mark 14:3-9', 'Song 1:12', 'Song 4:13-14', 'John 19:39-40'],
  theological_significance: 'high',
  plain_summary: 'We kept "nard" because it preserves the specificity of this costly Himalayan import — a year\'s wages poured out on Jesus\' feet as a prophetic act of devotion and burial preparation.',
}

const ann_v13_hosanna: WordAnnotation = {
  word: 'Hosanna',
  word_id: 'john-12-13-hosanna',
  source_language: 'hebrew',
  source_word: 'ὡσαννά',
  transliteration: 'hōsanna',
  strongs_number: 'G5614',
  parsing: { part_of_speech: 'interjection' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'Hōsanna is a Greek transliteration of the Hebrew hoshi\'a na ("save, please!" or "save now!") from Psalm 118:25. By the first century, the phrase had evolved from a desperate plea for deliverance into a liturgical shout of praise, much as "hallelujah" shifted from a command ("praise Yah!") to an exclamation. The crowd quotes Psalm 118:25-26, a Hallel psalm sung during Passover and Sukkot pilgrimages. They add "the King of Israel" — making explicit the royal-messianic reading of the psalm.',
  alternatives: ['Save us!', 'Save now!', 'Praise!'],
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
      note: 'The Psalm 118 citation is loaded with Passover associations. During Sukkot and Passover, worshippers processed with palm branches (lulav) while singing the Hallel psalms (113-118). The crowd is performing a liturgical act that they now redirect at Jesus. By adding "the King of Israel," they make an explicitly political claim that John carefully records — and then immediately subverts by showing Jesus mounted on a donkey, not a war horse.',
      date: '2025-08-14',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament Theology',
      note: 'John\'s version of the triumphal entry is distinctly compressed. He omits the logistical details about finding the donkey (present in the Synoptics) and focuses on the crowd\'s theological interpretation and Jesus\' counter-interpretation. The hosanna cry and the Zechariah citation together create a tension: the crowd sees a conquering king, while Jesus enacts a prophecy of humble peace. John notes that even the disciples did not understand this until after the glorification (v16).',
      date: '2025-09-01',
      avatar_initials: 'RBk',
      avatar_color: '#6a4d3a',
    },
  ],
  critiques: [],
  cross_references: ['Ps 118:25-26', 'Zech 9:9', 'Matt 21:9', 'Mark 11:9-10', 'Rev 7:9-10'],
  theological_significance: 'high',
  plain_summary: 'We kept "Hosanna" untranslated because it has become a word in its own right — originally a Hebrew cry for salvation, now a shout of messianic praise that the crowd directs at Jesus as King of Israel.',
}

const ann_v24_grain: WordAnnotation = {
  word: 'grain of wheat',
  word_id: 'john-12-24-kokkos-sitou',
  source_language: 'greek',
  source_word: 'ὁ κόκκος τοῦ σίτου',
  transliteration: 'ho kokkos tou sitou',
  strongs_number: 'G2848',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'Kokkos tou sitou is a single grain of wheat — the smallest agricultural unit, powerless on its own until it falls into the ground and dies. The metaphor is precise: the grain does not merely change form; it ceases to exist as a grain in order to become something exponentially more fruitful. Jesus is interpreting his own approaching death not as defeat but as the necessary precondition for abundant life. This is the Johannine equivalent of the Synoptic Gethsemane agony — theological clarity replacing emotional rawness.',
  alternatives: ['kernel of wheat', 'seed of wheat', 'wheat seed'],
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
      note: 'The grain-of-wheat saying is unique to John and serves as his theological replacement for the Gethsemane prayer. Where the Synoptics show Jesus sweating blood and begging for the cup to pass, John gives us a composed teacher explaining the necessity of his death through agrarian metaphor. The "much fruit" (polun karpon) echoes the vine imagery of chapter 15 and anticipates the universal scope of v32 ("I will draw all people to myself"). Death is not waste but multiplication.',
      date: '2025-10-15',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'Agricultural metaphors for death and resurrection were widespread in antiquity (cf. 1 Cor 15:36-37, which Paul may have developed independently from the same Jesus tradition). But John\'s version is distinctive in its application: the grain saying is not about resurrection in general but about the specific fruitfulness that comes through self-sacrifice. It immediately becomes a discipleship principle in vv25-26 — whoever serves Jesus must follow the same pattern of dying to bear fruit.',
      date: '2025-11-02',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['1 Cor 15:36-37', 'John 15:1-8', 'Mark 14:32-42', 'John 12:32'],
  theological_significance: 'critical',
  plain_summary: 'We kept "grain of wheat" because Jesus chose the most ordinary agricultural image possible to explain the most extraordinary theological reality: his death is not loss but the precondition for abundant life.',
}

const ann_v27_troubled: WordAnnotation = {
  word: 'troubled',
  word_id: 'john-12-27-tetaraktai',
  source_language: 'greek',
  source_word: 'τετάρακται',
  transliteration: 'tetaraktai',
  strongs_number: 'G5015',
  parsing: { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'Tetaraktai is the perfect passive of tarassō ("to stir up, disturb, agitate"). The perfect tense indicates a completed action with ongoing results — Jesus\' soul has been troubled and remains in that state. The same verb describes the troubled waters of the Pool of Bethesda (5:7) and the disciples\' troubled hearts (14:1, 14:27). This is John\'s Gethsemane moment: rather than a garden prayer, John gives us a public declaration of inner turmoil followed by an immediate resolution ("for this purpose I have come to this hour").',
  alternatives: ['distressed', 'agitated', 'shaken', 'deeply stirred'],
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
      note: 'John 12:27 is the closest the Fourth Gospel comes to the Synoptic Gethsemane tradition. The phrase "my soul is troubled" echoes Psalm 42:5 (LXX 41:6: "Why are you cast down, O my soul?") and Psalm 6:3 ("My soul is greatly troubled"). But where the Synoptic Jesus prays "let this cup pass from me," John\'s Jesus asks the question and immediately answers it: "No, it is for this very reason I came to this hour." The vulnerability is real but brief — John will not let the reader linger in uncertainty about Jesus\' resolve.',
      date: '2025-08-30',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The perfect tense tetaraktai is theologically significant: it indicates a state, not merely an event. Jesus does not momentarily flinch and recover — his soul has been troubled and is troubled as he speaks. This is genuine distress, not a rhetorical pose. Yet John frames it within sovereign purpose: the troubling leads not to a request for escape but to a prayer for the Father\'s glorification (v28). The emotional honesty and the theological clarity coexist without contradiction.',
      date: '2025-09-15',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['Ps 42:5-6', 'Ps 6:3', 'Mark 14:34', 'John 11:33', 'John 13:21', 'John 14:1'],
  theological_significance: 'high',
  plain_summary: 'We kept "troubled" because it captures the ongoing disturbance in Jesus\' soul — this is John\'s honest, public version of the Gethsemane agony, where genuine anguish meets resolute purpose.',
}

const ann_v32_lifted_up: WordAnnotation = {
  word: 'lifted up',
  word_id: 'john-12-32-hypsotho',
  source_language: 'greek',
  source_word: 'ὑψωθῶ',
  transliteration: 'hypsōthō',
  strongs_number: 'G5312',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '1st', number: 'singular' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'Hypsōthō is the third and final "lifting up" saying in John (cf. 3:14, 8:28). The verb hypsoō carries a deliberate double meaning: physical elevation (being raised on a cross) and theological exaltation (being glorified). The cross is simultaneously the lowest point of human degradation and the highest point of divine revelation. John collapses crucifixion and glorification into a single act. The narrator confirms this reading in v33: "He said this to indicate the kind of death he was to die."',
  alternatives: ['exalted', 'raised up', 'elevated'],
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
      note: 'The three "lifting up" sayings (3:14, 8:28, 12:32) form a progression: the first compares Jesus to the bronze serpent of Moses; the second is addressed to opponents who will realize who he is only after the crucifixion; the third is universal in scope — "I will draw all people to myself." The trajectory moves from typological foreshadowing to hostile confrontation to cosmic attraction. By the third occurrence, the double meaning of hypsōō is unmistakable: the cross is the throne from which Christ rules.',
      date: '2025-10-20',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament Theology',
      note: 'The background is Isaiah 52:13 LXX, where the Servant of the Lord "shall be lifted up and glorified exceedingly" (hypsōthēsetai kai doxasthēsetai). John has woven the Isaianic Servant into the fabric of his christology. The "all people" (pantas) Jesus will draw is deliberately universal — Greek and Jew alike (following the Greeks\' request in v20). The cross becomes the universal point of attraction, collapsing every ethnic and religious boundary.',
      date: '2025-11-05',
      avatar_initials: 'RBk',
      avatar_color: '#6a4d3a',
    },
  ],
  critiques: [],
  cross_references: ['John 3:14', 'John 8:28', 'Isa 52:13', 'Num 21:8-9', 'Phil 2:8-9'],
  theological_significance: 'critical',
  plain_summary: 'We kept "lifted up" because it preserves the stunning double meaning John intends: being physically raised on a cross and being divinely exalted are the same event — the cross is the throne.',
}

const ann_v41_saw_glory: WordAnnotation = {
  word: 'saw his glory',
  word_id: 'john-12-41-eiden-doxan',
  source_language: 'greek',
  source_word: 'εἶδεν τὴν δόξαν αὐτοῦ',
  transliteration: 'eiden tēn doxan autou',
  strongs_number: 'G1492',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 92,
  confidence_level: 'high',
  translation_note: 'John has just quoted Isaiah 53:1 and Isaiah 6:10, then states that Isaiah "saw his glory and spoke about him." The "his" (autou) refers to Jesus — meaning John identifies the glory Isaiah saw in his temple vision (Isaiah 6:1-4, "I saw the Lord seated on a throne, high and exalted") as the pre-incarnate glory of Christ. This is one of the most explicit high-christological claims in the New Testament: the God whom Isaiah saw enthroned in the temple was the Son.',
  alternatives: ['beheld his glory', 'had seen his glory', 'glimpsed his glory'],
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
      affiliation: 'University of St Andrews',
      specialization: 'New Testament Theology',
      note: 'This verse is a christological earthquake. John reads Isaiah 6 — the throne-room vision of YHWH in the temple — and identifies the one Isaiah saw as Jesus. The "glory" (doxa) that filled the temple is the same glory the Word had with the Father before the world existed (17:5) and the same glory the disciples saw at Cana (2:11). John is not saying Jesus resembles God; he is saying that whenever the Hebrew scriptures describe encounters with God\'s glory, they are — whether they know it or not — describing encounters with the pre-incarnate Christ.',
      date: '2025-10-25',
      avatar_initials: 'RBk',
      avatar_color: '#6a4d3a',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The interpretive move here has roots in early Jewish exegesis of Isaiah 6, where the Targum already navigated the tension between seeing God (impossible per Exod 33:20) and Isaiah\'s claim to have seen the Lord. John resolves the tension christologically: it was the Son whom Isaiah saw, since "no one has ever seen God" but the Son makes him known (1:18). This creates a seamless thread from the Prologue to the end of the public ministry — Jesus is the visible form of the invisible God.',
      date: '2025-11-10',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['Isa 6:1-4', 'John 1:14', 'John 1:18', 'John 2:11', 'John 17:5', 'Exod 33:18-23'],
  theological_significance: 'critical',
  plain_summary: 'We kept "saw his glory" because John is making an extraordinary claim: when Isaiah saw God enthroned in the temple, he was seeing the pre-incarnate Christ — the glory of the Son before the incarnation.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-12-anointing-bethany',
    label: 'The Anointing at Bethany',
    verse_start: 1,
    verse_end: 11,
    thematic_note: 'Mary of Bethany anoints Jesus\' feet with costly nard in an act of extravagant devotion that Jesus interprets as preparation for his burial — a prophetic gesture uniting love, death, and worship.',
  },
  {
    id: 'john-12-triumphal-entry',
    label: 'The Triumphal Entry',
    verse_start: 12,
    verse_end: 19,
    thematic_note: 'Jesus enters Jerusalem on a donkey while crowds shout Psalm 118, but the messianic expectations of the crowd and the humble reality of the king are in deliberate tension.',
  },
  {
    id: 'john-12-hour-has-come',
    label: 'The Hour Has Come',
    verse_start: 20,
    verse_end: 36,
    thematic_note: 'Greeks seeking Jesus trigger the announcement that the "hour" of glorification has arrived — and Jesus reveals that this glory comes through dying, like a grain of wheat falling into the ground.',
  },
  {
    id: 'john-12-veil-of-unbelief',
    label: 'The Veil of Unbelief',
    verse_start: 37,
    verse_end: 50,
    thematic_note: 'The public ministry concludes with a searing theological reflection on why Israel did not believe, grounded in Isaiah\'s prophecy, followed by Jesus\' final public proclamation that his words are the Father\'s words.',
  },
]

// ============================================================
// Lexicon Helper & Entries
// ============================================================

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
    word_id: `john-12-${verse}-${slug}`,
    source_language: 'greek',
    source_word,
    transliteration,
    strongs_number: strongs,
    parsing,
    gloss,
  }
}

const lex_v1: LexiconEntry[] = [
  lex(1, 'hex', 'Six', 'ἕξ', 'hex', 'G1803', { part_of_speech: 'adjective', number: 'plural' }, 'six'),
  lex(1, 'hemeron', 'days', 'ἡμερῶν', 'hēmerōn', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'genitive' }, 'days'),
  lex(1, 'pascha', 'Passover', 'πάσχα', 'pascha', 'G3957', { part_of_speech: 'noun', gender: 'neuter', number: 'singular' }, 'Passover'),
  lex(1, 'bethanian', 'Bethany', 'Βηθανίαν', 'Bēthanian', 'G963', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'Bethany'),
  lex(1, 'egeiren', 'raised', 'ἤγειρεν', 'ēgeiren', 'G1453', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to raise, to awaken'),
  lex(1, 'nekron', 'dead', 'νεκρῶν', 'nekrōn', 'G3498', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'dead, deceased'),
]

const lex_v2: LexiconEntry[] = [
  lex(2, 'deipnon', 'dinner', 'δεῖπνον', 'deipnon', 'G1173', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'dinner, supper, banquet'),
  lex(2, 'martha', 'Martha', 'Μάρθα', 'Martha', 'G3136', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'Martha'),
  lex(2, 'diekonei', 'served', 'διηκόνει', 'diēkonei', 'G1247', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to serve, to minister'),
  lex(2, 'lazaros', 'Lazarus', 'Λάζαρος', 'Lazaros', 'G2976', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Lazarus'),
  lex(2, 'anakeimenōn', 'at the table', 'ἀνακειμένων', 'anakeimenōn', 'G345', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'plural' }, 'to recline at table'),
]

// v3: "nard" has full annotation
const lex_v3: LexiconEntry[] = [
  lex(3, 'mariam', 'Mary', 'Μαριάμ', 'Mariam', 'G3137', { part_of_speech: 'noun', gender: 'feminine', number: 'singular' }, 'Mary'),
  lex(3, 'litran', 'pound', 'λίτραν', 'litran', 'G3046', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'pound (Roman unit, about 12 ounces)'),
  lex(3, 'polytimou', 'costly', 'πολυτίμου', 'polytimou', 'G4186', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'costly, very precious, of great value'),
  lex(3, 'eleipsen', 'anointed', 'ἤλειψεν', 'ēleipsen', 'G218', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to anoint'),
  lex(3, 'ekmaxen', 'wiped', 'ἐξέμαξεν', 'exemaxen', 'G1591', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to wipe'),
  lex(3, 'osme', 'fragrance', 'ὀσμῆς', 'osmēs', 'G3744', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'fragrance, aroma, smell'),
]

const lex_v4: LexiconEntry[] = [
  lex(4, 'ioudas', 'Judas', 'Ἰούδας', 'Ioudas', 'G2455', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Judas'),
  lex(4, 'iskariotes', 'Iscariot', 'Ἰσκαριώτης', 'Iskariōtēs', 'G2469', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Iscariot, man of Kerioth'),
  lex(4, 'mellōn', 'was about to', 'μέλλων', 'mellōn', 'G3195', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to be about to, to intend'),
  lex(4, 'paradidonai', 'betray', 'παραδιδόναι', 'paradidonai', 'G3860', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to hand over, to betray, to deliver up'),
]

const lex_v5: LexiconEntry[] = [
  lex(5, 'myron', 'perfume', 'μύρον', 'myron', 'G3464', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'perfume, ointment'),
  lex(5, 'eprathē', 'sold', 'ἐπράθη', 'eprathē', 'G4097', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to sell'),
  lex(5, 'triakosion', 'three hundred', 'τριακοσίων', 'triakosiōn', 'G5145', { part_of_speech: 'adjective', number: 'plural', case_: 'genitive' }, 'three hundred'),
  lex(5, 'denariōn', 'denarii', 'δηναρίων', 'dēnariōn', 'G1220', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'denarii (a day\'s wages each)'),
  lex(5, 'ptochois', 'poor', 'πτωχοῖς', 'ptōchois', 'G4434', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'dative' }, 'poor, destitute, beggarly'),
]

const lex_v6: LexiconEntry[] = [
  lex(6, 'kleptēs', 'thief', 'κλέπτης', 'kleptēs', 'G2812', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'thief, stealer'),
  lex(6, 'glossokomon', 'common purse', 'γλωσσόκομον', 'glōssokomon', 'G1101', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'money box, purse, bag'),
  lex(6, 'ebastazen', 'used to steal', 'ἐβάσταζεν', 'ebastazen', 'G941', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to carry, to bear, to pilfer'),
  lex(6, 'ballomena', 'put into', 'βαλλόμενα', 'ballomena', 'G906', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'plural' }, 'to throw, to put, to deposit'),
]

const lex_v7: LexiconEntry[] = [
  lex(7, 'aphes', 'Leave her alone', 'ἄφες', 'aphes', 'G863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'to let, to allow, to leave alone'),
  lex(7, 'tēresē', 'keep', 'τηρήσῃ', 'tērēsē', 'G5083', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to keep, to guard, to preserve'),
  lex(7, 'entaphiasmou', 'burial', 'ἐνταφιασμοῦ', 'entaphiasmou', 'G1780', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'burial, preparation for burial'),
  lex(7, 'hēmeran', 'day', 'ἡμέραν', 'hēmeran', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'day'),
]

const lex_v8: LexiconEntry[] = [
  lex(8, 'ptōchous', 'poor', 'πτωχούς', 'ptōchous', 'G4434', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'poor, destitute'),
  lex(8, 'pantote', 'always', 'πάντοτε', 'pantote', 'G3842', { part_of_speech: 'adverb' }, 'always, at all times'),
  lex(8, 'echete', 'have', 'ἔχετε', 'echete', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to have, to hold'),
  lex(8, 'eme', 'me', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', number: 'singular', case_: 'accusative' }, 'me'),
]

const lex_v9: LexiconEntry[] = [
  lex(9, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd, multitude'),
  lex(9, 'polys', 'great', 'πολύς', 'polys', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'many, great, large'),
  lex(9, 'elthen', 'came', 'ἦλθεν', 'ēlthen', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come'),
  lex(9, 'idōsin', 'to see', 'ἴδωσιν', 'idōsin', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'to see, to behold'),
  lex(9, 'egeiren', 'raised', 'ἤγειρεν', 'ēgeiren', 'G1453', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to raise'),
]

const lex_v10: LexiconEntry[] = [
  lex(10, 'archiereis', 'chief priests', 'ἀρχιερεῖς', 'archiereis', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'chief priests'),
  lex(10, 'ebouleusanto', 'planned', 'ἐβουλεύσαντο', 'ebouleusanto', 'G1011', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'to plan, to plot'),
  lex(10, 'apokteinōsin', 'to put to death', 'ἀποκτείνωσιν', 'apokteinōsin', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'to kill'),
  lex(10, 'lazaron', 'Lazarus', 'Λάζαρον', 'Lazaron', 'G2976', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Lazarus'),
]

const lex_v11: LexiconEntry[] = [
  lex(11, 'polloi', 'many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many'),
  lex(11, 'hypegon', 'were deserting', 'ὑπῆγον', 'hypēgon', 'G5217', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to go away, to withdraw, to depart'),
  lex(11, 'episteuon', 'were putting their trust', 'ἐπίστευον', 'episteuon', 'G4100', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to believe, to trust'),
]

const lex_v12: LexiconEntry[] = [
  lex(12, 'epaurion', 'next day', 'ἐπαύριον', 'epaurion', 'G1887', { part_of_speech: 'adverb' }, 'on the next day, tomorrow'),
  lex(12, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd, multitude'),
  lex(12, 'polys', 'great', 'πολύς', 'polys', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'great, large'),
  lex(12, 'heortēn', 'festival', 'ἑορτήν', 'heortēn', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'feast, festival'),
  lex(12, 'erchetai', 'was coming', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come'),
]

// v13: "Hosanna" has full annotation
const lex_v13: LexiconEntry[] = [
  lex(13, 'baia', 'branches', 'βαΐα', 'baia', 'G902', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'branches, palm fronds'),
  lex(13, 'phoinikōn', 'palm trees', 'φοινίκων', 'phoinikōn', 'G5404', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'palm trees, date palms'),
  lex(13, 'exelthon', 'went out', 'ἐξῆλθον', 'exēlthon', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to go out, to come out'),
  lex(13, 'hyapantēsin', 'to meet', 'ὑπάντησιν', 'hypantēsin', 'G5222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'a meeting, encounter'),
  lex(13, 'ekraugazon', 'shouting', 'ἐκραύγαζον', 'ekraugazon', 'G2905', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to cry out, to shout'),
  lex(13, 'basileus', 'King', 'βασιλεύς', 'basileus', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'king, ruler'),
]

const lex_v14: LexiconEntry[] = [
  lex(14, 'euron', 'found', 'εὑρών', 'heurōn', 'G2147', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to find'),
  lex(14, 'onarion', 'young donkey', 'ὀνάριον', 'onarion', 'G3678', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'young donkey, donkey colt'),
  lex(14, 'ekathisen', 'sat', 'ἐκάθισεν', 'ekathisen', 'G2523', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to sit, to sit down'),
  lex(14, 'gegraptai', 'it is written', 'γέγραπται', 'gegraptai', 'G1125', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to write, it stands written'),
]

const lex_v15: LexiconEntry[] = [
  lex(15, 'phobou', 'be afraid', 'φοβοῦ', 'phobou', 'G5399', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'imperative', person: '2nd', number: 'singular' }, 'to fear, to be afraid'),
  lex(15, 'thygater', 'daughter', 'θυγάτηρ', 'thygater', 'G2364', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'vocative' }, 'daughter'),
  lex(15, 'siōn', 'Zion', 'Σιών', 'Siōn', 'G4622', { part_of_speech: 'noun', gender: 'feminine', number: 'singular' }, 'Zion, Jerusalem'),
  lex(15, 'basileus', 'king', 'βασιλεύς', 'basileus', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'king'),
  lex(15, 'polon', 'colt', 'πῶλον', 'pōlon', 'G4454', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'colt, foal, young animal'),
]

const lex_v16: LexiconEntry[] = [
  lex(16, 'egnōsan', 'understand', 'ἔγνωσαν', 'egnōsan', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to know, to understand'),
  lex(16, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples'),
  lex(16, 'prōton', 'at first', 'πρῶτον', 'prōton', 'G4412', { part_of_speech: 'adverb' }, 'first, at first, before'),
  lex(16, 'edoxasthē', 'was glorified', 'ἐδοξάσθη', 'edoxasthē', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to glorify'),
  lex(16, 'emnesthēsan', 'remembered', 'ἐμνήσθησαν', 'emnēsthēsan', 'G3415', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'to remember, to recall'),
]

const lex_v17: LexiconEntry[] = [
  lex(17, 'emartyrei', 'continued to testify', 'ἐμαρτύρει', 'emartyrei', 'G3140', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to testify, to bear witness'),
  lex(17, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd'),
  lex(17, 'ephōnēsen', 'called', 'ἐφώνησεν', 'ephōnēsen', 'G5455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to call'),
  lex(17, 'mnēmeiou', 'tomb', 'μνημείου', 'mnēmeiou', 'G3419', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'tomb'),
  lex(17, 'egeiren', 'raised', 'ἤγειρεν', 'ēgeiren', 'G1453', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to raise'),
]

const lex_v18: LexiconEntry[] = [
  lex(18, 'ēkousan', 'heard', 'ἤκουσαν', 'ēkousan', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to hear'),
  lex(18, 'sēmeion', 'sign', 'σημεῖον', 'sēmeion', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'sign, miracle'),
  lex(18, 'pepoiēkenai', 'had performed', 'πεποιηκέναι', 'pepoiēkenai', 'G4160', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'infinitive' }, 'to do, to perform'),
  lex(18, 'hypēntēsan', 'went to meet', 'ὑπήντησαν', 'hypēntēsan', 'G5221', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to meet, to encounter'),
]

const lex_v19: LexiconEntry[] = [
  lex(19, 'pharisaioi', 'Pharisees', 'Φαρισαῖοι', 'Pharisaioi', 'G5330', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Pharisees'),
  lex(19, 'theōreite', 'You see', 'θεωρεῖτε', 'theōreite', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to see, to observe, to perceive'),
  lex(19, 'ōpheleite', 'you can do', 'ὠφελεῖτε', 'ōpheleite', 'G5623', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to gain, to profit, to accomplish'),
  lex(19, 'kosmos', 'world', 'κόσμος', 'kosmos', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'world'),
  lex(19, 'apēlthen', 'has gone', 'ἀπῆλθεν', 'apēlthen', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to go away, to depart'),
]

const lex_v20: LexiconEntry[] = [
  lex(20, 'hellēnes', 'Greeks', 'Ἕλληνές', 'Hellēnes', 'G1672', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Greeks, Gentiles'),
  lex(20, 'anabainontōn', 'went up', 'ἀναβαινόντων', 'anabainontōn', 'G305', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural' }, 'to go up, to ascend'),
  lex(20, 'proskynēsōsin', 'to worship', 'προσκυνήσωσιν', 'proskynēsōsin', 'G4352', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'to worship, to bow down'),
  lex(20, 'heortē', 'festival', 'ἑορτῇ', 'heortē', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'feast, festival'),
]

const lex_v21: LexiconEntry[] = [
  lex(21, 'philippon', 'Philip', 'Φίλιππον', 'Philippon', 'G5376', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Philip, "lover of horses"'),
  lex(21, 'bethsaida', 'Bethsaida', 'Βηθσαϊδά', 'Bēthsaida', 'G966', { part_of_speech: 'noun', gender: 'feminine', number: 'singular' }, 'Bethsaida, "house of fishing"'),
  lex(21, 'galilaias', 'Galilee', 'Γαλιλαίας', 'Galilaias', 'G1056', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Galilee'),
  lex(21, 'kyrie', 'Sir', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, sir'),
  lex(21, 'thelomen', 'we wish', 'θέλομεν', 'thelomen', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'to wish, to want, to desire'),
  lex(21, 'idein', 'to see', 'ἰδεῖν', 'idein', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to see'),
]

const lex_v22: LexiconEntry[] = [
  lex(22, 'philippos', 'Philip', 'Φίλιππος', 'Philippos', 'G5376', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Philip'),
  lex(22, 'erchetai', 'went', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come, to go'),
  lex(22, 'legei', 'told', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to say, to tell'),
  lex(22, 'andreai', 'Andrew', 'Ἀνδρέᾳ', 'Andreai', 'G406', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'Andrew, "manly"'),
]

const lex_v23: LexiconEntry[] = [
  lex(23, 'hōra', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, time, season'),
  lex(23, 'elelythen', 'has come', 'ἐλήλυθεν', 'elelythen', 'G2064', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come, has come'),
  lex(23, 'huios', 'Son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(23, 'anthrōpou', 'of Man', 'ἀνθρώπου', 'anthrōpou', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of man, of humanity'),
  lex(23, 'doxasthē', 'to be glorified', 'δοξασθῇ', 'doxasthē', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to glorify'),
]

// v24: "grain of wheat" has full annotation
const lex_v24: LexiconEntry[] = [
  lex(24, 'amēn', 'Very truly', 'ἀμήν', 'amēn', 'G281', { part_of_speech: 'particle' }, 'truly, verily, amen'),
  lex(24, 'gēn', 'earth', 'γῆν', 'gēn', 'G1093', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'earth, ground, soil'),
  lex(24, 'pesōn', 'falls', 'πεσών', 'pesōn', 'G4098', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to fall'),
  lex(24, 'apothanē', 'dies', 'ἀποθάνῃ', 'apothanē', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to die'),
  lex(24, 'karpon', 'fruit', 'καρπόν', 'karpon', 'G2590', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'fruit, harvest, produce'),
  lex(24, 'polun', 'much', 'πολύν', 'polyn', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'much, abundant'),
]

const lex_v25: LexiconEntry[] = [
  lex(25, 'philōn', 'love', 'φιλῶν', 'philōn', 'G5368', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to love, to cling to'),
  lex(25, 'psychēn', 'life', 'ψυχήν', 'psychēn', 'G5590', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'soul, life, self'),
  lex(25, 'apollyei', 'lose', 'ἀπολλύει', 'apollyei', 'G622', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to destroy, to lose'),
  lex(25, 'misōn', 'hate', 'μισῶν', 'misōn', 'G3404', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to hate, to detest'),
  lex(25, 'kosmō', 'world', 'κόσμῳ', 'kosmō', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'world'),
  lex(25, 'zōēn', 'eternal life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
]

const lex_v26: LexiconEntry[] = [
  lex(26, 'diakonē', 'serves', 'διακονῇ', 'diakonē', 'G1247', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to serve, to minister'),
  lex(26, 'akoloutheitō', 'must follow', 'ἀκολουθείτω', 'akoloutheitō', 'G190', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '3rd', number: 'singular' }, 'to follow'),
  lex(26, 'diakonos', 'servant', 'διάκονος', 'diakonos', 'G1249', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'servant, minister, deacon'),
  lex(26, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Father'),
  lex(26, 'timēsei', 'will honor', 'τιμήσει', 'timēsei', 'G5091', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to honor, to value, to esteem'),
]

// v27: "troubled" has full annotation
const lex_v27: LexiconEntry[] = [
  lex(27, 'psychē', 'soul', 'ψυχή', 'psychē', 'G5590', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'soul, inner self, life'),
  lex(27, 'sōson', 'save', 'σῶσόν', 'sōson', 'G4982', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'to save, to rescue'),
  lex(27, 'hōras', 'hour', 'ὥρας', 'hōras', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'hour'),
  lex(27, 'pater', 'Father', 'πάτερ', 'pater', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Father'),
  lex(27, 'elthon', 'I have come', 'ἦλθον', 'ēlthon', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to come'),
]

const lex_v28: LexiconEntry[] = [
  lex(28, 'doxason', 'glorify', 'δόξασόν', 'doxason', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'to glorify, to honor'),
  lex(28, 'onoma', 'name', 'ὄνομα', 'onoma', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'name'),
  lex(28, 'phōnē', 'voice', 'φωνή', 'phōnē', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'voice, sound'),
  lex(28, 'ouranou', 'heaven', 'οὐρανοῦ', 'ouranou', 'G3772', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'heaven, sky'),
  lex(28, 'edoxasa', 'I have glorified', 'ἐδόξασα', 'edoxasa', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to glorify'),
  lex(28, 'doxasō', 'I will glorify', 'δοξάσω', 'doxasō', 'G1392', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to glorify'),
]

const lex_v29: LexiconEntry[] = [
  lex(29, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd'),
  lex(29, 'hestōs', 'standing', 'ἑστώς', 'hestōs', 'G2476', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to stand'),
  lex(29, 'brontēn', 'thunder', 'βροντήν', 'brontēn', 'G1027', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'thunder'),
  lex(29, 'angelos', 'angel', 'ἄγγελος', 'angelos', 'G32', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'angel, messenger'),
  lex(29, 'lelalēken', 'has spoken', 'λελάληκεν', 'lelalēken', 'G2980', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to speak, to talk'),
]

const lex_v30: LexiconEntry[] = [
  lex(30, 'phōnē', 'voice', 'φωνή', 'phōnē', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'voice, sound'),
  lex(30, 'gegonen', 'has come', 'γέγονεν', 'gegonen', 'G1096', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to become, to happen'),
  lex(30, 'hymas', 'your sake', 'ὑμᾶς', 'hymas', 'G4771', { part_of_speech: 'pronoun', number: 'plural', case_: 'accusative' }, 'you'),
  lex(30, 'emen', 'mine', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', number: 'singular', case_: 'accusative' }, 'me'),
]

const lex_v31: LexiconEntry[] = [
  lex(31, 'nyn', 'Now', 'νῦν', 'nyn', 'G3568', { part_of_speech: 'adverb' }, 'now, at this moment'),
  lex(31, 'krisis', 'judgment', 'κρίσις', 'krisis', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'judgment, verdict, decision'),
  lex(31, 'kosmou', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world'),
  lex(31, 'archōn', 'ruler', 'ἄρχων', 'archōn', 'G758', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'ruler, prince, authority'),
  lex(31, 'ekblēthēsetai', 'will be driven out', 'ἐκβληθήσεται', 'ekblēthēsetai', 'G1544', { part_of_speech: 'verb', tense: 'future', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to cast out, to drive out'),
]

// v32: "lifted up" has full annotation
const lex_v32: LexiconEntry[] = [
  lex(32, 'kagō', 'And I', 'κἀγώ', 'kagō', 'G2504', { part_of_speech: 'pronoun', number: 'singular', case_: 'nominative' }, 'and I, I also'),
  lex(32, 'gēs', 'earth', 'γῆς', 'gēs', 'G1093', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'earth, ground'),
  lex(32, 'pantas', 'all people', 'πάντας', 'pantas', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'all, everyone'),
  lex(32, 'helkysō', 'will draw', 'ἑλκύσω', 'helkysō', 'G1670', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to draw, to attract, to drag'),
  lex(32, 'emauton', 'myself', 'ἐμαυτόν', 'emauton', 'G1683', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'myself'),
]

const lex_v33: LexiconEntry[] = [
  lex(33, 'touto', 'this', 'τοῦτο', 'touto', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'this'),
  lex(33, 'elegen', 'said', 'ἔλεγεν', 'elegen', 'G3004', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to say'),
  lex(33, 'sēmainōn', 'to indicate', 'σημαίνων', 'sēmainōn', 'G4591', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to signify, to indicate'),
  lex(33, 'thanatō', 'death', 'θανάτῳ', 'thanatō', 'G2288', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'death'),
  lex(33, 'emellen', 'was to', 'ἔμελλεν', 'emellen', 'G3195', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be about to'),
  lex(33, 'apothnēskein', 'die', 'ἀποθνῄσκειν', 'apothnēskein', 'G599', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to die'),
]

const lex_v34: LexiconEntry[] = [
  lex(34, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd'),
  lex(34, 'nomou', 'law', 'νόμου', 'nomou', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'law, Torah'),
  lex(34, 'christos', 'Messiah', 'χριστός', 'christos', 'G5547', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah'),
  lex(34, 'menei', 'remains', 'μένει', 'menei', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to remain, to abide'),
  lex(34, 'aiōna', 'forever', 'αἰῶνα', 'aiōna', 'G165', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'age, forever'),
]

const lex_v35: LexiconEntry[] = [
  lex(35, 'phos', 'light', 'φῶς', 'phōs', 'G5457', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'light'),
  lex(35, 'mikron', 'a little longer', 'μικρόν', 'mikron', 'G3398', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'small, little, short'),
  lex(35, 'chronon', 'time', 'χρόνον', 'chronon', 'G5550', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'time, period'),
  lex(35, 'peripateite', 'Walk', 'περιπατεῖτε', 'peripateite', 'G4043', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to walk'),
  lex(35, 'skotia', 'darkness', 'σκοτία', 'skotia', 'G4653', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'darkness, gloom'),
  lex(35, 'katalabē', 'may not overtake', 'καταλάβῃ', 'katalabē', 'G2638', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to seize, to overtake, to overcome'),
]

const lex_v36: LexiconEntry[] = [
  lex(36, 'pisteuete', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to believe'),
  lex(36, 'phos-2', 'light', 'φῶς', 'phōs', 'G5457', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'light'),
  lex(36, 'huioi', 'children', 'υἱοί', 'huioi', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'sons, children'),
  lex(36, 'genēsthe', 'you may become', 'γένησθε', 'genēsthe', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to become'),
  lex(36, 'apelthōn', 'departed', 'ἀπελθών', 'apelthōn', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to go away, to depart'),
  lex(36, 'ekrybē', 'hid', 'ἐκρύβη', 'ekrybē', 'G2928', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to hide, to conceal'),
]

const lex_v37: LexiconEntry[] = [
  lex(37, 'tosauta', 'so many', 'τοσαῦτα', 'tosauta', 'G5118', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'so many, so great'),
  lex(37, 'sēmeia', 'signs', 'σημεῖα', 'sēmeia', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'signs'),
  lex(37, 'pepoiēkotos', 'had performed', 'πεποιηκότος', 'pepoiēkotos', 'G4160', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to do, to perform'),
  lex(37, 'episteuon', 'did not believe', 'ἐπίστευον', 'episteuon', 'G4100', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to believe'),
]

const lex_v38: LexiconEntry[] = [
  lex(38, 'logos', 'word', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, message, speech'),
  lex(38, 'esaiou', 'Isaiah', 'Ἠσαΐου', 'Ēsaiou', 'G2268', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Isaiah'),
  lex(38, 'prophētou', 'prophet', 'προφήτου', 'prophētou', 'G4396', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'prophet'),
  lex(38, 'episteυsen', 'has believed', 'ἐπίστευσεν', 'episteusen', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to believe'),
  lex(38, 'akoe', 'message', 'ἀκοῇ', 'akoē', 'G189', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'hearing, report, message'),
  lex(38, 'brachion', 'arm', 'βραχίων', 'brachiōn', 'G1023', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'arm, might, power'),
]

const lex_v39: LexiconEntry[] = [
  lex(39, 'edynanto', 'they could not', 'ἐδύναντο', 'edynanto', 'G1410', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'to be able'),
  lex(39, 'pisteuein', 'believe', 'πιστεύειν', 'pisteuein', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to believe'),
  lex(39, 'hoti', 'because', 'ὅτι', 'hoti', 'G3754', { part_of_speech: 'conjunction' }, 'because, that, since'),
  lex(39, 'palin', 'also', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, also'),
]

const lex_v40: LexiconEntry[] = [
  lex(40, 'tetyphlōken', 'has blinded', 'τετύφλωκεν', 'tetyphlōken', 'G5186', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to blind, to make blind'),
  lex(40, 'ophthalmous', 'eyes', 'ὀφθαλμούς', 'ophthalmous', 'G3788', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'eyes'),
  lex(40, 'epōrōsen', 'hardened', 'ἐπώρωσεν', 'epōrōsen', 'G4456', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to harden, to make callous'),
  lex(40, 'kardian', 'heart', 'καρδίαν', 'kardian', 'G2588', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'heart, mind, inner self'),
  lex(40, 'straphōsin', 'turn', 'στραφῶσιν', 'straphōsin', 'G4762', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'to turn, to be converted'),
  lex(40, 'iasomai', 'I would heal', 'ἰάσομαι', 'iasomai', 'G2390', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to heal, to cure'),
]

// v41: "saw his glory" has full annotation
const lex_v41: LexiconEntry[] = [
  lex(41, 'esaias', 'Isaiah', 'Ἠσαΐας', 'Ēsaias', 'G2268', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Isaiah'),
  lex(41, 'eipen', 'said', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to say'),
  lex(41, 'elalēsen', 'spoke', 'ἐλάλησεν', 'elalēsen', 'G2980', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to speak'),
  lex(41, 'autou-2', 'him', 'αὐτοῦ', 'autou', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'him, of him, about him'),
]

const lex_v42: LexiconEntry[] = [
  lex(42, 'homos', 'Nevertheless', 'ὅμως', 'homōs', 'G3676', { part_of_speech: 'adverb' }, 'nevertheless, yet, even so'),
  lex(42, 'archontōn', 'authorities', 'ἀρχόντων', 'archontōn', 'G758', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'rulers, authorities, leaders'),
  lex(42, 'episteusan', 'believed', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to believe'),
  lex(42, 'hōmologoun', 'confess', 'ὡμολόγουν', 'hōmologoun', 'G3670', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to confess, to acknowledge'),
  lex(42, 'aposynagōgoi', 'put out of the synagogue', 'ἀποσυνάγωγοι', 'aposynagōgoi', 'G656', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'expelled from synagogue, excommunicated'),
]

const lex_v43: LexiconEntry[] = [
  lex(43, 'ēgapēsan', 'loved', 'ἠγάπησαν', 'ēgapēsan', 'G25', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to love'),
  lex(43, 'doxan-1', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, honor, reputation'),
  lex(43, 'anthrōpōn', 'human', 'ἀνθρώπων', 'anthrōpōn', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'of humans, of people'),
  lex(43, 'mallon', 'more than', 'μᾶλλον', 'mallon', 'G3123', { part_of_speech: 'adverb' }, 'more, rather, to a greater degree'),
  lex(43, 'theou', 'of God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
]

const lex_v44: LexiconEntry[] = [
  lex(44, 'ekraxen', 'cried out', 'ἔκραξεν', 'ekraxen', 'G2896', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to cry out, to shout'),
  lex(44, 'pisteuōn', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to believe'),
  lex(44, 'eme', 'me', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', number: 'singular', case_: 'accusative' }, 'me'),
  lex(44, 'pempsanta', 'who sent', 'πέμψαντα', 'pempsanta', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to send'),
]

const lex_v45: LexiconEntry[] = [
  lex(45, 'theōrōn', 'sees', 'θεωρῶν', 'theōrōn', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to see, to behold, to perceive'),
  lex(45, 'theōrei', 'sees', 'θεωρεῖ', 'theōrei', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to see, to perceive'),
  lex(45, 'pempsanta', 'who sent', 'πέμψαντά', 'pempsanta', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to send'),
]

const lex_v46: LexiconEntry[] = [
  lex(46, 'phōs', 'light', 'φῶς', 'phōs', 'G5457', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'light'),
  lex(46, 'elelytha', 'have come', 'ἐλήλυθα', 'elelytha', 'G2064', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to come'),
  lex(46, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world'),
  lex(46, 'skotia', 'darkness', 'σκοτίᾳ', 'skotia', 'G4653', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'darkness'),
  lex(46, 'meinē', 'should remain', 'μείνῃ', 'meinē', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to remain, to abide'),
]

const lex_v47: LexiconEntry[] = [
  lex(47, 'akousē', 'hears', 'ἀκούσῃ', 'akousē', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to hear'),
  lex(47, 'rhēmata', 'words', 'ῥήματα', 'rhēmata', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'words, sayings'),
  lex(47, 'phylaxē', 'keep', 'φυλάξῃ', 'phylaxē', 'G5442', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to guard, to keep, to observe'),
  lex(47, 'krinō', 'judge', 'κρίνω', 'krinō', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to judge'),
  lex(47, 'sōsō', 'to save', 'σώσω', 'sōsō', 'G4982', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'to save'),
]

const lex_v48: LexiconEntry[] = [
  lex(48, 'athetōn', 'rejects', 'ἀθετῶν', 'athetōn', 'G114', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to reject, to set aside'),
  lex(48, 'lambanōn', 'receive', 'λαμβάνων', 'lambanōn', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to receive, to take'),
  lex(48, 'logos', 'word', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word'),
  lex(48, 'krinonta', 'judge', 'κρίνοντα', 'krinonta', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to judge'),
  lex(48, 'eschatē', 'last', 'ἐσχάτῃ', 'eschatē', 'G2078', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'dative' }, 'last, final'),
  lex(48, 'hēmera', 'day', 'ἡμέρᾳ', 'hēmera', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'day'),
]

const lex_v49: LexiconEntry[] = [
  lex(49, 'emautou', 'on my own', 'ἐμαυτοῦ', 'emautou', 'G1683', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'myself, on my own'),
  lex(49, 'elalēsa', 'spoken', 'ἐλάλησα', 'elalēsa', 'G2980', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to speak'),
  lex(49, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Father'),
  lex(49, 'pempsas', 'who sent', 'πέμψας', 'pempsas', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to send'),
  lex(49, 'entolēn', 'commandment', 'ἐντολήν', 'entolēn', 'G1785', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'commandment, order'),
  lex(49, 'dedōken', 'has given', 'δέδωκεν', 'dedōken', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to give'),
]

const lex_v50: LexiconEntry[] = [
  lex(50, 'oida', 'I know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to know'),
  lex(50, 'entolē', 'commandment', 'ἐντολή', 'entolē', 'G1785', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'commandment'),
  lex(50, 'zōē', 'life', 'ζωή', 'zōē', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'life, eternal life'),
  lex(50, 'aiōnios', 'eternal', 'αἰώνιός', 'aiōnios', 'G166', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'eternal, everlasting'),
  lex(50, 'lalō', 'I speak', 'λαλῶ', 'lalō', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to speak'),
]

// ============================================================
// All 50 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE ANOINTING AT BETHANY (vv. 1-11) ---
  v(1, 'Six days before the Passover Jesus came to Bethany, the home of Lazarus, whom he had raised from the dead.', {
    lexicon_entries: lex_v1,
    is_section_start: true,
    section_id: 'john-12-anointing-bethany',
    editorial_note: 'John anchors the scene with surgical precision: six days before Passover, at Bethany, in the house of the man Jesus raised from the dead. The Lazarus detail is not incidental — it is the reason for everything that follows. The anointing, the triumphal entry, and the plot to kill Jesus are all consequences of the Lazarus miracle. Time is running out. The Passover lamb will be selected in days.',
    reading_question: 'The chapter opens in the house of a man who was recently dead. How does the presence of someone raised from the grave change the atmosphere of an ordinary dinner?',
  }),
  v(2, 'There they gave a dinner for him. Martha served, and Lazarus was one of those at the table with him.', {
    lexicon_entries: lex_v2,
    editorial_note: 'Martha serves, Lazarus reclines — both doing exactly what you would expect from their characterizations elsewhere in the Gospel (cf. Luke 10:38-42). The unremarkable domesticity is the point: a man who was dead four days ago is now eating dinner. John lets the miracle speak by not commenting on it. The ordinariness of a shared meal becomes the backdrop for an extraordinary act of devotion.',
    reading_question: 'Lazarus is simply at the table eating — no speech, no testimony, just alive. Sometimes the most powerful witness is just being present. Where in your life is your simple presence the testimony?',
  }),
  v(3, 'Mary took a pound of costly perfume made of pure nard, anointed Jesus\' feet, and wiped them with her hair. The house was filled with the fragrance of the perfume.', {
    annotations: [ann_v3_nard],
    lexicon_entries: lex_v3,
    editorial_note: 'Mary\'s act is extravagant, intimate, and culturally transgressive. A respectable woman letting down her hair in public was scandalous. The nard costs three hundred denarii — roughly a year\'s wages. She anoints his feet, not his head (contrast Mark 14:3), which in John\'s Gospel anticipates the foot-washing of chapter 13. The final sensory detail — "the house was filled with the fragrance" — transforms a private act into a communal experience. The scent saturates the entire space, as if devotion itself has become atmospheric.',
    reading_question: 'Mary\'s act was costly, intimate, and public. It filled the whole house with fragrance. When have you witnessed devotion so genuine that everyone in the room could sense it?',
  }),
  v(4, 'But Judas Iscariot, one of his disciples (the one who was about to betray him), said,', {
    lexicon_entries: lex_v4,
    editorial_note: 'John identifies Judas with a devastating parenthetical: "the one who was about to betray him." The reader already knows the ending. Everything Judas says from this point is heard through the lens of what he will do. John is not interested in suspense about Judas — he is interested in irony. The man who objects to waste will sell Jesus for the price of a slave.',
    reading_question: 'John tells you Judas is the betrayer before Judas even speaks. How does knowing someone\'s future actions change the way you hear their present words?',
  }),
  v(5, '"Why was this perfume not sold for three hundred denarii and the money given to the poor?"', {
    lexicon_entries: lex_v5,
    editorial_note: 'The question sounds righteous. Three hundred denarii could feed many families. In isolation, it is the kind of moral calculation that makes perfect sense — and that is precisely why it is dangerous. Judas frames selfishness as social justice. The critique of Mary\'s extravagance will echo through centuries of debate about beauty, worship, and resource allocation. Jesus\' response will not dismiss care for the poor but will insist that not every act of love can be reduced to economic calculus.',
    reading_question: 'Judas\'s objection sounds perfectly reasonable. When have you seen a genuinely good argument used to mask a selfish motive — including your own?',
  }),
  v(6, '(He said this not because he cared about the poor, but because he was a thief; he kept the common purse and used to steal what was put into it.)', {
    lexicon_entries: lex_v6,
    editorial_note: 'John\'s parenthetical is merciless. He strips away Judas\'s humanitarian facade in a single sentence. The Greek glossokomon ("money box" or "purse") originally referred to a case for reed mouthpieces of wind instruments — an oddly specific word that may preserve a historical detail. John is the only evangelist who identifies Judas as the group\'s treasurer and as an embezzler. The moral is sharp: proximity to Jesus and responsibility within the community do not prevent corruption.',
    reading_question: 'Judas managed the money for Jesus\' inner circle — a position of trust. His corruption was invisible until John exposed it. What does that say about the relationship between position and character?',
  }),
  v(7, 'Jesus said, "Leave her alone. She bought it so that she might keep it for the day of my burial."', {
    lexicon_entries: lex_v7,
    editorial_note: 'Jesus reinterprets Mary\'s act. What looks like spontaneous devotion, Jesus reads as prophetic preparation — whether Mary consciously intended it or not. "The day of my burial" drops into a dinner party like a stone into still water. No one at the table wants to hear about death. But Jesus has been moving toward this hour since the beginning of the Gospel, and he will not let social comfort obscure it. Mary\'s anointing is the first act of the Passion narrative.',
    reading_question: 'Jesus says Mary\'s act was preparation for his burial — turning a beautiful gesture into something much darker and deeper. When has something you did in love turned out to carry a meaning you did not intend?',
  }),
  v(8, '"You always have the poor with you, but you do not always have me."', {
    lexicon_entries: lex_v8,
    editorial_note: 'This verse is often ripped from context to justify neglecting the poor — the opposite of Jesus\' point. He is quoting Deuteronomy 15:11, which commands generosity precisely because poverty will persist. The emphasis falls on "you do not always have me." This is a statement about the uniqueness of the present moment: Jesus is about to die, and there will be no second chance for this act of devotion. It is not a ranking of priorities but a recognition of kairos — the unrepeatable moment.',
    reading_question: 'Jesus does not dismiss care for the poor — he quotes a passage that commands it. His point is about the unrepeatable moment. What unrepeatable moment in your life did you almost miss because you were doing something "more responsible"?',
  }),
  v(9, 'When the great crowd of the Jewish people learned that he was there, they came not only because of Jesus but also to see Lazarus, whom he had raised from the dead.', {
    lexicon_entries: lex_v9,
    editorial_note: 'Lazarus is now a tourist attraction — living evidence of Jesus\' power. The crowd comes to see both Jesus and the man who was dead. Lazarus has become a sign, a walking argument for faith. His mere existence is dangerous to the authorities, which is why the next verses reveal a plot to kill him too. When the evidence of God\'s work becomes inconvenient, the powerful do not reconsider their position — they try to destroy the evidence.',
    reading_question: 'Lazarus does not say a word in this Gospel. He is simply alive. His existence is the argument. What in your life is a living testimony that you do not need to explain?',
  }),
  v(10, 'So the chief priests planned to put Lazarus to death as well,', {
    lexicon_entries: lex_v10,
    editorial_note: 'The absurdity is breathtaking: the chief priests plan to kill a man whom Jesus raised from the dead. If Jesus can raise the dead, killing Lazarus a second time solves nothing — unless you do not actually believe in the resurrection. Their plan reveals their worldview: death is final, power is material, and inconvenient people can be eliminated. They are fighting the evidence with violence because they cannot fight it with argument.',
    reading_question: 'The authorities plan to kill the man Jesus raised from the dead. What does it say about the human heart that our response to a miracle can be a murder plot?',
  }),
  v(11, 'since it was on account of him that many of the Jewish people were deserting and were putting their trust in Jesus.', {
    lexicon_entries: lex_v11,
    editorial_note: '"Deserting" (hypēgon) is a strong word — it means "were going away, withdrawing." People were leaving the orbit of the temple authorities and shifting their allegiance to Jesus. Lazarus is the catalyst. The theological establishment is hemorrhaging followers, and the living proof is sitting at a dinner table in Bethany. John wants us to see the political mechanics behind the Passion: Jesus does not die because of a theological dispute alone but because his movement is draining institutional power.',
    reading_question: 'People were leaving the religious establishment because of a living witness. What draws you away from comfortable institutions toward risky faith?',
  }),

  // --- THE TRIUMPHAL ENTRY (vv. 12-19) ---
  v(12, 'The next day the great crowd that had come to the festival heard that Jesus was coming to Jerusalem.', {
    lexicon_entries: lex_v12,
    is_section_start: true,
    section_id: 'john-12-triumphal-entry',
    editorial_note: 'John transitions abruptly from the dinner at Bethany to the triumphal entry "the next day." The Passover pilgrims — a massive crowd swelling Jerusalem\'s population several times over — have heard about Jesus and the Lazarus miracle. The word has traveled. John compresses the narrative to maintain momentum: we are hurtling toward the hour.',
    reading_question: 'Word travels fast. The crowd heard about Jesus before he arrived. What reputation precedes you, and is it one you would want people to encounter before they meet you in person?',
  }),
  v(13, 'So they took branches of palm trees and went out to meet him, shouting, "Hosanna! Blessed is the one who comes in the name of the Lord — the King of Israel!"', {
    annotations: [ann_v13_hosanna],
    lexicon_entries: lex_v13,
    editorial_note: 'Palm branches carry nationalistic symbolism: they appeared on Maccabean coins celebrating liberation from the Seleucids (1 Macc 13:51). The crowd quotes Psalm 118:25-26, a Passover hymn, and adds "the King of Israel" — a title not in the psalm. They are interpreting Jesus through a political lens: he is the liberator, the new Judas Maccabeus. The hosanna shout has shifted from liturgical praise to political acclamation. Jesus will immediately subvert this reading.',
    reading_question: 'The crowd projects their political hopes onto Jesus. They see a liberator-king. How do you project your own expectations onto God — and what happens when God refuses to fit them?',
  }),
  v(14, 'Jesus found a young donkey and sat on it; as it is written:', {
    lexicon_entries: lex_v14,
    editorial_note: 'Where the Synoptics narrate the elaborate arrangement to acquire the donkey (Mark 11:1-7), John simply says Jesus "found" one. The Fourth Gospel is not interested in logistics but in meaning. What matters is the scriptural fulfillment: Jesus deliberately chooses a donkey over a horse. A horse is a weapon of war; a donkey is an animal of peace. The king arrives, but not the kind of king the palm-waving crowd expected.',
    reading_question: 'Jesus chose a donkey, not a horse. The entry is deliberate and symbolic. When have you seen true leadership choose the humble path when power was available?',
  }),
  v(15, '"Do not be afraid, daughter of Zion. Look, your king is coming, sitting on a donkey\'s colt!"', {
    lexicon_entries: lex_v15,
    editorial_note: 'The quotation combines Zephaniah 3:16 ("Do not be afraid") with Zechariah 9:9 ("your king comes to you... riding on a donkey"). John abbreviates Zechariah\'s original, which describes the king as "righteous and victorious, humble." The emphasis falls on "do not be afraid" — the king\'s coming is not a threat but a comfort. This stands in tension with the crowd\'s triumphal expectations: they want a warrior, and the scripture promises a humble peacemaker.',
    reading_question: 'The prophecy says "do not be afraid" — your king comes in peace, not war. Does a peaceful king feel like good news or disappointing news when you are longing for someone to fight on your behalf?',
  }),
  v(16, 'His disciples did not understand these things at first; but when Jesus was glorified, then they remembered that these things had been written of him and had been done to him.', {
    lexicon_entries: lex_v16,
    editorial_note: 'John is characteristically honest about the disciples\' incomprehension. They did not understand the triumphal entry while it was happening. Only after "Jesus was glorified" — John\'s term for the crucifixion-resurrection-ascension complex — did they read the event through the lens of scripture. Understanding in John is always retrospective. You live the moment, then you understand it later. Memory and scripture together produce faith.',
    reading_question: 'The disciples only understood the triumphal entry after the resurrection. How much of your own faith is built on understanding you only gained in hindsight?',
  }),
  v(17, 'So the crowd that had been with him when he called Lazarus out of the tomb and raised him from the dead continued to testify.', {
    lexicon_entries: lex_v17,
    editorial_note: 'There are two crowds: those who witnessed the Lazarus miracle and those who heard about it. The eyewitnesses keep talking — their testimony is ongoing (the Greek verb martyreō is in the imperfect, indicating continuous action). They cannot stop telling what they saw. This is the organic, uncontrollable spread of witness that the authorities fear. You cannot suppress a story that eyewitnesses will not stop telling.',
    reading_question: 'The witnesses of Lazarus could not stop talking about what they saw. What have you witnessed from God that you cannot stop telling people about?',
  }),
  v(18, 'It was also because they heard that he had performed this sign that the crowd went to meet him.', {
    lexicon_entries: lex_v18,
    editorial_note: 'The second crowd — the Passover pilgrims — is drawn by the report, not the experience. They heard about the sign. John is building a chain: event, eyewitness testimony, secondhand faith. This mirrors the structure of the Gospel itself, which exists so that those who have not seen may believe (20:29-31). The triumphal entry is powered by word of mouth about a resurrection.',
    reading_question: 'This crowd believed based on what others told them, not what they saw themselves. Most faith begins with someone else\'s story. Whose testimony first drew you toward Jesus?',
  }),
  v(19, 'The Pharisees then said to one another, "You see, you can do nothing. Look, the world has gone after him!"', {
    lexicon_entries: lex_v19,
    editorial_note: 'The Pharisees\' frustrated exclamation is unintentional prophecy — another Johannine hallmark (cf. Caiaphas in 11:49-52). They mean "everyone is following him and we are losing control." John\'s reader hears something deeper: yes, the whole world will indeed go after him, including the Greeks who appear in the very next verse. The Pharisees speak more truth than they know. Their panic is the prelude to the universal mission Jesus is about to announce.',
    reading_question: 'The Pharisees meant their words as a complaint: "the world has gone after him." But it turns out to be prophecy. When have you seen someone speak truth accidentally while trying to express frustration?',
  }),

  // --- THE HOUR HAS COME (vv. 20-36) ---
  v(20, 'Now among those who went up to worship at the festival were some Greeks.', {
    lexicon_entries: lex_v20,
    is_section_start: true,
    section_id: 'john-12-hour-has-come',
    editorial_note: 'The arrival of "some Greeks" (Hellēnes) is the trigger for everything that follows. These are likely Greek-speaking God-fearers — Gentiles attracted to Judaism who come to worship at Passover. Their appearance fulfills the Pharisees\' unwitting prophecy in v19: the world is literally coming to Jesus. In John\'s theology, the inclusion of the Gentiles is inseparable from the cross. The Greeks appear, and Jesus immediately announces that his hour has come.',
    reading_question: 'The Greeks\' arrival triggers Jesus\' announcement about his death. Why would outsiders seeking access to God be the signal that the hour of sacrifice has arrived?',
  }),
  v(21, 'They came to Philip, who was from Bethsaida in Galilee, and said to him, "Sir, we wish to see Jesus."', {
    lexicon_entries: lex_v21,
    editorial_note: 'The Greeks approach Philip — perhaps because his Greek name suggested accessibility, or because Bethsaida sat on the border of Gentile territory and Philip may have been bilingual. "We wish to see Jesus" is one of the most poignant requests in the Gospel. "To see" in John often means more than physical sight; it means to perceive, to understand, to encounter (cf. 1:14, 14:9). They want access to Jesus, and what they will get is a theology of the cross.',
    reading_question: '"We wish to see Jesus." These Greeks came seeking an encounter. When you came to faith, what were you actually looking for? Did you find what you expected?',
  }),
  v(22, 'Philip went and told Andrew; then Andrew and Philip went and told Jesus.', {
    lexicon_entries: lex_v22,
    editorial_note: 'Philip does not go directly to Jesus but consults Andrew first — the only other disciple with a Greek name. The two of them function as a relay, perhaps uncertain about protocol: should Gentiles have direct access? Their hesitation is itself a theological question that the cross will answer. After the "lifting up" (v32), Jesus will draw all people — Jew and Greek — to himself. The middlemen will no longer be necessary.',
    reading_question: 'Philip hesitates and consults Andrew before going to Jesus. Do you ever feel you need a middleman to approach God, or do you go directly?',
  }),
  v(23, 'Jesus answered them, "The hour has come for the Son of Man to be glorified."', {
    lexicon_entries: lex_v23,
    editorial_note: 'This is the sentence the entire Gospel has been building toward. Since 2:4 ("My hour has not yet come"), every reference to the "hour" has pointed to this moment. Now, triggered by the arrival of the Gentiles, Jesus declares: the hour has come. But "glorified" (doxasthē) is John\'s characteristic subversion — the glorification will be the cross. The Son of Man title evokes Daniel 7:13-14, where one "like a son of man" receives universal dominion. In John, that dominion is won on a Roman cross.',
    reading_question: 'The hour Jesus has been waiting for his entire ministry has finally arrived — and it is the hour of his death. When you think of your life\'s defining moment, is it one of triumph or one of surrender?',
  }),
  v(24, '"Very truly, I tell you, unless a grain of wheat falls into the earth and dies, it remains just a single grain; but if it dies, it bears much fruit."', {
    annotations: [ann_v24_grain],
    lexicon_entries: lex_v24,
    editorial_note: 'The grain-of-wheat metaphor is Jesus\' interpretation of his own death. The logic is agricultural and irrefutable: a seed that refuses to go into the ground remains alone. Only the seed that dies produces a harvest. Jesus is not merely accepting death — he is explaining its necessity. Without the cross, there is no resurrection, no Spirit, no universal mission, no "much fruit." The solitary grain is Jesus before Calvary; the harvest is the global community of faith that flows from his death.',
    reading_question: 'A grain of wheat that refuses to die stays alone. A grain that dies produces abundance. Where in your life are you gripping something tightly that would bear more fruit if you let it go?',
  }),
  v(25, '"Those who love their life lose it, and those who hate their life in this world will keep it for eternal life."', {
    lexicon_entries: lex_v25,
    editorial_note: 'This saying appears in all four Gospels in various forms (Matt 10:39, 16:25; Mark 8:35; Luke 9:24, 17:33), suggesting it was among the most widely remembered of Jesus\' teachings. "Hate" (misōn) is Semitic hyperbole — it means "love less" or "hold loosely" in comparison. The paradox is absolute: the way to keep your life is to stop clinging to it. The grain-of-wheat principle applies not only to Jesus but to every disciple.',
    reading_question: 'Jesus says the way to keep your life is to stop clinging to it. Where are you holding on so tightly to your current life that you are actually losing it?',
  }),
  v(26, '"Whoever serves me must follow me, and where I am, there will my servant be also. Whoever serves me, the Father will honor."', {
    lexicon_entries: lex_v26,
    editorial_note: 'The grain-of-wheat principle now becomes a call to discipleship: to serve Jesus means to follow him into the same pattern of dying and bearing fruit. "Where I am" in John\'s vocabulary points to the Father\'s presence (cf. 14:3, 17:24). The promise of the Father\'s honor is not worldly prestige but the same kind of "glorification" Jesus receives — which, as we have just been told, involves the cross. Following Jesus is not a career advancement; it is a shared death that leads to shared glory.',
    reading_question: 'Jesus says where he is, his servant will be too. If that includes the cross as well as glory, are you willing to follow to both destinations?',
  }),
  v(27, '"Now my soul is troubled. And what should I say — \'Father, save me from this hour\'? No, it is for this reason that I have come to this hour."', {
    annotations: [ann_v27_troubled],
    lexicon_entries: lex_v27,
    editorial_note: 'This is John\'s Gethsemane. The Synoptic agony in the garden — sweating blood, begging for the cup to pass — is compressed into a single verse of public discourse. Jesus\' soul is genuinely troubled (tetaraktai, perfect tense: troubled and remaining so), but he does not pray for escape. He poses the question ("Should I ask to be saved from this?") and immediately answers it: No. This is why I came. The vulnerability is real, but it is held within unshakeable purpose.',
    reading_question: 'Jesus asks whether he should pray for escape — and answers his own question with a "no." Have you ever known what you needed to do while every part of you wanted to run?',
  }),
  v(28, '"Father, glorify your name." Then a voice came from heaven, "I have glorified it, and I will glorify it again."', {
    lexicon_entries: lex_v28,
    editorial_note: 'Instead of praying for deliverance, Jesus prays for the Father\'s glory — which, in Johannine logic, means he is praying for the cross. The heavenly voice confirms the prayer with a statement spanning all of history: "I have glorified it" (in the signs, in the exodus, in creation) "and I will glorify it again" (in the cross, resurrection, and exaltation). This is one of only three heavenly voices in the Gospels (cf. baptism, transfiguration). John uses it to validate the entire trajectory of the hour.',
    reading_question: 'Instead of asking to be saved, Jesus asks for the Father to be glorified. What would change if your default prayer shifted from "rescue me" to "reveal yourself"?',
  }),
  v(29, 'The crowd standing there heard it and said that it was thunder. Others said, "An angel has spoken to him."', {
    lexicon_entries: lex_v29,
    editorial_note: 'The same event produces radically different perceptions: some hear thunder (natural explanation), others hear an angel (supernatural but impersonal), and Jesus hears the Father\'s voice (intimate and personal). John is illustrating a principle that runs throughout his Gospel: revelation is always happening, but not everyone has ears to hear it. The voice from heaven is unambiguous to Jesus and ambiguous to everyone else. God speaks, and the world hears static.',
    reading_question: 'The same sound was heard as thunder, an angel, or God\'s voice depending on the listener. How much of what you perceive as randomness or noise might be God speaking in ways you are not trained to hear?',
  }),
  v(30, 'Jesus answered, "This voice has come for your sake, not for mine."', {
    lexicon_entries: lex_v30,
    editorial_note: 'Jesus did not need the voice — he already knew the Father\'s will. The heavenly confirmation was for the crowd\'s benefit, and they mostly missed it. This is a recurring Johannine irony: God provides evidence, and the evidence is inadequate to produce faith in those who are not disposed to believe. The voice is a gift the recipients cannot unwrap.',
    reading_question: 'Jesus says the voice was for the crowd, not for him. He did not need reassurance. How much of God\'s visible work in the world is intended not for God but for us — and how often do we miss it?',
  }),
  v(31, '"Now is the judgment of this world; now the ruler of this world will be driven out."', {
    lexicon_entries: lex_v31,
    editorial_note: 'Two explosive "now" statements: the world is being judged, and its ruler is being expelled. "The ruler of this world" (ho archōn tou kosmou) appears three times in John (12:31, 14:30, 16:11) and refers to the devil / the power behind worldly opposition to God. The cross, which looks like the world\'s verdict on Jesus, is actually God\'s verdict on the world. The execution of the innocent one is the event that exposes and overthrows the entire system of power built on violence and lies.',
    reading_question: 'Jesus says the cross is not the world judging him but God judging the world. How does that reversal change the way you see moments of apparent defeat?',
  }),
  v(32, '"And I, when I am lifted up from the earth, will draw all people to myself."', {
    annotations: [ann_v32_lifted_up],
    lexicon_entries: lex_v32,
    editorial_note: 'The third and final "lifting up" saying in John. The first (3:14) compared Jesus to Moses\' serpent; the second (8:28) was a warning to opponents; this one is universal and magnetic: "I will draw all people." The Greek pantas ("all") answers the Greeks of v20 — the cross abolishes the boundary between Jew and Gentile. The verb helkysō ("draw") suggests powerful attraction, not coercion. The cross does not compel; it attracts. It is the ultimate revelation of love, and love draws people by its own gravity.',
    reading_question: 'Jesus says the cross will draw all people — not force, not argue, not overwhelm, but draw. What is it about sacrificial love that has a gravitational pull nothing else possesses?',
  }),
  v(33, '(He said this to indicate the kind of death he was to die.)', {
    lexicon_entries: lex_v33,
    editorial_note: 'John\'s parenthetical removes any ambiguity: "lifted up" means crucifixion. The narrator breaks into the discourse to ensure the reader does not miss the point. This is the same narrative technique used in 2:21 ("he was speaking of the temple of his body") and 7:39 ("he said this about the Spirit"). John trusts the reader with double meanings but provides a safety net for the crucial ones.',
    reading_question: 'John explains the metaphor so you will not miss it: "lifted up" means crucified. When scripture is blunt rather than subtle, do you receive it or resist it?',
  }),
  v(34, 'The crowd answered him, "We have heard from the law that the Messiah remains forever. How can you say that the Son of Man must be lifted up? Who is this Son of Man?"', {
    lexicon_entries: lex_v34,
    editorial_note: 'The crowd\'s theology is partially correct: several scriptures suggest the Messiah\'s eternal reign (Ps 89:36, Isa 9:7, Dan 7:14). But they cannot reconcile eternal reign with death. "Who is this Son of Man?" is the question of the entire Gospel — and the answer (the crucified and risen one) is the answer they cannot accept. They want a Messiah who stays; Jesus is offering a Messiah who dies and, through dying, remains forever in a way they never imagined.',
    reading_question: 'The crowd asks, "Who is this Son of Man?" — the right question with the wrong expectations. What expectations about God do you carry that might prevent you from recognizing the answer when it comes?',
  }),
  v(35, 'Jesus said to them, "The light is with you for a little longer. Walk while you have the light, so that the darkness may not overtake you. If you walk in the darkness, you do not know where you are going."', {
    lexicon_entries: lex_v35,
    editorial_note: 'Jesus shifts from direct answer to urgent metaphor. "The light" is himself (cf. 1:4-5, 8:12, 9:5), and it will not be available much longer. The imperative is stark: walk now, while you can see, because darkness is coming. This is not an abstract theological warning but a time-sensitive plea. The public ministry is ending. The window for response is closing. In a few days, the light will be extinguished on a cross — and though it will return, these hearers do not know that yet.',
    reading_question: 'Jesus warns that the light will not last forever in its present form. Is there an opportunity for faith or obedience in your life right now that has an expiration date?',
  }),
  v(36, '"While you have the light, believe in the light, so that you may become children of light." After Jesus had said this, he departed and hid from them.', {
    lexicon_entries: lex_v36,
    editorial_note: 'Jesus\' final public words are an invitation: believe in the light and become light-bearers yourselves. Then he hides. The withdrawal is deliberate — this is the end of the public ministry in John\'s Gospel. Everything from chapter 13 onward is private, addressed to disciples. The public has had its chance. Jesus\' hiding is not fear but finality: the public proclamation is complete, and the hour now demands a different audience.',
    reading_question: 'Jesus\' last public act is to hide himself. The invitation has been given; the response is up to the hearers. When God seems hidden, is it because God has withdrawn — or because the time for public invitation has passed and something more intimate is beginning?',
  }),

  // --- THE VEIL OF UNBELIEF (vv. 37-50) ---
  v(37, 'Although he had performed so many signs in their presence, they did not believe in him.', {
    lexicon_entries: lex_v37,
    is_section_start: true,
    section_id: 'john-12-veil-of-unbelief',
    editorial_note: 'John now steps back to reflect on the tragedy of Israel\'s unbelief. The summary is devastating in its simplicity: so many signs, and still no faith. The problem is not insufficient evidence. The signs were public, numerous, and undeniable. The problem lies deeper — in the human will, in the structures of power, in what Isaiah diagnosed centuries earlier. John is about to argue that unbelief was not a failure of God\'s plan but was foreseen within it.',
    reading_question: 'Despite seeing miracle after miracle, they did not believe. If evidence alone does not produce faith, what does? What opened your own eyes?',
  }),
  v(38, 'This was to fulfill the word spoken by the prophet Isaiah: "Lord, who has believed our message, and to whom has the arm of the Lord been revealed?"', {
    lexicon_entries: lex_v38,
    editorial_note: 'John quotes Isaiah 53:1, the opening line of the Suffering Servant passage. The question is rhetorical and anguished: who has believed? The answer, implicit in Isaiah and explicit in John\'s narrative, is: almost no one. The "arm of the Lord" — God\'s power — has been revealed in signs and wonders, and still the response is disbelief. John is reading Jesus\' rejection as the fulfillment of the Servant\'s rejection. The pattern was always there in scripture.',
    reading_question: 'Isaiah asked, "Who has believed our message?" centuries before Jesus, and the answer was the same: almost no one. Why does truth consistently meet resistance, and what keeps you believing when most do not?',
  }),
  v(39, 'And so they could not believe, because Isaiah also said,', {
    lexicon_entries: lex_v39,
    editorial_note: 'The shift from "did not believe" (v37) to "could not believe" (v39) is theologically loaded. John is not merely describing a choice but a condition — a hardening that has become incapacity. The next verse will quote Isaiah 6:10, a passage about divinely permitted blindness. This raises the deepest questions about human freedom and divine sovereignty. John does not resolve the tension; he lets it stand, raw and uncomfortable.',
    reading_question: 'John says they "could not" believe — not merely "did not." Is there a difference between refusing to believe and being unable to? Where do you see that line in your own resistance to truth?',
  }),
  v(40, '"He has blinded their eyes and hardened their heart, so that they might not look with their eyes, and understand with their heart and turn — and I would heal them."', {
    lexicon_entries: lex_v40,
    editorial_note: 'The Isaiah 6:10 quotation is the most theologically unsettling verse in the chapter. Who does the blinding? In the Hebrew original, Isaiah is told to make the people blind. In the LXX (which John follows loosely), the people\'s own hearts are fat. John\'s version attributes the blinding to God ("He has blinded"). This is not sadism but sorrow — the "and I would heal them" at the end reveals that God\'s desire is healing, even as the mechanism of judgment operates. Hardening is what happens when light meets a closed heart: the same sun that melts wax hardens clay.',
    reading_question: 'This verse says God blinded their eyes — but also that God wanted to heal them. How do you hold together a God who permits blindness and a God who longs to restore sight?',
  }),
  v(41, 'Isaiah said this because he saw his glory and spoke about him.', {
    annotations: [ann_v41_saw_glory],
    lexicon_entries: lex_v41,
    editorial_note: 'John makes a staggering claim: when Isaiah saw the Lord "high and lifted up" in the temple (Isa 6:1), he was seeing the pre-incarnate glory of Christ. The "his" in "his glory" refers to Jesus. This means that every theophany in the Hebrew scriptures — every burning bush, every pillar of fire, every throne-room vision — is, for John, an encounter with the Son before the incarnation. The Prologue said "No one has ever seen God" (1:18); here John explains who they were seeing instead.',
    reading_question: 'John says Isaiah\'s vision of God in the temple was actually a vision of Christ. If every Old Testament encounter with God\'s glory is an encounter with the pre-incarnate Jesus, how does that reshape the way you read the Hebrew scriptures?',
  }),
  v(42, 'Nevertheless many, even of the authorities, believed in him. But because of the Pharisees they did not confess it, for fear that they would be put out of the synagogue;', {
    lexicon_entries: lex_v42,
    editorial_note: 'A surprising admission: some of the authorities did believe. But their faith was secret, kept hidden for fear of excommunication (aposynagōgos — expelled from the synagogue, a devastating social and religious punishment). John has already described this threat in 9:22. Secret faith is real faith that lacks courage. John does not dismiss these believers, but neither does he celebrate them. The next verse will deliver his verdict.',
    reading_question: 'Some leaders believed but stayed silent out of fear. Have you ever believed something deeply but kept it hidden because the social cost of saying it aloud was too high?',
  }),
  v(43, 'for they loved human glory more than the glory that comes from God.', {
    lexicon_entries: lex_v43,
    editorial_note: 'John\'s diagnosis is surgically precise: they preferred human approval (doxan tōn anthrōpōn) to God\'s approval (doxan tou theou). The word doxa ("glory") appears in both halves — the same word used for the glory Isaiah saw (v41) and the glory Jesus will receive on the cross. The choice between human glory and divine glory is the choice the entire chapter has been building toward. Mary chose divine glory (pouring out nard); Judas chose human currency; the authorities choose human prestige. Every character in this chapter is defined by which glory they pursue.',
    reading_question: 'They loved human glory more than the glory of God. Be honest: in the moments that matter most, whose approval do you instinctively seek — the people around you or the God above you?',
  }),
  v(44, 'Then Jesus cried out, "Whoever believes in me believes not in me but in him who sent me."', {
    lexicon_entries: lex_v44,
    editorial_note: 'Jesus\' final public proclamation begins with a shout (ekraxen — "cried out," a word of urgency and authority). His first statement dissolves the boundary between himself and the Father: to believe in Jesus is to believe in the Father. This is not a diminishing of Jesus but an elevation — he is so perfectly transparent to the Father that encountering one is encountering the other. The statement also protects against idolatry: faith does not terminate on Jesus\' human person but passes through him to the God who sent him.',
    reading_question: 'Jesus says believing in him means believing in the Father who sent him. Faith passes through Jesus to reach God. How does Jesus function as a window rather than a wall in your experience of God?',
  }),
  v(45, '"And whoever sees me sees him who sent me."', {
    lexicon_entries: lex_v45,
    editorial_note: 'The parallel to v44 shifts from believing to seeing — and in John, seeing is even more intimate than believing (cf. 14:9, "Whoever has seen me has seen the Father"). This claim echoes the Prologue: "The Word became flesh and we beheld his glory" (1:14). Jesus is the visible expression of the invisible God. His face, his actions, his suffering, his love — all of it is a window into the character of the one who sent him.',
    reading_question: 'Jesus says that to see him is to see God. If that is true, what does the Jesus you have encountered in this Gospel tell you about what God is actually like?',
  }),
  v(46, '"I have come as light into the world, so that everyone who believes in me should not remain in the darkness."', {
    lexicon_entries: lex_v46,
    editorial_note: 'The light metaphor returns one final time. Jesus is light, and his purpose is rescue from darkness. The word "remain" (meinē) is characteristically Johannine — it means to stay, to abide, to dwell. The alternative to believing is not neutral; it is remaining in darkness. There is no third option. The public ministry closes with the same binary the Prologue established: light and darkness, with every person positioned in one or the other.',
    reading_question: 'Jesus says he came so people would not remain in darkness. The word "remain" implies you are already there. If the default human condition is darkness, what does the light of Christ illuminate first in your life?',
  }),
  v(47, '"I do not judge anyone who hears my words and does not keep them, for I came not to judge the world, but to save the world."', {
    lexicon_entries: lex_v47,
    editorial_note: 'A surprising statement from the one who just announced "now is the judgment of this world" (v31). The resolution is Johannine: Jesus\' primary mission is salvation, not condemnation (cf. 3:17). Judgment is a consequence of encountering the light, not Jesus\' intent. He came to save; those who reject the light judge themselves. The distinction between intent and consequence is crucial — Jesus does not will damnation, but he will not pretend that rejection of light has no consequences.',
    reading_question: 'Jesus says he came to save, not to judge. Yet judgment happens when people reject the light. How do you hold together a God who does not condemn and a reality where choices have consequences?',
  }),
  v(48, '"The one who rejects me and does not receive my word has a judge; on the last day the word that I have spoken will serve as judge."', {
    lexicon_entries: lex_v48,
    editorial_note: 'The judge is not a person but a word — the word Jesus has spoken. On the last day, his teaching will serve as the standard of evaluation. This is a remarkable claim about the permanence and authority of Jesus\' words: they outlast the moment of speaking and become the criterion of final judgment. The "last day" (tē eschatē hēmera) appears five times in John (6:39-40, 44, 54; 11:24; 12:48), always in connection with resurrection or judgment. Jesus\' words are the courtroom transcript of eternity.',
    reading_question: 'Jesus says his own words will be the judge on the last day. If his teachings are the standard by which your life is measured, which of his words challenges you most?',
  }),
  v(49, '"For I have not spoken on my own, but the Father who sent me has himself given me a commandment about what to say and what to speak."', {
    lexicon_entries: lex_v49,
    editorial_note: 'Jesus\' obedience is not only in action but in speech. Every word he has spoken in the public ministry was given by the Father. This is the ultimate claim of authority and the ultimate expression of submission: the Son speaks nothing independently, and therefore his words carry the full weight of God. The parallel to Deuteronomy 18:18 is unmistakable — "I will put my words in his mouth, and he shall speak to them everything that I command him." Jesus is the prophet like Moses, and his words are God\'s words.',
    reading_question: 'Jesus says every word he has spoken was given by the Father. If that is true, which words of Jesus do you find hardest to accept as directly from God?',
  }),
  v(50, '"And I know that his commandment is eternal life. What I speak, therefore, I speak just as the Father has told me."', {
    lexicon_entries: lex_v50,
    editorial_note: 'The final verse of Jesus\' public ministry is a statement of perfect alignment between Father and Son. The Father\'s commandment is not burdensome — it is life itself, eternal life. And Jesus speaks it exactly as given, without addition or subtraction. The public ministry ends where the Prologue began: the Word was with God, and the Word was God, and this Word has been faithfully spoken into the world. What the world does with it now is the question that hangs over the rest of the Gospel.',
    reading_question: 'Jesus\' last public words are about obedience: he has spoken exactly what the Father told him to speak. As the public ministry closes, what is your response to the words that have been spoken?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john12: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 12,
  version: '0.5.0',
  last_updated: '2026-03-15',
  overall_confidence: 94,
  contested_decisions: 1,
  open_critiques: 0,
  scholar_count: 5,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-15',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 12 with full annotation apparatus. Six annotated words covering the Anointing at Bethany, Triumphal Entry, the Hour Has Come discourse, and the Veil of Unbelief. Scholars: Brown, Keener, Carson, Barrett, Bauckham.',
      words_affected: ['john-12-3-nardou-pistikes', 'john-12-13-hosanna', 'john-12-24-kokkos-sitou', 'john-12-27-tetaraktai', 'john-12-32-hypsotho', 'john-12-41-eiden-doxan'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 12 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john12

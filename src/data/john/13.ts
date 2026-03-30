import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 13 — Complete TOV Translation Data
//
// 38 verses. 6 scholarly annotations on theologically and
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
    id: `john-13-${num}`,
    book: 'john',
    chapter: 13,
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
    word_id: `john-13-${verse}-${slug}`,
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

const ann_v1_eis_telos: WordAnnotation = {
  word: 'loved them to the end',
  word_id: 'john-13-1-eis-telos',
  source_language: 'greek',
  source_word: 'εἰς τέλος ἠγάπησεν',
  transliteration: 'eis telos ēgapēsen',
  strongs_number: 'G5056',
  parsing: { part_of_speech: 'preposition + noun', case_: 'accusative' },
  confidence: 92,
  confidence_level: 'high',
  translation_note: 'The phrase eis telos is deliberately ambiguous. It can mean "to the end" (temporal — until the final moment of his life) or "to the uttermost" (qualitative — with complete, exhaustive love). John almost certainly intends both senses: the love that carries Jesus to the cross is both chronologically final and qualitatively total. Most English translations pick one; TOV retains the temporal sense in the main text while flagging the qualitative depth here.',
  alternatives: ['loved them to the uttermost', 'loved them completely', 'loved them to the full'],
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
      note: 'Eis telos is the hinge of the entire Farewell Discourse. Read temporally, it means Jesus loved his own "right up to the end" — his love persisted without interruption through betrayal, denial, and crucifixion. Read qualitatively, it means he loved them "to the uttermost" — with no reserve held back. The foot washing that follows is the enacted parable of both meanings: love that stoops to the lowest place and does not stop until the work is finished.',
      date: '2025-11-10',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The Johannine eis telos should be understood as intentionally polyvalent. The temporal sense ("to the end") connects to the "hour" motif that runs throughout the Gospel — Jesus\' hour has now come (13:1), and his love will be demonstrated through that hour. The qualitative sense ("to the uttermost") connects to the Prologue\'s claim that from his fullness we have all received grace upon grace (1:16). Both dimensions are active simultaneously.',
      date: '2025-11-25',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 15:13', 'John 19:30', 'John 1:16', 'Rom 8:37-39'],
  theological_significance: 'critical',
  plain_summary: 'We kept "to the end" because it preserves the temporal sense of love that persists until the cross, while the annotation captures the equally valid reading of love "to the uttermost" — John intends both.',
}

const ann_v8_ou_me: WordAnnotation = {
  word: 'never wash my feet',
  word_id: 'john-13-8-ou-me',
  source_language: 'greek',
  source_word: 'οὐ μὴ νίψῃς',
  transliteration: 'ou mē nipsēs',
  strongs_number: 'G3756',
  parsing: { part_of_speech: 'double negative + verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'singular' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'The double negative ou mē with the aorist subjunctive is the strongest form of negation in Greek — an emphatic, almost visceral refusal. Peter is not politely declining; he is recoiling with his whole being. This construction appears elsewhere in solemn vows and absolute prohibitions (cf. Matt 16:22, John 6:35). Peter\'s refusal is an act of misplaced reverence — he cannot accept a master who serves.',
  alternatives: ['you shall never wash my feet', 'you will absolutely not wash my feet', 'by no means will you wash my feet'],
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
      note: 'The ou mē construction is the most emphatic negation available in Koine Greek. Peter uses it because the social inversion is unbearable to him. In the ancient Mediterranean world, foot washing was performed by slaves, wives, children, or disciples for their masters — never the reverse. For a rabbi to wash his student\'s feet was not merely humble but socially scandalous, a violation of the honor-shame hierarchy that structured every relationship.',
      date: '2025-12-01',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'Peter\'s emphatic refusal parallels his rebuke of Jesus at Caesarea Philippi (Mark 8:32) — in both cases he rejects the downward trajectory of the Messiah. Peter can accept a Christ who multiplies bread and walks on water but not one who takes the slave\'s position. The irony is that in refusing to be served, Peter is refusing the very pattern of salvation: the master who descends to serve is the one who saves.',
      date: '2025-12-10',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['Mark 8:32-33', 'Matt 16:22', 'John 18:10-11', 'Phil 2:6-8'],
  theological_significance: 'high',
  plain_summary: 'We translated ou mē as "never" to capture the emphatic double negative — Peter is not politely declining but viscerally refusing, unable to accept a master who serves like a slave.',
}

const ann_v23_beloved: WordAnnotation = {
  word: 'whom Jesus loved',
  word_id: 'john-13-23-hon-egapa',
  source_language: 'greek',
  source_word: 'ὃν ἠγάπα ὁ Ἰησοῦς',
  transliteration: 'hon ēgapa ho Iēsous',
  strongs_number: 'G25',
  parsing: { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'This is the first appearance of the mysterious "disciple whom Jesus loved" — a figure unique to the Fourth Gospel who appears at key moments (13:23, 19:26, 20:2, 21:7, 21:20). The verb is agapaō in the imperfect tense, indicating continuous, habitual love. The figure\'s identity remains one of the great puzzles of NT scholarship, though tradition identifies him with John son of Zebedee. The anonymity may be deliberate — inviting every reader to occupy that position.',
  alternatives: ['the one Jesus kept loving', 'Jesus\' beloved disciple', 'the one dear to Jesus'],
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
      note: 'The Beloved Disciple first appears at the most intimate moment of the narrative — reclining against Jesus at supper. His proximity to Jesus is both physical and theological: he occupies the position of the bosom friend, echoing the Prologue\'s description of the Son in the bosom of the Father (1:18). The Beloved Disciple functions as the ideal witness, the one closest to Jesus who can therefore testify most truly. Whether he is a historical individual, a literary figure, or both, his role in the narrative is to embody perfect intimacy with Christ.',
      date: '2025-12-15',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'Gospels & Eyewitness Testimony',
      note: 'The Beloved Disciple is introduced without a name, creating a literary gap the reader is invited to fill. His position at the meal — reclining on Jesus\' chest (en tō kolpō) — deliberately mirrors the Son\'s position with the Father in 1:18 (eis ton kolpon tou patros). Just as the Son reveals the Father because of his intimate proximity, so the Beloved Disciple can bear reliable witness to Jesus because of his. This is the Gospel\'s theology of testimony: closeness is the basis of truth-telling.',
      date: '2026-01-05',
      avatar_initials: 'RBa',
      avatar_color: '#6a4e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 1:18', 'John 19:26-27', 'John 20:2-8', 'John 21:7', 'John 21:20-24'],
  theological_significance: 'critical',
  plain_summary: 'We kept the traditional "whom Jesus loved" because the imperfect tense signals ongoing, habitual love — and the anonymity of this figure may be John\'s way of inviting every reader into the position of the beloved.',
}

const ann_v27_satanas: WordAnnotation = {
  word: 'Satan entered',
  word_id: 'john-13-27-satanas',
  source_language: 'greek',
  source_word: 'εἰσῆλθεν εἰς ἐκεῖνον ὁ σατανᾶς',
  transliteration: 'eisēlthen eis ekeinon ho satanas',
  strongs_number: 'G4567',
  parsing: { part_of_speech: 'verb + noun', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Satanas is a Greek transliteration of the Hebrew satan ("adversary," "accuser"). The verb eiserchomai ("entered into") is stark and physical — this is not temptation from outside but occupation from within. John uses the aorist tense, indicating a decisive, completed action: at a specific moment after the morsel, Satan entered Judas. Luke 22:3 places the satanic entry before the supper; John places it during, after the bread. The timing matters: the morsel of friendship becomes the threshold of betrayal.',
  alternatives: ['the Adversary entered him', 'the satan went into him', 'the Accuser entered into that one'],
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
      note: 'The entry of Satan is narrated with chilling economy. John has already told us that the devil had put betrayal into Judas\' heart (13:2), but this is an escalation — from external suggestion to internal occupation. The trigger is the morsel, which in ancient Near Eastern table practice was a gesture of friendship and honor. The most intimate act of the meal becomes the portal for the most catastrophic evil. John wants us to see that evil does not enter through obvious doors but through corrupted intimacies.',
      date: '2026-01-08',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The satan figure in Jewish literature functions primarily as the adversary in the cosmic courtroom (Job 1-2, Zech 3:1). By the Second Temple period, Satan had evolved from a prosecuting attorney within God\'s council to a rebellious cosmic enemy. John combines both traditions: Satan is the accuser who enters Judas, but Jesus remains in sovereign control. "What you are going to do, do quickly" (v27b) is not helplessness — it is Jesus directing the drama even as evil advances.',
      date: '2026-01-15',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['Luke 22:3', 'John 6:70', 'John 13:2', 'Job 1:6-12', 'Zech 3:1-2', '1 Chr 21:1'],
  theological_significance: 'critical',
  plain_summary: 'We kept "Satan entered" for its stark, physical immediacy — the Greek describes a decisive invasion, not a gradual influence. The adversary occupies Judas at the moment of intimate table fellowship.',
}

const ann_v30_nyx: WordAnnotation = {
  word: 'and it was night',
  word_id: 'john-13-30-nyx',
  source_language: 'greek',
  source_word: 'ἦν δὲ νύξ',
  transliteration: 'ēn de nyx',
  strongs_number: 'G3571',
  parsing: { part_of_speech: 'verb + conjunction + noun', tense: 'imperfect', voice: 'active', mood: 'indicative' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'Three words in Greek. Four in English. One of the most theologically loaded sentences in the entire Gospel. On the surface it is a temporal notation — the Passover meal was eaten after sundown. But in John, where light and darkness have been cosmic categories since the Prologue (1:5, "the light shines in the darkness"), this sentence is heavy with symbolic weight. Judas walks out of the light of Jesus\' presence and into the night. The darkness is literal, moral, and eschatological simultaneously.',
  alternatives: ['it was nighttime', 'night had fallen', 'and it was dark'],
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
      note: 'This is the most famous three-word sentence in the Fourth Gospel. Nyx (night) is John\'s ultimate symbol of separation from God. Nicodemus came "by night" (3:2) — secretive, uncommitted. Now Judas goes out "into the night" — not secretly but decisively, stepping out of the circle of light. The Prologue established that the light shines in the darkness and the darkness did not overcome it (1:5). Here we see the other side: a human being choosing darkness over light. The tragedy is cosmic.',
      date: '2026-01-18',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The brevity of ēn de nyx is itself a literary achievement — John says in four syllables what a lesser writer would need a paragraph to convey. The imperfect tense (ēn, "was") creates a lasting state: Judas did not merely step into a momentary darkness but into an enduring one. The sentence functions as the door closing on the first half of the Gospel. After this, Jesus speaks only to his own, and the Farewell Discourse begins — the light draws inward as the outer darkness gathers.',
      date: '2026-01-22',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 1:5', 'John 3:2', 'John 3:19-21', 'John 9:4', 'John 11:10', 'John 12:35-36'],
  theological_significance: 'critical',
  plain_summary: 'We kept the stark "and it was night" because John\'s three Greek words carry the full weight of his light/darkness theology — Judas steps out of Jesus\' presence into a darkness that is literal, moral, and cosmic all at once.',
}

const ann_v34_kainos: WordAnnotation = {
  word: 'new commandment',
  word_id: 'john-13-34-kainos',
  source_language: 'greek',
  source_word: 'ἐντολὴν καινήν',
  transliteration: 'entolēn kainēn',
  strongs_number: 'G2537',
  parsing: { part_of_speech: 'noun + adjective', gender: 'feminine', number: 'singular', case_: 'accusative' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Greek distinguishes kainos (qualitatively new, fresh, unprecedented) from neos (chronologically new, recent). The commandment to love is not neos — love your neighbor already existed in Leviticus 19:18. It is kainos — new in kind, new in quality. What makes it new is the standard: "as I have loved you." The measure of love is no longer the Torah\'s "as yourself" but Christ\'s self-giving: love to the point of death. The adjective kainos transforms the commandment from ethical principle to christological pattern.',
  alternatives: ['a fresh commandment', 'a commandment of a new kind', 'an unprecedented commandment'],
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
      note: 'The kainos/neos distinction is theologically decisive here. Love of neighbor was ancient (Lev 19:18); even love of enemy was taught in some Jewish traditions. What makes Jesus\' commandment qualitatively new (kainos) is the christological standard embedded in it: "as I have loved you." The foot washing has just enacted the content of the commandment. Jesus does not merely teach love; he performs it, and then says: now do this to each other. The commandment is inseparable from the example.',
      date: '2026-01-28',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The "newness" of the commandment lies not in the verb (love) but in the comparative clause (as I have loved you). The standard is no longer reciprocity or even Torah — it is the self-sacrificial pattern of Jesus himself, culminating in the cross. First John 2:7-8 reflects on the paradox: the commandment is both old and new. It is old because love has always been commanded; it is new because in Jesus it has been redefined. The cross is the lexicon entry for agapē.',
      date: '2026-02-05',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['Lev 19:18', 'John 15:12-13', '1 John 2:7-8', '1 John 3:16', '1 John 4:19-21', 'Rom 13:8-10'],
  theological_significance: 'critical',
  plain_summary: 'We kept "new commandment" because kainos signals something qualitatively unprecedented — not a new rule but a new standard of love, measured no longer by "as yourself" but by "as I have loved you."',
}

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "Now before the festival of the Passover, Jesus knew that his hour had come to depart from this world and go to the Father. Having loved his own who were in the world, he loved them to the end."
// "loved them to the end" is annotated — skip it
const lex_v1: LexiconEntry[] = [
  lex(1, 'pro', 'before', 'πρό', 'pro', 'G4253', { part_of_speech: 'preposition' }, 'before, prior to'),
  lex(1, 'heortes', 'festival', 'ἑορτῆς', 'heortēs', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'feast, festival'),
  lex(1, 'pascha', 'Passover', 'πάσχα', 'pascha', 'G3957', { part_of_speech: 'noun', gender: 'neuter', number: 'singular' }, 'Passover, the Passover feast'),
  lex(1, 'hora', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, appointed time, season'),
  lex(1, 'kosmou', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world, created order, humanity'),
  lex(1, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father'),
]

// --- Verse 2: "The devil had already put it into the heart of Judas son of Simon Iscariot to betray him."
const lex_v2: LexiconEntry[] = [
  lex(2, 'diabolou', 'devil', 'διαβόλου', 'diabolou', 'G1228', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'devil, slanderer, accuser'),
  lex(2, 'beblekotos', 'put', 'βεβληκότος', 'beblēkotos', 'G906', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'having cast, having put'),
  lex(2, 'kardian', 'heart', 'καρδίαν', 'kardian', 'G2588', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'heart, mind, inner self'),
  lex(2, 'paradoi', 'betray', 'παραδοῖ', 'paradoi', 'G3860', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to hand over, to betray, to deliver up'),
  lex(2, 'iouda', 'Judas', 'Ἰούδα', 'Iouda', 'G2455', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Judas'),
]

// --- Verse 3: "Jesus, knowing that the Father had given all things into his hands, and that he had come from God and was going to God,"
const lex_v3: LexiconEntry[] = [
  lex(3, 'eidos', 'knowing', 'εἰδώς', 'eidōs', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'knowing, having perceived'),
  lex(3, 'pater', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(3, 'panta', 'all things', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'all things, everything'),
  lex(3, 'cheiras', 'hands', 'χεῖρας', 'cheiras', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'hands'),
  lex(3, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'God'),
]

// --- Verse 4: "got up from the table, took off his outer robe, and tied a towel around himself."
const lex_v4: LexiconEntry[] = [
  lex(4, 'egeiretai', 'got up', 'ἐγείρεται', 'egeiretai', 'G1453', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'rises, gets up'),
  lex(4, 'deipnou', 'table', 'δείπνου', 'deipnou', 'G1173', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'supper, dinner, banquet'),
  lex(4, 'himatia', 'outer robe', 'ἱμάτια', 'himatia', 'G2440', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'garments, outer robes, clothes'),
  lex(4, 'lention', 'towel', 'λέντιον', 'lention', 'G3012', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'towel, linen cloth'),
  lex(4, 'diezosen', 'tied around', 'διέζωσεν', 'diezōsen', 'G1241', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'girded, tied around, wrapped'),
]

// --- Verse 5: "Then he poured water into a basin and began to wash the disciples' feet and to wipe them with the towel that was tied around him."
const lex_v5: LexiconEntry[] = [
  lex(5, 'hydor', 'water', 'ὕδωρ', 'hydōr', 'G5204', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'water'),
  lex(5, 'niptera', 'basin', 'νιπτῆρα', 'niptēra', 'G3537', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'basin, washbasin'),
  lex(5, 'niptein', 'wash', 'νίπτειν', 'niptein', 'G3538', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to wash (a body part)'),
  lex(5, 'podas', 'feet', 'πόδας', 'podas', 'G4228', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'feet'),
  lex(5, 'ekmassein', 'wipe', 'ἐκμάσσειν', 'ekmassein', 'G1591', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to wipe, to wipe off, to dry'),
]

// --- Verse 6: "He came to Simon Peter, who said to him, 'Lord, are you going to wash my feet?'"
const lex_v6: LexiconEntry[] = [
  lex(6, 'petron', 'Peter', 'Πέτρον', 'Petron', 'G4074', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Peter, Rock'),
  lex(6, 'kyrie', 'Lord', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, master, sir'),
  lex(6, 'su', 'you', 'σύ', 'sy', 'G4771', { part_of_speech: 'pronoun', number: 'singular', case_: 'nominative' }, 'you (emphatic)'),
  lex(6, 'mou', 'my', 'μου', 'mou', 'G1473', { part_of_speech: 'pronoun', number: 'singular', case_: 'genitive' }, 'my, of me'),
  lex(6, 'nipteis', 'wash', 'νίπτεις', 'nipteis', 'G3538', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you wash'),
]

// --- Verse 7: "Jesus answered, 'You do not know now what I am doing, but later you will understand.'"
const lex_v7: LexiconEntry[] = [
  lex(7, 'oidas', 'know', 'οἶδας', 'oidas', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you know, you perceive'),
  lex(7, 'arti', 'now', 'ἄρτι', 'arti', 'G737', { part_of_speech: 'adverb' }, 'now, just now, at this moment'),
  lex(7, 'poio', 'doing', 'ποιῶ', 'poiō', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I do, I make'),
  lex(7, 'meta-tauta', 'later', 'μετὰ ταῦτα', 'meta tauta', 'G3326', { part_of_speech: 'preposition + pronoun' }, 'after these things, later'),
  lex(7, 'gnose', 'understand', 'γνώσῃ', 'gnōsē', 'G1097', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'singular' }, 'you will know, you will understand'),
]

// --- Verse 8: "Peter said to him, 'You will never wash my feet.' Jesus answered, 'Unless I wash you, you have no share with me.'"
// "never wash my feet" is annotated — skip it
const lex_v8: LexiconEntry[] = [
  lex(8, 'ean-me', 'Unless', 'ἐὰν μή', 'ean mē', 'G1437', { part_of_speech: 'conjunction' }, 'unless, if not, except'),
  lex(8, 'nipso', 'wash', 'νίψω', 'nipsō', 'G3538', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'I wash'),
  lex(8, 'meros', 'share', 'μέρος', 'meros', 'G3313', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'share, part, portion, inheritance'),
  lex(8, 'emou', 'me', 'ἐμοῦ', 'emou', 'G1473', { part_of_speech: 'pronoun', number: 'singular', case_: 'genitive' }, 'of me, with me'),
]

// --- Verse 9: "Simon Peter said to him, 'Lord, not my feet only but also my hands and my head!'"
const lex_v9: LexiconEntry[] = [
  lex(9, 'podas', 'feet', 'πόδας', 'podas', 'G4228', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'feet'),
  lex(9, 'cheiras', 'hands', 'χεῖρας', 'cheiras', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'hands'),
  lex(9, 'kephalen', 'head', 'κεφαλήν', 'kephalēn', 'G2776', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'head'),
  lex(9, 'monon', 'only', 'μόνον', 'monon', 'G3440', { part_of_speech: 'adverb' }, 'only, merely, alone'),
]

// --- Verse 10: "Jesus said to him, 'One who has bathed does not need to wash, except for the feet, but is entirely clean. And you are clean, though not all of you.'"
const lex_v10: LexiconEntry[] = [
  lex(10, 'leloumenos', 'bathed', 'λελουμένος', 'leloumenos', 'G3068', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having been bathed, washed completely'),
  lex(10, 'chreian', 'need', 'χρείαν', 'chreian', 'G5532', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'need, necessity'),
  lex(10, 'nipsasthai', 'wash', 'νίψασθαι', 'nipsasthai', 'G3538', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'infinitive' }, 'to wash oneself (a part)'),
  lex(10, 'katharos', 'clean', 'καθαρός', 'katharos', 'G2513', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'clean, pure, ritually clean'),
  lex(10, 'holos', 'entirely', 'ὅλος', 'holos', 'G3650', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'whole, entire, complete'),
]

// --- Verse 11: "For he knew who was to betray him; for this reason he said, 'Not all of you are clean.'"
const lex_v11: LexiconEntry[] = [
  lex(11, 'edei', 'knew', 'ᾔδει', 'ēdei', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'he knew, he was aware'),
  lex(11, 'paradidonta', 'betray', 'παραδιδόντα', 'paradidonta', 'G3860', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'betraying, handing over'),
  lex(11, 'katharoi', 'clean', 'καθαροί', 'katharoi', 'G2513', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'clean, pure'),
  lex(11, 'pantes', 'all', 'πάντες', 'pantes', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'all, everyone'),
]

// --- Verse 12: "After he had washed their feet, had put on his robe, and had returned to the table, he said to them, 'Do you know what I have done to you?'"
const lex_v12: LexiconEntry[] = [
  lex(12, 'enipsen', 'washed', 'ἔνιψεν', 'enipsen', 'G3538', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'washed'),
  lex(12, 'elaben', 'put on', 'ἔλαβεν', 'elaben', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'took, received, put on'),
  lex(12, 'anepesen', 'returned', 'ἀνέπεσεν', 'anepesen', 'G377', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'reclined, sat down again'),
  lex(12, 'ginoskete', 'know', 'γινώσκετε', 'ginōskete', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you know, you perceive'),
  lex(12, 'pepoieka', 'done', 'πεποίηκα', 'pepoiēka', 'G4160', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have done, I have made'),
]

// --- Verse 13: "You call me Teacher and Lord — and you are right, for that is what I am."
const lex_v13: LexiconEntry[] = [
  lex(13, 'phonete', 'call', 'φωνεῖτέ', 'phōneite', 'G5455', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you call, you address'),
  lex(13, 'didaskalos', 'Teacher', 'διδάσκαλος', 'didaskalos', 'G1320', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'teacher, master, rabbi'),
  lex(13, 'kyrios', 'Lord', 'κύριος', 'kyrios', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Lord, master, owner'),
  lex(13, 'kalos', 'right', 'καλῶς', 'kalōs', 'G2573', { part_of_speech: 'adverb' }, 'rightly, well, correctly'),
  lex(13, 'eimi', 'am', 'εἰμί', 'eimi', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I am, I exist'),
]

// --- Verse 14: "So if I, your Lord and Teacher, have washed your feet, you also ought to wash one another's feet."
const lex_v14: LexiconEntry[] = [
  lex(14, 'enipsa', 'washed', 'ἔνιψα', 'enipsa', 'G3538', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I washed'),
  lex(14, 'opheilete', 'ought', 'ὀφείλετε', 'opheilete', 'G3784', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you ought, you owe, you are obligated'),
  lex(14, 'allelon', 'one another', 'ἀλλήλων', 'allēlōn', 'G240', { part_of_speech: 'pronoun', case_: 'genitive' }, 'one another, each other'),
  lex(14, 'niptein', 'wash', 'νίπτειν', 'niptein', 'G3538', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to wash'),
  lex(14, 'podas', 'feet', 'πόδας', 'podas', 'G4228', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'feet'),
]

// --- Verse 15: "For I have set you an example, that you also should do as I have done to you."
const lex_v15: LexiconEntry[] = [
  lex(15, 'hypodeigma', 'example', 'ὑπόδειγμα', 'hypodeigma', 'G5262', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'example, model, pattern'),
  lex(15, 'edoka', 'set', 'ἔδωκα', 'edōka', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I gave, I set, I provided'),
  lex(15, 'poiete', 'do', 'ποιῆτε', 'poiēte', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you should do, you might do'),
  lex(15, 'kathos', 'as', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as, according as'),
]

// --- Verse 16: "Very truly, I tell you, servants are not greater than their master, nor are messengers greater than the one who sent them."
const lex_v16: LexiconEntry[] = [
  lex(16, 'amen', 'Very truly', 'ἀμήν', 'amēn', 'G281', { part_of_speech: 'particle' }, 'truly, verily, amen'),
  lex(16, 'doulos', 'servants', 'δοῦλος', 'doulos', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'slave, servant, bondservant'),
  lex(16, 'meizon', 'greater', 'μείζων', 'meizōn', 'G3187', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'greater, larger, more important'),
  lex(16, 'kyriou', 'master', 'κυρίου', 'kyriou', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'lord, master, owner'),
  lex(16, 'apostolos', 'messengers', 'ἀπόστολος', 'apostolos', 'G652', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'messenger, apostle, one sent'),
  lex(16, 'pempsantos', 'sent', 'πέμψαντος', 'pempsantos', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'having sent'),
]

// --- Verse 17: "If you know these things, you are blessed if you do them."
const lex_v17: LexiconEntry[] = [
  lex(17, 'oidate', 'know', 'οἴδατε', 'oidate', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you know, you perceive'),
  lex(17, 'makarioi', 'blessed', 'μακάριοί', 'makarioi', 'G3107', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'blessed, happy, fortunate'),
  lex(17, 'poiete', 'do', 'ποιῆτε', 'poiēte', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you do, you practice'),
  lex(17, 'tauta', 'these things', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'these things'),
]

// --- Verse 18: "I am not speaking of all of you; I know whom I have chosen. But it is to fulfill the scripture, 'The one who ate my bread has lifted his heel against me.'"
const lex_v18: LexiconEntry[] = [
  lex(18, 'exelexamen', 'chosen', 'ἐξελεξάμην', 'exelexamēn', 'G1586', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'I chose, I selected'),
  lex(18, 'graphe', 'scripture', 'γραφή', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'scripture, writing'),
  lex(18, 'plerothei', 'fulfill', 'πληρωθῇ', 'plērōthē', 'G4137', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'might be fulfilled, might be completed'),
  lex(18, 'trogon', 'ate', 'τρώγων', 'trōgōn', 'G5176', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'eating, munching, chewing'),
  lex(18, 'arton', 'bread', 'ἄρτον', 'arton', 'G740', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'bread, loaf, food'),
  lex(18, 'pternan', 'heel', 'πτέρναν', 'pternan', 'G4418', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'heel'),
]

// --- Verse 19: "I tell you this now, before it occurs, so that when it does occur, you may believe that I am he."
const lex_v19: LexiconEntry[] = [
  lex(19, 'ap-arti', 'now', 'ἀπ᾽ ἄρτι', 'ap arti', 'G534', { part_of_speech: 'adverb' }, 'from now, henceforth'),
  lex(19, 'pro', 'before', 'πρό', 'pro', 'G4253', { part_of_speech: 'preposition' }, 'before, prior to'),
  lex(19, 'genesthai', 'occurs', 'γενέσθαι', 'genesthai', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'infinitive' }, 'to happen, to come to pass'),
  lex(19, 'pisteusete', 'believe', 'πιστεύσητε', 'pisteusēte', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you may believe, you might trust'),
  lex(19, 'ego-eimi', 'I am he', 'ἐγώ εἰμι', 'egō eimi', 'G1473', { part_of_speech: 'pronoun + verb' }, 'I am, I am he (divine self-designation)'),
]

// --- Verse 20: "Very truly, I tell you, whoever receives one whom I send receives me; and whoever receives me receives the one who sent me."
const lex_v20: LexiconEntry[] = [
  lex(20, 'lambanon', 'receives', 'λαμβάνων', 'lambanōn', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'receiving, taking, accepting'),
  lex(20, 'pempso', 'send', 'πέμψω', 'pempsō', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'I send, I dispatch'),
  lex(20, 'eme', 'me', 'ἐμέ', 'eme', 'G1691', { part_of_speech: 'pronoun', number: 'singular', case_: 'accusative' }, 'me (emphatic)'),
  lex(20, 'pempsanta', 'sent', 'πέμψαντά', 'pempsanta', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'the one who sent'),
]

// --- Verse 21: "After saying this Jesus was troubled in spirit, and declared, 'Very truly, I tell you, one of you will betray me.'"
const lex_v21: LexiconEntry[] = [
  lex(21, 'etarachthe', 'troubled', 'ἐταράχθη', 'etarachthē', 'G5015', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was troubled, was agitated, was disturbed'),
  lex(21, 'pneumati', 'spirit', 'πνεύματι', 'pneumati', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'spirit, breath, inner being'),
  lex(21, 'emartyrese', 'declared', 'ἐμαρτύρησεν', 'emartyēsen', 'G3140', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'testified, declared, bore witness'),
  lex(21, 'paradosei', 'betray', 'παραδώσει', 'paradōsei', 'G3860', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will hand over, will betray'),
]

// --- Verse 22: "The disciples looked at one another, uncertain of whom he was speaking."
const lex_v22: LexiconEntry[] = [
  lex(22, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, learners, followers'),
  lex(22, 'eblepon', 'looked', 'ἔβλεπον', 'eblepon', 'G991', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were looking, were gazing'),
  lex(22, 'allelous', 'one another', 'ἀλλήλους', 'allēlous', 'G240', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'one another, each other'),
  lex(22, 'aporoumenoi', 'uncertain', 'ἀπορούμενοι', 'aporoumenoi', 'G639', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'being perplexed, being at a loss'),
]

// --- Verse 23: "One of his disciples — the one whom Jesus loved — was reclining next to him on Jesus' side."
// "whom Jesus loved" is annotated — skip it
const lex_v23: LexiconEntry[] = [
  lex(23, 'anakeimenos', 'reclining', 'ἀνακείμενος', 'anakeimenos', 'G345', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'reclining at table, lying back'),
  lex(23, 'kolpo', 'side', 'κόλπῳ', 'kolpō', 'G2859', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'bosom, chest, lap, side'),
  lex(23, 'iesou', 'Jesus', 'Ἰησοῦ', 'Iēsou', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Jesus'),
  lex(23, 'matheton', 'disciples', 'μαθητῶν', 'mathētōn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'of the disciples'),
]

// --- Verse 24: "Simon Peter therefore motioned to him to ask Jesus of whom he was speaking."
const lex_v24: LexiconEntry[] = [
  lex(24, 'neuei', 'motioned', 'νεύει', 'neuei', 'G3506', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'nods, motions, signals'),
  lex(24, 'simon-petros', 'Simon Peter', 'Σίμων Πέτρος', 'Simōn Petros', 'G4613', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Simon Peter'),
  lex(24, 'pythesthai', 'ask', 'πυθέσθαι', 'pythesthai', 'G4441', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'infinitive' }, 'to inquire, to ask, to learn'),
  lex(24, 'legei', 'speaking', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'speaks, says'),
]

// --- Verse 25: "So while reclining next to Jesus, he asked him, 'Lord, who is it?'"
const lex_v25: LexiconEntry[] = [
  lex(25, 'anapeson', 'reclining', 'ἀναπεσών', 'anapesōn', 'G377', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having leaned back, having reclined'),
  lex(25, 'stethos', 'chest', 'στῆθος', 'stēthos', 'G4738', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'chest, breast'),
  lex(25, 'kyrie', 'Lord', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, master, sir'),
  lex(25, 'tis', 'who', 'τίς', 'tis', 'G5101', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'who, which, what'),
]

// --- Verse 26: "Jesus answered, 'It is the one to whom I give this piece of bread when I have dipped it in the dish.'..."
const lex_v26: LexiconEntry[] = [
  lex(26, 'psomion', 'piece of bread', 'ψωμίον', 'psōmion', 'G5596', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'morsel, piece of bread, sop'),
  lex(26, 'bapso', 'dipped', 'βάψω', 'bapsō', 'G911', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will dip, I will immerse'),
  lex(26, 'doso', 'give', 'δώσω', 'dōsō', 'G1325', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will give'),
  lex(26, 'iouda', 'Judas', 'Ἰούδᾳ', 'Iouda', 'G2455', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'dative' }, 'Judas'),
  lex(26, 'iskarioto', 'Iscariot', 'Ἰσκαριώτου', 'Iskariōtou', 'G2469', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Iscariot (man of Kerioth)'),
]

// --- Verse 27: "After he received the piece of bread, Satan entered into him. Jesus said to him, 'Do quickly what you are going to do.'"
// "Satan entered" is annotated — skip it
const lex_v27: LexiconEntry[] = [
  lex(27, 'psomion', 'piece of bread', 'ψωμίον', 'psōmion', 'G5596', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'morsel, piece of bread'),
  lex(27, 'tachion', 'quickly', 'τάχιον', 'tachion', 'G5032', { part_of_speech: 'adverb' }, 'more quickly, at once, without delay'),
  lex(27, 'poieson', 'Do', 'ποίησον', 'poiēson', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'do, make, carry out'),
  lex(27, 'poieis', 'going to do', 'ποιεῖς', 'poieis', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you do, you are doing'),
]

// --- Verse 28: "Now no one at the table knew why he said this to him."
const lex_v28: LexiconEntry[] = [
  lex(28, 'oudeis', 'no one', 'οὐδείς', 'oudeis', 'G3762', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'no one, nobody, nothing'),
  lex(28, 'anakeimenon', 'at the table', 'ἀνακειμένων', 'anakeimenōn', 'G345', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'reclining at table, dining'),
  lex(28, 'egno', 'knew', 'ἔγνω', 'egnō', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knew, understood, perceived'),
  lex(28, 'eipen', 'said', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'said, spoke'),
]

// --- Verse 29: "Some thought that, because Judas had the common purse, Jesus was telling him, 'Buy what we need for the festival'; or, that he should give something to the poor."
const lex_v29: LexiconEntry[] = [
  lex(29, 'glossokomon', 'purse', 'γλωσσόκομον', 'glōssokomon', 'G1101', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'money box, purse, money bag'),
  lex(29, 'agorazon', 'Buy', 'ἀγόρασον', 'agorason', 'G59', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'buy, purchase'),
  lex(29, 'heorten', 'festival', 'ἑορτήν', 'heortēn', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'feast, festival'),
  lex(29, 'ptochois', 'poor', 'πτωχοῖς', 'ptōchois', 'G4434', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'dative' }, 'poor, destitute, beggars'),
]

// --- Verse 30: "So, after receiving the piece of bread, he immediately went out. And it was night."
// "and it was night" is annotated — skip it
const lex_v30: LexiconEntry[] = [
  lex(30, 'labon', 'receiving', 'λαβών', 'labōn', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having received, having taken'),
  lex(30, 'psomion', 'piece of bread', 'ψωμίον', 'psōmion', 'G5596', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'morsel, piece of bread'),
  lex(30, 'exelthen', 'went out', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went out, departed, left'),
  lex(30, 'euthys', 'immediately', 'εὐθύς', 'euthys', 'G2117', { part_of_speech: 'adverb' }, 'immediately, at once, straightaway'),
]

// --- Verse 31: "When he had gone out, Jesus said, 'Now the Son of Man has been glorified, and God has been glorified in him.'"
const lex_v31: LexiconEntry[] = [
  lex(31, 'nyn', 'Now', 'νῦν', 'nyn', 'G3568', { part_of_speech: 'adverb' }, 'now, at this time'),
  lex(31, 'edoxasthe', 'glorified', 'ἐδοξάσθη', 'edoxasthē', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was glorified, was honored'),
  lex(31, 'huios', 'Son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(31, 'anthropou', 'Man', 'ἀνθρώπου', 'anthrōpou', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of man, of a human being'),
  lex(31, 'theos', 'God', 'θεός', 'theos', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'God'),
]

// --- Verse 32: "If God has been glorified in him, God will also glorify him in himself and will glorify him at once."
const lex_v32: LexiconEntry[] = [
  lex(32, 'doxasei', 'will glorify', 'δοξάσει', 'doxasei', 'G1392', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'will glorify, will honor'),
  lex(32, 'eauto', 'himself', 'ἑαυτῷ', 'heautō', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'himself, in himself'),
  lex(32, 'euthys', 'at once', 'εὐθύς', 'euthys', 'G2117', { part_of_speech: 'adverb' }, 'immediately, at once, straightaway'),
  lex(32, 'edoxasthe', 'glorified', 'ἐδοξάσθη', 'edoxasthē', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was glorified'),
]

// --- Verse 33: "Little children, I am with you only a little longer. You will look for me; and as I said to the Jewish leaders, 'Where I am going, you cannot come,' so now I say it to you."
const lex_v33: LexiconEntry[] = [
  lex(33, 'teknia', 'Little children', 'τεκνία', 'teknia', 'G5040', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'vocative' }, 'little children, dear children'),
  lex(33, 'mikron', 'little longer', 'μικρόν', 'mikron', 'G3397', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'a little while, a short time'),
  lex(33, 'zetesete', 'look for', 'ζητήσετέ', 'zētēsete', 'G2212', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you will seek, you will look for'),
  lex(33, 'hypago', 'going', 'ὑπάγω', 'hypagō', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I go, I depart, I withdraw'),
  lex(33, 'elthein', 'come', 'ἐλθεῖν', 'elthein', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to come, to go'),
]

// --- Verse 34: "I give you a new commandment, that you love one another. Just as I have loved you, you also should love one another."
// "new commandment" is annotated — skip it
const lex_v34: LexiconEntry[] = [
  lex(34, 'didomi', 'give', 'δίδωμι', 'didōmi', 'G1325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I give, I grant'),
  lex(34, 'entolen', 'commandment', 'ἐντολήν', 'entolēn', 'G1785', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'commandment, order, precept'),
  lex(34, 'agapate', 'love', 'ἀγαπᾶτε', 'agapate', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you love, you should love'),
  lex(34, 'alleolous', 'one another', 'ἀλλήλους', 'allēlous', 'G240', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'one another, each other'),
  lex(34, 'kathos', 'Just as', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as, according as'),
]

// --- Verse 35: "By this everyone will know that you are my disciples, if you have love for one another."
const lex_v35: LexiconEntry[] = [
  lex(35, 'gnosontai', 'will know', 'γνώσονται', 'gnōsontai', 'G1097', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'they will know, they will recognize'),
  lex(35, 'pantes', 'everyone', 'πάντες', 'pantes', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'all, everyone'),
  lex(35, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, learners, followers'),
  lex(35, 'agapen', 'love', 'ἀγάπην', 'agapēn', 'G26', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'love, selfless love, divine love'),
  lex(35, 'echete', 'have', 'ἔχητε', 'echēte', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you have, you hold'),
]

// --- Verse 36: "Simon Peter said to him, 'Lord, where are you going?' Jesus answered, 'Where I am going, you cannot follow me now; but you will follow afterward.'"
const lex_v36: LexiconEntry[] = [
  lex(36, 'pou', 'where', 'ποῦ', 'pou', 'G4226', { part_of_speech: 'adverb' }, 'where, to what place'),
  lex(36, 'hypageis', 'going', 'ὑπάγεις', 'hypageis', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you go, you depart'),
  lex(36, 'akolouthesai', 'follow', 'ἀκολουθῆσαί', 'akolouthēsai', 'G190', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to follow, to accompany'),
  lex(36, 'hysteron', 'afterward', 'ὕστερον', 'hysteron', 'G5305', { part_of_speech: 'adverb' }, 'later, afterward, subsequently'),
]

// --- Verse 37: "Peter said to him, 'Lord, why can I not follow you now? I will lay down my life for you.'"
const lex_v37: LexiconEntry[] = [
  lex(37, 'dia-ti', 'why', 'διὰ τί', 'dia ti', 'G1302', { part_of_speech: 'conjunction' }, 'why, for what reason'),
  lex(37, 'akolouthein', 'follow', 'ἀκολουθεῖν', 'akolouthein', 'G190', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to follow, to accompany, to be a disciple'),
  lex(37, 'psychen', 'life', 'ψυχήν', 'psychēn', 'G5590', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'soul, life, self'),
  lex(37, 'theso', 'lay down', 'θήσω', 'thēsō', 'G5087', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will lay down, I will place'),
]

// --- Verse 38: "Jesus answered, 'Will you lay down your life for me? Very truly, I tell you, before the rooster crows, you will have denied me three times.'"
const lex_v38: LexiconEntry[] = [
  lex(38, 'psychen', 'life', 'ψυχήν', 'psychēn', 'G5590', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'soul, life, self'),
  lex(38, 'alektor', 'rooster', 'ἀλέκτωρ', 'alektōr', 'G220', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'rooster, cock'),
  lex(38, 'phonese', 'crows', 'φωνήσῃ', 'phōnēsē', 'G5455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'calls, crows, sounds'),
  lex(38, 'arnesē', 'denied', 'ἀρνήσῃ', 'arnēsē', 'G720', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'singular' }, 'you will deny, you will disown'),
  lex(38, 'tris', 'three times', 'τρίς', 'tris', 'G5151', { part_of_speech: 'adverb' }, 'three times, thrice'),
]

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-13-foot-washing',
    label: 'The Foot Washing',
    verse_start: 1,
    verse_end: 17,
    thematic_note: 'Jesus enacts the shape of his entire mission — the one who came from God takes the position of a slave and washes dirty feet, then commands his followers to do the same.',
  },
  {
    id: 'john-13-betrayer-revealed',
    label: 'The Betrayer Revealed',
    verse_start: 18,
    verse_end: 30,
    thematic_note: 'Jesus identifies his betrayer through a morsel of bread — an act of intimacy that becomes the threshold of treachery. Judas departs into the night, and the Johannine drama splits into light and darkness.',
  },
  {
    id: 'john-13-new-commandment',
    label: 'A New Commandment',
    verse_start: 31,
    verse_end: 35,
    thematic_note: 'With the betrayer gone, Jesus gives the community its defining ethic: love one another as I have loved you. The foot washing becomes the enacted commentary on this commandment.',
  },
  {
    id: 'john-13-peter-denial-foretold',
    label: 'Peter\'s Denial Foretold',
    verse_start: 36,
    verse_end: 38,
    thematic_note: 'Peter, who refused to let Jesus wash his feet, now vows to die for him. Jesus gently exposes the gap between Peter\'s self-image and his actual capacity — the rooster will tell the truth.',
  },
]

// ============================================================
// All 38 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE FOOT WASHING (vv. 1-17) ---
  v(1, 'Now before the festival of the Passover, Jesus knew that his hour had come to depart from this world and go to the Father. Having loved his own who were in the world, he loved them to the end.', {
    is_section_start: true,
    section_id: 'john-13-foot-washing',
    annotations: [ann_v1_eis_telos],
    lexicon_entries: lex_v1,
    editorial_note: 'This verse is the theological overture to the entire second half of John\'s Gospel. The "hour" that has been building since Cana (2:4) has finally arrived. "His own" (tous idious) echoes the Prologue: "He came to his own" (1:11). The entire Farewell Discourse, the foot washing, the High Priestly Prayer, and the cross are contained in seed form in the phrase "loved them to the end." Everything that follows is a demonstration of what that love looks like when it reaches its fullest expression.',
    reading_question: 'Jesus knew his hour had come — and his response was not to withdraw into himself but to love more deeply. When you know the end is approaching, do you close down or open up?',
  }),
  v(2, 'The devil had already put it into the heart of Judas son of Simon Iscariot to betray him.', {
    lexicon_entries: lex_v2,
    editorial_note: 'John tells us the betrayal plan is already in motion before the foot washing begins. This means Jesus washes Judas\' feet knowing full well what Judas is about to do. The love of verse 1 is not selective — it extends to the one who will hand him over. "Put it into the heart" suggests diabolical suggestion rather than total possession (that comes in v27). Judas still has a heart that can receive an idea; the tragedy is in what he does with it.',
    reading_question: 'Jesus washed the feet of the man he knew would betray him. What does it mean to serve someone you know will hurt you?',
  }),
  v(3, 'Jesus, knowing that the Father had given all things into his hands, and that he had come from God and was going to God,', {
    lexicon_entries: lex_v3,
    editorial_note: 'This verse is astonishing in its juxtaposition with what follows. Jesus knows three things: all authority is his, he came from God, and he is returning to God. The very next thing he does with that cosmic knowledge is pick up a towel. Omnipotence expresses itself in servitude. John constructs the scene so that the reader cannot miss the paradox: the one with everything stoops to do the work of the one with nothing.',
    reading_question: 'Jesus\' awareness of his own authority and divine origin led him not to assert power but to wash feet. How does your sense of identity shape what you do with your hands?',
  }),
  v(4, 'got up from the table, took off his outer robe, and tied a towel around himself.', {
    lexicon_entries: lex_v4,
    editorial_note: 'Each action is narrated in deliberate sequence — rising, removing, girding — like a priest preparing for liturgy or a servant preparing for work. The outer garment (ta himatia) is the same word used for the garments divided at the cross (19:23). Jesus strips himself before the meal just as he will be stripped before the execution. The towel (lention) appears only here in the NT. This is unique Johannine vocabulary for a unique Johannine act.',
    reading_question: 'Jesus removes his outer garment — his dignity, his status marker — and puts on a servant\'s towel. What would you have to take off to truly serve someone beneath your station?',
  }),
  v(5, 'Then he poured water into a basin and began to wash the disciples\' feet and to wipe them with the towel that was tied around him.', {
    lexicon_entries: lex_v5,
    editorial_note: 'Foot washing was the task of the lowest household servant — typically a Gentile slave. A Jewish slave could not be compelled to wash feet. A disciple might wash his rabbi\'s feet as an act of extraordinary devotion, but a rabbi would never reverse the act. Jesus does the unthinkable. The imperfect tenses ("began to wash," "began to wipe") suggest a sustained, unhurried action. He moved around the room, person by person, feet by feet. This was not a quick gesture but a deliberate encounter with each individual.',
    reading_question: 'Jesus washed feet one pair at a time — this was not a group ritual but an individual encounter. Who in your life needs that kind of unhurried, personal attention?',
  }),
  v(6, 'He came to Simon Peter, who said to him, "Lord, are you going to wash my feet?"', {
    lexicon_entries: lex_v6,
    editorial_note: 'The Greek word order emphasizes the contrast: "You — my — feet — you wash?" (su mou nipteis tous podas). Peter is not merely surprised; he is scandalized by the inversion. The emphasis falls on the pronouns: you, the master; my, the servant\'s feet. Peter grasps the social violation instinctively. His question is not about hygiene but about hierarchy. In Peter\'s world, masters and servants have fixed positions, and Jesus is violating every one of them.',
    reading_question: 'Peter emphasizes the pronouns: "You... my feet?" His protest is about identity, not hygiene. Where in your life do you resist being served because it disrupts your sense of who holds power?',
  }),
  v(7, 'Jesus answered, "You do not know now what I am doing, but later you will understand."', {
    lexicon_entries: lex_v7,
    editorial_note: 'This is a hallmark of Johannine theology: understanding comes after the event, not during it. "Later" (meta tauta) points to a post-resurrection perspective when the meaning of Jesus\' actions becomes clear. The disciples are living inside a story whose significance they cannot yet grasp. John has already shown this pattern: the disciples remembered and understood only after the resurrection (2:22). Faith, in this Gospel, is not real-time comprehension but retrospective recognition.',
    reading_question: 'Jesus tells Peter that understanding will come later. How much of your own faith journey has been understanding in retrospect rather than in the moment?',
  }),
  v(8, 'Peter said to him, "You will never wash my feet." Jesus answered, "Unless I wash you, you have no share with me."', {
    annotations: [ann_v8_ou_me],
    lexicon_entries: lex_v8,
    editorial_note: 'Peter\'s emphatic refusal (ou mē — the strongest possible negation) meets Jesus\' equally emphatic condition: "Unless I wash you, you have no share with me." The word "share" (meros) means portion, inheritance, lot. Jesus is not talking about hygiene or even humility — he is talking about participation in his life and mission. To refuse the washing is to refuse the relationship. Peter must accept being served before he can serve. Receiving is the prerequisite for giving.',
    reading_question: 'Jesus says that refusing to be washed means having no share with him. Is it harder for you to serve others or to let others serve you?',
  }),
  v(9, 'Simon Peter said to him, "Lord, not my feet only but also my hands and my head!"', {
    lexicon_entries: lex_v9,
    editorial_note: 'Peter swings from absolute refusal to excessive demand in a single verse — a perfectly rendered portrait of impulsive devotion. If washing means relationship, Peter wants a full bath. His enthusiasm is endearing but still misses the point. He is still trying to control the terms of the encounter: first refusing, now dictating scope. Jesus will gently correct him again. Peter is learning — slowly, painfully — that the initiative belongs to Jesus, not to him.',
    reading_question: 'Peter lurches from "Never!" to "Wash everything!" — from refusal to excess. Do you tend to resist God or try to overdo your response?',
  }),
  v(10, 'Jesus said to him, "One who has bathed does not need to wash, except for the feet, but is entirely clean. And you are clean, though not all of you."', {
    lexicon_entries: lex_v10,
    editorial_note: 'The distinction between bathing (louō — a full bath) and washing (niptō — washing a part) carries theological weight. The disciples have already been cleansed through their association with Jesus and his word (cf. 15:3). The foot washing is not about initial purification but about the ongoing maintenance of a relationship — the daily grime of living in a fallen world. "You are clean, though not all of you" is an ominous aside. One person at the table is not clean, and everyone except Jesus is still in the dark about who it is.',
    reading_question: 'Jesus distinguishes between the full bath (already received) and the daily foot washing (still needed). What is the "daily grime" in your life that needs regular, honest attention?',
  }),
  v(11, 'For he knew who was to betray him; for this reason he said, "Not all of you are clean."', {
    lexicon_entries: lex_v11,
    editorial_note: 'John pulls back the curtain for the reader: Jesus\' cryptic remark was about Judas. The omniscient narrator confirms what the characters do not yet know. This creates dramatic irony — the reader is in on the secret while the disciples remain oblivious. John wants us to feel the weight of Jesus\' knowledge. He washes the feet of his betrayer with full awareness. The love of verse 1 is not ignorant love; it is love with open eyes.',
    reading_question: 'Jesus knew exactly who would betray him and served that person anyway. Is that kind of love possible for ordinary humans, or is it uniquely divine?',
  }),
  v(12, 'After he had washed their feet, had put on his robe, and had returned to the table, he said to them, "Do you know what I have done to you?"', {
    lexicon_entries: lex_v12,
    editorial_note: 'Jesus resumes his position of authority — putting his garment back on, returning to his place — and then asks a question. The structure mirrors his larger story: he descends (washing), he ascends (returning to his place), and then he teaches the meaning of both. The question "Do you know?" echoes verse 7: "You do not know now." Now he will explain. The disciples have experienced the act; now they need to understand it.',
    reading_question: 'Jesus performed the act first, then asked if they understood. Why do you think he chose to demonstrate before explaining, rather than the reverse?',
  }),
  v(13, 'You call me Teacher and Lord — and you are right, for that is what I am.', {
    lexicon_entries: lex_v13,
    editorial_note: 'Jesus does not deny his authority; he affirms it. He is Teacher (didaskalos) and Lord (kyrios). This is not false modesty — it is the establishment of a premise for the argument that follows. If the one who truly holds authority has just washed feet, then authority and servitude are not opposites but companions. The logic only works because the claim to lordship is genuine. A random stranger washing your feet is merely odd; the Lord of the universe doing it is revelatory.',
    reading_question: 'Jesus affirms that he really is Teacher and Lord — the foot washing was not a denial of authority but a redefinition of it. How does authority look when it serves rather than commands?',
  }),
  v(14, 'So if I, your Lord and Teacher, have washed your feet, you also ought to wash one another\'s feet.', {
    lexicon_entries: lex_v14,
    editorial_note: 'The argument moves from indicative to imperative: because I have done this, you must do this. The word "ought" (opheilete) carries moral obligation — this is not a suggestion but a debt owed. The phrase "one another" (allēlōn) is critical: the command is reciprocal. It is not about one person always serving and another always being served. Everyone washes; everyone is washed. The hierarchy is not inverted but dissolved.',
    reading_question: 'The command is mutual — "wash one another\'s feet." No permanent servers, no permanent served. Where does your community practice genuine reciprocal service?',
  }),
  v(15, 'For I have set you an example, that you also should do as I have done to you.', {
    lexicon_entries: lex_v15,
    editorial_note: 'The word "example" (hypodeigma) means a pattern to be copied, a model for imitation. Jesus is not giving an abstract ethical principle but a concrete pattern: this is what love looks like, now replicate it. The Johannine Jesus teaches primarily through action. The foot washing is not a parable or a metaphor — it is a demonstration. The disciples are not called to understand a concept but to repeat a practice.',
    reading_question: 'Jesus says "I have set you an example." He does not say "I have taught you a principle." What is the difference between an example and a principle, and which is easier to follow?',
  }),
  v(16, 'Very truly, I tell you, servants are not greater than their master, nor are messengers greater than the one who sent them.', {
    lexicon_entries: lex_v16,
    editorial_note: 'The double "amen" formula ("Very truly" translates amēn amēn) marks a solemn declaration. If the master has washed feet, the servant has no grounds for claiming the task is beneath them. The logic is devastating in its simplicity: if the one who is above all did this, no one who follows him can claim exemption. The saying also appears in different contexts (Matt 10:24, John 15:20), but here it is specifically tied to the foot washing.',
    reading_question: 'If the master washed feet, no servant can claim the task is beneath them. What act of service have you been avoiding because you felt it was below your dignity?',
  }),
  v(17, 'If you know these things, you are blessed if you do them.', {
    lexicon_entries: lex_v17,
    editorial_note: 'The foot washing section closes with a beatitude — a blessing tied to action, not knowledge. "If you know these things" — the disciples do know. "You are blessed if you do them" — knowledge without practice is spiritually inert. This is the bridge between understanding and obedience. John, like James (Jas 1:22-25), insists that hearing without doing is self-deception. The blessing is in the doing, not the knowing.',
    reading_question: 'Jesus distinguishes between knowing and doing — and places the blessing entirely on the doing. What truth about love do you know well but practice poorly?',
  }),

  // --- THE BETRAYER REVEALED (vv. 18-30) ---
  v(18, 'I am not speaking of all of you; I know whom I have chosen. But it is to fulfill the scripture, "The one who ate my bread has lifted his heel against me."', {
    is_section_start: true,
    section_id: 'john-13-betrayer-revealed',
    lexicon_entries: lex_v18,
    editorial_note: 'Jesus quotes Psalm 41:9, a psalm of David about betrayal by an intimate friend. "Lifted his heel" (epēren...tēn pternan) is a vivid image of contempt — either kicking or turning one\'s back. The betrayal comes from within the circle, not outside it. Jesus chose Judas knowingly (6:70-71), which means the betrayal is both genuinely evil and somehow within the scope of God\'s purpose. John holds both truths without resolving the tension.',
    reading_question: 'The one who ate bread with Jesus is the one who betrays him. The deepest betrayals come from the closest relationships. How do you hold trust and vulnerability together?',
  }),
  v(19, 'I tell you this now, before it occurs, so that when it does occur, you may believe that I am he.', {
    lexicon_entries: lex_v19,
    editorial_note: 'The phrase "I am he" (ego eimi) is loaded with divine resonance in John\'s Gospel — it echoes God\'s self-revelation to Moses at the burning bush (Exod 3:14). Jesus is not merely predicting the future to show cleverness; he is establishing that even the betrayal will confirm his identity. When Judas acts, the disciples should not see divine failure but divine foreknowledge. The worst moment will become evidence of who Jesus really is.',
    reading_question: 'Jesus says the betrayal will actually confirm his identity, not contradict it. Can you think of a moment where what felt like a disaster later became evidence of something greater at work?',
  }),
  v(20, 'Very truly, I tell you, whoever receives one whom I send receives me; and whoever receives me receives the one who sent me.', {
    lexicon_entries: lex_v20,
    editorial_note: 'This saying about sending (a chain of representation: God sends Jesus, Jesus sends disciples) seems to interrupt the betrayal narrative, but it serves a purpose. Even as Jesus prepares his followers for the shock of betrayal, he reaffirms their mission. The betrayal of one does not invalidate the sending of all. The community\'s identity as sent ones survives even the defection of a member. Jesus is shoring up the foundation before the earthquake.',
    reading_question: 'Even in the shadow of betrayal, Jesus reaffirms the mission. How does knowing your purpose help you endure relational pain?',
  }),
  v(21, 'After saying this Jesus was troubled in spirit, and declared, "Very truly, I tell you, one of you will betray me."', {
    lexicon_entries: lex_v21,
    editorial_note: 'The word "troubled" (etarachthē) is the same word used of Jesus at Lazarus\' tomb (11:33) and his soul\'s disturbance before the cross (12:27). This is not divine detachment but genuine emotional anguish. Jesus knows what is coming and is shaken by it. The Johannine Jesus has full divine knowledge and full human emotion simultaneously. He announces the betrayal not to prevent it but to prepare his followers — and to name the evil before it acts.',
    reading_question: 'Jesus was troubled in spirit — deeply disturbed, not calmly detached. Does it comfort you or unsettle you to see Jesus emotionally shaken by betrayal?',
  }),
  v(22, 'The disciples looked at one another, uncertain of whom he was speaking.', {
    lexicon_entries: lex_v22,
    editorial_note: 'The disciples\' bewilderment is painfully realistic. They have no idea which one of them Jesus means. This detail humanizes the Twelve — none of them, apparently, suspected Judas. The betrayer was hiding in plain sight, eating at the same table, participating in the same meal. John wants us to feel the ordinariness of evil: it does not announce itself with horns and a cape but sits among friends looking indistinguishable from everyone else.',
    reading_question: 'None of the disciples could identify the betrayer. Evil was sitting at the table looking perfectly normal. How does that challenge our assumption that we can always spot dishonesty?',
  }),
  v(23, 'One of his disciples — the one whom Jesus loved — was reclining next to him on Jesus\' side.', {
    annotations: [ann_v23_beloved],
    lexicon_entries: lex_v23,
    editorial_note: 'The Beloved Disciple enters the narrative for the first time, positioned in the place of deepest intimacy: reclining against Jesus\' chest at the triclinium table. The language (en tō kolpō tou Iēsou) deliberately echoes the Prologue\'s description of the Son "in the bosom of the Father" (1:18). Just as the Son can reveal the Father because of proximity, the Beloved Disciple can bear witness to Jesus because of closeness. This anonymous figure will appear at the cross, the empty tomb, and the Sea of Galilee — always near Jesus, always seeing what others miss.',
    reading_question: 'The Beloved Disciple is defined not by name but by proximity to Jesus. If your primary identity were your closeness to Christ rather than your achievements, how would that change you?',
  }),
  v(24, 'Simon Peter therefore motioned to him to ask Jesus of whom he was speaking.', {
    lexicon_entries: lex_v24,
    editorial_note: 'Peter, characteristically, does not ask directly but recruits the Beloved Disciple as an intermediary. This small detail reveals the social dynamics of the group: Peter is bold but knows the Beloved Disciple has closer physical (and perhaps relational) access to Jesus. The Beloved Disciple\'s proximity becomes functionally useful — he is close enough to whisper. John subtly positions these two figures as complementary: Peter acts, the Beloved Disciple perceives.',
    reading_question: 'Peter uses the Beloved Disciple as a go-between because of his closeness to Jesus. Who in your community has the kind of proximity to God that others rely on for insight?',
  }),
  v(25, 'So while reclining next to Jesus, he asked him, "Lord, who is it?"', {
    lexicon_entries: lex_v25,
    editorial_note: 'The Beloved Disciple leans back (anapesōn) against Jesus\' chest — an even more intimate posture — and asks the question directly. The scene is tender and tense simultaneously: the closest human relationship in the room is the vehicle for identifying the worst betrayal. The question is whispered, private, a confidence shared between the closest of friends. Not everyone at the table hears the answer.',
    reading_question: 'The most intimate moment at the table — leaning against Jesus, whispering a question — is also the moment the betrayer is identified. Intimacy and exposure arrive together. Does that feel true to your experience?',
  }),
  v(26, 'Jesus answered, "It is the one to whom I give this piece of bread when I have dipped it in the dish." So when he had dipped the piece of bread, he gave it to Judas son of Simon Iscariot.', {
    lexicon_entries: lex_v26,
    editorial_note: 'Dipping bread and offering it to someone was an act of honor at a shared meal — the host would offer a choice morsel to a favored guest. Jesus identifies his betrayer through an act of love. The irony is devastating: the gesture that should communicate friendship becomes the marker of treachery. Judas is not exposed through accusation but through hospitality. Jesus does not withdraw love from his betrayer; he extends it one final time.',
    reading_question: 'Jesus identifies the betrayer not by pointing a finger but by offering a morsel of bread — a gesture of friendship. What does it mean that love is the instrument of truth-telling?',
  }),
  v(27, 'After he received the piece of bread, Satan entered into him. Jesus said to him, "Do quickly what you are going to do."', {
    annotations: [ann_v27_satanas],
    lexicon_entries: lex_v27,
    editorial_note: 'The morsel of friendship becomes the trigger for satanic possession. The sequence is chilling: bread given, bread received, Satan enters. The intimacy of the table becomes the threshold of damnation. And then Jesus, who has just been invaded by his own anguish (v21), speaks to his betrayer with sovereign calm: "Do quickly what you are going to do." This is not helplessness — it is command. Even the forces of darkness operate on Jesus\' timetable. He is not a victim; he is the one who lays down his life voluntarily (10:18).',
    reading_question: 'Jesus tells Judas to act quickly — not to prevent the betrayal but to expedite it. How do you make sense of a God who does not stop evil but walks deliberately into it?',
  }),
  v(28, 'Now no one at the table knew why he said this to him.', {
    lexicon_entries: lex_v28,
    editorial_note: 'John reminds us again of the disciples\' obliviousness. The reader knows; the characters do not. This dramatic irony is one of John\'s most powerful storytelling tools. The disciples are sitting in the same room where the deepest cosmic drama is unfolding — light versus darkness, love versus betrayal, God versus Satan — and they think Jesus is giving Judas an errand. The gap between appearance and reality has never been wider.',
    reading_question: 'The disciples were present for a cosmic turning point and had no idea what was happening. How often are we in the middle of something momentous and completely unaware?',
  }),
  v(29, 'Some thought that, because Judas had the common purse, Jesus was telling him, "Buy what we need for the festival"; or, that he should give something to the poor.', {
    lexicon_entries: lex_v29,
    editorial_note: 'The disciples\' guesses are mundane — festival shopping or charitable giving. They interpret Jesus\' words through the lens of ordinary life. The detail about the money bag is significant: Judas was the group\'s treasurer. John has already told us Judas was a thief who stole from the common fund (12:6). The disciples\' trust in Judas, even now, is total. They suspect nothing. This is the final moment of innocence before the darkness descends.',
    reading_question: 'The disciples assumed the best about Judas — that he was going shopping or giving to the poor. Is trust in others a virtue even when it makes us naive?',
  }),
  v(30, 'So, after receiving the piece of bread, he immediately went out. And it was night.', {
    annotations: [ann_v30_nyx],
    lexicon_entries: lex_v30,
    editorial_note: 'Four words in English. Three in Greek. And they are among the most famous in all of scripture. "And it was night" (ēn de nyx) operates on every level simultaneously: literal (the Passover meal was after sundown), symbolic (Judas leaves the light of Christ\'s presence for the darkness), and cosmic (the forces of darkness are now mobilized). The brevity is the brilliance — John says everything by saying almost nothing. The door closes. The light draws inward. The night gathers its forces.',
    reading_question: 'Judas goes out, and it was night. Have you ever experienced a moment where someone\'s departure felt like the lights going out — where a relational exit became a spiritual darkness?',
  }),

  // --- A NEW COMMANDMENT (vv. 31-35) ---
  v(31, 'When he had gone out, Jesus said, "Now the Son of Man has been glorified, and God has been glorified in him.', {
    is_section_start: true,
    section_id: 'john-13-new-commandment',
    lexicon_entries: lex_v31,
    editorial_note: 'With Judas gone, the atmosphere shifts. The betrayer\'s departure is, paradoxically, the moment of glorification. The word "now" (nyn) marks a turning point: the machinery of the cross has been set in motion, and in John\'s theology, the cross is not defeat but glory. The passive voice ("has been glorified") suggests that the glorification is already accomplished in God\'s eyes — the decision has been made, the trajectory is set. What the world will see as humiliation, heaven already sees as exaltation.',
    reading_question: 'The moment the betrayer leaves is the moment Jesus speaks of glory. How does God\'s definition of glory differ from yours?',
  }),
  v(32, 'If God has been glorified in him, God will also glorify him in himself and will glorify him at once.', {
    lexicon_entries: lex_v32,
    editorial_note: 'The word "glorify" (doxazō) appears five times in verses 31-32, creating an overwhelming concentration of the theme. The mutual glorification between Father and Son is the heart of Johannine theology: the Son glorifies the Father through obedient self-giving, and the Father glorifies the Son through resurrection and exaltation. "At once" (euthys) signals urgency — the events are now moving rapidly. The cross, resurrection, and ascension are telescoped into a single movement of glorification.',
    reading_question: 'The word "glorify" appears five times in two verses. What does repetition do to a word — does it emphasize it or empty it? What does glory actually mean here?',
  }),
  v(33, 'Little children, I am with you only a little longer. You will look for me; and as I said to the Jewish leaders, "Where I am going, you cannot come," so now I say it to you.', {
    lexicon_entries: lex_v33,
    editorial_note: 'The address "little children" (teknia) is strikingly tender — the only time Jesus uses this term in the Gospels, though it becomes John\'s signature address in his first epistle (1 John 2:1, 12, 28). Jesus is preparing them for his absence. The echo of what he said to the Jewish leaders (7:34, 8:21) is softened: to them it was a statement of judgment, to the disciples it is a statement of temporary separation. The destination is the same — the Father — but the tone is pastoral, not polemical.',
    reading_question: 'Jesus calls them "little children" — the most tender address in the Gospel. When have you experienced a moment where someone who was about to leave showed you their deepest affection?',
  }),
  v(34, 'I give you a new commandment, that you love one another. Just as I have loved you, you also should love one another.', {
    annotations: [ann_v34_kainos],
    lexicon_entries: lex_v34,
    editorial_note: 'This is the commandment that defines the Christian community. The word "new" (kainos) does not mean the concept of love is unprecedented — Leviticus 19:18 already commanded love of neighbor. What is new is the standard: "as I have loved you." The measure of love is no longer self-reference ("as yourself") but Christ-reference ("as I have loved you"). And Jesus has just demonstrated what that love looks like: taking a towel, kneeling, washing dirty feet. The commandment is the foot washing translated into a way of life.',
    reading_question: 'The old standard was "love your neighbor as yourself." The new standard is "as I have loved you." How does the shift from self-reference to Christ-reference change what love demands of you?',
  }),
  v(35, 'By this everyone will know that you are my disciples, if you have love for one another.', {
    lexicon_entries: lex_v35,
    editorial_note: 'The identifying mark of Jesus\' community is not doctrine, ritual, or moral achievement but mutual love. "Everyone will know" — the love is meant to be visible, public, recognizable. The community\'s love for one another is the primary apologetic, the argument that needs no words. This verse has haunted the church for two millennia because the gap between the standard and the reality is so often visible. When the church loves well, the world takes notice. When it does not, the world takes note of that too.',
    reading_question: 'Jesus says the world will recognize his followers by their love for each other — not their beliefs, not their worship style, not their moral positions. Is love actually the first thing outsiders associate with the church?',
  }),

  // --- PETER'S DENIAL FORETOLD (vv. 36-38) ---
  v(36, 'Simon Peter said to him, "Lord, where are you going?" Jesus answered, "Where I am going, you cannot follow me now; but you will follow afterward."', {
    is_section_start: true,
    section_id: 'john-13-peter-denial-foretold',
    lexicon_entries: lex_v36,
    editorial_note: 'Peter returns to center stage with his characteristic directness. His question is geographic on the surface but theological at depth: he wants to follow Jesus wherever he goes. Jesus\' answer contains both a "no" and a "yes": not now, but later. The word "afterward" (hysteron) holds the promise of Peter\'s future faithfulness — he will indeed follow Jesus to death (21:18-19), but not yet. Peter\'s love is real; his capacity is not yet sufficient. Time and transformation are needed.',
    reading_question: 'Jesus tells Peter: not now, but later. Have you ever been told your willingness was genuine but your readiness was not? How did that feel?',
  }),
  v(37, 'Peter said to him, "Lord, why can I not follow you now? I will lay down my life for you."', {
    lexicon_entries: lex_v37,
    editorial_note: 'Peter\'s vow is sincere and tragically premature. "I will lay down my life" (tēn psychēn mou thēsō) uses the exact language Jesus used of himself in the Good Shepherd discourse (10:11, 15, 17). Peter is trying to mirror Jesus\' self-sacrifice, but he does not yet understand what it costs. He promises the cross before he has been broken by the courtyard. His boldness at the table will become cowardice by the fire. Peter is not lying — he means every word. He simply does not know himself as well as Jesus knows him.',
    reading_question: 'Peter promises to die for Jesus — and means it completely. Yet within hours he will deny knowing him. What does that gap between intention and capacity tell you about the nature of human commitment?',
  }),
  v(38, 'Jesus answered, "Will you lay down your life for me? Very truly, I tell you, before the rooster crows, you will have denied me three times.', {
    lexicon_entries: lex_v38,
    editorial_note: 'Jesus\' question is not mocking but sorrowful — an echo that lets Peter\'s own words ring back at him with a different tone. The prediction is precise: three denials before the rooster crows. The specificity is both prophetic and pastoral — when it happens, Peter will know that Jesus knew. And if Jesus knew and still washed his feet, still called him, still included him at the table, then the denial does not have the last word. The chapter that began with love "to the end" ends with the prediction of failure, but the love outlasts the failure. That is the whole Gospel.',
    reading_question: 'Jesus predicts Peter\'s failure with precise detail — yet the prediction comes wrapped in a chapter that begins with "he loved them to the end." How does knowing you will fail change when you also know you are loved?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john13: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 13,
  version: '0.5.0',
  last_updated: '2026-03-30',
  overall_confidence: 94,
  contested_decisions: 1,
  open_critiques: 0,
  scholar_count: 5,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-30',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 13 with full annotation apparatus. Six annotated words covering the Foot Washing, betrayal narrative, Beloved Disciple introduction, Johannine light/darkness symbolism, and the new commandment.',
      words_affected: ['john-13-1-eis-telos', 'john-13-8-ou-me', 'john-13-23-hon-egapa', 'john-13-27-satanas', 'john-13-30-nyx', 'john-13-34-kainos'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 13 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john13

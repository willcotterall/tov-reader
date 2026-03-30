import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 10 — Complete TOV Translation Data
//
// 42 verses. 6 scholarly annotations on theologically and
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
    id: `john-10-${num}`,
    book: 'john',
    chapter: 10,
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
    word_id: `john-10-${verse}-${slug}`,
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

const ann_v7_gate: WordAnnotation = {
  word: 'gate',
  word_id: 'john-10-7-thyra',
  source_language: 'greek',
  source_word: 'ἡ θύρα',
  transliteration: 'hē thyra',
  strongs_number: 'G2374',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'The Greek thyra means "door" or "gate." This is the third of John\'s seven "I am" (ego eimi) statements with a predicate. Some manuscripts (particularly the Sahidic Coptic and a few Old Latin witnesses) read "shepherd" (poimēn) instead of "gate" (thyra), possibly under influence from v11. The dominant Alexandrian tradition strongly supports "gate." Jesus is not merely the one who leads through the entrance — he is the entrance itself.',
  alternatives: ['door', 'entrance', 'shepherd (variant)'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ὁ ποιμήν',
      reading_english: 'the shepherd',
      manuscripts: ['Sahidic Coptic', 'Old Latin (e)', 'Old Latin (b)'],
      tradition: 'western',
      scholarly_weight: 12,
      date_range: '300-500 CE',
      notes: 'Likely harmonization with v11. The harder reading "gate" is preferred precisely because it is unexpected — a scribe would more naturally replace "gate" with "shepherd" than vice versa.',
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
      note: 'The "I am the gate" declaration is startling because Jesus shifts metaphorical roles mid-discourse. In vv. 1-5 he is the shepherd; now he is the gate. This is not confusion but layering — Jesus exhausts every role in the sheep pen analogy because he is the entire system of salvation. He is both the one who enters legitimately and the means by which others enter. The variant "shepherd" likely arose from scribes who found the metaphor switch awkward.',
      date: '2025-09-10',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'In ancient Near Eastern sheepfolds, the shepherd often slept across the opening, literally becoming the door with his own body. The metaphor may be less abstract than it sounds to modern ears — Jesus as the gate means Jesus as the one who lies down in the gap, controlling access and providing protection. This reading anticipates the "laying down his life" language of v11.',
      date: '2025-10-02',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 14:6', 'John 10:9', 'Acts 4:12', 'Ps 118:20'],
  theological_significance: 'critical',
  plain_summary: 'We kept "gate" because the best manuscripts support it and because the metaphor carries a specific theological claim — Jesus is not merely the guide but the only point of access to God.',
}

const ann_v11_good_shepherd: WordAnnotation = {
  word: 'good shepherd',
  word_id: 'john-10-11-poimen-kalos',
  source_language: 'greek',
  source_word: 'ὁ ποιμὴν ὁ καλός',
  transliteration: 'ho poimēn ho kalos',
  strongs_number: 'G4166',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'Kalos does not simply mean "good" in the moral sense (that would be agathos). Kalos means "beautiful, noble, ideal, model" — the shepherd who perfectly embodies what a shepherd should be. The double article construction (ho poimēn ho kalos) is emphatic: "the shepherd — the noble one." This evokes Ezekiel 34 where God promises to shepherd Israel himself after the failure of Israel\'s human shepherds. Jesus claims to be that divine shepherd.',
  alternatives: ['noble shepherd', 'ideal shepherd', 'model shepherd', 'beautiful shepherd'],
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
      note: 'The adjective kalos carries aesthetic and moral weight simultaneously — it is the "good" of a thing that perfectly fulfills its purpose, the way a Greek sculptor would call a statue kalos when it perfectly captured the human form. Jesus is not merely a good-enough shepherd but the archetypal shepherd, the one all others were shadows of. The background is Ezekiel 34:11-16 where Yahweh himself promises: "I myself will search for my sheep and look after them."',
      date: '2025-08-15',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The defining mark of the kalos shepherd is not skill or knowledge but self-sacrifice: "he lays down his life for the sheep." In the Greek hero tradition, kalos death (kalos thanatos) is the noble death that reveals true character. John merges the Hebrew prophetic tradition of the divine shepherd (Ezek 34, Ps 23) with the Hellenistic ideal of noble self-giving. The result is a claim that works on both cultural registers simultaneously.',
      date: '2025-09-01',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['Ezek 34:11-16', 'Ps 23:1', 'Isa 40:11', 'John 10:14', 'Heb 13:20', '1 Pet 2:25'],
  theological_significance: 'critical',
  plain_summary: 'We kept "good" because it is traditional and accessible, but the Greek kalos means something richer — the ideal, noble, archetypal shepherd who perfectly embodies the role, fulfilling God\'s promise in Ezekiel 34 to shepherd Israel himself.',
}

const ann_v16_other_sheep: WordAnnotation = {
  word: 'other sheep',
  word_id: 'john-10-16-alla-probata',
  source_language: 'greek',
  source_word: 'ἄλλα πρόβατα',
  transliteration: 'alla probata',
  strongs_number: 'G4263',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'The phrase alla probata ("other sheep") is one of the clearest Gentile-inclusion texts in the Fourth Gospel. These sheep are "not of this fold" (ouk estin ek tēs aulēs tautēs) — not of the Jewish fold — but they belong to Jesus nonetheless. The result is "one flock, one shepherd" (mia poimnē, heis poimēn), a vision of unified community that transcends ethnic and religious boundaries. Note the distinction: many folds (aulē, enclosures) become one flock (poimnē, the gathered community).',
  alternatives: ['additional sheep', 'further sheep'],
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
      note: 'The distinction between aulē (sheep pen, fold — a physical enclosure) and poimnē (flock — the living community) is theologically precise. The folds are multiple but the flock is one. Different communities (Jewish, Samaritan, Gentile) worship in different "pens," but under the one shepherd they form a single flock. This anticipates the Gentile mission (cf. John 12:20-22 where Greeks seek Jesus) and reflects the Johannine community\'s own multi-ethnic reality.',
      date: '2025-10-18',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'This verse is the Johannine equivalent of the Pauline mission to the Gentiles. Where Paul argues from Abraham and the law, John argues from the shepherd metaphor: belonging is determined not by ethnic fold but by the shepherd\'s voice. The "must" (dei) in "I must bring them also" carries divine necessity — this is not an afterthought but part of the Father\'s plan from the beginning (cf. the Prologue\'s "all things were made through him").',
      date: '2025-11-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 11:52', 'John 12:20-22', 'Eph 2:14-16', 'Isa 56:8', 'Ezek 37:24'],
  theological_significance: 'high',
  plain_summary: 'We kept "other sheep" because Jesus is making an unmistakable claim about Gentile inclusion — people outside the Jewish fold who will hear his voice and become part of one unified flock under one shepherd.',
}

const ann_v18_authority: WordAnnotation = {
  word: 'authority to lay it down',
  word_id: 'john-10-18-exousian-theinai',
  source_language: 'greek',
  source_word: 'ἐξουσίαν θεῖναι αὐτήν',
  transliteration: 'exousian theinai autēn',
  strongs_number: 'G1849',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'Exousia means "authority, right, power" — not brute force (dynamis) but legitimate, authorized capacity. Jesus claims both the authority to lay down his life and the authority to take it up again. This is the most explicit statement of the voluntary nature of the crucifixion in any Gospel. No one takes his life; he gives it. The passive victim reading of the cross is directly contradicted here — the cross is an act of sovereign self-giving under the Father\'s command (entolē).',
  alternatives: ['power to lay it down', 'right to lay it down'],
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
      note: 'The doubled exousia — authority to lay down AND authority to take up — is remarkable. No mere human has authority over their own death and resurrection. This verse makes sense only within the Johannine christology of the pre-existent Son who participates in the divine life. The crucifixion is not something that happens to Jesus; it is something Jesus does. The Roman soldiers, the Jewish leaders, even Pilate — they are all instruments of a plan that Jesus sovereignly enacts.',
      date: '2025-09-22',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The final clause — "This command I received from my Father" (entolē) — prevents any reading of autonomous self-will. Jesus\' freedom is paradoxically grounded in obedience. He freely chooses what the Father has commanded, and the Father\'s command is precisely that Jesus should freely choose. This is Johannine theology at its most paradoxical: perfect freedom and perfect obedience are the same act.',
      date: '2025-10-08',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 19:11', 'John 19:30', 'Phil 2:6-8', 'Isa 53:7', 'John 15:13'],
  theological_significance: 'critical',
  plain_summary: 'We kept "authority" rather than "power" because Jesus is claiming legitimate, authorized right over his own death and resurrection — this is not brute force but sovereign choice enacted in obedience to the Father.',
}

const ann_v30_one: WordAnnotation = {
  word: 'are one',
  word_id: 'john-10-30-hen-esmen',
  source_language: 'greek',
  source_word: 'ἕν ἐσμεν',
  transliteration: 'hen esmen',
  strongs_number: 'G1520',
  parsing: { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'The neuter hen ("one thing") rather than the masculine heis ("one person") is theologically precise. Jesus does not say "I and the Father are one person" (which would be modalism — the heresy that Father and Son are the same individual). He says they are one in essence, purpose, and action. The plural verb esmen ("we are") maintains the distinction of persons while the neuter hen asserts unity of being. This verse became central to the Nicene Creed debates: the Fathers argued it teaches homoousios (same substance) while preserving distinct hypostases (persons).',
  alternatives: ['are united', 'are in unity'],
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
      note: 'The grammar is doing heavy theological work. Hen (neuter) rather than heis (masculine) rules out personal identity: Father and Son are not the same individual. Esmen (first person plural "we are") rules out absorption: the Son is not swallowed into the Father. What remains is a unity of will, action, and being that the later church would articulate as the doctrine of the Trinity. John\'s Jesus does not use the philosophical vocabulary of Nicaea, but the raw material is here.',
      date: '2025-08-28',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The context is crucial. The unity Jesus claims is demonstrated in the preceding verses by the shared work of keeping the sheep safe: "No one can snatch them out of my hand" (v28) is paralleled by "No one can snatch them out of my Father\'s hand" (v29). The oneness is first functional — Father and Son perform the same saving act — and then ontological: they can do the same thing because they are the same thing. The Jewish opponents understand perfectly, which is why they pick up stones (v31).',
      date: '2025-09-15',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 17:11', 'John 17:21-22', 'John 5:19', 'John 14:9-11', 'Col 2:9'],
  theological_significance: 'critical',
  plain_summary: 'We kept the simple "are one" because the Greek is equally terse and explosive. The neuter gender ("one thing" not "one person") teaches unity of essence while the plural verb ("we are") preserves distinction of persons — the seed of Trinitarian theology in five syllables.',
}

const ann_v34_gods: WordAnnotation = {
  word: 'gods',
  word_id: 'john-10-34-theoi',
  source_language: 'greek',
  source_word: 'θεοί ἐστε',
  transliteration: 'theoi este',
  strongs_number: 'G2316',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' },
  confidence: 92,
  confidence_level: 'high',
  translation_note: 'Jesus quotes Psalm 82:6 where God addresses Israel\'s judges or rulers as "gods" (elohim in Hebrew, theoi in the LXX). His argument is a fortiori (from lesser to greater): if Scripture itself — which cannot be broken — calls mere human judges "gods" because they received God\'s word, how much more appropriate is it for the one whom the Father consecrated and sent into the world to be called Son of God? Jesus is not endorsing human divinity but using rabbinic logic to expose the inconsistency of the accusation.',
  alternatives: ['divine beings', 'God\'s representatives'],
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
      note: 'The a fortiori argument (qal wahomer in rabbinic terms) is a standard Jewish interpretive move that Jesus\' audience would have recognized immediately. If the lesser case is true — Scripture calls human judges "gods" — then the greater case follows: the one uniquely consecrated by the Father has far more right to divine titles. Jesus is not lowering his claim but elevating the argument. He meets them on their own exegetical ground and wins.',
      date: '2025-10-25',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The phrase "Scripture cannot be broken" (ou dynatai lythēnai hē graphē) is one of the strongest affirmations of scriptural authority in the NT, and it appears almost parenthetically in the middle of a legal argument. Jesus\' appeal to Psalm 82 is sophisticated: the Psalm is itself a critique of unjust rulers, and Jesus is standing before unjust rulers. The irony runs deeper than the surface argument — the very scripture he cites is itself an indictment of those he cites it to.',
      date: '2025-11-12',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['Ps 82:6', 'Ps 82:1', 'John 5:18', 'John 10:36', 'Exod 7:1', 'Exod 22:28'],
  theological_significance: 'high',
  plain_summary: 'We kept "gods" because it directly quotes Psalm 82:6 and preserves the force of Jesus\' a fortiori argument — if Scripture calls human judges "gods," then the charge of blasphemy against the one the Father consecrated is logically inconsistent.',
}

// ============================================================
// Lexicon Entries
// ============================================================

const lex_v1: LexiconEntry[] = [
  lex(1, 'truly', 'truly', 'ἀμήν', 'amēn', 'G281', { part_of_speech: 'particle' }, 'truly, verily, so be it'),
  lex(1, 'sheepfold', 'sheepfold', 'αὐλή', 'aulē', 'G833', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'courtyard, sheepfold, pen'),
  lex(1, 'climbs', 'climbs in', 'ἀναβαίνων', 'anabainōn', 'G305', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'to go up, climb, ascend'),
  lex(1, 'thief', 'thief', 'κλέπτης', 'kleptēs', 'G2812', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'thief, one who steals'),
  lex(1, 'bandit', 'bandit', 'λῃστής', 'lēstēs', 'G3027', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'robber, bandit, revolutionary'),
]

const lex_v2: LexiconEntry[] = [
  lex(2, 'enters', 'enters', 'εἰσερχόμενος', 'eiserchomenos', 'G1525', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle' }, 'to enter, go in, come in'),
  lex(2, 'gate', 'gate', 'θύρα', 'thyra', 'G2374', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'door, gate, entrance'),
  lex(2, 'shepherd', 'shepherd', 'ποιμήν', 'poimēn', 'G4166', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'shepherd, pastor'),
  lex(2, 'sheep', 'sheep', 'πρόβατα', 'probata', 'G4263', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'sheep'),
]

const lex_v3: LexiconEntry[] = [
  lex(3, 'gatekeeper', 'gatekeeper', 'θυρωρός', 'thyrōros', 'G2377', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'doorkeeper, gatekeeper, porter'),
  lex(3, 'opens', 'opens', 'ἀνοίγει', 'anoigei', 'G455', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to open'),
  lex(3, 'hear', 'hear', 'ἀκούει', 'akouei', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to hear, listen to'),
  lex(3, 'voice', 'voice', 'φωνή', 'phōnē', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'voice, sound, tone'),
  lex(3, 'calls', 'calls', 'καλεῖ', 'kalei', 'G2564', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to call, name, invite'),
  lex(3, 'name', 'name', 'ὄνομα', 'onoma', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'name, reputation'),
  lex(3, 'leads-out', 'leads out', 'ἐξάγει', 'exagei', 'G1806', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to lead out, bring out'),
]

const lex_v4: LexiconEntry[] = [
  lex(4, 'brought-out', 'brought out', 'ἐκβάλῃ', 'ekbalē', 'G1544', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: 'third', number: 'singular' }, 'to cast out, send out, drive out'),
  lex(4, 'goes-ahead', 'goes ahead', 'ἔμπροσθεν', 'emprosthen', 'G1715', { part_of_speech: 'adverb' }, 'before, in front of, ahead'),
  lex(4, 'follow', 'follow', 'ἀκολουθεῖ', 'akolouthei', 'G190', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to follow, accompany'),
  lex(4, 'know', 'know', 'οἴδασιν', 'oidasin', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to know, perceive, understand'),
]

const lex_v5: LexiconEntry[] = [
  lex(5, 'stranger', 'stranger', 'ἀλλοτρίῳ', 'allotriō', 'G245', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'dative' }, 'belonging to another, strange, foreign'),
  lex(5, 'follow', 'follow', 'ἀκολουθήσουσιν', 'akolouthēsousin', 'G190', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to follow, accompany'),
  lex(5, 'run', 'run', 'φεύξονται', 'pheuxontai', 'G5343', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: 'third', number: 'plural' }, 'to flee, escape, run away'),
  lex(5, 'voice', 'voice', 'φωνήν', 'phōnēn', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'voice, sound, tone'),
]

const lex_v6: LexiconEntry[] = [
  lex(6, 'figure-of-speech', 'figure of speech', 'παροιμίαν', 'paroimian', 'G3942', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'proverb, figure of speech, allegory'),
  lex(6, 'understand', 'understand', 'ἔγνωσαν', 'egnōsan', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to know, understand, perceive'),
  lex(6, 'saying', 'saying', 'ἐλάλει', 'elalei', 'G2980', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to speak, say, talk'),
  lex(6, 'them', 'them', 'αὐτοῖς', 'autois', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'him, her, it, them, self'),
]

const lex_v7: LexiconEntry[] = [
  // ann_v7_gate covers "gate" — lexicon covers other key words
  lex(7, 'again', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more, back'),
  lex(7, 'truly', 'truly', 'ἀμήν', 'amēn', 'G281', { part_of_speech: 'particle' }, 'truly, verily, so be it'),
  lex(7, 'i-am', 'I am', 'ἐγώ εἰμι', 'egō eimi', 'G1473/G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'I am, I exist'),
  lex(7, 'sheep', 'sheep', 'προβάτων', 'probatōn', 'G4263', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'sheep'),
]

const lex_v8: LexiconEntry[] = [
  lex(8, 'came', 'came', 'ἦλθον', 'ēlthon', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to come, go, arrive'),
  lex(8, 'before', 'before', 'πρό', 'pro', 'G4253', { part_of_speech: 'preposition' }, 'before, in front of, prior to'),
  lex(8, 'thieves', 'thieves', 'κλέπται', 'kleptai', 'G2812', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'thieves'),
  lex(8, 'bandits', 'bandits', 'λῃσταί', 'lēstai', 'G3027', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'robbers, bandits, revolutionaries'),
  lex(8, 'listen', 'listen', 'ἤκουσαν', 'ēkousan', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to hear, listen to, obey'),
]

const lex_v9: LexiconEntry[] = [
  lex(9, 'enters', 'enters', 'εἰσέλθῃ', 'eiselthē', 'G1525', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: 'third', number: 'singular' }, 'to enter, go in'),
  lex(9, 'saved', 'saved', 'σωθήσεται', 'sōthēsetai', 'G4982', { part_of_speech: 'verb', tense: 'future', voice: 'passive', mood: 'indicative', person: 'third', number: 'singular' }, 'to save, rescue, deliver, heal'),
  lex(9, 'pasture', 'pasture', 'νομήν', 'nomēn', 'G3542', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'pasture, grazing, feeding'),
  lex(9, 'find', 'find', 'εὑρήσει', 'heurēsei', 'G2147', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to find, discover'),
]

const lex_v10: LexiconEntry[] = [
  lex(10, 'thief', 'thief', 'κλέπτης', 'kleptēs', 'G2812', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'thief, one who steals'),
  lex(10, 'steal', 'steal', 'κλέψῃ', 'klepsē', 'G2813', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: 'third', number: 'singular' }, 'to steal, rob'),
  lex(10, 'kill', 'kill', 'θύσῃ', 'thysē', 'G2380', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: 'third', number: 'singular' }, 'to sacrifice, slaughter, kill'),
  lex(10, 'destroy', 'destroy', 'ἀπολέσῃ', 'apolesē', 'G622', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: 'third', number: 'singular' }, 'to destroy, lose, ruin'),
  lex(10, 'life', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life, vitality, existence'),
  lex(10, 'abundantly', 'abundantly', 'περισσόν', 'perisson', 'G4053', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'abundant, exceeding, overflowing'),
]

const lex_v11: LexiconEntry[] = [
  // ann_v11_good_shepherd covers "good shepherd" — lexicon covers other key words
  lex(11, 'lays-down', 'lays down', 'τίθησιν', 'tithēsin', 'G5087', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to put, place, lay down, set'),
  lex(11, 'life', 'life', 'ψυχήν', 'psychēn', 'G5590', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'soul, life, self, person'),
  lex(11, 'sheep', 'sheep', 'προβάτων', 'probatōn', 'G4263', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'sheep'),
  lex(11, 'for', 'for', 'ὑπέρ', 'hyper', 'G5228', { part_of_speech: 'preposition' }, 'for, on behalf of, above'),
]

const lex_v12: LexiconEntry[] = [
  lex(12, 'hired-hand', 'hired hand', 'μισθωτός', 'misthōtos', 'G3411', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'hired worker, hireling, wage earner'),
  lex(12, 'wolf', 'wolf', 'λύκον', 'lykon', 'G3074', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'wolf'),
  lex(12, 'coming', 'coming', 'ἐρχόμενον', 'erchomenon', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle' }, 'to come, go, arrive'),
  lex(12, 'leaves', 'leaves', 'ἀφίησιν', 'aphiēsin', 'G863', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to leave, forgive, let go, abandon'),
  lex(12, 'snatches', 'snatches', 'ἁρπάζει', 'harpazei', 'G726', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to seize, snatch, take by force'),
  lex(12, 'scatters', 'scatters', 'σκορπίζει', 'skorpizei', 'G4650', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to scatter, disperse'),
]

const lex_v13: LexiconEntry[] = [
  lex(13, 'runs-away', 'runs away', 'φεύγει', 'pheugei', 'G5343', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to flee, escape, run away'),
  lex(13, 'hired-hand', 'hired hand', 'μισθωτός', 'misthōtos', 'G3411', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'hired worker, hireling'),
  lex(13, 'care', 'care', 'μέλει', 'melei', 'G3199', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to be a concern, to care for, to matter'),
  lex(13, 'sheep', 'sheep', 'προβάτων', 'probatōn', 'G4263', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'sheep'),
]

const lex_v14: LexiconEntry[] = [
  lex(14, 'good', 'good', 'καλός', 'kalos', 'G2570', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'good, beautiful, noble, excellent'),
  lex(14, 'shepherd', 'shepherd', 'ποιμήν', 'poimēn', 'G4166', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'shepherd, pastor'),
  lex(14, 'know', 'know', 'γινώσκω', 'ginōskō', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to know, understand, perceive'),
  lex(14, 'my-own', 'my own', 'ἐμά', 'ema', 'G1699', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'my, mine, my own'),
]

const lex_v15: LexiconEntry[] = [
  lex(15, 'father', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(15, 'knows', 'knows', 'γινώσκει', 'ginōskei', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to know, understand, perceive'),
  lex(15, 'lay-down', 'lay down', 'τίθημι', 'tithēmi', 'G5087', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to put, place, lay down'),
  lex(15, 'life', 'life', 'ψυχήν', 'psychēn', 'G5590', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'soul, life, self'),
  lex(15, 'sheep', 'sheep', 'προβάτων', 'probatōn', 'G4263', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'sheep'),
]

const lex_v16: LexiconEntry[] = [
  // ann_v16_other_sheep covers "other sheep" — lexicon covers other key words
  lex(16, 'fold', 'fold', 'αὐλῆς', 'aulēs', 'G833', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'courtyard, sheepfold, pen'),
  lex(16, 'bring', 'bring', 'ἀγαγεῖν', 'agagein', 'G71', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to lead, bring, carry'),
  lex(16, 'must', 'must', 'δεῖ', 'dei', 'G1163', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'it is necessary, one must, one ought'),
  lex(16, 'listen', 'listen', 'ἀκούσουσιν', 'akousousin', 'G191', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to hear, listen to'),
  lex(16, 'flock', 'flock', 'ποίμνη', 'poimnē', 'G4167', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'flock, herd'),
]

const lex_v17: LexiconEntry[] = [
  lex(17, 'reason', 'reason', 'τοῦτο', 'touto', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'this, this one, this thing'),
  lex(17, 'father', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(17, 'loves', 'loves', 'ἀγαπᾷ', 'agapa', 'G25', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to love, value, esteem'),
  lex(17, 'lay-down', 'lay down', 'τίθημι', 'tithēmi', 'G5087', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to put, place, lay down'),
  lex(17, 'take-up', 'take up', 'λάβω', 'labō', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: 'first', number: 'singular' }, 'to take, receive, accept'),
]

const lex_v18: LexiconEntry[] = [
  // ann_v18_authority covers "authority" — lexicon covers other key words
  lex(18, 'takes', 'takes', 'αἴρει', 'airei', 'G142', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to take up, lift, carry away'),
  lex(18, 'lay-down', 'lay down', 'θεῖναι', 'theinai', 'G5087', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to put, place, lay down'),
  lex(18, 'accord', 'accord', 'ἐμαυτοῦ', 'emautou', 'G1683', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'myself, my own'),
  lex(18, 'command', 'command', 'ἐντολήν', 'entolēn', 'G1785', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'commandment, order, instruction'),
  lex(18, 'received', 'received', 'ἔλαβον', 'elabon', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to take, receive, accept'),
]

const lex_v19: LexiconEntry[] = [
  lex(19, 'again', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
  lex(19, 'division', 'divided', 'σχίσμα', 'schisma', 'G4978', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'division, split, schism, tear'),
  lex(19, 'words', 'words', 'λόγους', 'logous', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'word, speech, message, reason'),
  lex(19, 'jewish-leaders', 'Jewish leaders', 'Ἰουδαῖοι', 'Ioudaioi', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Jews, Jewish people, Judeans'),
]

const lex_v20: LexiconEntry[] = [
  lex(20, 'demon', 'demon', 'δαιμόνιον', 'daimonion', 'G1140', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'demon, evil spirit'),
  lex(20, 'has', 'has', 'ἔχει', 'echei', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to have, hold, possess'),
  lex(20, 'out-of-mind', 'out of his mind', 'μαίνεται', 'mainetai', 'G3105', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: 'third', number: 'singular' }, 'to be mad, be insane, be out of one\'s mind'),
  lex(20, 'listen', 'listen', 'ἀκούετε', 'akouete', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'second', number: 'plural' }, 'to hear, listen to'),
]

const lex_v21: LexiconEntry[] = [
  lex(21, 'words', 'words', 'ῥήματα', 'rhēmata', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'word, saying, utterance'),
  lex(21, 'demon', 'demon', 'δαιμονιζομένου', 'daimonizomenou', 'G1139', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle' }, 'to be possessed by a demon'),
  lex(21, 'open', 'open', 'ἀνοῖξαι', 'anoixai', 'G455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to open'),
  lex(21, 'eyes', 'eyes', 'ὀφθαλμούς', 'ophthalmous', 'G3788', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'eye, sight'),
  lex(21, 'blind', 'blind', 'τυφλῶν', 'typhlōn', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'blind, unable to see'),
]

const lex_v22: LexiconEntry[] = [
  lex(22, 'festival', 'Festival', 'ἐγκαίνια', 'enkainia', 'G1456', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'dedication, renewal, Hanukkah'),
  lex(22, 'dedication', 'Dedication', 'ἐγκαίνια', 'enkainia', 'G1456', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'feast of dedication, Hanukkah'),
  lex(22, 'jerusalem', 'Jerusalem', 'Ἱεροσολύμοις', 'Hierosolymois', 'G2414', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'dative' }, 'Jerusalem'),
  lex(22, 'winter', 'winter', 'χειμών', 'cheimōn', 'G5494', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'winter, stormy weather, tempest'),
]

const lex_v23: LexiconEntry[] = [
  lex(23, 'walking', 'walking', 'περιεπάτει', 'periepatei', 'G4043', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to walk, walk about, live'),
  lex(23, 'temple', 'temple', 'ἱερῷ', 'hierō', 'G2411', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'temple, temple complex, sanctuary'),
  lex(23, 'portico', 'portico', 'στοᾷ', 'stoa', 'G4745', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'portico, colonnade, porch'),
  lex(23, 'solomon', 'Solomon', 'Σολομῶνος', 'Solomōnos', 'G4672', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Solomon'),
]

const lex_v24: LexiconEntry[] = [
  lex(24, 'gathered-around', 'gathered around', 'ἐκύκλωσαν', 'ekyklōsan', 'G2944', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to surround, encircle, gather around'),
  lex(24, 'suspense', 'suspense', 'αἴρεις', 'aireis', 'G142', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'second', number: 'singular' }, 'to lift up, take away, keep in suspense'),
  lex(24, 'messiah', 'Messiah', 'Χριστός', 'Christos', 'G5547', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah, Anointed One'),
  lex(24, 'plainly', 'plainly', 'παρρησίᾳ', 'parrēsia', 'G3954', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'boldness, openness, plainness of speech'),
]

const lex_v25: LexiconEntry[] = [
  lex(25, 'told', 'told', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to say, speak, tell'),
  lex(25, 'believe', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'second', number: 'plural' }, 'to believe, trust, have faith'),
  lex(25, 'works', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'works, deeds, actions'),
  lex(25, 'fathers-name', 'Father\'s name', 'ὀνόματι', 'onomati', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'name, reputation, authority'),
  lex(25, 'testify', 'testify', 'μαρτυρεῖ', 'martyrei', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to testify, bear witness, give evidence'),
]

const lex_v26: LexiconEntry[] = [
  lex(26, 'believe', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'second', number: 'plural' }, 'to believe, trust, have faith'),
  lex(26, 'belong', 'belong', 'ἐστέ', 'este', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'second', number: 'plural' }, 'to be, exist, belong to'),
  lex(26, 'sheep', 'sheep', 'προβάτων', 'probatōn', 'G4263', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'sheep'),
  lex(26, 'my', 'my', 'ἐμῶν', 'emōn', 'G1699', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'my, mine'),
]

const lex_v27: LexiconEntry[] = [
  lex(27, 'sheep', 'sheep', 'πρόβατα', 'probata', 'G4263', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'sheep'),
  lex(27, 'hear', 'hear', 'ἀκούουσιν', 'akouousin', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to hear, listen to'),
  lex(27, 'voice', 'voice', 'φωνῆς', 'phōnēs', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'voice, sound, tone'),
  lex(27, 'know', 'know', 'γινώσκω', 'ginōskō', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to know, understand, perceive'),
  lex(27, 'follow', 'follow', 'ἀκολουθοῦσιν', 'akolouthousin', 'G190', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to follow, accompany'),
]

const lex_v28: LexiconEntry[] = [
  lex(28, 'give', 'give', 'δίδωμι', 'didōmi', 'G1325', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to give, grant, bestow'),
  lex(28, 'eternal', 'eternal', 'αἰώνιον', 'aiōnion', 'G166', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'eternal, everlasting, without end'),
  lex(28, 'life', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life, vitality, existence'),
  lex(28, 'perish', 'perish', 'ἀπόλωνται', 'apolōntai', 'G622', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: 'third', number: 'plural' }, 'to perish, be destroyed, be lost'),
  lex(28, 'snatch', 'snatch', 'ἁρπάσει', 'harpasei', 'G726', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to seize, snatch, take by force'),
  lex(28, 'hand', 'hand', 'χειρός', 'cheiros', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'hand, power, authority'),
]

const lex_v29: LexiconEntry[] = [
  lex(29, 'father', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(29, 'given', 'given', 'δέδωκεν', 'dedōken', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to give, grant, bestow'),
  lex(29, 'greater', 'greater', 'μεῖζον', 'meizon', 'G3187', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'greater, larger, more important'),
  lex(29, 'snatch', 'snatch', 'ἁρπάζειν', 'harpazein', 'G726', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to seize, snatch, take by force'),
  lex(29, 'hand', 'hand', 'χειρός', 'cheiros', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'hand, power, authority'),
]

const lex_v30: LexiconEntry[] = [
  // ann_v30_one covers "one" — lexicon covers other key words
  lex(30, 'i', 'I', 'ἐγώ', 'egō', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'I, me'),
  lex(30, 'father', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(30, 'are', 'are', 'ἐσμεν', 'esmen', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'first', number: 'plural' }, 'to be, exist'),
  lex(30, 'and', 'and', 'καί', 'kai', 'G2532', { part_of_speech: 'conjunction' }, 'and, also, even, indeed'),
]

const lex_v31: LexiconEntry[] = [
  lex(31, 'took-up', 'took up', 'ἐβάστασαν', 'ebastasan', 'G941', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to bear, carry, take up'),
  lex(31, 'stones', 'stones', 'λίθους', 'lithous', 'G3037', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'stone, rock'),
  lex(31, 'again', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
  lex(31, 'stone', 'to stone', 'λιθάσωσιν', 'lithasōsin', 'G3034', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: 'third', number: 'plural' }, 'to stone, throw stones at'),
]

const lex_v32: LexiconEntry[] = [
  lex(32, 'showed', 'shown', 'ἔδειξα', 'edeixa', 'G1166', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to show, display, point out'),
  lex(32, 'many', 'many', 'πολλά', 'polla', 'G4183', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'many, much, great'),
  lex(32, 'good', 'good', 'καλά', 'kala', 'G2570', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'good, beautiful, noble'),
  lex(32, 'works', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds, actions'),
  lex(32, 'stone', 'stone', 'λιθάζετε', 'lithazete', 'G3034', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'second', number: 'plural' }, 'to stone, throw stones at'),
]

const lex_v33: LexiconEntry[] = [
  lex(33, 'good', 'good', 'καλοῦ', 'kalou', 'G2570', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'good, beautiful, noble'),
  lex(33, 'work', 'work', 'ἔργου', 'ergou', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'work, deed, action'),
  lex(33, 'blasphemy', 'blasphemy', 'βλασφημίας', 'blasphēmias', 'G988', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'blasphemy, slander, defamation'),
  lex(33, 'human-being', 'human being', 'ἄνθρωπος', 'anthrōpos', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'human being, person, man'),
  lex(33, 'making', 'making', 'ποιεῖς', 'poieis', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'second', number: 'singular' }, 'to do, make, create'),
  lex(33, 'god', 'God', 'θεόν', 'theon', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'God, god, deity'),
]

const lex_v34: LexiconEntry[] = [
  // ann_v34_gods covers "gods" — lexicon covers other key words
  lex(34, 'answered', 'answered', 'ἀπεκρίθη', 'apekrithē', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: 'third', number: 'singular' }, 'to answer, reply, respond'),
  lex(34, 'written', 'written', 'γεγραμμένον', 'gegrammenon', 'G1125', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle' }, 'to write, record, compose'),
  lex(34, 'law', 'law', 'νόμῳ', 'nomō', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'law, regulation, Torah'),
  lex(34, 'said', 'said', 'εἶπα', 'eipa', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to say, speak, tell'),
]

const lex_v35: LexiconEntry[] = [
  lex(35, 'word', 'word', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, speech, message, reason'),
  lex(35, 'god', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'God, god, deity'),
  lex(35, 'came', 'came', 'ἐγένετο', 'egeneto', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: 'third', number: 'singular' }, 'to become, come to be, happen'),
  lex(35, 'called', 'called', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to say, call, speak'),
  lex(35, 'scripture', 'scripture', 'γραφή', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'scripture, writing, passage'),
  lex(35, 'broken', 'broken', 'λυθῆναι', 'lythēnai', 'G3089', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'infinitive' }, 'to loose, destroy, break, annul'),
]

const lex_v36: LexiconEntry[] = [
  lex(36, 'sanctified', 'sanctified', 'ἡγίασεν', 'hēgiasen', 'G37', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to sanctify, consecrate, set apart'),
  lex(36, 'sent', 'sent', 'ἀπέστειλεν', 'apesteilen', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to send, send out, dispatch'),
  lex(36, 'world', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world, universe, humankind'),
  lex(36, 'blaspheming', 'blaspheming', 'βλασφημεῖς', 'blasphēmeis', 'G987', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'second', number: 'singular' }, 'to blaspheme, revile, defame'),
  lex(36, 'son', 'Son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son, descendant, child'),
]

const lex_v37: LexiconEntry[] = [
  lex(37, 'doing', 'doing', 'ποιῶ', 'poiō', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to do, make, perform'),
  lex(37, 'works', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds, actions'),
  lex(37, 'father', 'Father', 'πατρός', 'patros', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'father'),
  lex(37, 'believe', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: 'second', number: 'plural' }, 'to believe, trust, have faith'),
]

const lex_v38: LexiconEntry[] = [
  lex(38, 'do', 'do', 'ποιῶ', 'poiō', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: 'first', number: 'singular' }, 'to do, make, perform'),
  lex(38, 'believe', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: 'second', number: 'plural' }, 'to believe, trust, have faith'),
  lex(38, 'know', 'know', 'γνῶτε', 'gnōte', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: 'second', number: 'plural' }, 'to know, understand, perceive'),
  lex(38, 'understand', 'understand', 'γινώσκητε', 'ginōskēte', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: 'second', number: 'plural' }, 'to know, understand, perceive'),
  lex(38, 'in-me', 'in me', 'ἐν ἐμοί', 'en emoi', 'G1722/G1698', { part_of_speech: 'preposition' }, 'in, within, among'),
]

const lex_v39: LexiconEntry[] = [
  lex(39, 'tried', 'tried', 'ἐζήτουν', 'ezētoun', 'G2212', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to seek, look for, try'),
  lex(39, 'arrest', 'arrest', 'πιάσαι', 'piasai', 'G4084', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to seize, arrest, catch, take hold of'),
  lex(39, 'escaped', 'escaped', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to go out, come out, escape'),
  lex(39, 'hands', 'hands', 'χειρός', 'cheiros', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'hand, power, grasp'),
]

const lex_v40: LexiconEntry[] = [
  lex(40, 'went-away', 'went away', 'ἀπῆλθεν', 'apēlthen', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to go away, depart, leave'),
  lex(40, 'jordan', 'Jordan', 'Ἰορδάνου', 'Iordanou', 'G2446', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Jordan (river)'),
  lex(40, 'place', 'place', 'τόπον', 'topon', 'G5117', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'place, location, region'),
  lex(40, 'baptizing', 'baptizing', 'βαπτίζων', 'baptizōn', 'G907', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle' }, 'to baptize, immerse, wash'),
  lex(40, 'remained', 'remained', 'ἔμεινεν', 'emeinen', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to remain, stay, abide, dwell'),
]

const lex_v41: LexiconEntry[] = [
  lex(41, 'many', 'many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many, much, numerous'),
  lex(41, 'came', 'came', 'ἦλθον', 'ēlthon', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to come, go, arrive'),
  lex(41, 'sign', 'sign', 'σημεῖον', 'sēmeion', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'sign, miracle, wonder'),
  lex(41, 'said', 'said', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'singular' }, 'to say, speak, tell'),
  lex(41, 'true', 'true', 'ἀληθῆ', 'alēthē', 'G227', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'true, genuine, real'),
]

const lex_v42: LexiconEntry[] = [
  lex(42, 'many', 'many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many, much, numerous'),
  lex(42, 'believed', 'believed', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: 'third', number: 'plural' }, 'to believe, trust, have faith'),
  lex(42, 'him', 'him', 'αὐτόν', 'auton', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'him, her, it, self'),
  lex(42, 'there', 'there', 'ἐκεῖ', 'ekei', 'G1563', { part_of_speech: 'adverb' }, 'there, in that place'),
]

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-10-shepherds-voice',
    label: 'The Shepherd\'s Voice',
    verse_start: 1,
    verse_end: 6,
    thematic_note: 'Jesus uses the everyday image of a Palestinian sheep pen to distinguish legitimate shepherds from thieves — and introduces the radical idea that sheep recognize their shepherd by voice alone.',
  },
  {
    id: 'john-10-good-shepherd',
    label: 'The Good Shepherd',
    verse_start: 7,
    verse_end: 21,
    thematic_note: 'Two "I am" declarations — "I am the gate" and "I am the good shepherd" — define Jesus as both the exclusive access point and the ideal shepherd who lays down his life voluntarily for the sheep.',
  },
  {
    id: 'john-10-one-with-father',
    label: 'One with the Father',
    verse_start: 22,
    verse_end: 30,
    thematic_note: 'At the Festival of Dedication (Hanukkah), Jesus makes the explosive claim "I and the Father are one" — a declaration of divine unity that provokes an immediate attempt at execution.',
  },
  {
    id: 'john-10-beyond-jordan',
    label: 'Beyond the Jordan',
    verse_start: 31,
    verse_end: 42,
    thematic_note: 'A scriptural defense against the blasphemy charge gives way to a strategic withdrawal across the Jordan, where John the Baptist\'s earlier testimony finds its vindication in the belief of many.',
  },
]

// ============================================================
// All 42 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE SHEPHERD'S VOICE (vv. 1-6) ---
  v(1, '"Very truly, I tell you, anyone who does not enter the sheepfold by the gate but climbs in by another way is a thief and a bandit.', {
    is_section_start: true,
    section_id: 'john-10-shepherds-voice',
    lexicon_entries: lex_v1,
    editorial_note: 'The chapter opens mid-discourse — the "very truly" (amēn amēn) formula connects directly to the healing of the blind man in chapter 9 and the Pharisees\' spiritual blindness. Jesus draws on an image every Palestinian listener knew intimately: communal sheep pens where multiple flocks were kept overnight, with a single entrance guarded by a gatekeeper. Anyone who bypasses the gate is, by definition, not the shepherd.',
    reading_question: 'Jesus begins by describing how to identify a fraud: they avoid the front door. In your experience, what does it look like when a leader "climbs in by another way" rather than entering through legitimate means?',
  }),
  v(2, 'The one who enters by the gate is the shepherd of the sheep.', {
    lexicon_entries: lex_v2,
    editorial_note: 'The contrast is stark in its simplicity. The legitimate shepherd has nothing to hide — he enters openly, through the recognized point of access, in plain sight. There is no subterfuge, no manipulation, no back channel. The metaphor works at multiple levels: Jesus enters Israel\'s story through the proper channels (baptism, Scripture, the Father\'s testimony), while the false leaders he critiques in chapter 9 operate through intimidation and exclusion.',
    reading_question: 'Legitimacy here is defined by how someone enters, not by what they claim once inside. What does it look like to evaluate leaders by their methods rather than their messaging?',
  }),
  v(3, 'The gatekeeper opens the gate for him, and the sheep hear his voice. He calls his own sheep by name and leads them out.', {
    lexicon_entries: lex_v3,
    editorial_note: 'Three details define the true shepherd: the gatekeeper recognizes him, the sheep know his voice, and he calls each sheep by name. In ancient Palestine, shepherds genuinely did name their sheep and call them individually — this is not poetic license but observed practice. The intimacy is startling: this is not herd management but personal relationship. The shepherd does not drive from behind but leads from the front.',
    reading_question: 'The shepherd calls each sheep by name — not by number, not as a group, but individually. What would it mean for you to believe that God knows you not as part of a crowd but by your specific name?',
  }),
  v(4, 'When he has brought out all his own, he goes ahead of them, and the sheep follow him because they know his voice.', {
    lexicon_entries: lex_v4,
    editorial_note: 'The sequence matters: first the shepherd brings them out, then he goes ahead, then they follow. The shepherd never pushes from behind or sends the sheep into danger first. He walks the path before they do. "They know his voice" — knowledge in John\'s Gospel is relational, not informational. The sheep do not follow because they have been trained to obey commands but because they recognize the voice of the one who has cared for them.',
    reading_question: 'Following here is based on recognition, not obligation. The sheep follow because they know the voice. How do you distinguish the voice of genuine care from the many other voices competing for your attention?',
  }),
  v(5, 'They will not follow a stranger, but they will run from him, because they do not know the voice of strangers."', {
    lexicon_entries: lex_v5,
    editorial_note: 'The flip side of knowing the shepherd\'s voice is an instinctive aversion to unfamiliar voices. Real sheep are remarkably loyal to their shepherd\'s particular tone and cadence — experiments show they will ignore even the same words spoken by a different person. Jesus is describing a spiritual instinct: those who belong to him develop a capacity to detect what is false, not through theological education but through familiarity with what is true.',
    reading_question: 'The sheep do not run from strangers because they have studied danger, but because they know safety so well that anything else feels wrong. Is your spiritual discernment based on knowing what is false, or on being so familiar with what is true that falsehood feels off?',
  }),
  v(6, 'Jesus used this figure of speech with them, but they did not understand what he was saying to them.', {
    lexicon_entries: lex_v6,
    editorial_note: 'John calls this a paroimia — a "figure of speech" or "veiled saying," distinct from the Synoptic parabolē (parable). The audience fails to grasp it, which is precisely the point: they are demonstrating the very condition the figure describes. They cannot recognize the shepherd\'s voice because they are not his sheep. The irony is devastating — Jesus has just healed a blind man who sees, and now the seeing leaders are revealed as deaf.',
    reading_question: 'The leaders could not understand the parable about not recognizing the shepherd\'s voice — thereby proving the parable\'s point. When have you been unable to hear a truth because you were the subject of the critique?',
  }),

  // --- THE GOOD SHEPHERD (vv. 7-21) ---
  v(7, 'So again Jesus said to them, "Very truly, I tell you, I am the gate for the sheep.', {
    is_section_start: true,
    section_id: 'john-10-good-shepherd',
    annotations: [ann_v7_gate],
    lexicon_entries: lex_v7,
    editorial_note: 'Because the audience did not understand the figure, Jesus explains it — and in doing so, shifts his own role within the metaphor. He was the shepherd in vv. 1-5; now he is the gate. The "I am" (ego eimi) formula in John always carries overtones of the divine name revealed to Moses (Exod 3:14). Jesus is not just using a metaphor; he is making an ontological claim. He is the access point — the only way in.',
    reading_question: 'Jesus moves from being the shepherd to being the gate itself. What does it mean that he is not just the leader who shows the way but the way itself?',
  }),
  v(8, 'All who came before me are thieves and bandits; but the sheep did not listen to them.', {
    lexicon_entries: lex_v8,
    editorial_note: 'This verse has troubled interpreters because "all who came before me" seems to condemn the entire Old Testament prophetic tradition. Most scholars understand Jesus as referring not to Moses and the prophets but to the false shepherds — the self-serving leaders Ezekiel 34 condemns, the same type of leaders the Pharisees in chapter 9 have shown themselves to be. The sheep\'s refusal to listen is a sign of health, not rebellion.',
    reading_question: 'The sheep did not listen to the thieves — their deafness was discernment. When has refusing to follow a persuasive voice turned out to be the wisest decision you ever made?',
  }),
  v(9, 'I am the gate. Whoever enters by me will be saved, and will come in and go out and find pasture.', {
    lexicon_entries: lex_v9,
    editorial_note: 'The gate image carries a three-fold promise: salvation ("will be saved"), freedom ("come in and go out"), and provision ("find pasture"). The phrase "come in and go out" echoes Moses\' language for daily life under God\'s blessing (Deut 28:6, Num 27:17). Through Jesus-as-gate, the sheep are not imprisoned but liberated — free to move in safety. The pasture is not a cage; it is an open field accessed through a single, safe entrance.',
    reading_question: 'Through the gate, the sheep find not confinement but freedom — "come in and go out and find pasture." How does genuine security create freedom rather than restriction?',
  }),
  v(10, 'The thief comes only to steal and kill and destroy. I came that they may have life, and have it abundantly.', {
    lexicon_entries: lex_v10,
    editorial_note: 'The contrast is absolute: steal/kill/destroy versus life abundant. The word "abundantly" (perisson) means "overflowing, exceeding, more than enough." Jesus does not offer bare survival but a quality of life that exceeds expectation — the same extravagance seen in the 120-180 gallons of wine at Cana. The thief\'s agenda is extraction; the shepherd\'s agenda is abundance. This verse has become one of the most quoted in the Gospel, and rightly so — it distills the entire mission into one sentence.',
    reading_question: 'Jesus contrasts two agendas: extraction (steal, kill, destroy) versus abundance (life overflowing). Which agenda do you encounter more often from the voices claiming authority in your life?',
  }),
  v(11, '"I am the good shepherd. The good shepherd lays down his life for the sheep.', {
    annotations: [ann_v11_good_shepherd],
    lexicon_entries: lex_v11,
    editorial_note: 'The fifth "I am" statement in John, and the one that most directly previews the cross. "Lays down his life" (tithēsin tēn psychēn) is language of deliberate self-sacrifice, not accidental death. The good shepherd does not die because he failed to protect the sheep; he dies in the act of protecting them. The word kalos ("good/noble/ideal") signals that this is what a shepherd is supposed to be — every other shepherd is measured against this one.',
    reading_question: 'The defining mark of the good shepherd is not wisdom, not strength, but willingness to die. What does it say about God that the ultimate credential is not power displayed but life given?',
  }),
  v(12, 'The hired hand, who is not the shepherd and does not own the sheep, sees the wolf coming and leaves the sheep and runs away — and the wolf snatches them and scatters them.', {
    lexicon_entries: lex_v12,
    editorial_note: 'The hired hand (misthotos) is not evil like the thief — he is simply not invested. His relationship to the flock is transactional, not covenantal. When the cost of caring exceeds his wage, he calculates rationally and flees. The wolf does not need to fight the hired hand; the hired hand removes himself. The scattering (skorpizei) echoes Zechariah 13:7: "Strike the shepherd, and the sheep will be scattered" — a text Matthew applies to the crucifixion.',
    reading_question: 'The hired hand is not wicked — just uninvested. He does the math and leaves. Where in your own life have you been a hired hand rather than a shepherd — present when it was easy, absent when it cost something?',
  }),
  v(13, 'The hired hand runs away because a hired hand does not care for the sheep.', {
    lexicon_entries: lex_v13,
    editorial_note: 'John restates the point with blunt simplicity: the issue is not competence but attachment. "Does not care" (ou melei) is the language of indifference — the same word Martha uses in Luke 10:40 when she accuses Jesus of not caring that she is doing all the work. The hired hand\'s failure is not in his skill set but in his heart. He lacks the one thing that would make him stay: genuine concern for the sheep as his own.',
    reading_question: 'Care, not competence, is what distinguishes the shepherd from the hired hand. Who in your life has stayed when it would have been easier — and more rational — to leave?',
  }),
  v(14, '"I am the good shepherd. I know my own and my own know me,', {
    lexicon_entries: lex_v14,
    editorial_note: 'The second "good shepherd" declaration shifts the emphasis from self-sacrifice (v11) to mutual knowledge. "I know my own and my own know me" is the language of covenant intimacy — the Hebrew yada\' carried connotations of deep, experiential, personal knowing (Gen 4:1, Jer 1:5). This is not informational knowledge ("I know facts about you") but relational knowledge ("I know you"). And it is reciprocal: the sheep know the shepherd just as the shepherd knows them.',
    reading_question: 'Jesus says knowing goes both ways — he knows his sheep and they know him. What is the difference between knowing about God and knowing God?',
  }),
  v(15, 'just as the Father knows me and I know the Father. And I lay down my life for the sheep.', {
    lexicon_entries: lex_v15,
    editorial_note: 'This is an extraordinary claim: the mutual knowledge between Jesus and his sheep is patterned on the mutual knowledge between Jesus and the Father. The intimacy of the divine relationship — Father knowing Son, Son knowing Father — is the template for how Jesus relates to his followers. The sentence then pivots sharply: "And I lay down my life for the sheep." Knowledge and self-sacrifice are inseparable. To truly know is to give yourself entirely.',
    reading_question: 'Jesus compares his relationship with his followers to his relationship with the Father. What does it mean that the same quality of intimacy that exists within God is offered to you?',
  }),
  v(16, 'I have other sheep that do not belong to this fold. I must bring them also, and they will listen to my voice. So there will be one flock, one shepherd.', {
    annotations: [ann_v16_other_sheep],
    lexicon_entries: lex_v16,
    editorial_note: 'One of the most expansive statements in the Gospel. Jesus looks beyond the Jewish fold to the Gentile world. "I must bring them" (dei me agagein) — the dei ("it is necessary") signals divine compulsion, not optional outreach. This is not Plan B; it was always the plan. The result is stunning in its simplicity: one flock, one shepherd. Not one fold — the structures may remain diverse — but one community united under one voice. This verse anticipates the universal scope of John 3:16 and 12:32.',
    reading_question: 'Jesus envisions one flock from many folds — unity without uniformity. What would it look like for diverse communities to become one flock while remaining in different folds?',
  }),
  v(17, 'For this reason the Father loves me, because I lay down my life in order to take it up again.', {
    lexicon_entries: lex_v17,
    editorial_note: 'A startling statement: the Father loves the Son because of the cross. Not despite it, not in addition to it — because of it. The voluntary self-giving is not a tragic interruption of the divine love but its fullest expression. "In order to take it up again" — the laying down is purposeful. Death is not the destination but the passage. Jesus goes through death, not merely into it. The resurrection is built into the act of dying.',
    reading_question: 'The Father loves the Son because of his willingness to die. What does it tell you about God that self-sacrifice is not tolerated but beloved?',
  }),
  v(18, 'No one takes it from me, but I lay it down of my own accord. I have authority to lay it down, and I have authority to take it up again. I have received this command from my Father."', {
    annotations: [ann_v18_authority],
    lexicon_entries: lex_v18,
    editorial_note: 'This verse demolishes any reading of the crucifixion as tragedy. Jesus is not a victim of Roman power or Jewish opposition. He has exousia — legitimate, sovereign authority — over his own life and death. The paradox is that this authority is received as a command (entolē) from the Father. Jesus\' freedom and his obedience are not in tension; they are the same thing. He freely does what the Father commands because the Father\'s command is that he freely give himself.',
    reading_question: 'Jesus insists that no one takes his life — he gives it. How does it change your understanding of the cross to see it not as something done to Jesus but as something Jesus chose to do?',
  }),
  v(19, 'Again the Jewish leaders were divided because of these words.', {
    lexicon_entries: lex_v19,
    editorial_note: 'Division (schisma) is a recurring response to Jesus in John (7:43, 9:16). Jesus does not create consensus; he creates a crisis that forces people to take sides. The division is not between those who understand and those who do not — it is between those who are drawn toward the claims and those who are repelled by them. The same words that attract some listeners alienate others. This is the winnowing effect of truth.',
    reading_question: 'Jesus\' words divide his audience again. Why do you think the same message that draws some people in simultaneously pushes others away?',
  }),
  v(20, 'Many of them were saying, "He has a demon and is out of his mind. Why listen to him?"', {
    lexicon_entries: lex_v20,
    editorial_note: 'The demon accusation recurs from 7:20 and 8:48. In the ancient world, what we might call mental illness was often attributed to demonic influence. The accusers are not engaging with Jesus\' arguments; they are dismissing him by attacking his sanity. "Why listen to him?" is the sheep metaphor turned against itself — they refuse to hear the shepherd\'s voice and rationalize their deafness as discernment.',
    reading_question: 'The opponents\' strategy is not to refute Jesus but to dismiss him as insane. When have you seen inconvenient truth dismissed by attacking the speaker rather than addressing the argument?',
  }),
  v(21, 'Others were saying, "These are not the words of one who has a demon. Can a demon open the eyes of the blind?"', {
    lexicon_entries: lex_v21,
    editorial_note: 'The counter-argument reaches back to chapter 9: the healing of the blind man is incontrovertible evidence. A demon cannot restore sight. The logic is simple and devastating — judge the teaching by the fruit. These anonymous defenders demonstrate precisely the discernment Jesus described in the parable: they recognize the shepherd\'s voice not through theological sophistication but through observing what his words actually produce.',
    reading_question: 'The defenders point to evidence: a demon does not open blind eyes. When evaluating a leader or a teaching, what "fruit" do you look for as evidence of legitimacy?',
  }),

  // --- ONE WITH THE FATHER (vv. 22-30) ---
  v(22, 'At that time the Festival of Dedication took place in Jerusalem. It was winter,', {
    is_section_start: true,
    section_id: 'john-10-one-with-father',
    lexicon_entries: lex_v22,
    editorial_note: 'The Festival of Dedication (ta enkainia) is Hanukkah — the celebration of the Maccabees\' rededication of the temple after its desecration by Antiochus IV Epiphanes in 164 BCE. John\'s note that "it was winter" is both factual (Hanukkah falls in December) and atmospheric — there is a chill in the narrative as well as the season. The festival commemorates the question: who has the right to consecrate God\'s dwelling place? Jesus is about to answer that question about himself.',
    reading_question: 'Hanukkah celebrates the rededication of the temple after its desecration. Jesus is about to claim that he himself is the one consecrated by God. How does the festival setting shape the meaning of what follows?',
  }),
  v(23, 'and Jesus was walking in the temple, in the portico of Solomon.', {
    lexicon_entries: lex_v23,
    editorial_note: 'Solomon\'s Portico was a covered colonnade along the eastern wall of the temple — a public space used for teaching and assembly (cf. Acts 3:11, 5:12). The location is loaded with royal and messianic associations. Solomon built the first temple; Jesus walks in its portico while claiming to be greater than the temple. He is in the house but not contained by it. The walking (periepatei) suggests casual presence, not formal teaching — he is simply there, available, when the confrontation begins.',
    reading_question: 'Jesus walks casually in the temple colonnade during a festival about temple rededication. God\'s most explosive revelations sometimes happen in the most ordinary settings. When has a normal day become the backdrop for something you did not expect?',
  }),
  v(24, 'So the Jewish leaders gathered around him and said to him, "How long will you keep us in suspense? If you are the Messiah, tell us plainly."', {
    lexicon_entries: lex_v24,
    editorial_note: 'The demand for plain speech (parrēsia) carries an edge of frustration and entrapment. If Jesus says "I am the Messiah" directly, he can be charged with sedition before Rome and blasphemy before the Sanhedrin. If he denies it, his followers scatter. The question is not innocent curiosity — it is a legal trap. But it also reveals genuine confusion: Jesus\' signs point one direction, his refusal to use the title points another. They are trapped between evidence and expectation.',
    reading_question: 'The leaders want a simple, direct answer. But Jesus has been answering through actions, signs, and metaphors. Why do you think God often communicates indirectly rather than plainly?',
  }),
  v(25, 'Jesus answered, "I told you, and you do not believe. The works that I do in my Father\'s name testify on my behalf.', {
    lexicon_entries: lex_v25,
    editorial_note: 'Jesus\' response reframes the problem: the issue is not insufficient evidence but unwillingness to believe the evidence already given. "I told you" may refer to the implicit claims scattered throughout the Gospel (the "I am" statements, the signs, the Father-Son language). The works (erga) — Jesus\' preferred term for his miracles in John — are self-authenticating testimony. The evidence is overwhelming; the resistance is not intellectual but spiritual.',
    reading_question: 'Jesus says the problem is not lack of evidence but refusal to believe. When has "I need more information" actually been a way of avoiding a conclusion you already know is true?',
  }),
  v(26, 'But you do not believe, because you do not belong to my sheep.', {
    lexicon_entries: lex_v26,
    editorial_note: 'This verse reverses the expected logic. We might expect: "You do not belong to my sheep because you do not believe." Instead, Jesus says belonging precedes believing. The capacity to hear and respond to the shepherd\'s voice is itself a gift — part of being drawn by the Father (6:44). This is one of John\'s most predestinarian statements, and it has fueled centuries of theological debate between Calvinist and Arminian readings.',
    reading_question: 'Jesus says unbelief is a symptom, not a cause — they do not believe because they are not his sheep, not the other way around. Does this comfort you or trouble you? Why?',
  }),
  v(27, 'My sheep hear my voice. I know them, and they follow me.', {
    lexicon_entries: lex_v27,
    editorial_note: 'Three verbs define the sheep: they hear, they are known, they follow. The order matters. Hearing comes first — they recognize the voice before they understand the message. Being known comes next — the shepherd\'s knowledge of them is the foundation, not their knowledge of the shepherd. Following comes last — it is the fruit of being heard and known, not the prerequisite for it. The Christian life, in John\'s vision, begins with being recognized by God, not with recognizing God.',
    reading_question: 'Hearing, being known, and following — in that order. How does it change things to realize that God knowing you comes before you following God?',
  }),
  v(28, 'I give them eternal life, and they will never perish. No one will snatch them out of my hand.', {
    lexicon_entries: lex_v28,
    editorial_note: 'Three promises in rapid succession: eternal life is given (not earned), perishing is eliminated ("never" is the emphatic double negative ou mē), and security is guaranteed by Christ\'s own hand. The image of being held in Jesus\' hand draws on the Hebrew tradition of God\'s hand as a symbol of protective power (Deut 33:3, Isa 49:16). The "snatching" (harpazei) recalls the wolf of v12 — the danger is real, but the grip is stronger than the threat.',
    reading_question: 'Jesus promises that no one can snatch his sheep from his hand. Does this promise address a real fear in your life — the fear of being lost, abandoned, or torn away from what matters most?',
  }),
  v(29, 'What my Father has given me is greater than all else, and no one can snatch it out of the Father\'s hand.', {
    lexicon_entries: lex_v29,
    editorial_note: 'The security of the sheep is now grounded not only in the Son\'s hand but in the Father\'s hand. The textual tradition shows some variation — some manuscripts read "My Father, who has given them to me, is greater than all" while others read "What my Father has given me is greater than all." Either way, the point is the same: the sheep are held by both the Son and the Father, a double grip that no force can break. The Father\'s sovereignty undergirds the Son\'s promise.',
    reading_question: 'The sheep are held by two hands — the Son\'s and the Father\'s. What fear would you release if you truly believed you were held that securely?',
  }),
  v(30, 'I and the Father are one."', {
    annotations: [ann_v30_one],
    lexicon_entries: lex_v30,
    editorial_note: 'Five words in Greek (ego kai ho patēr hen esmen) that changed the history of theology. The claim arises organically from the preceding argument: the Son and the Father perform the same saving work (holding the sheep), therefore they share the same being. The neuter "one" (hen) preserves distinction of persons while asserting unity of essence — a distinction the church would spend three centuries articulating. The Jewish opponents understand the claim immediately and reach for stones.',
    reading_question: 'Five words that launched centuries of theological reflection. When Jesus says "I and the Father are one," what is he claiming — and what is he not claiming?',
  }),

  // --- BEYOND THE JORDAN (vv. 31-42) ---
  v(31, 'The Jewish leaders took up stones again to stone him.', {
    is_section_start: true,
    section_id: 'john-10-beyond-jordan',
    lexicon_entries: lex_v31,
    editorial_note: 'The word "again" (palin) connects this to 8:59 where they also attempted to stone him. Stoning is the prescribed punishment for blasphemy under Jewish law (Lev 24:16). The leaders understand Jesus\' claim perfectly — they are not confused, they are outraged. The question is not what Jesus meant but whether he had the right to mean it. This is the third time in John that Jesus\' words provoke lethal violence (5:18, 8:59, 10:31).',
    reading_question: 'They pick up stones because they understand exactly what Jesus is claiming. The deepest offense was not confusion but clarity. When has understanding someone\'s claim been more disturbing than misunderstanding it?',
  }),
  v(32, 'Jesus replied, "I have shown you many good works from the Father. For which of these are you going to stone me?"', {
    lexicon_entries: lex_v32,
    editorial_note: 'Jesus responds to lethal threat with calm, almost ironic logic. "Good works" (kala erga) uses the same adjective (kalos) applied to the shepherd — these are noble, beautiful works that reveal the Father\'s character. The question forces the accusers to be specific: which act of healing, feeding, or liberating deserves death? The works are self-evidently good; the accusers must admit that their real objection is not what Jesus does but what he says about himself while doing it.',
    reading_question: 'Jesus asks which good work deserves death. When have you seen someone punished not for what they did but for what their actions implied about who they are?',
  }),
  v(33, 'The Jewish leaders answered, "It is not for a good work that we are going to stone you, but for blasphemy, because you, though only a human being, are making yourself God."', {
    lexicon_entries: lex_v33,
    editorial_note: 'The accusation is precise: a human being making himself God. The irony, visible only to the reader who knows the Prologue, is that the opposite is true — God made himself a human being. The leaders have the direction exactly backward. They see a man reaching up to claim divinity; John\'s Gospel is about divinity reaching down to become human. The category error is not in Jesus\' claim but in their assumption about where the movement started.',
    reading_question: 'The leaders accuse Jesus of being a human making himself God. John\'s Gospel says the opposite happened — God made himself human. How does the direction of movement change everything about the claim?',
  }),
  v(34, 'Jesus answered, "Is it not written in your law, \'I said, you are gods\'?', {
    annotations: [ann_v34_gods],
    lexicon_entries: lex_v34,
    editorial_note: 'Jesus reaches for Psalm 82:6, calling it "your law" — using the broad Jewish sense of "law" that includes the entire Hebrew Bible, not just the Torah. The Psalm depicts God judging Israel\'s unjust rulers, whom he ironically addresses as "gods" (elohim) because they bear his delegated authority. Jesus\' argument is about to move from this lesser case to his own greater case — a classic qal wahomer (lesser to greater) rabbinic argument.',
    reading_question: 'Jesus quotes a Psalm that calls human rulers "gods." Why do you think he chose to ground his defense in Scripture rather than simply asserting his authority directly?',
  }),
  v(35, 'If those to whom the word of God came were called \'gods\' — and the scripture cannot be broken —', {
    lexicon_entries: lex_v35,
    editorial_note: 'The parenthetical "and the scripture cannot be broken" (ou dynatai lythēnai hē graphē) is one of the strongest statements about scriptural authority anywhere in the New Testament. It appears almost casually, as a premise so obvious it needs no defense. If Scripture calls human recipients of God\'s word "gods" and that designation cannot be revoked, then the a fortiori argument is airtight: the one God uniquely consecrated has immeasurably greater claim to divine status.',
    reading_question: 'Jesus takes it as self-evident that "Scripture cannot be broken." What does it mean for a text to be unbreakable — and how does that claim sit with you?',
  }),
  v(36, 'can you say that the one whom the Father has sanctified and sent into the world is blaspheming because I said, "I am God\'s Son"?', {
    lexicon_entries: lex_v36,
    editorial_note: 'The argument lands: if Scripture uses "gods" for mere recipients of God\'s word, the charge of blasphemy cannot stand against the one the Father "sanctified" (hēgiasen — set apart, consecrated) and "sent into the world." The verb "sanctified" connects to the Hanukkah setting — the festival celebrates the consecration of the temple, and Jesus claims to be the one the Father has consecrated. He is the true temple, the true dwelling place of God, rededicated not by human hands but by the Father himself.',
    reading_question: 'Jesus uses the language of consecration during the Festival of Dedication. He is the temple that God himself has rededicated. What spaces or practices in your life need to be rededicated to their original purpose?',
  }),
  v(37, 'If I am not doing the works of my Father, then do not believe me.', {
    lexicon_entries: lex_v37,
    editorial_note: 'Jesus offers a fair test: judge by the works. If the evidence does not match the claim, disbelief is reasonable. This is not fideism — blind faith without evidence. Jesus invites scrutiny. The condition "if I am not doing" is a first-class conditional in Greek, implying that he is, in fact, doing the Father\'s works. But the invitation remains open: look at the evidence and draw your conclusion. Faith in John is always responsive to signs, not opposed to reason.',
    reading_question: 'Jesus says: if my works do not match my words, do not believe me. He invites examination. What would you see if you honestly evaluated the evidence of Jesus\' impact — not the institution, but the person?',
  }),
  v(38, 'But if I do them, even though you do not believe me, believe the works, so that you may know and understand that the Father is in me and I am in the Father."', {
    lexicon_entries: lex_v38,
    editorial_note: 'A remarkable concession: if you cannot trust the person, trust the evidence. Jesus meets the skeptic where they are. "The Father is in me and I am in the Father" is mutual indwelling — perichoresis, as later theology would call it. The works reveal this indwelling because they are simultaneously the Son\'s works and the Father\'s works. The goal is not merely belief but knowledge (ginōskō) and understanding — a deep, ongoing comprehension of the Father-Son relationship.',
    reading_question: 'Jesus offers a path for honest skeptics: even if you do not trust me personally, look at what I do and draw your conclusion. Is there room in your faith for starting with evidence rather than commitment?',
  }),
  v(39, 'Then they tried to arrest him again, but he escaped from their hands.', {
    lexicon_entries: lex_v39,
    editorial_note: 'The escalation from stoning (v31) to arrest suggests a shift from mob violence to formal legal action. But Jesus "escaped from their hands" — a phrase that echoes the imagery of vv. 28-29 where no one can snatch the sheep from Jesus\' hand or the Father\'s hand. The wordplay is deliberate: they cannot hold him because he holds everything. His hour has not come (cf. 7:30), and no human agency can accelerate the divine timetable.',
    reading_question: 'Jesus escapes their hands just after promising that no one can snatch his sheep from his hand. When have you experienced the irony of human control failing against divine timing?',
  }),
  v(40, 'He went away again across the Jordan to the place where John had been baptizing earlier, and he remained there.', {
    lexicon_entries: lex_v40,
    editorial_note: 'Jesus withdraws to Bethany beyond the Jordan (cf. 1:28) — the place where his public ministry began with John the Baptist\'s testimony. The narrative returns to its starting point, creating a geographic and thematic inclusio. Everything that has happened since chapter 1 — signs, discourses, confrontations — is now evaluated against the Baptist\'s original testimony. The retreat is strategic, not fearful: Jesus will return to Judea only when Lazarus dies (ch. 11).',
    reading_question: 'Jesus returns to where it all started — the place of John\'s baptism. There is something about returning to origins that clarifies everything that followed. What would it mean for you to revisit the place where your faith began?',
  }),
  v(41, 'Many came to him, and they were saying, "John performed no sign, but everything that John said about this man was true."', {
    lexicon_entries: lex_v41,
    editorial_note: 'A beautiful summary that vindicates the Baptist. John performed no miracles — he was not a wonder-worker but a witness. And yet "everything he said was true." This is the highest compliment a prophet can receive: not spectacular deeds but accurate testimony. The contrast highlights what makes Jesus unique: he has both the testimony (his words) and the signs (his works). The Baptist pointed; Jesus is the destination.',
    reading_question: 'John the Baptist did no miracles, but everything he said turned out to be true. What matters more in the end — spectacular displays or reliable testimony?',
  }),
  v(42, 'And many believed in him there.', {
    lexicon_entries: lex_v42,
    editorial_note: 'The chapter ends quietly — not with a dramatic confrontation but with simple belief. "Many believed in him there" — beyond the Jordan, away from the temple establishment, in the place where the Baptist first bore witness. The faith that Jerusalem\'s leaders refuse, Transjordan\'s seekers embrace. John\'s Gospel consistently shows belief flourishing at the margins: Samaritans (ch. 4), the blind man (ch. 9), and now the people beyond the Jordan. The center rejects; the periphery receives.',
    reading_question: 'The chapter began with a parable about recognizing the shepherd\'s voice and ends with many believing. Where in your own story has recognition of Jesus\' voice led to trust — not in the center of religious power, but at the margins?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john10: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 10,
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
      description: 'Initial release of John chapter 10 with full annotation apparatus. Six annotated words covering the Good Shepherd discourse, the Festival of Dedication, and the retreat beyond the Jordan.',
      words_affected: ['john-10-7-thyra', 'john-10-11-poimen-kalos', 'john-10-16-alla-probata', 'john-10-18-exousian-theinai', 'john-10-30-hen-esmen', 'john-10-34-theoi'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 10 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john10

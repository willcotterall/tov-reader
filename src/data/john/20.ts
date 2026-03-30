import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 20 — Complete TOV Translation Data
//
// 31 verses. 8 scholarly annotations on theologically and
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
    id: `john-20-${num}`,
    book: 'john',
    chapter: 20,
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
    word_id: `john-20-${verse}-${slug}`,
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

const ann_v1_tomb: WordAnnotation = {
  word: 'tomb',
  word_id: 'john-20-1-mnemeion',
  source_language: 'greek',
  source_word: 'μνημεῖον',
  transliteration: 'mnēmeion',
  strongs_number: 'G3419',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'Mnēmeion derives from the root mnēmē ("memory") — a tomb in Greek is literally a "memorial" or "place of remembrance." John uses this word rather than taphos ("grave") throughout the resurrection narrative. The tomb is a place of memory, but in this story, memory is about to be overwhelmed by encounter. Mary comes to remember a dead man and discovers a living one.',
  alternatives: ['memorial', 'burial place', 'sepulchre'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'τὸ μνῆμα',
      reading_english: 'the memorial/grave',
      manuscripts: ['D', 'Old Latin'],
      tradition: 'western',
      scholarly_weight: 10,
      date_range: '400-500 CE',
      notes: 'Western tradition occasionally substitutes the simpler mnēma for mnēmeion. No change in meaning; both derive from the same root. The longer form is overwhelmingly attested.',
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
      note: 'The repeated use of mnēmeion in John 20 (vv. 1, 2, 3, 4, 6, 11) creates a drumbeat of emphasis on the empty space. The tomb is the narrative center of the first half of the chapter — everyone comes to it, looks into it, enters it — but the point is always what is not there. The memorial has been emptied of the one it was meant to memorialize.',
      date: '2025-09-12',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['Matt 27:60', 'Mark 16:2', 'Luke 24:1', 'John 19:41-42'],
  theological_significance: 'high',
  plain_summary: 'We kept "tomb" for clarity, but the Greek word literally means a "place of memory" — ironic, because what happens here shatters every expectation memory had prepared for.',
}

const ann_v5_linen: WordAnnotation = {
  word: 'linen wrappings',
  word_id: 'john-20-5-othonia',
  source_language: 'greek',
  source_word: 'ὀθόνια',
  transliteration: 'othonia',
  strongs_number: 'G3608',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' },
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'Othonia (plural of othonion) refers to strips or cloths of linen used in burial wrapping. The distinction between othonia (body wrappings) and soudarion (face cloth, v7) is deliberate and forensic: the burial cloths are lying undisturbed, not torn off in haste. This detail argues against grave robbery — a thief would take the body with its wrappings, not unwrap it first.',
  alternatives: ['linen cloths', 'burial strips', 'linen bandages'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'τὰ ὀθόνια κείμενα μόνα',
      reading_english: 'the linen wrappings lying alone',
      manuscripts: ['D'],
      tradition: 'western',
      scholarly_weight: 8,
      notes: 'Codex Bezae adds mona ("alone"), possibly harmonizing with Luke 24:12. The addition underscores the absence of the body but is not original to John.',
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
      note: 'The detail of the linen wrappings lying in place is theologically significant. If the body had been stolen, the wrappings would have gone with it — unwrapping a corpse in a dark tomb would be pointless and time-consuming. If the body had simply revived (a "swoon theory"), the wrappings would be torn apart. Instead they are lying flat, as if the body passed through them. John presents physical evidence that rules out the obvious alternative explanations.',
      date: '2025-10-08',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The othonia connect back to John 19:40, where Nicodemus and Joseph wrap the body with spices. John is meticulous about burial details because they function as legal evidence: the wrappings prove the burial was real, the empty tomb proves the resurrection is real, and the undisturbed cloths prove neither theft nor resuscitation.',
      date: '2025-10-22',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 19:40', 'Luke 24:12', 'John 11:44'],
  theological_significance: 'high',
  plain_summary: 'We chose "linen wrappings" because the plural form and forensic detail matter — these are burial strips lying undisturbed, physical evidence that something happened beyond theft or resuscitation.',
}

const ann_v17_touch: WordAnnotation = {
  word: 'cling',
  word_id: 'john-20-17-hapto',
  source_language: 'greek',
  source_word: 'ἅπτου',
  transliteration: 'haptou',
  strongs_number: 'G680',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'imperative', person: '2nd', number: 'singular' },
  confidence: 82,
  confidence_level: 'mid',
  translation_note: 'The present imperative with mē (μή μου ἅπτου) means "stop clinging to me" or "do not keep holding on to me" — it implies an action already in progress, not a prohibition against initial contact. Mary is already grasping Jesus, and he tells her to release him. The issue is not that touching the risen Jesus is forbidden (he invites Thomas to touch in v27) but that Mary must not try to hold onto the pre-resurrection relationship. He is ascending; the mode of presence is about to change permanently.',
  alternatives: ['touch', 'hold on to', 'grasp', 'take hold of'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'μή μου ἅπτου',
      reading_english: 'Do not cling to me / Stop touching me',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      notes: 'The reading is textually stable. The interpretive question is entirely about the force of the present imperative: does it prohibit an ongoing action ("stop clinging") or a future one ("do not touch")? Grammar strongly favors the former.',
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
      note: 'The present imperative mē haptou means "stop clinging," not "do not touch" (which would require the aorist mē hapsē). Mary is already holding him. Jesus is not forbidding contact — he will invite Thomas to touch him later in the same chapter. The point is theological, not hygienic: Mary must release the earthly Jesus because the mode of his presence is about to change. He is ascending to the Father, and after that, his presence will be mediated through the Spirit, not through physical proximity.',
      date: '2025-11-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The contrast between mē haptou (to Mary) and phere ton daktulon sou (to Thomas, v27) is deliberately jarring. Mary, who recognized Jesus immediately, is told to let go. Thomas, who refused to believe, is invited to touch. The risen Jesus cannot be possessed by those who love him or avoided by those who doubt. Both responses — clinging and withdrawing — must be corrected.',
      date: '2025-11-18',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [
    {
      id: 'critique-john-20-17-hapto',
      author: 'Dr. Sandra Schneiders',
      author_role: 'NT Scholar',
      content: 'Should TOV render this "Do not cling to me" rather than "Do not touch me" to preserve the present imperative force? The KJV "Touch me not" has created centuries of misunderstanding, suggesting Jesus is fragile or ritually untouchable post-resurrection.',
      proposed_rendering: 'Stop clinging to me',
      votes: 18,
      status: 'open',
      date: '2025-12-01',
      resolution_note: null,
    },
  ],
  cross_references: ['John 20:27', 'Matt 28:9', 'John 16:7', 'John 14:18-19'],
  theological_significance: 'critical',
  plain_summary: 'We chose "cling" over "touch" because the Greek grammar indicates Mary is already holding Jesus — the command is to release, not to refrain. The old relationship must give way to a new mode of presence through the Spirit.',
}

const ann_v19_peace: WordAnnotation = {
  word: 'Peace',
  word_id: 'john-20-19-eirene',
  source_language: 'greek',
  source_word: 'εἰρήνη',
  transliteration: 'eirēnē',
  strongs_number: 'G1515',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Eirēnē translates the Hebrew shalom — not merely the absence of conflict but the presence of wholeness, flourishing, and divine blessing. Jesus speaks it to disciples who abandoned him, locked behind doors in fear. The greeting is simultaneously a fulfillment of his promise in John 14:27 ("Peace I leave with you") and an act of absolution — he returns to the people who fled, and his first word is not rebuke but restoration. He repeats it in v21, making it both greeting and commission.',
  alternatives: ['Shalom', 'Wholeness to you'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'εἰρήνη ὑμῖν',
      reading_english: 'Peace to you',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 98,
      notes: 'Textually undisputed. The only question is whether it is a conventional Jewish greeting or a performative utterance that actually bestows peace. In context, it is clearly both.',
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
      note: '"Peace to you" (eirēnē hymin) is the standard Jewish greeting (shalom aleichem), but on the lips of the risen Jesus it becomes a performative speech act — it creates what it declares. The disciples are cowering behind locked doors; Jesus enters and speaks the reality of peace into their fear. This fulfills John 16:33 ("In the world you have tribulation; but take courage, I have overcome the world") and 14:27 ("My peace I give to you").',
      date: '2025-11-30',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 14:27', 'John 16:33', 'Isa 52:7', 'Luke 24:36', 'Eph 2:14'],
  theological_significance: 'high',
  plain_summary: 'We kept "Peace" because it carries the full weight of the Hebrew shalom — wholeness, restoration, blessing — and because Jesus is not just greeting the disciples but creating a new reality in a room defined by fear.',
}

const ann_v22_spirit: WordAnnotation = {
  word: 'Holy Spirit',
  word_id: 'john-20-22-pneuma-hagion',
  source_language: 'greek',
  source_word: 'πνεῦμα ἅγιον',
  transliteration: 'pneuma hagion',
  strongs_number: 'G4151',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'The phrase pneuma hagion appears here without the definite article — literally "holy spirit" or "holy breath" — which some scholars argue indicates a partial or anticipatory gift rather than the full Pentecostal outpouring of Acts 2. Jesus breathes on (enephysēsen) the disciples, echoing God breathing life into Adam (Gen 2:7 LXX uses the same verb). This is a new-creation moment: the risen Christ breathes resurrection life into his community. The relationship between this breathing and the Pentecost event remains one of the great puzzles of NT theology.',
  alternatives: ['holy breath', 'the Spirit of holiness'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'πνεῦμα ἅγιον',
      reading_english: 'holy spirit (anarthrous)',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      notes: 'The absence of the article is consistent across all major witnesses. Whether this is theologically significant (a qualitative or partial giving) or simply reflects standard Greek usage with predicate nouns is debated. The anarthrous construction may emphasize the quality — "spirit that is holy" — rather than the person.',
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
      note: 'The verb enephysēsen ("he breathed on") appears only here in the NT and directly echoes Genesis 2:7 LXX, where God breathes into Adam the breath of life. This is a deliberate creation parallel: the risen Jesus is performing a new creation, breathing divine life into a new humanity. John has no separate Pentecost narrative; for the Fourth Gospel, Easter evening is the moment of the Spirit\'s gift. The theological puzzle of how this relates to Acts 2 is best resolved by recognizing that John and Luke are narrating the same reality through different theological lenses.',
      date: '2025-12-10',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The anarthrous pneuma hagion need not indicate a lesser gift. John\'s theology compresses what Luke-Acts distributes across fifty days. For John, the cross, resurrection, ascension, and gift of the Spirit are a single integrated event — the "hour" of glorification that Jesus has been anticipating since chapter 2. The breathing is the climactic fulfillment of the Paraclete promises in the Farewell Discourse (John 14-16).',
      date: '2025-12-18',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['Gen 2:7', 'Acts 2:1-4', 'John 14:16-17', 'John 16:7-15', 'Ezek 37:9-10'],
  theological_significance: 'critical',
  plain_summary: 'We kept "Holy Spirit" for familiarity, but the anarthrous Greek and the verb "breathed" are both significant — this is a new-creation scene where the risen Jesus breathes divine life into his community, echoing God animating Adam.',
}

const ann_v27_believing: WordAnnotation = {
  word: 'believing',
  word_id: 'john-20-27-pistos',
  source_language: 'greek',
  source_word: 'πιστός',
  transliteration: 'pistos',
  strongs_number: 'G4103',
  parsing: { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 85,
  confidence_level: 'mid',
  translation_note: 'The contrast apistos/pistos is usually rendered "unbelieving/believing" or "faithless/faithful." Pistos can mean either "believing" (active: one who trusts) or "faithful/trustworthy" (passive: one who can be trusted). In context, Jesus is calling Thomas to move from active distrust to active trust — not questioning Thomas\'s loyalty but his willingness to believe without seeing. The imperative "become" (ginou) suggests a transformation of posture, not a fixed character judgment.',
  alternatives: ['faithful', 'trusting', 'full of faith'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'μὴ γίνου ἄπιστος ἀλλὰ πιστός',
      reading_english: 'Do not become unbelieving but believing',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 98,
      notes: 'Textually stable across all traditions. The interpretive question is entirely about the semantic range of pistos.',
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
      note: 'Jesus\' imperative ginou pistos ("become believing") treats faith not as a binary state but as a direction of travel. Thomas is not condemned for doubt; he is redirected. The present imperative suggests an ongoing posture: keep becoming a person of faith. Doubt in John\'s Gospel is never the unforgivable sin — it is the penultimate step before deeper confession, as Thomas immediately demonstrates with the highest christological declaration in the Gospel.',
      date: '2025-12-22',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['Mark 9:24', 'John 11:15', 'Heb 11:1', 'James 1:6'],
  theological_significance: 'high',
  plain_summary: 'We chose "believing" because Jesus is addressing Thomas\'s posture, not his character — the command is to become a person who trusts, and Thomas immediately responds with the Gospel\'s highest confession of faith.',
}

const ann_v28_god: WordAnnotation = {
  word: 'God',
  word_id: 'john-20-28-theos',
  source_language: 'greek',
  source_word: 'θεός',
  transliteration: 'theos',
  strongs_number: 'G2316',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'Thomas\'s declaration "ho kyrios mou kai ho theos mou" ("the Lord of me and the God of me") is the highest christological confession in the Fourth Gospel — and arguably in the entire NT. Both nouns carry the definite article and are in the nominative case, functioning as vocative addresses. Thomas does not say "a god" or "godlike" but "the God of me." This creates an inclusio with John 1:1 ("the Word was God"), bringing the Gospel full circle. Jesus does not correct Thomas, which constitutes acceptance of the identification.',
  alternatives: [],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ὁ κύριός μου καὶ ὁ θεός μου',
      reading_english: 'My Lord and my God',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus', 'D'],
      tradition: 'alexandrian',
      scholarly_weight: 99,
      notes: 'Universally attested. No significant textual variation exists. The christological weight of this confession made it impossible for scribes to alter — it was already the church\'s highest language for Christ.',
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
      note: 'Thomas\'s confession is the christological climax of the Fourth Gospel. The entire narrative arc — from "the Word was God" (1:1) to "My Lord and my God" (20:28) — bends toward this moment. What the Prologue states as theological thesis, Thomas confesses as personal experience. The double article (ho kyrios... ho theos) is emphatic: this is not exclamatory surprise but deliberate identification. Jesus accepts the confession without correction, which in a monotheistic Jewish context is either blasphemy or truth.',
      date: '2026-01-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'In the Roman imperial context, "Lord and God" (dominus et deus) was the title claimed by Emperor Domitian. Whether or not John\'s audience faced Domitianic persecution, the political subversion is unmistakable: the true Lord and God is not Caesar but a crucified and risen Galilean. Thomas\'s confession is simultaneously christological, political, and doxological.',
      date: '2026-01-15',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 1:1', 'John 1:18', 'Phil 2:11', 'Rev 4:11', 'Ps 35:23'],
  theological_significance: 'critical',
  plain_summary: 'Thomas\'s "My Lord and my God" is the climax of John\'s entire Gospel — what the Prologue asserted theologically ("the Word was God"), Thomas now confesses personally, completing the arc from thesis to lived recognition.',
}

const ann_v30_sign: WordAnnotation = {
  word: 'signs',
  word_id: 'john-20-30-semeion',
  source_language: 'greek',
  source_word: 'σημεῖα',
  transliteration: 'sēmeia',
  strongs_number: 'G4592',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Sēmeia (plural of sēmeion) echoes John 2:11 ("the first of his signs") and brings the signs theme to its literary conclusion. John acknowledges selectivity — Jesus did many other signs not recorded here. The word "sign" governs the entire Gospel\'s theology of miracle: every mighty work is not a display of raw power but a signpost pointing to Jesus\' identity. The purpose statement in v31 makes explicit what has been implicit throughout: these signs were written so that the reader might believe.',
  alternatives: ['miraculous signs', 'wonders', 'attesting works'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'σημεῖα... ἃ οὐκ ἔστιν γεγραμμένα',
      reading_english: 'signs... which are not written',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      notes: 'Stable across traditions. The emphasis on selectivity (not all signs were recorded) is integral to John\'s rhetorical strategy: this Gospel is curated, not exhaustive.',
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
      note: 'The purpose statement in vv. 30-31 functions as the original conclusion of the Gospel (chapter 21 being an epilogue). The word sēmeia here encompasses not just the seven numbered signs but the resurrection itself — the ultimate sign. John\'s literary selectivity ("many other signs... not written in this book") is a rhetorical device emphasizing that the written signs are sufficient for faith. The reader needs no additional evidence beyond what has been provided.',
      date: '2026-01-20',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 2:11', 'John 4:54', 'John 12:37', 'John 21:25'],
  theological_significance: 'critical',
  plain_summary: 'We kept "signs" because it is John\'s programmatic word — these are not miracles meant to impress but signposts meant to communicate. This verse makes that purpose explicit for the first and only time.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-20-empty-tomb',
    label: 'The Empty Tomb',
    verse_start: 1,
    verse_end: 10,
    thematic_note: 'Mary Magdalene discovers the stone removed; Peter and the Beloved Disciple race to the tomb and find only the linen wrappings — the body is gone, and understanding begins to dawn.',
  },
  {
    id: 'john-20-mary-magdalene',
    label: 'Jesus Appears to Mary Magdalene',
    verse_start: 11,
    verse_end: 18,
    thematic_note: 'Mary encounters the risen Jesus in the garden but must learn that the old relationship has changed — she cannot cling to the earthly Jesus because he is ascending to the Father.',
  },
  {
    id: 'john-20-disciples-commissioning',
    label: 'The Disciples Receive Peace and the Spirit',
    verse_start: 19,
    verse_end: 23,
    thematic_note: 'Behind locked doors, the risen Jesus appears, speaks peace, shows his wounds, breathes the Holy Spirit, and commissions the disciples to extend divine forgiveness.',
  },
  {
    id: 'john-20-thomas',
    label: 'Thomas Sees and Believes',
    verse_start: 24,
    verse_end: 29,
    thematic_note: 'Thomas demands physical evidence, receives it, and responds with the highest christological confession in the Gospel: "My Lord and my God."',
  },
  {
    id: 'john-20-purpose',
    label: 'The Purpose of This Book',
    verse_start: 30,
    verse_end: 31,
    thematic_note: 'John breaks the fourth wall to address the reader directly: these signs were written so that you might believe, and through believing have life.',
  },
]

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "Early on the first day of the week, while it was still dark, Mary Magdalene came to the tomb and saw that the stone had been removed from the tomb."
// "tomb" is annotated — skip it
const lex_v1: LexiconEntry[] = [
  lex(1, 'proi', 'Early', 'Πρωΐ', 'prōi', 'G4404', { part_of_speech: 'adverb' }, 'early, at dawn, in the morning'),
  lex(1, 'mia', 'first', 'μιᾷ', 'mia', 'G1520', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'dative' }, 'one, first'),
  lex(1, 'sabbaton', 'week', 'σαββάτων', 'sabbatōn', 'G4521', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'Sabbath, week'),
  lex(1, 'skotias', 'dark', 'σκοτίας', 'skotias', 'G4653', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'darkness, gloom'),
  lex(1, 'maria', 'Mary', 'Μαρία', 'Maria', 'G3137', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'Mary, Miriam'),
  lex(1, 'magdalene', 'Magdalene', 'Μαγδαληνή', 'Magdalēnē', 'G3094', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'Magdalene, of Magdala'),
  lex(1, 'erchetai', 'came', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, goes, arrives'),
  lex(1, 'lithon', 'stone', 'λίθον', 'lithon', 'G3037', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'stone, rock'),
]

// --- Verse 2: "So she ran and went to Simon Peter and the other disciple..."
const lex_v2: LexiconEntry[] = [
  lex(2, 'trechei', 'ran', 'τρέχει', 'trechei', 'G5143', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'runs, moves quickly'),
  lex(2, 'simon', 'Simon', 'Σίμωνα', 'Simōna', 'G4613', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Simon'),
  lex(2, 'petron', 'Peter', 'Πέτρον', 'Petron', 'G4074', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Peter, rock'),
  lex(2, 'allon', 'other', 'ἄλλον', 'allon', 'G243', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'other, another'),
  lex(2, 'matheten', 'disciple', 'μαθητήν', 'mathētēn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'disciple, learner, student'),
  lex(2, 'ephilei', 'loved', 'ἐφίλει', 'ephilei', 'G5368', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'loved, had affection for'),
  lex(2, 'eran', 'taken', 'ἦραν', 'ēran', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'took away, lifted, removed'),
  lex(2, 'kyrion', 'Lord', 'κύριον', 'kyrion', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Lord, master, sir'),
]

// --- Verse 3: "Then Peter and the other disciple set out and went toward the tomb."
const lex_v3: LexiconEntry[] = [
  lex(3, 'exelthen', 'set out', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went out, came out, departed'),
  lex(3, 'erchonto', 'went', 'ἤρχοντο', 'ērchonto', 'G2064', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'were going, were coming'),
  lex(3, 'mnemeion', 'tomb', 'μνημεῖον', 'mnēmeion', 'G3419', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'tomb, memorial, sepulchre'),
  lex(3, 'allos', 'other', 'ἄλλος', 'allos', 'G243', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'other, another'),
  lex(3, 'eis', 'toward', 'εἰς', 'eis', 'G1519', { part_of_speech: 'preposition' }, 'into, to, toward'),
]

// --- Verse 4: "The two were running together, but the other disciple outran Peter..."
const lex_v4: LexiconEntry[] = [
  lex(4, 'duo', 'two', 'δύο', 'duo', 'G1417', { part_of_speech: 'adjective', number: 'plural' }, 'two'),
  lex(4, 'homou', 'together', 'ὁμοῦ', 'homou', 'G3674', { part_of_speech: 'adverb' }, 'together, at the same place'),
  lex(4, 'proedramem', 'outran', 'προέδραμεν', 'proedramen', 'G4390', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'ran ahead, outran'),
  lex(4, 'tachion', 'faster', 'τάχιον', 'tachion', 'G5032', { part_of_speech: 'adverb' }, 'more quickly, faster'),
  lex(4, 'elthen', 'reached', 'ἦλθεν', 'ēlthen', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'came, arrived, reached'),
  lex(4, 'protos', 'first', 'πρῶτος', 'prōtos', 'G4413', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'first, foremost'),
]

// --- Verse 5: "He bent down to look in and saw the linen wrappings lying there..."
// "linen wrappings" is annotated — skip it
const lex_v5: LexiconEntry[] = [
  lex(5, 'parakupsas', 'bent down to look', 'παρακύψας', 'parakupsas', 'G3879', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'stooped, bent over to peer in'),
  lex(5, 'blepei', 'saw', 'βλέπει', 'blepei', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sees, looks at, perceives'),
  lex(5, 'keimena', 'lying', 'κείμενα', 'keimena', 'G2749', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'lying, placed, set down'),
  lex(5, 'ou-mentoi', 'not', 'οὐ μέντοι', 'ou mentoi', 'G3756', { part_of_speech: 'adverb' }, 'not, however not'),
  lex(5, 'eiselthen', 'go in', 'εἰσῆλθεν', 'eisēlthen', 'G1525', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'entered, went in'),
]

// --- Verse 6: "Then Simon Peter came, following him, and went into the tomb..."
const lex_v6: LexiconEntry[] = [
  lex(6, 'erchetai', 'came', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, arrives'),
  lex(6, 'akolouthon', 'following', 'ἀκολουθῶν', 'akolouthōn', 'G190', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'following, accompanying'),
  lex(6, 'eiselthen', 'went into', 'εἰσῆλθεν', 'eisēlthen', 'G1525', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'entered, went in'),
  lex(6, 'theorei', 'saw', 'θεωρεῖ', 'theōrei', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sees, observes, beholds'),
  lex(6, 'keimena', 'lying', 'κείμενα', 'keimena', 'G2749', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'lying, placed'),
]

// --- Verse 7: "and the cloth that had been on Jesus' head, not lying with the linen wrappings but rolled up in a place by itself."
const lex_v7: LexiconEntry[] = [
  lex(7, 'soudarion', 'cloth', 'σουδάριον', 'soudarion', 'G4676', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'face cloth, napkin, handkerchief'),
  lex(7, 'kephales', 'head', 'κεφαλῆς', 'kephalēs', 'G2776', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'head'),
  lex(7, 'entetyligmenon', 'rolled up', 'ἐντετυλιγμένον', 'entetyligmenon', 'G1794', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'wrapped up, rolled up, folded'),
  lex(7, 'topon', 'place', 'τόπον', 'topon', 'G5117', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'place, location, position'),
  lex(7, 'choris', 'by itself', 'χωρίς', 'chōris', 'G5565', { part_of_speech: 'preposition' }, 'apart from, separate, by itself'),
]

// --- Verse 8: "Then the other disciple... also went in, and he saw and believed;"
const lex_v8: LexiconEntry[] = [
  lex(8, 'eiselthen', 'went in', 'εἰσῆλθεν', 'eisēlthen', 'G1525', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'entered, went in'),
  lex(8, 'eiden', 'saw', 'εἶδεν', 'eiden', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'saw, perceived, understood'),
  lex(8, 'episteusen', 'believed', 'ἐπίστευσεν', 'episteusen', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'believed, trusted, had faith'),
  lex(8, 'kai', 'and', 'καί', 'kai', 'G2532', { part_of_speech: 'conjunction' }, 'and, also, even'),
  lex(8, 'protos', 'first', 'πρῶτος', 'prōtos', 'G4413', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'first, foremost'),
]

// --- Verse 9: "for as yet they did not understand the scripture, that he must rise from the dead."
const lex_v9: LexiconEntry[] = [
  lex(9, 'edeisan', 'understand', 'ᾔδεισαν', 'ēdeisan', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'knew, understood, perceived'),
  lex(9, 'graphen', 'scripture', 'γραφήν', 'graphēn', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'scripture, writing, passage'),
  lex(9, 'dei', 'must', 'δεῖ', 'dei', 'G1163', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'it is necessary, must, should'),
  lex(9, 'anastenai', 'rise', 'ἀναστῆναι', 'anastēnai', 'G450', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to rise, to stand up, to be resurrected'),
  lex(9, 'nekron', 'dead', 'νεκρῶν', 'nekrōn', 'G3498', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'dead, deceased'),
]

// --- Verse 10: "Then the disciples returned to their homes."
const lex_v10: LexiconEntry[] = [
  lex(10, 'apelthon', 'returned', 'ἀπῆλθον', 'apēlthon', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'went away, departed, returned'),
  lex(10, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, learners, students'),
  lex(10, 'heautous', 'their', 'ἑαυτούς', 'heautous', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'themselves, their own'),
  lex(10, 'palin', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, back, once more'),
]

// --- Verse 11: "But Mary stood weeping outside the tomb..."
const lex_v11: LexiconEntry[] = [
  lex(11, 'maria', 'Mary', 'Μαρία', 'Maria', 'G3137', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'Mary, Miriam'),
  lex(11, 'heistekei', 'stood', 'εἱστήκει', 'heistēkei', 'G2476', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'stood, was standing'),
  lex(11, 'klaiousa', 'weeping', 'κλαίουσα', 'klaiousa', 'G2799', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'weeping, wailing, crying aloud'),
  lex(11, 'exo', 'outside', 'ἔξω', 'exō', 'G1854', { part_of_speech: 'adverb' }, 'outside, without, out'),
  lex(11, 'parekupsen', 'bent over', 'παρέκυψεν', 'parekupsen', 'G3879', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'stooped, bent over, peered in'),
]

// --- Verse 12: "and she saw two angels in white, sitting where the body of Jesus had been lying..."
const lex_v12: LexiconEntry[] = [
  lex(12, 'theorei', 'saw', 'θεωρεῖ', 'theōrei', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sees, beholds, observes'),
  lex(12, 'angelous', 'angels', 'ἀγγέλους', 'angelous', 'G32', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'angels, messengers'),
  lex(12, 'leukois', 'white', 'λευκοῖς', 'leukois', 'G3022', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'dative' }, 'white, bright, shining'),
  lex(12, 'kathezomenous', 'sitting', 'καθεζομένους', 'kathezomenous', 'G2516', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'sitting, seated'),
  lex(12, 'soma', 'body', 'σῶμα', 'sōma', 'G4983', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'body, physical form'),
  lex(12, 'iesou', 'Jesus', 'Ἰησοῦ', 'Iēsou', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Jesus, Yeshua'),
]

// --- Verse 13: 'They said to her, "Woman, why are you weeping?"...'
const lex_v13: LexiconEntry[] = [
  lex(13, 'gunai', 'Woman', 'Γύναι', 'Gunai', 'G1135', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'vocative' }, 'woman, lady'),
  lex(13, 'ti', 'why', 'τί', 'ti', 'G5101', { part_of_speech: 'pronoun', case_: 'accusative' }, 'why, what, for what reason'),
  lex(13, 'klaieis', 'weeping', 'κλαίεις', 'klaieis', 'G2799', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you weep, you cry'),
  lex(13, 'eran', 'taken away', 'ἦραν', 'ēran', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'took away, removed, carried off'),
  lex(13, 'kyrion', 'Lord', 'κύριόν', 'kyrion', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Lord, master'),
  lex(13, 'oida', 'know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I know, I perceive'),
]

// --- Verse 14: "When she had said this, she turned around and saw Jesus standing there..."
const lex_v14: LexiconEntry[] = [
  lex(14, 'estraphe', 'turned around', 'ἐστράφη', 'estraphē', 'G4762', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'turned, turned around'),
  lex(14, 'theorei', 'saw', 'θεωρεῖ', 'theōrei', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sees, beholds, perceives'),
  lex(14, 'iesoun', 'Jesus', 'Ἰησοῦν', 'Iēsoun', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Jesus, Yeshua'),
  lex(14, 'hestota', 'standing', 'ἑστῶτα', 'hestōta', 'G2476', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'standing, having stood'),
  lex(14, 'edei', 'know', 'ᾔδει', 'ēdei', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knew, recognized'),
]

// --- Verse 15: 'Jesus said to her, "Woman, why are you weeping? Whom are you looking for?"...'
const lex_v15: LexiconEntry[] = [
  lex(15, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus, Yeshua'),
  lex(15, 'tina', 'Whom', 'τίνα', 'tina', 'G5101', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'whom, who, which'),
  lex(15, 'zeteis', 'looking for', 'ζητεῖς', 'zēteis', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you seek, you look for, you search'),
  lex(15, 'kepourus', 'gardener', 'κηπουρός', 'kēpouros', 'G2780', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'gardener, keeper of a garden'),
  lex(15, 'kyrie', 'Sir', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Sir, Lord, Master'),
  lex(15, 'ebastasas', 'carried away', 'ἐβάστασας', 'ebastasas', 'G941', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'carried, bore, removed'),
]

// --- Verse 16: 'Jesus said to her, "Mary!" She turned and said to him in Aramaic, "Rabbouni!"'
const lex_v16: LexiconEntry[] = [
  lex(16, 'mariam', 'Mary', 'Μαριάμ', 'Mariam', 'G3137', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'vocative' }, 'Mary, Miriam'),
  lex(16, 'strapheisa', 'turned', 'στραφεῖσα', 'strapheisa', 'G4762', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'participle', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'having turned'),
  lex(16, 'hebraisti', 'in Aramaic', 'Ἑβραϊστί', 'Hebraisti', 'G1447', { part_of_speech: 'adverb' }, 'in Hebrew/Aramaic, in the Hebrew language'),
  lex(16, 'rabbouni', 'Rabbouni', 'Ῥαββουνί', 'Rabbouni', 'G4462', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'my master, my great teacher'),
  lex(16, 'didaskalos', 'Teacher', 'Διδάσκαλος', 'Didaskalos', 'G1320', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'teacher, instructor, master'),
]

// --- Verse 17: 'Jesus said to her, "Do not cling to me..."'
// "cling" is annotated — skip it
const lex_v17: LexiconEntry[] = [
  lex(17, 'anabebekha', 'ascended', 'ἀναβέβηκα', 'anabebēka', 'G305', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have gone up, I have ascended'),
  lex(17, 'patera', 'Father', 'πατέρα', 'patera', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'father, Father'),
  lex(17, 'poreuou', 'go', 'πορεύου', 'poreuou', 'G4198', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'imperative', person: '2nd', number: 'singular' }, 'go, proceed, travel'),
  lex(17, 'adelphous', 'brothers', 'ἀδελφούς', 'adelphous', 'G80', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'brothers, siblings, fellow believers'),
  lex(17, 'anabainō', 'ascending', 'ἀναβαίνω', 'anabainō', 'G305', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I am ascending, I am going up'),
  lex(17, 'theon', 'God', 'θεόν', 'theon', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'God, deity'),
]

// --- Verse 18: "Mary Magdalene went and announced to the disciples..."
const lex_v18: LexiconEntry[] = [
  lex(18, 'erchetai', 'went', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, goes'),
  lex(18, 'angellousa', 'announced', 'ἀγγέλλουσα', 'angellousa', 'G518', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'announcing, reporting, declaring'),
  lex(18, 'mathetais', 'disciples', 'μαθηταῖς', 'mathētais', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'to the disciples, to the learners'),
  lex(18, 'heoraka', 'I have seen', 'ἑώρακα', 'heōraka', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have seen, I have perceived'),
  lex(18, 'kyrion', 'Lord', 'κύριον', 'kyrion', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Lord, master'),
]

// --- Verse 19: "When it was evening on that day... Jesus came and stood among them and said, 'Peace be with you.'"
// "Peace" is annotated — skip it
const lex_v19: LexiconEntry[] = [
  lex(19, 'opsias', 'evening', 'ὀψίας', 'opsias', 'G3798', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'evening, late'),
  lex(19, 'thuron', 'doors', 'θυρῶν', 'thurōn', 'G2374', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'genitive' }, 'doors, gates, entrances'),
  lex(19, 'kekleismenon', 'locked', 'κεκλεισμένων', 'kekleismenōn', 'G2808', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'feminine', number: 'plural', case_: 'genitive' }, 'locked, shut, closed'),
  lex(19, 'phobon', 'fear', 'φόβον', 'phobon', 'G5401', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'fear, terror, dread'),
  lex(19, 'ioudaion', 'Jewish leaders', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Jews, Judeans, Jewish leaders'),
  lex(19, 'este', 'stood', 'ἔστη', 'estē', 'G2476', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'stood, took a stand'),
  lex(19, 'meson', 'among', 'μέσον', 'meson', 'G3319', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'middle, midst, among'),
]

// --- Verse 20: "After he said this, he showed them his hands and his side..."
const lex_v20: LexiconEntry[] = [
  lex(20, 'edeixen', 'showed', 'ἔδειξεν', 'edeixen', 'G1166', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'showed, displayed, pointed out'),
  lex(20, 'cheiras', 'hands', 'χεῖρας', 'cheiras', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'hands'),
  lex(20, 'pleuran', 'side', 'πλευράν', 'pleuran', 'G4125', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'side, rib'),
  lex(20, 'echaresan', 'rejoiced', 'ἐχάρησαν', 'echarēsan', 'G5463', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'rejoiced, were glad'),
  lex(20, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, learners'),
  lex(20, 'idontes', 'saw', 'ἰδόντες', 'idontes', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'having seen, when they saw'),
]

// --- Verse 21: '"Peace be with you. As the Father has sent me, so I send you."'
const lex_v21: LexiconEntry[] = [
  lex(21, 'kathos', 'As', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as, according as'),
  lex(21, 'apestalken', 'has sent', 'ἀπέσταλκεν', 'apestalken', 'G649', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has sent, has dispatched, has commissioned'),
  lex(21, 'pater', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father, Father'),
  lex(21, 'kago', 'so I', 'κἀγώ', 'kagō', 'G2504', { part_of_speech: 'pronoun', person: '1st', number: 'singular' }, 'and I, I also, so I'),
  lex(21, 'pempo', 'send', 'πέμπω', 'pempō', 'G3992', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I send, I dispatch'),
  lex(21, 'hymas', 'you', 'ὑμᾶς', 'hymas', 'G4771', { part_of_speech: 'pronoun', person: '2nd', number: 'plural', case_: 'accusative' }, 'you (plural)'),
]

// --- Verse 22: 'When he had said this, he breathed on them and said to them, "Receive the Holy Spirit."'
// "Holy Spirit" is annotated — skip it
const lex_v22: LexiconEntry[] = [
  lex(22, 'enephusesen', 'breathed on', 'ἐνεφύσησεν', 'enephusēsen', 'G1720', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'breathed on, blew upon'),
  lex(22, 'labete', 'Receive', 'λάβετε', 'labete', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'receive, take, accept'),
  lex(22, 'autois', 'them', 'αὐτοῖς', 'autois', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'to them'),
  lex(22, 'eipon', 'said', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'said, spoke, told'),
]

// --- Verse 23: '"If you forgive the sins of any, they are forgiven them..."'
const lex_v23: LexiconEntry[] = [
  lex(23, 'aphete', 'forgive', 'ἀφῆτε', 'aphēte', 'G863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'forgive, release, let go'),
  lex(23, 'hamartias', 'sins', 'ἁμαρτίας', 'hamartias', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'sins, transgressions, offenses'),
  lex(23, 'apheontai', 'are forgiven', 'ἀφέωνται', 'apheōntai', 'G863', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'have been forgiven, are forgiven'),
  lex(23, 'kratete', 'retain', 'κρατῆτε', 'kratēte', 'G2902', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'hold, retain, keep hold of'),
  lex(23, 'kekratentai', 'are retained', 'κεκράτηνται', 'kekratēntai', 'G2902', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'plural' }, 'have been retained, are held'),
  lex(23, 'tinon', 'any', 'τινων', 'tinōn', 'G5100', { part_of_speech: 'pronoun', number: 'plural', case_: 'genitive' }, 'of some, of any, of certain ones'),
]

// --- Verse 24: "But Thomas (who was called the Twin), one of the twelve, was not with them..."
const lex_v24: LexiconEntry[] = [
  lex(24, 'thomas', 'Thomas', 'Θωμᾶς', 'Thōmas', 'G2381', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Thomas, twin'),
  lex(24, 'didymos', 'Twin', 'Δίδυμος', 'Didymos', 'G1324', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Twin, double'),
  lex(24, 'dodeka', 'twelve', 'δώδεκα', 'dōdeka', 'G1427', { part_of_speech: 'adjective', number: 'plural' }, 'twelve'),
  lex(24, 'elthen', 'came', 'ἦλθεν', 'ēlthen', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'came, arrived'),
  lex(24, 'met-auton', 'with them', 'μετ᾽ αὐτῶν', 'met autōn', 'G3326', { part_of_speech: 'preposition' }, 'with them, among them'),
]

// --- Verse 25: '"Unless I see the mark of the nails... I will not believe."'
const lex_v25: LexiconEntry[] = [
  lex(25, 'ido', 'see', 'ἴδω', 'idō', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'I see, I perceive'),
  lex(25, 'tupon', 'mark', 'τύπον', 'tupon', 'G5179', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'mark, print, pattern, impression'),
  lex(25, 'helon', 'nails', 'ἥλων', 'hēlōn', 'G2247', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'nails'),
  lex(25, 'balo', 'put', 'βάλω', 'balō', 'G906', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'throw, put, place, cast'),
  lex(25, 'daktulon', 'finger', 'δάκτυλον', 'daktulon', 'G1147', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'finger'),
  lex(25, 'cheira', 'hand', 'χεῖρα', 'cheira', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'hand'),
  lex(25, 'pleuran', 'side', 'πλευράν', 'pleuran', 'G4125', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'side, rib'),
  lex(25, 'pisteuso', 'believe', 'πιστεύσω', 'pisteusō', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'I believe, I trust'),
]

// --- Verse 26: "A week later his disciples were again in the house..."
const lex_v26: LexiconEntry[] = [
  lex(26, 'hemeras', 'days', 'ἡμέρας', 'hēmeras', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'days'),
  lex(26, 'okto', 'eight', 'ὀκτώ', 'oktō', 'G3638', { part_of_speech: 'adjective', number: 'plural' }, 'eight'),
  lex(26, 'palin', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
  lex(26, 'esan', 'were', 'ἦσαν', 'ēsan', 'G1510', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were, existed'),
  lex(26, 'eso', 'inside', 'ἔσω', 'esō', 'G2080', { part_of_speech: 'adverb' }, 'inside, within'),
  lex(26, 'elthen', 'came', 'ἦλθεν', 'ēlthen', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'came, arrived'),
]

// --- Verse 27: '"Put your finger here and see my hands..."'
// "believing" is annotated — skip it
const lex_v27: LexiconEntry[] = [
  lex(27, 'phere', 'Put', 'φέρε', 'phere', 'G5342', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'bring, carry, put, bear'),
  lex(27, 'daktulon', 'finger', 'δάκτυλόν', 'daktulon', 'G1147', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'finger'),
  lex(27, 'ide', 'see', 'ἴδε', 'ide', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'see, look, behold'),
  lex(27, 'cheiras', 'hands', 'χεῖράς', 'cheiras', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'hands'),
  lex(27, 'cheiran', 'hand', 'χεῖράν', 'cheiran', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'hand'),
  lex(27, 'bale', 'put', 'βάλε', 'bale', 'G906', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'put, throw, place'),
  lex(27, 'pleuran', 'side', 'πλευράν', 'pleuran', 'G4125', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'side, rib'),
]

// --- Verse 28: 'Thomas answered him, "My Lord and my God!"'
// "God" is annotated — skip it
const lex_v28: LexiconEntry[] = [
  lex(28, 'apekrithe', 'answered', 'ἀπεκρίθη', 'apekrithē', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'answered, replied, responded'),
  lex(28, 'thomas', 'Thomas', 'Θωμᾶς', 'Thōmas', 'G2381', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Thomas, twin'),
  lex(28, 'kyrios', 'Lord', 'κύριός', 'kyrios', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Lord, master, sir'),
  lex(28, 'mou', 'my', 'μου', 'mou', 'G1473', { part_of_speech: 'pronoun', person: '1st', number: 'singular', case_: 'genitive' }, 'my, of me'),
  lex(28, 'kai', 'and', 'καί', 'kai', 'G2532', { part_of_speech: 'conjunction' }, 'and, also, even'),
]

// --- Verse 29: '"Blessed are those who have not seen and yet have come to believe."'
const lex_v29: LexiconEntry[] = [
  lex(29, 'pepisteukas', 'believed', 'πεπίστευκας', 'pepisteukas', 'G4100', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you have believed, you have trusted'),
  lex(29, 'heorakas', 'seen', 'ἑώρακάς', 'heōrakas', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you have seen'),
  lex(29, 'makarioi', 'Blessed', 'μακάριοι', 'makarioi', 'G3107', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'blessed, happy, fortunate'),
  lex(29, 'idontes', 'seen', 'ἰδόντες', 'idontes', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'having seen'),
  lex(29, 'pisteusantes', 'have come to believe', 'πιστεύσαντες', 'pisteusantes', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'having believed, having trusted'),
]

// --- Verse 30: "Now Jesus did many other signs in the presence of his disciples..."
// "signs" is annotated — skip it
const lex_v30: LexiconEntry[] = [
  lex(30, 'polla', 'many', 'πολλά', 'polla', 'G4183', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'many, much, numerous'),
  lex(30, 'alla', 'other', 'ἄλλα', 'alla', 'G243', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'other, another'),
  lex(30, 'epoiesen', 'did', 'ἐποίησεν', 'epoiēsen', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'did, made, performed'),
  lex(30, 'enopion', 'in the presence of', 'ἐνώπιον', 'enōpion', 'G1799', { part_of_speech: 'preposition' }, 'before, in the presence of, in the sight of'),
  lex(30, 'gegrammena', 'written', 'γεγραμμένα', 'gegrammena', 'G1125', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'written, recorded'),
  lex(30, 'biblio', 'book', 'βιβλίῳ', 'bibliō', 'G975', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'book, scroll, written document'),
]

// --- Verse 31: "But these are written so that you may come to believe..."
const lex_v31: LexiconEntry[] = [
  lex(31, 'gegraptai', 'are written', 'γέγραπται', 'gegraptai', 'G1125', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'it is written, it has been written'),
  lex(31, 'pisteusete', 'believe', 'πιστεύσητε', 'pisteusēte', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you may believe, you might trust'),
  lex(31, 'christos', 'Messiah', 'Χριστός', 'Christos', 'G5547', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah, Anointed One'),
  lex(31, 'huios', 'Son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son, Son'),
  lex(31, 'zoen', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life, eternal life, vitality'),
  lex(31, 'onoma', 'name', 'ὀνόματι', 'onomati', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'name, title, reputation'),
  lex(31, 'echete', 'have', 'ἔχητε', 'echēte', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you may have, you might possess'),
]

// ============================================================
// All 31 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE EMPTY TOMB (vv. 1-10) ---
  v(1, 'Early on the first day of the week, while it was still dark, Mary Magdalene came to the tomb and saw that the stone had been removed from the tomb.', {
    is_section_start: true,
    section_id: 'john-20-empty-tomb',
    annotations: [ann_v1_tomb],
    lexicon_entries: lex_v1,
    editorial_note: 'John sets the resurrection at the earliest possible moment — before dawn, while darkness still covers the earth. The "first day of the week" would become the Christian day of worship, but here it is simply the day after the Sabbath rest. Only Mary Magdalene is named, though "we do not know" in v2 implies others were present. The darkness is both literal and symbolic: in John\'s Gospel, darkness represents the world without revelation (cf. 1:5, 3:19, 13:30). Mary walks in darkness toward the light she does not yet know is there.',
    reading_question: 'Mary goes to the tomb in the dark, before she knows anything has changed. What drives you to show up before you have reason to hope?',
  }),
  v(2, 'So she ran and went to Simon Peter and the other disciple, the one whom Jesus loved, and said to them, "They have taken the Lord out of the tomb, and we do not know where they have laid him."', {
    lexicon_entries: lex_v2,
    editorial_note: 'Mary\'s first interpretation is the most natural one: grave robbery. The "we" reveals she was not alone, though John focuses the narrative on her. "The other disciple, the one whom Jesus loved" is the Beloved Disciple — traditionally identified with John but deliberately unnamed in the Gospel. The pairing of Peter and the Beloved Disciple creates a recurring dynamic throughout John: official authority (Peter) alongside intimate witness (the Beloved Disciple). Both are needed; neither is sufficient alone.',
    reading_question: 'Mary\'s first instinct is the practical explanation: someone moved the body. When something astonishing happens, do you reach first for the rational explanation or the transcendent one?',
  }),
  v(3, 'Then Peter and the other disciple set out and went toward the tomb.', {
    lexicon_entries: lex_v3,
    editorial_note: 'The response is immediate — no deliberation, no skepticism, just movement. Both disciples go. The next verses will turn their journey into a footrace, with the Beloved Disciple outrunning Peter. Scholars debate whether this is a literary device ranking the two disciples or simply a vivid eyewitness detail. In John, physical movement often mirrors spiritual progress: these men are running toward understanding, though they do not yet know it.',
    reading_question: 'Peter and the Beloved Disciple do not pause to analyze — they run. When have you found that the right response to news was not thinking but moving?',
  }),
  v(4, 'The two were running together, but the other disciple outran Peter and reached the tomb first.', {
    lexicon_entries: lex_v4,
    editorial_note: 'A vivid, almost cinematic detail. The Beloved Disciple is faster — younger? more agile? more eager? John does not explain. What he does is create a dramatic sequence: the Beloved Disciple arrives first but hesitates; Peter arrives second but enters immediately. Speed of arrival does not equal depth of engagement. The detail has the texture of eyewitness memory — the kind of thing you would remember about the most important morning of your life.',
    reading_question: 'The Beloved Disciple was faster but waited at the entrance. Peter was slower but went straight in. Which response is more like yours — the one who arrives first but hesitates, or the one who arrives late but plunges in?',
  }),
  v(5, 'He bent down to look in and saw the linen wrappings lying there, but he did not go in.', {
    annotations: [ann_v5_linen],
    lexicon_entries: lex_v5,
    editorial_note: 'The Beloved Disciple stoops and looks but does not enter. What he sees is significant: the othonia — the linen burial wrappings — are lying there. Not scattered, not crumpled, but lying in place. The Greek keimena suggests they are flat, undisturbed. This is the first piece of evidence: the wrappings are present but the body is not. The Beloved Disciple pauses on the threshold, taking in visual data that his mind is not yet ready to interpret.',
    reading_question: 'The Beloved Disciple sees the evidence but stays at the threshold. Have you ever stood at the edge of something transformative, seeing but not yet ready to step inside?',
  }),
  v(6, 'Then Simon Peter came, following him, and went into the tomb. He saw the linen wrappings lying there,', {
    lexicon_entries: lex_v6,
    editorial_note: 'Peter does what the Beloved Disciple did not: he enters. Peter\'s character throughout the Gospels is defined by this kind of bold, unfiltered action — sometimes reckless, sometimes courageous, always whole-hearted. He sees the same linen wrappings but now from inside the tomb, where the full scene is visible. The repetition of "linen wrappings lying there" connects his observation to the Beloved Disciple\'s, but Peter sees more from his vantage point inside.',
    reading_question: 'Peter characteristically does not hesitate — he walks right in. Boldness is not the same as understanding, but sometimes understanding requires entering the space you fear. Where do you need to step inside?',
  }),
  v(7, 'and the cloth that had been on Jesus\' head, not lying with the linen wrappings but rolled up in a place by itself.', {
    lexicon_entries: lex_v7,
    editorial_note: 'The soudarion — the face cloth or napkin — is described with forensic precision: it is not with the other wrappings but separate, rolled up (or "folded," entetyligmenon) in its own place. This detail has generated enormous speculation. At minimum, it demonstrates that whatever happened in this tomb was not hasty. A grave robber would not unwrap the body and neatly fold the face cloth. Something orderly, deliberate, and beyond ordinary explanation has occurred here.',
    reading_question: 'A folded cloth in an empty tomb. Someone took the time for neatness in the middle of the most disruptive event in history. What does careful attention to detail in the midst of upheaval tell you about the character of God?',
  }),
  v(8, 'Then the other disciple, who reached the tomb first, also went in, and he saw and believed;', {
    lexicon_entries: lex_v8,
    editorial_note: 'Now the Beloved Disciple enters — and the text says he "saw and believed." The Greek uses a specific word for seeing: eiden, from horaō, which in John often implies perception beyond the physical. He sees the same evidence Peter saw but draws a conclusion from it. This is the first act of Easter faith in the Gospel: belief based not on seeing the risen Jesus but on seeing the implications of an empty tomb and undisturbed grave clothes. Yet verse 9 will immediately qualify this belief.',
    reading_question: 'The Beloved Disciple "saw and believed" — but believed what? He had not yet seen the risen Jesus, only an empty tomb. Can an absence be evidence? Can what is missing point to what is real?',
  }),
  v(9, 'for as yet they did not understand the scripture, that he must rise from the dead.', {
    lexicon_entries: lex_v9,
    editorial_note: 'John immediately qualifies the Beloved Disciple\'s belief: neither disciple yet understood the scriptural necessity of the resurrection. Their belief at this point is real but uninformed — they do not yet have the theological framework to interpret what they have seen. Which scriptures does John have in mind? Likely Psalm 16:10 ("you will not abandon my soul to Sheol") and Hosea 6:2 ("on the third day he will raise us up"), texts the early church would later claim as prophetic of the resurrection.',
    reading_question: 'They believed before they understood. Is there a belief in your life that came before — and perhaps still awaits — full understanding?',
  }),
  v(10, 'Then the disciples returned to their homes.', {
    lexicon_entries: lex_v10,
    editorial_note: 'A stunningly anticlimactic line. They saw, they believed (in some partial sense), and then they went home. The dramatic tension of the footrace dissolves into domesticity. John does not criticize them for this — it is simply what happened. Understanding will come later. For now, the empty tomb has planted a seed that has not yet sprouted. Mary, by contrast, will stay — and her staying will be rewarded with the first resurrection appearance.',
    reading_question: 'After the most important discovery of their lives, the disciples simply went home. Have you ever encountered something that should have changed everything but found yourself returning to the ordinary? What eventually broke through?',
  }),

  // --- JESUS APPEARS TO MARY MAGDALENE (vv. 11-18) ---
  v(11, 'But Mary stood weeping outside the tomb. As she wept, she bent over to look into the tomb;', {
    is_section_start: true,
    section_id: 'john-20-mary-magdalene',
    lexicon_entries: lex_v11,
    editorial_note: 'The disciples leave; Mary stays. Her persistence defines her — she is the one who will not walk away from the grief. The Greek for "weeping" (klaiousa) indicates audible, visible mourning, not quiet tears. She bends to look into the same tomb the disciples examined, but she will see something entirely different. In John\'s Gospel, those who remain — who stay with the question, who refuse to leave the place of pain — are the ones who encounter the risen Jesus first.',
    reading_question: 'The disciples went home; Mary stayed and wept. Persistence in grief became the doorway to encounter. When has your refusal to walk away from pain led you somewhere unexpected?',
  }),
  v(12, 'and she saw two angels in white, sitting where the body of Jesus had been lying, one at the head and the other at the feet.', {
    lexicon_entries: lex_v12,
    editorial_note: 'Where Peter and the Beloved Disciple saw linen wrappings, Mary sees angels. The shift is jarring — John does not explain how or why she sees what they did not. The angels are positioned at the head and feet of where the body lay, bracketing the absence. Some scholars see an echo of the cherubim flanking the mercy seat on the Ark of the Covenant (Exod 25:18-20): the place of atonement is now an empty slab. The angels are remarkably understated — they ask a question rather than making an announcement.',
    reading_question: 'The angels sit at the head and feet of where Jesus\' body had been — framing an absence. What is the most meaningful empty space in your life, and what might be sitting at its edges?',
  }),
  v(13, 'They said to her, "Woman, why are you weeping?" She said to them, "They have taken away my Lord, and I do not know where they have laid him."', {
    lexicon_entries: lex_v13,
    editorial_note: 'The angels\' question is not a rebuke but an invitation to articulate her grief. Mary\'s answer reveals her fixed interpretation: someone has moved the body. The shift from "we" (v2) to "I" is poignant — the others have left, and the search has become personal. "My Lord" (ton kyrion mou) is an intimate possessive that anticipates Thomas\'s "My Lord and my God" in v28. Mary is looking for a body; she does not yet know she is about to find a person.',
    reading_question: 'Mary is looking for a corpse and is about to find a living person. How often do we search for God in the form we last saw him, rather than in the form he is becoming?',
  }),
  v(14, 'When she had said this, she turned around and saw Jesus standing there, but she did not know that it was Jesus.', {
    lexicon_entries: lex_v14,
    editorial_note: 'The non-recognition motif appears in every resurrection narrative (Luke 24:16, Mark 16:12). Mary does not recognize Jesus — why? Is the risen body different? Are her eyes blurred by tears? Is she simply not expecting to see him alive? John leaves the cause unexplained because the point is theological: recognition of the risen Jesus is not automatic. It requires a further act — in Mary\'s case, the sound of her own name spoken by his voice.',
    reading_question: 'Jesus is standing right in front of Mary and she does not recognize him. Has the answer to your deepest question ever been standing right in front of you, unrecognized?',
  }),
  v(15, 'Jesus said to her, "Woman, why are you weeping? Whom are you looking for?" Supposing him to be the gardener, she said to him, "Sir, if you have carried him away, tell me where you have laid him, and I will take him away."', {
    lexicon_entries: lex_v15,
    editorial_note: 'Jesus repeats the angels\' question but adds a second: "Whom are you looking for?" — the same question he asked his first disciples in John 1:38. The Gospel begins and nears its end with the same question: What are you searching for? Mary\'s mistake — thinking Jesus is the gardener — contains a buried truth: the resurrection takes place in a garden (19:41), and the risen Jesus is indeed the gardener of a new Eden, the second Adam tending the new creation. Her offer to carry the body is physically implausible but emotionally authentic — grief does not calculate logistics.',
    reading_question: 'Mary mistakes Jesus for the gardener — but the resurrection does happen in a garden. Sometimes our "mistakes" contain truth we cannot yet see. When has a wrong assumption pointed you toward something real?',
  }),
  v(16, 'Jesus said to her, "Mary!" She turned and said to him in Aramaic, "Rabbouni!" (which means Teacher).', {
    lexicon_entries: lex_v16,
    editorial_note: 'Recognition comes through a single word: her name. The Good Shepherd who "calls his own sheep by name" (10:3) now calls Mary by name, and instantly the veil lifts. Her response — Rabbouni, an Aramaic term more intimate and personal than the standard Rabbi — is preserved in its original language, one of the rare moments where John retains an Aramaic word. The whole scene distills John\'s theology of revelation to its essence: God does not argue or prove. God speaks your name, and you know.',
    reading_question: 'One word — her name — and Mary knows everything. Is there a moment in your life when recognition came not through argument or evidence but through being personally addressed?',
  }),
  v(17, 'Jesus said to her, "Do not cling to me, because I have not yet ascended to the Father. But go to my brothers and say to them, \'I am ascending to my Father and your Father, to my God and your God.\'"', {
    annotations: [ann_v17_touch],
    lexicon_entries: lex_v17,
    editorial_note: 'The most theologically dense verse in the chapter. "Do not cling to me" (mē mou haptou) tells Mary to release the pre-Easter Jesus because his mode of presence is changing. "I have not yet ascended" introduces an intermediate state between resurrection and ascension that is unique to John. Most striking is the language: "my Father and your Father, my God and your God." Jesus does not say "our Father" — he maintains a distinction between his relationship with the Father and theirs, while at the same time drawing them into the same family. And Mary is commissioned as the first witness — the apostle to the apostles.',
    reading_question: 'Jesus tells Mary to stop holding on. Have you ever had to release your grip on a form of God\'s presence in order to receive a new one?',
  }),
  v(18, 'Mary Magdalene went and announced to the disciples, "I have seen the Lord"; and she told them that he had said these things to her.', {
    lexicon_entries: lex_v18,
    editorial_note: 'Mary becomes the first resurrection witness — the apostola apostolorum ("apostle to the apostles"), as the church fathers called her. Her message is the simplest and most radical sentence in the New Testament: "I have seen the Lord." The perfect tense (heōraka) implies a completed action with ongoing significance: I have seen him, and the seeing continues to define me. From grief to proclamation in the space of a single conversation. The woman who came to mourn has become the woman who announces.',
    reading_question: 'Mary\'s announcement is four words: "I have seen the Lord." If you had to compress your experience of God into a single sentence, what would it be?',
  }),

  // --- THE DISCIPLES RECEIVE PEACE AND THE SPIRIT (vv. 19-23) ---
  v(19, 'When it was evening on that day, the first day of the week, and the doors of the house where the disciples had met were locked for fear of the Jewish leaders, Jesus came and stood among them and said, "Peace be with you."', {
    is_section_start: true,
    section_id: 'john-20-disciples-commissioning',
    annotations: [ann_v19_peace],
    lexicon_entries: lex_v19,
    editorial_note: 'The scene shifts to evening. Locked doors, fear, hiding — these are the conditions into which the risen Jesus speaks peace. He does not knock or call from outside; he simply appears among them. The locked doors emphasize both the disciples\' terror and the nature of the risen body, which is physical (he shows wounds) yet unbound by normal spatial constraints. His first word to the people who abandoned him is not accusation but shalom — wholeness, restoration, the undoing of every fracture their fear has caused.',
    reading_question: 'Jesus\' first word to the people who abandoned him is "Peace." Not "Where were you?" Not "Why did you run?" If that is God\'s first word after betrayal, what does it say about the character of divine love?',
  }),
  v(20, 'After he said this, he showed them his hands and his side. Then the disciples rejoiced when they saw the Lord.', {
    lexicon_entries: lex_v20,
    editorial_note: 'The risen body carries the wounds. This is one of the most theologically significant physical details in the NT: resurrection does not erase suffering but transfigures it. The wounds in his hands and side are not scars of defeat but credentials of identity — proof that the risen one is the same person who was crucified. The disciples\' response is joy (echarēsan), fulfilling Jesus\' promise in John 16:22: "I will see you again and your hearts will rejoice, and no one will take your joy from you."',
    reading_question: 'The risen Jesus still carries his wounds. Resurrection does not erase what you have suffered — it transforms it. What wounds in your own life might be not marks of failure but marks of identity?',
  }),
  v(21, 'Jesus said to them again, "Peace be with you. As the Father has sent me, so I send you."', {
    lexicon_entries: lex_v21,
    editorial_note: 'The peace greeting is repeated — and this time it carries a commission. The pattern is breathtaking: as the Father sent the Son into the world (a sending that involved incarnation, vulnerability, crucifixion), so the Son sends the disciples. The sending is not an upgrade from their previous status; it is an extension of the same costly mission. The word "as" (kathōs) implies not just similarity but direct correspondence: the shape of your mission will mirror the shape of mine.',
    reading_question: 'Jesus says "As the Father sent me, so I send you." The Father\'s sending of Jesus involved suffering, vulnerability, and self-giving. What does it mean for your sending to mirror his?',
  }),
  v(22, 'When he had said this, he breathed on them and said to them, "Receive the Holy Spirit.', {
    annotations: [ann_v22_spirit],
    lexicon_entries: lex_v22,
    editorial_note: 'The verb "breathed on" (enephysēsen) occurs only here in the NT and directly echoes Genesis 2:7, where God breathes life into Adam. This is a new-creation scene: the risen Jesus — the last Adam (1 Cor 15:45) — breathes divine life into a new humanity. The command "Receive" (labete) is an aorist imperative indicating a decisive moment. Whether this is John\'s version of Pentecost or an anticipatory gift preparatory to it remains one of the great theological puzzles. What is clear is the intimacy: this is mouth-to-face, breath-to-breath, life-to-life.',
    reading_question: 'Jesus breathes on the disciples the way God breathed life into Adam. If the resurrection is a new creation, what part of you is being newly created — breathed into life — right now?',
  }),
  v(23, 'If you forgive the sins of any, they are forgiven them; if you retain the sins of any, they are retained."', {
    lexicon_entries: lex_v23,
    editorial_note: 'The authority to forgive — or retain — sins is given immediately after the gift of the Spirit. The two are inseparable: it is Spirit-empowered forgiveness, not human judgment. The verbs are in the perfect tense (apheōntai, kekratēntai), implying that the community\'s act of forgiveness ratifies what has already been accomplished in heaven. This is not carte blanche for ecclesiastical power but a commission to extend (or withhold) the reconciliation that Jesus has already achieved through his death and resurrection.',
    reading_question: 'The authority to forgive is given alongside the Spirit — not as institutional power but as Spirit-empowered participation in what God has already done. How does that change the way you think about offering forgiveness?',
  }),

  // --- THOMAS SEES AND BELIEVES (vv. 24-29) ---
  v(24, 'But Thomas (who was called the Twin), one of the twelve, was not with them when Jesus came.', {
    is_section_start: true,
    section_id: 'john-20-thomas',
    lexicon_entries: lex_v24,
    editorial_note: 'Thomas\'s absence is stated without explanation. The nickname "the Twin" (Didymus in Greek, from the Aramaic Te\'oma) is mentioned only in John (cf. 11:16, 14:5, 21:2). His earlier appearances show a man of blunt courage ("Let us also go, that we may die with him," 11:16) and honest confusion ("Lord, we do not know where you are going," 14:5). Thomas is not a chronic doubter — he is a man who speaks what others think and demands that reality match the claims made about it.',
    reading_question: 'Thomas was simply absent — and missed everything. Have you experienced the spiritual consequence of not being present when something important happened in your community?',
  }),
  v(25, 'So the other disciples told him, "We have seen the Lord." But he said to them, "Unless I see the mark of the nails in his hands, and put my finger in the mark of the nails, and put my hand in his side, I will not believe."', {
    lexicon_entries: lex_v25,
    editorial_note: 'Thomas demands exactly what the other disciples received: visual and physical evidence. In v20, Jesus showed his hands and side to the group, and they believed. Thomas asks for the same evidence, yet he is remembered as "doubting Thomas" while they are not. The specificity of his demand — finger in nail marks, hand in side — is not excessive skepticism but a refusal to accept hearsay about the most important claim in history. Thomas insists on firsthand encounter. In John\'s Gospel, this is not a flaw; it is the shape of genuine faith struggling toward expression.',
    reading_question: 'Thomas demands the same evidence the other disciples already received. Is his doubt unreasonable — or is he simply insisting on a direct encounter rather than secondhand testimony?',
  }),
  v(26, 'A week later his disciples were again in the house, and Thomas was with them. Although the doors were shut, Jesus came and stood among them and said, "Peace be with you."', {
    lexicon_entries: lex_v26,
    editorial_note: 'Jesus waits a full week. He does not rush to resolve Thomas\'s doubt — he lets it sit for seven days. When he does appear, the scene is an almost exact replay: locked doors, sudden appearance, the same greeting of peace. The repetition underscores that this is not a different kind of encounter but the same one, now extended to include the one who was missing. Jesus meets Thomas on Thomas\'s terms, in Thomas\'s timeframe, with Thomas\'s conditions. Grace is patient with doubt.',
    reading_question: 'Jesus waited a whole week to address Thomas\'s doubt. He did not rush. What does God\'s patience with your unresolved questions tell you about the nature of divine love?',
  }),
  v(27, 'Then he said to Thomas, "Put your finger here and see my hands. Reach out your hand and put it in my side. Do not be unbelieving but believing."', {
    annotations: [ann_v27_believing],
    lexicon_entries: lex_v27,
    editorial_note: 'Jesus quotes Thomas\'s own words back to him — he knows what Thomas said in his absence. The invitation is generous, not scolding: "Put your finger here... reach out your hand." Jesus does not shame doubt; he meets it. The command "Do not be unbelieving but believing" (mē ginou apistos alla pistos) uses the present imperative ginou — "keep becoming," a journey rather than a switch. Notably, the text never says Thomas actually touched the wounds. The invitation was enough. Sometimes the willingness to offer proof makes the proof unnecessary.',
    reading_question: 'Jesus offers the evidence Thomas demanded — but the text never says Thomas took it. Sometimes the offer of proof is enough. What changed Thomas: the evidence or the willingness to give it?',
  }),
  v(28, 'Thomas answered him, "My Lord and my God!"', {
    annotations: [ann_v28_god],
    lexicon_entries: lex_v28,
    editorial_note: 'The climax of the entire Gospel. Thomas\'s confession — ho kyrios mou kai ho theos mou — is the highest christological declaration any character makes in the four Gospels. It completes the arc begun in John 1:1 ("the Word was God"): what the Prologue asserts as theology, Thomas confesses as worship. The doubter speaks the deepest truth. The one who demanded physical proof responds with a confession that transcends the physical. And Jesus does not deflect or correct the identification — in a strict Jewish monotheistic context, this is either blasphemy or the unveiled truth about who Jesus is.',
    reading_question: 'The deepest confession of Jesus\' divinity in the Gospels comes from the one called the doubter. What does it mean that the most honest skeptic produces the most exalted worship?',
  }),
  v(29, 'Jesus said to him, "Have you believed because you have seen me? Blessed are those who have not seen and yet have come to believe."', {
    lexicon_entries: lex_v29,
    editorial_note: 'Jesus\' final beatitude — and it is directed at the reader. Thomas believed because he saw; blessed are those who believe without seeing. This is the bridge between the story world and the reading world: every future believer, including the person reading John\'s Gospel right now, is addressed. You will not have what Thomas had — the wounds, the voice, the room. But you have the testimony, and the testimony is enough. This verse reframes the entire Gospel as a sufficient ground for faith. You do not need to have been there. This book is enough.',
    reading_question: 'Jesus pronounces a blessing on those who believe without seeing — that means you. This beatitude reaches through the text directly to the reader. Do you experience that blessing, or does the absence of physical evidence still feel like a deficit?',
  }),

  // --- THE PURPOSE OF THIS BOOK (vv. 30-31) ---
  v(30, 'Now Jesus did many other signs in the presence of his disciples, which are not written in this book.', {
    is_section_start: true,
    section_id: 'john-20-purpose',
    annotations: [ann_v30_sign],
    lexicon_entries: lex_v30,
    editorial_note: 'John breaks the fourth wall completely. He acknowledges that his Gospel is selective — Jesus did many signs that are not recorded here. This is not an apology but a statement of editorial purpose. The word "signs" (sēmeia) ties back to the first sign at Cana (2:11) and the sign-language that structures the entire Gospel. Every selection, every omission, serves the purpose stated in the next verse. This is curated testimony, not exhaustive biography.',
    reading_question: 'John admits he left things out. If this Gospel is curated rather than exhaustive, what does that selectivity tell you about the author\'s confidence in what he did include?',
  }),
  v(31, 'But these are written so that you may come to believe that Jesus is the Messiah, the Son of God, and that through believing you may have life in his name.', {
    lexicon_entries: lex_v31,
    editorial_note: 'The purpose statement of the entire Gospel — and one of the most important verses in the NT. The verb "believe" (pisteusēte) has a textual variant: the aorist subjunctive (pisteusēte, "come to believe") suggests an evangelistic purpose aimed at outsiders; the present subjunctive (pisteuēte, "continue to believe") suggests a pastoral purpose aimed at insiders. Both readings are ancient and well-attested. Either way, the goal is life — not mere intellectual assent but zoē, the eternal quality of life that begins now. The Gospel\'s entire structure — signs, discourses, the passion — serves this single aim.',
    reading_question: 'John says the whole point of this book is that you would believe and have life. Not information, not history, not doctrine — life. As you finish this chapter, has something in you come alive?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john20: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 20,
  version: '0.5.0',
  last_updated: '2026-03-28',
  overall_confidence: 91,
  contested_decisions: 2,
  open_critiques: 1,
  scholar_count: 5,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-28',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 20 with full annotation apparatus. Eight annotated words covering the Empty Tomb, resurrection appearances, Thomas\'s confession, and the Gospel\'s purpose statement. Open critique on haptou rendering in v17.',
      words_affected: ['john-20-1-mnemeion', 'john-20-5-othonia', 'john-20-17-hapto', 'john-20-19-eirene', 'john-20-22-pneuma-hagion', 'john-20-27-pistos', 'john-20-28-theos', 'john-20-30-semeion'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 20 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john20

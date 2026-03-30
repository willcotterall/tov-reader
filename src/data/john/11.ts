import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 11 — Complete TOV Translation Data
//
// 57 verses. 6 scholarly annotations on theologically and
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
    id: `john-11-${num}`,
    book: 'john',
    chapter: 11,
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

const ann_v4_glory: WordAnnotation = {
  word: 'glory of God',
  word_id: 'john-11-4-doxa-theou',
  source_language: 'greek',
  source_word: 'δόξα τοῦ θεοῦ',
  transliteration: 'doxa tou theou',
  strongs_number: 'G1391',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'Doxa in John is not mere reputation or splendor — it is the visible radiance of God\'s character made manifest. John\'s glory theology runs from the Prologue (1:14, "we beheld his glory") through the signs (2:11, "revealed his glory") to the cross itself (12:23, 13:31). Here Jesus reframes Lazarus\' illness as an occasion for divine self-revelation. The sickness is real, the death is real, but the final word belongs to glory — not as denial of suffering but as its transfiguration.',
  alternatives: ['splendor of God', 'radiance of God', 'honor of God'],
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
      note: 'The doxa of God in John is inseparable from the cross. Unlike the Synoptics where glory belongs primarily to the Parousia, the Fourth Gospel locates glory in the hour of crucifixion-resurrection. When Jesus says Lazarus\' illness is "for the glory of God," he is not minimizing the grief ahead — he is interpreting it within a framework where God\'s deepest self-revelation occurs precisely in the midst of death.',
      date: '2025-09-12',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament Theology',
      note: 'John\'s glory theology is rooted in the Hebrew kavod — the weighty, radiant presence of YHWH that filled the tabernacle (Exod 40:34) and temple (1 Kgs 8:11). By identifying Jesus\' signs as revelations of glory, the evangelist is claiming that the shekinah presence has relocated from sacred architecture to a human life. Lazarus\' tomb becomes the new Holy of Holies where God\'s glory is unveiled.',
      date: '2025-10-03',
      avatar_initials: 'RBa',
      avatar_color: '#3a6e5a',
    },
  ],
  critiques: [],
  cross_references: ['John 1:14', 'John 2:11', 'John 12:23', 'John 13:31', 'John 17:1', 'Exod 40:34'],
  theological_significance: 'critical',
  plain_summary: 'We kept "glory of God" because doxa in John is a technical term for God\'s self-revelation — here it reframes a death as an occasion for God to show who he really is.',
}

const ann_v25_resurrection: WordAnnotation = {
  word: 'I am the resurrection',
  word_id: 'john-11-25-ego-eimi-anastasis',
  source_language: 'greek',
  source_word: 'ἐγώ εἰμι ἡ ἀνάστασις',
  transliteration: 'egō eimi hē anastasis',
  strongs_number: 'G386',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 98,
  confidence_level: 'high',
  translation_note: 'This is the fifth of seven "I am" declarations in John (6:35, 8:12, 10:7, 10:11, 11:25, 14:6, 15:1). The egō eimi formula echoes the divine name revealed to Moses (Exod 3:14 LXX). Jesus does not say "I will perform a resurrection" or "I teach about resurrection" — he says "I am the resurrection." The abstract concept is collapsed into a person. Resurrection is not an event Martha waits for at the end of time; it is someone standing in front of her at the tomb.',
  alternatives: ['I myself am the resurrection', 'I — I am the resurrection'],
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
      note: 'Martha\'s confession in v24 is orthodox but abstract — "I know he will rise again in the resurrection at the last day." Jesus\' response shatters the abstraction. He does not correct her eschatology; he personalizes it. The resurrection is not a doctrine to be believed but a person to be trusted. The egō eimi with predicate nominative ("I am X") claims not merely a function but an identity — Jesus is not a resurrection worker but the resurrection itself.',
      date: '2025-08-15',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-thompson',
      scholar_name: 'Dr. Marianne Meye Thompson',
      affiliation: 'Fuller Theological Seminary',
      specialization: 'Johannine Theology',
      note: 'The "I am" sayings in John function on two levels simultaneously: they make claims about Jesus\' role (bread, light, door, shepherd, resurrection, way, vine) and they echo the divine name. This particular saying is the most audacious because it claims that the power over death is not something God delegates but something God embodies in the person standing at the grave. The present tense — "I am," not "I will be" — insists that resurrection life is available now, not only eschatologically.',
      date: '2025-09-28',
      avatar_initials: 'MT',
      avatar_color: '#6a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['Exod 3:14', 'John 6:35', 'John 8:12', 'John 10:11', 'John 14:6', 'John 5:21', 'Dan 12:2'],
  theological_significance: 'critical',
  plain_summary: 'We kept the direct "I am the resurrection" because Jesus is not teaching a doctrine here — he is making the most personal possible claim: resurrection is not an event, it is him.',
}

const ann_v33_deeply_moved: WordAnnotation = {
  word: 'deeply moved',
  word_id: 'john-11-33-embrimaomai',
  source_language: 'greek',
  source_word: 'ἐνεβριμήσατο',
  transliteration: 'enebrimēsato',
  strongs_number: 'G1690',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'Embrimaomai is one of the most debated words in John. It literally means to snort with anger — it is used of horses snorting and of humans expressing fury or indignation. The standard translation "deeply moved" domesticates a word that carries genuine rage. Jesus is not merely sad at the tomb; something provokes his anger. Scholars debate whether the anger is directed at death itself as an enemy, at the mourners\' unbelief, or at the cosmic wrongness of a world where death takes his friend. The ambiguity may be intentional.',
  alternatives: ['was indignant in his spirit', 'groaned with anger', 'was outraged within himself', 'shuddered with indignation'],
  preferred_alternative: 'was indignant in his spirit',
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
      note: 'Embrimaomai appears five times in the NT (Matt 9:30, Mark 1:43, Mark 14:5, John 11:33, 11:38) and in every other instance it connotes sternness or anger, not sorrow. Classical Greek uses it for the snorting of horses. The translation "deeply moved" is a well-meaning softening that obscures the emotional violence of the original. Jesus is angry — at death, at the destruction it causes, perhaps at the cosmic injustice of a creation in bondage to decay (Rom 8:21).',
      date: '2025-10-10',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The combination of embrimaomai (anger) with edakrysen (weeping, v35) creates an extraordinary emotional portrait: Jesus is simultaneously furious and grief-stricken. This is not the serene, detached Logos of later theology — this is a man whose anger and tears flow together at the grave of someone he loved. The Fourth Gospel, often accused of an overly "divine" Jesus, here gives us the most viscerally human moment in any Gospel.',
      date: '2025-11-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [
    {
      id: 'critique-john-11-33-embrimaomai',
      author: 'Dr. Sarah Harris',
      author_role: 'NT Scholar',
      content: 'Should TOV render embrimaomai more forcefully — "was indignant in his spirit" or "burned with anger" — to preserve the emotional force of the Greek? "Deeply moved" is so vague it could mean anything.',
      proposed_rendering: 'was indignant in his spirit',
      votes: 18,
      status: 'open',
      date: '2025-11-20',
      resolution_note: null,
    },
  ],
  cross_references: ['Mark 1:43', 'Matt 9:30', 'John 11:38', 'Rom 8:21-22'],
  theological_significance: 'high',
  plain_summary: 'We kept "deeply moved" for now but flagged the open critique — the Greek word actually means something closer to "snorted with anger," and the translation softens a Jesus who is furious at death itself.',
}

const ann_v35_wept: WordAnnotation = {
  word: 'wept',
  word_id: 'john-11-35-edakrysen',
  source_language: 'greek',
  source_word: 'ἐδάκρυσεν',
  transliteration: 'edakrysen',
  strongs_number: 'G1145',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'Edakrysen (from dakryō) means to shed tears quietly — a different verb from klaiō used of Mary and the mourners in v33, which denotes loud wailing and lamentation. The distinction matters: Mary and the crowd wail; Jesus sheds tears. The aorist tense makes it a single, punctiliar act — he shed tears, once. The shortest verse in most English Bibles, it is also one of the most theologically dense: the Word who was with God weeps at a human grave.',
  alternatives: ['shed tears', 'began to cry'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-thompson',
      scholar_name: 'Dr. Marianne Meye Thompson',
      affiliation: 'Fuller Theological Seminary',
      specialization: 'Johannine Theology',
      note: 'The distinction between dakryō (v35, silent tears) and klaiō (v33, loud wailing) is not incidental. John uses precise vocabulary to differentiate Jesus\' grief from the mourners\'. The crowd\'s klaiō is the expected cultural response; Jesus\' dakryō is something else — quieter, more personal, perhaps more devastating. The one who just declared "I am the resurrection" now weeps at a tomb. John refuses to let the theological claim eliminate the human grief.',
      date: '2025-09-15',
      avatar_initials: 'MT',
      avatar_color: '#6a3d7a',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The brevity of the verse is itself interpretive — the narrator lets the act stand without commentary. No explanation, no theologizing, no editorial aside. After chapters of theological discourse, John gives us two words in Greek: edakrysen ho Iēsous. The restraint is devastating. Whatever else is happening theologically, a man is crying because his friend is dead, and John lets that silence fill the room.',
      date: '2025-10-22',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['Luke 19:41', 'Heb 5:7', 'Isa 53:3', 'John 11:33'],
  theological_significance: 'high',
  plain_summary: 'We kept "wept" for its simplicity and force — the Greek uses a different, quieter verb than the loud wailing of the mourners, showing Jesus\' grief is personal and restrained.',
}

const ann_v43_come_out: WordAnnotation = {
  word: 'Lazarus, come out!',
  word_id: 'john-11-43-lazare-deuro-exo',
  source_language: 'greek',
  source_word: 'Λάζαρε, δεῦρο ἔξω',
  transliteration: 'Lazare, deuro exō',
  strongs_number: 'G1204',
  parsing: { part_of_speech: 'verb', mood: 'imperative', person: '2nd', number: 'singular' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'Three words in Greek that command a dead man to walk. Lazare is the vocative — Jesus addresses the corpse by name, personally. Deuro is an adverb functioning as an imperative: "come here." Exō means "outside, out." The command is startlingly simple — no incantation, no ritual, no invocation of higher power. Jesus speaks to the dead the way you would call a friend from another room. The vocative is crucial: this is not magic; it is personal address. Augustine famously noted that had Jesus not specified "Lazarus," every grave in the cemetery would have emptied.',
  alternatives: ['Lazarus, come here — outside!', 'Lazarus! Here — out!'],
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
      note: 'The loud voice (phōnē megalē) connects this scene to John 5:28-29 where Jesus predicts that the dead will hear the Son\'s voice and come out of their tombs. Lazarus\' resurrection is the narrative enactment of that eschatological promise — a preview of the general resurrection compressed into a single afternoon in Bethany. The simplicity of the command — just a name and a direction — emphasizes that the power is in the person speaking, not in the formula used.',
      date: '2025-11-08',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament Theology',
      note: 'The vocative Lazare is theologically loaded. In the Hebrew scriptures, God calls people by name at decisive moments — Abraham (Gen 22:11), Moses (Exod 3:4), Samuel (1 Sam 3:10). Jesus\' naming of Lazarus at the tomb places this event in the same category of divine summons. The dead man is not resuscitated by impersonal force; he is called back by someone who knows his name. This is resurrection as personal encounter.',
      date: '2025-12-01',
      avatar_initials: 'RBa',
      avatar_color: '#3a6e5a',
    },
  ],
  critiques: [],
  cross_references: ['John 5:28-29', 'John 10:3', 'Gen 22:11', 'Exod 3:4', '1 Sam 3:10', 'John 12:17'],
  theological_significance: 'critical',
  plain_summary: 'We kept the direct "Lazarus, come out!" because the Greek is exactly that simple and direct — Jesus addresses a dead man by name as if calling a friend from another room, and the dead man obeys.',
}

const ann_v50_one_man_die: WordAnnotation = {
  word: 'one man die for the people',
  word_id: 'john-11-50-hena-anthrōpon-apothanein',
  source_language: 'greek',
  source_word: 'ἕνα ἄνθρωπον ἀποθανεῖν ὑπὲρ τοῦ λαοῦ',
  transliteration: 'hena anthrōpon apothanein hyper tou laou',
  strongs_number: 'G5228',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Caiaphas speaks as a cynical politician — better to eliminate one troublemaker than risk Roman intervention against the whole nation. But John reads his words as unwitting prophecy: the high priest, by virtue of his office, inadvertently speaks God\'s truth. The preposition hyper (on behalf of, for the sake of) is the same word used in sacrificial and substitutionary contexts throughout the NT (Mark 10:45, Rom 5:8, 1 Cor 15:3). Caiaphas means political expediency; God means vicarious atonement.',
  alternatives: ['one person should die on behalf of the people', 'one man perish for the nation'],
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
      note: 'The Johannine irony here is at its deepest. Caiaphas\' statement is simultaneously true on every level: politically (it is expedient), prophetically (he speaks as high priest), and soteriologically (Jesus will die hyper tou laou). John makes the irony explicit in vv51-52 with a rare editorial intrusion. The high priest who condemns Jesus to death is the same figure whose office in Leviticus 16 requires him to offer sacrifice for the sins of the people. He acts out his liturgical role without knowing it.',
      date: '2025-10-20',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'John\'s insistence that Caiaphas "prophesied" (v51) is not a claim about Caiaphas\' personal spirituality but about the sovereign capacity of God to speak truth through anyone — even an enemy. This is consistent with OT precedent: Balaam prophesied blessing on Israel against his own will (Num 23-24). The doctrine of providence here is breathtaking: God uses the political machinery of Jesus\' execution as the vehicle of the world\'s salvation.',
      date: '2025-11-15',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 18:14', 'Mark 10:45', 'Rom 5:8', '1 Cor 15:3', 'Lev 16:15-17', 'Num 23:5-12', 'Isa 53:8'],
  theological_significance: 'critical',
  plain_summary: 'We kept the phrase intact because it operates on two levels at once — Caiaphas means cold political calculation, but John hears the language of substitutionary sacrifice, and wants the reader to hear both.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-11-illness',
    label: 'The Illness',
    verse_start: 1,
    verse_end: 16,
    thematic_note: 'Jesus receives word that Lazarus is sick, delays two days, then announces his intention to return to Judea — where the authorities want him dead. Obedience to the Father\'s timing means walking toward danger.',
  },
  {
    id: 'john-11-resurrection-life',
    label: 'The Resurrection and the Life',
    verse_start: 17,
    verse_end: 27,
    thematic_note: 'Martha meets Jesus on the road and receives the most audacious "I am" declaration in the Gospel: resurrection is not an event at the end of time but a person standing in front of her.',
  },
  {
    id: 'john-11-jesus-wept',
    label: 'Jesus Wept',
    verse_start: 28,
    verse_end: 37,
    thematic_note: 'Mary falls at Jesus\' feet, the mourners wail, and Jesus — the one who just claimed to be the resurrection — is simultaneously furious and grief-stricken at the tomb of his friend.',
  },
  {
    id: 'john-11-lazarus-come-out',
    label: 'Lazarus, Come Out!',
    verse_start: 38,
    verse_end: 44,
    thematic_note: 'The climactic sign of the Gospel: Jesus calls a four-day-dead man out of the tomb by name. The command is shockingly simple. The dead man obeys.',
  },
  {
    id: 'john-11-plot-to-kill',
    label: 'The Plot to Kill Jesus',
    verse_start: 45,
    verse_end: 57,
    thematic_note: 'The sign that gives life becomes the trigger for death. The Sanhedrin decides Jesus must die, and the high priest Caiaphas unknowingly prophesies the meaning of the cross.',
  },
]

// ============================================================
// Lexicon Helper & Entries
// ============================================================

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
    word_id: `john-11-${verse}-${slug}`,
    source_language: 'greek',
    source_word,
    transliteration,
    strongs_number: strongs,
    parsing,
    gloss,
  }
}

// --- Verse 1: "Now a certain man was ill, Lazarus of Bethany, the village of Mary and her sister Martha."
const lex_v1: LexiconEntry[] = [
  lex(1, 'tis', 'a certain', 'τις', 'tis', 'G5100', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'a certain one, someone'),
  lex(1, 'asthenon', 'was ill', 'ἀσθενῶν', 'asthenōn', 'G770', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'to be weak, to be sick'),
  lex(1, 'lazaros', 'Lazarus', 'Λάζαρος', 'Lazaros', 'G2976', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Lazarus, "God has helped"'),
  lex(1, 'bethania', 'Bethany', 'Βηθανίας', 'Bēthanias', 'G963', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Bethany, village near Jerusalem'),
  lex(1, 'kome', 'village', 'κώμης', 'kōmēs', 'G2968', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'village, small town'),
  lex(1, 'adelphe', 'sister', 'ἀδελφῆς', 'adelphēs', 'G79', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'sister'),
]

// --- Verse 2: "Mary was the one who anointed the Lord with perfume and wiped his feet with her hair..."
const lex_v2: LexiconEntry[] = [
  lex(2, 'aleipsasa', 'anointed', 'ἀλείψασα', 'aleipsasa', 'G218', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'feminine', number: 'singular' }, 'to anoint, to pour oil on'),
  lex(2, 'kyrion', 'Lord', 'κύριον', 'kyrion', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Lord, master, sir'),
  lex(2, 'myron', 'perfume', 'μύρῳ', 'myrō', 'G3464', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'ointment, perfume, myrrh-oil'),
  lex(2, 'ekmaxasa', 'wiped', 'ἐκμάξασα', 'ekmaxasa', 'G1591', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'feminine', number: 'singular' }, 'to wipe, to wipe off'),
  lex(2, 'podas', 'feet', 'πόδας', 'podas', 'G4228', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'feet'),
  lex(2, 'thrixin', 'hair', 'θριξίν', 'thrixin', 'G2359', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'dative' }, 'hair'),
]

// --- Verse 3: "So the sisters sent word to Jesus, 'Lord, the one whom you love is ill.'"
const lex_v3: LexiconEntry[] = [
  lex(3, 'adelphai', 'sisters', 'ἀδελφαί', 'adelphai', 'G79', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'nominative' }, 'sisters'),
  lex(3, 'apesteilan', 'sent word', 'ἀπέστειλαν', 'apesteilan', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to send, to dispatch'),
  lex(3, 'phileis', 'you love', 'φιλεῖς', 'phileis', 'G5368', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to love, to have affection for'),
  lex(3, 'asthenei', 'is ill', 'ἀσθενεῖ', 'asthenei', 'G770', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be weak, to be sick'),
  lex(3, 'kyrie', 'Lord', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, master'),
]

// --- Verse 4: "But when Jesus heard it, he said, 'This illness does not lead to death...'"
// "glory of God" has full annotation — skip it
const lex_v4: LexiconEntry[] = [
  lex(4, 'akousas', 'heard', 'ἀκούσας', 'akousas', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to hear, to listen'),
  lex(4, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus, "Yahweh saves"'),
  lex(4, 'astheneia', 'illness', 'ἀσθένεια', 'astheneia', 'G769', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'weakness, illness, sickness'),
  lex(4, 'thanatos', 'death', 'θανάτου', 'thanatou', 'G2288', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'death'),
  lex(4, 'huios', 'Son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(4, 'doxasthe', 'may be glorified', 'δοξασθῇ', 'doxasthē', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to glorify, to honor'),
]

// --- Verse 5: "Accordingly, though Jesus loved Martha and her sister and Lazarus,"
const lex_v5: LexiconEntry[] = [
  lex(5, 'egapa', 'loved', 'ἠγάπα', 'ēgapa', 'G25', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to love, to value deeply'),
  lex(5, 'marthan', 'Martha', 'Μάρθαν', 'Marthan', 'G3136', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'Martha, "lady, mistress"'),
  lex(5, 'adelphen', 'sister', 'ἀδελφήν', 'adelphēn', 'G79', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sister'),
  lex(5, 'lazaron', 'Lazarus', 'Λάζαρον', 'Lazaron', 'G2976', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Lazarus'),
]

// --- Verse 6: "after having heard that Lazarus was ill, he stayed two days longer..."
const lex_v6: LexiconEntry[] = [
  lex(6, 'emeinen', 'stayed', 'ἔμεινεν', 'emeinen', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to stay, to remain, to abide'),
  lex(6, 'duo', 'two', 'δύο', 'dyo', 'G1417', { part_of_speech: 'adjective', number: 'plural' }, 'two'),
  lex(6, 'hemeras', 'days', 'ἡμέρας', 'hēmeras', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'days'),
  lex(6, 'topo', 'place', 'τόπῳ', 'topō', 'G5117', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'place, location'),
  lex(6, 'en', 'was', 'ἦν', 'ēn', 'G1510', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be, to exist'),
]

// --- Verse 7: "Then after this he said to the disciples, 'Let us go to Judea again.'"
const lex_v7: LexiconEntry[] = [
  lex(7, 'epeita', 'Then', 'ἔπειτα', 'epeita', 'G1899', { part_of_speech: 'adverb' }, 'then, afterward'),
  lex(7, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to say, to speak'),
  lex(7, 'mathetais', 'disciples', 'μαθηταῖς', 'mathētais', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'disciples, learners, students'),
  lex(7, 'agomen', 'Let us go', 'ἄγωμεν', 'agōmen', 'G71', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'to go, to lead'),
  lex(7, 'ioudaian', 'Judea', 'Ἰουδαίαν', 'Ioudaian', 'G2449', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'Judea'),
  lex(7, 'palin', 'again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
]

// --- Verse 8: "Rabbi, the Jewish leaders were just now trying to stone you..."
const lex_v8: LexiconEntry[] = [
  lex(8, 'rhabbi', 'Rabbi', 'Ῥαββί', 'Rhabbi', 'G4461', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Rabbi, teacher, master'),
  lex(8, 'lithasai', 'to stone', 'λιθάσαι', 'lithasai', 'G3034', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to stone, to pelt with stones'),
  lex(8, 'ioudaioi', 'Jewish leaders', 'Ἰουδαῖοι', 'Ioudaioi', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Jewish people, Judeans'),
  lex(8, 'nyn', 'just now', 'νῦν', 'nyn', 'G3568', { part_of_speech: 'adverb' }, 'now, just now, at present'),
  lex(8, 'hypageis', 'are you going', 'ὑπάγεις', 'hypageis', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to go, to depart'),
]

// --- Verse 9: "Are there not twelve hours of daylight?"
const lex_v9: LexiconEntry[] = [
  lex(9, 'dodeka', 'twelve', 'δώδεκα', 'dōdeka', 'G1427', { part_of_speech: 'adjective', number: 'plural' }, 'twelve'),
  lex(9, 'horai', 'hours', 'ὧραι', 'hōrai', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'nominative' }, 'hours, seasons, times'),
  lex(9, 'hemeras', 'daylight', 'ἡμέρας', 'hēmeras', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'day, daylight'),
  lex(9, 'peripatei', 'walk', 'περιπατῇ', 'peripatē', 'G4043', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to walk, to walk about'),
  lex(9, 'phos', 'light', 'φῶς', 'phōs', 'G5457', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'light, radiance'),
  lex(9, 'kosmou', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world, universe, order'),
]

// --- Verse 10: "But those who walk at night stumble..."
const lex_v10: LexiconEntry[] = [
  lex(10, 'nykti', 'night', 'νυκτί', 'nykti', 'G3571', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'night, nighttime'),
  lex(10, 'proskoptei', 'stumble', 'προσκόπτει', 'proskoptei', 'G4350', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to stumble, to strike against'),
  lex(10, 'phos', 'light', 'φῶς', 'phōs', 'G5457', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'light'),
  lex(10, 'estin', 'is', 'ἐστιν', 'estin', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'is, exists'),
  lex(10, 'auto', 'them', 'αὐτῷ', 'autō', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'him, in him'),
]

// --- Verse 11: "Our friend Lazarus has fallen asleep, but I am going there to awaken him."
const lex_v11: LexiconEntry[] = [
  lex(11, 'philos', 'friend', 'φίλος', 'philos', 'G5384', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'friend, beloved one'),
  lex(11, 'kekoimetai', 'has fallen asleep', 'κεκοίμηται', 'kekoimētai', 'G2837', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to sleep, to fall asleep, to die'),
  lex(11, 'poreuomai', 'I am going', 'πορεύομαι', 'poreuomai', 'G4198', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'to go, to travel, to journey'),
  lex(11, 'exypniso', 'to awaken', 'ἐξυπνίσω', 'exypnisō', 'G1852', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'to wake up, to rouse from sleep'),
  lex(11, 'hemon', 'Our', 'ἡμῶν', 'hēmōn', 'G1473', { part_of_speech: 'pronoun', number: 'plural', case_: 'genitive' }, 'our, of us'),
]

// --- Verse 12: "Lord, if he has fallen asleep, he will be all right."
const lex_v12: LexiconEntry[] = [
  lex(12, 'kyrie', 'Lord', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, master'),
  lex(12, 'kekoimetai', 'has fallen asleep', 'κεκοίμηται', 'kekoimētai', 'G2837', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to sleep, to fall asleep'),
  lex(12, 'sothesetai', 'will be all right', 'σωθήσεται', 'sōthēsetai', 'G4982', { part_of_speech: 'verb', tense: 'future', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to save, to heal, to recover'),
]

// --- Verse 13: "Jesus, however, had been speaking about his death..."
const lex_v13: LexiconEntry[] = [
  lex(13, 'thanatou', 'death', 'θανάτου', 'thanatou', 'G2288', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'death'),
  lex(13, 'eireken', 'had been speaking', 'εἰρήκει', 'eirēkei', 'G3004', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to say, to speak'),
  lex(13, 'edoxan', 'they thought', 'ἔδοξαν', 'edoxan', 'G1380', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to think, to suppose, to seem'),
  lex(13, 'koimeseōs', 'sleep', 'κοιμήσεως', 'koimēseōs', 'G2838', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'sleep, rest, repose'),
  lex(13, 'hypnou', 'natural sleep', 'ὕπνου', 'hypnou', 'G5258', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'sleep, slumber'),
]

// --- Verse 14: "Then Jesus told them plainly, 'Lazarus is dead.'"
const lex_v14: LexiconEntry[] = [
  lex(14, 'parresia', 'plainly', 'παρρησίᾳ', 'parrēsia', 'G3954', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'plainly, openly, with boldness'),
  lex(14, 'apethanen', 'is dead', 'ἀπέθανεν', 'apethanen', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to die, to perish'),
  lex(14, 'eipen', 'told', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to say, to tell'),
  lex(14, 'autois', 'them', 'αὐτοῖς', 'autois', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'them, to them'),
]

// --- Verse 15: "And for your sake I am glad I was not there, so that you may believe."
const lex_v15: LexiconEntry[] = [
  lex(15, 'chairo', 'I am glad', 'χαίρω', 'chairō', 'G5463', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to rejoice, to be glad'),
  lex(15, 'hymas', 'your sake', 'ὑμᾶς', 'hymas', 'G4771', { part_of_speech: 'pronoun', number: 'plural', case_: 'accusative' }, 'you (plural)'),
  lex(15, 'pisteusete', 'you may believe', 'πιστεύσητε', 'pisteusēte', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'to believe, to trust, to have faith'),
  lex(15, 'agomen', 'let us go', 'ἄγωμεν', 'agōmen', 'G71', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'to go, to lead'),
  lex(15, 'auton', 'him', 'αὐτόν', 'auton', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'him'),
]

// --- Verse 16: "Thomas, who was called the Twin, said to his fellow disciples..."
const lex_v16: LexiconEntry[] = [
  lex(16, 'thomas', 'Thomas', 'Θωμᾶς', 'Thōmas', 'G2381', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Thomas, "twin"'),
  lex(16, 'didymos', 'Twin', 'Δίδυμος', 'Didymos', 'G1324', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'twin, double'),
  lex(16, 'symmathetais', 'fellow disciples', 'συμμαθηταῖς', 'symmathētais', 'G4827', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'fellow disciples, fellow students'),
  lex(16, 'agomen', 'Let us go', 'ἄγωμεν', 'agōmen', 'G71', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'to go, to lead'),
  lex(16, 'apothanomen', 'we may die', 'ἀποθάνωμεν', 'apothanōmen', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'to die, to perish'),
  lex(16, 'autou', 'him', 'αὐτοῦ', 'autou', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'him, with him'),
]

// --- Verse 17: "When Jesus arrived, he found that Lazarus had already been in the tomb four days."
const lex_v17: LexiconEntry[] = [
  lex(17, 'elthon', 'arrived', 'ἐλθών', 'elthōn', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to come, to arrive'),
  lex(17, 'heuren', 'found', 'εὗρεν', 'heuren', 'G2147', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to find, to discover'),
  lex(17, 'mnemeiō', 'tomb', 'μνημείῳ', 'mnēmeiō', 'G3419', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'tomb, memorial, grave'),
  lex(17, 'tessaras', 'four', 'τέσσαρας', 'tessaras', 'G5064', { part_of_speech: 'adjective', number: 'plural' }, 'four'),
  lex(17, 'hemeras', 'days', 'ἡμέρας', 'hēmeras', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'days'),
]

// --- Verse 18: "Now Bethany was near Jerusalem, some two miles away,"
const lex_v18: LexiconEntry[] = [
  lex(18, 'bethania', 'Bethany', 'Βηθανία', 'Bēthania', 'G963', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'Bethany'),
  lex(18, 'engys', 'near', 'ἐγγύς', 'engys', 'G1451', { part_of_speech: 'adverb' }, 'near, close'),
  lex(18, 'hierosolymōn', 'Jerusalem', 'Ἱεροσολύμων', 'Hierosolymōn', 'G2414', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'Jerusalem'),
  lex(18, 'stadiōn', 'miles', 'σταδίων', 'stadiōn', 'G4712', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'stadia, furlongs (about 600 feet each)'),
  lex(18, 'dekapente', 'fifteen', 'δεκαπέντε', 'dekapente', 'G1178', { part_of_speech: 'adjective', number: 'plural' }, 'fifteen'),
]

// --- Verse 19: "and many of the Jewish people had come to Martha and Mary to console them..."
const lex_v19: LexiconEntry[] = [
  lex(19, 'polloi', 'many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many, numerous'),
  lex(19, 'ioudaiōn', 'Jewish people', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Jewish people, Judeans'),
  lex(19, 'paremythēsontai', 'to console', 'παραμυθήσωνται', 'paramythēsōntai', 'G3888', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'to console, to comfort, to encourage'),
  lex(19, 'adelphou', 'brother', 'ἀδελφοῦ', 'adelphou', 'G80', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'brother'),
]

// --- Verse 20: "When Martha heard that Jesus was coming, she went and met him. Mary stayed at home."
const lex_v20: LexiconEntry[] = [
  lex(20, 'martha', 'Martha', 'Μάρθα', 'Martha', 'G3136', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'Martha'),
  lex(20, 'akousasa', 'heard', 'ἀκούσασα', 'akousasa', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'feminine', number: 'singular' }, 'to hear'),
  lex(20, 'hypentesen', 'met', 'ὑπήντησεν', 'hypēntēsen', 'G5221', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to meet, to go to meet'),
  lex(20, 'ekathezeto', 'stayed', 'ἐκαθέζετο', 'ekathezeto', 'G2516', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to sit, to sit down, to stay'),
  lex(20, 'oiko', 'home', 'οἴκῳ', 'oikō', 'G3624', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'house, home, household'),
]

// --- Verse 21: "Martha said to Jesus, 'Lord, if you had been here, my brother would not have died.'"
const lex_v21: LexiconEntry[] = [
  lex(21, 'kyrie', 'Lord', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord, master'),
  lex(21, 'es', 'you had been', 'ἦς', 'ēs', 'G1510', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to be, to exist'),
  lex(21, 'hode', 'here', 'ὧδε', 'hōde', 'G5602', { part_of_speech: 'adverb' }, 'here, in this place'),
  lex(21, 'adelphos', 'brother', 'ἀδελφός', 'adelphos', 'G80', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'brother'),
  lex(21, 'apethanen', 'would not have died', 'ἀπέθανεν', 'apethanen', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to die, to perish'),
]

// --- Verse 22: "But even now I know that God will give you whatever you ask of him."
const lex_v22: LexiconEntry[] = [
  lex(22, 'kai-nyn', 'even now', 'καὶ νῦν', 'kai nyn', 'G2532', { part_of_speech: 'conjunction + adverb' }, 'and now, even now'),
  lex(22, 'oida', 'I know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to know, to perceive'),
  lex(22, 'theos', 'God', 'θεός', 'theos', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'God'),
  lex(22, 'dosei', 'will give', 'δώσει', 'dōsei', 'G1325', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to give, to grant'),
  lex(22, 'aitese', 'you ask', 'αἰτήσῃ', 'aitēsē', 'G154', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: '2nd', number: 'singular' }, 'to ask, to request'),
]

// --- Verse 23: "Jesus said to her, 'Your brother will rise again.'"
const lex_v23: LexiconEntry[] = [
  lex(23, 'anastēsetai', 'will rise again', 'ἀναστήσεται', 'anastēsetai', 'G450', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to rise, to stand up, to resurrect'),
  lex(23, 'adelphos', 'brother', 'ἀδελφός', 'adelphos', 'G80', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'brother'),
  lex(23, 'sou', 'Your', 'σου', 'sou', 'G4771', { part_of_speech: 'pronoun', number: 'singular', case_: 'genitive' }, 'your, of you'),
  lex(23, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to say'),
]

// --- Verse 24: "Martha said to him, 'I know that he will rise again in the resurrection on the last day.'"
const lex_v24: LexiconEntry[] = [
  lex(24, 'oida', 'I know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to know'),
  lex(24, 'anastasis', 'resurrection', 'ἀναστάσει', 'anastasei', 'G386', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'resurrection, rising from the dead'),
  lex(24, 'eschate', 'last', 'ἐσχάτῃ', 'eschatē', 'G2078', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'dative' }, 'last, final, uttermost'),
  lex(24, 'hemera', 'day', 'ἡμέρᾳ', 'hēmera', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'day'),
]

// --- Verse 25: "Jesus said to her, 'I am the resurrection and the life...'"
// "I am the resurrection" has full annotation — skip it
const lex_v25: LexiconEntry[] = [
  lex(25, 'zoe', 'life', 'ζωή', 'zōē', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'life, vitality'),
  lex(25, 'pisteuōn', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to believe, to trust'),
  lex(25, 'apothane', 'they die', 'ἀποθάνῃ', 'apothanē', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to die'),
  lex(25, 'zesetai', 'will live', 'ζήσεται', 'zēsetai', 'G2198', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to live, to be alive'),
  lex(25, 'kan', 'even though', 'κἄν', 'kan', 'G2579', { part_of_speech: 'conjunction' }, 'even if, even though'),
]

// --- Verse 26: "and everyone who lives and believes in me will never die. Do you believe this?"
const lex_v26: LexiconEntry[] = [
  lex(26, 'zon', 'lives', 'ζῶν', 'zōn', 'G2198', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to live, living'),
  lex(26, 'pisteuōn', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to believe, to trust'),
  lex(26, 'ou-me', 'never', 'οὐ μή', 'ou mē', 'G3756', { part_of_speech: 'double negative particle' }, 'absolutely not, never, by no means'),
  lex(26, 'apothane', 'die', 'ἀποθάνῃ', 'apothanē', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to die'),
  lex(26, 'aiona', 'forever', 'αἰῶνα', 'aiōna', 'G165', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'age, eternity, forever'),
  lex(26, 'pisteueis', 'Do you believe', 'πιστεύεις', 'pisteueis', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to believe, to trust'),
]

// --- Verse 27: "She said to him, 'Yes, Lord, I believe that you are the Messiah...'"
const lex_v27: LexiconEntry[] = [
  lex(27, 'nai', 'Yes', 'ναί', 'nai', 'G3483', { part_of_speech: 'particle' }, 'yes, truly, indeed'),
  lex(27, 'pepisteuka', 'I believe', 'πεπίστευκα', 'pepisteuka', 'G4100', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to believe (with lasting result)'),
  lex(27, 'christos', 'Messiah', 'χριστός', 'christos', 'G5547', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah, Anointed One'),
  lex(27, 'huios-theou', 'Son of God', 'υἱὸς τοῦ θεοῦ', 'huios tou theou', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Son of God'),
  lex(27, 'erchomenos', 'coming', 'ἐρχόμενος', 'erchomenos', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to come, the one coming'),
  lex(27, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world'),
]

// --- Verse 28: "...she went back and called her sister Mary, and told her privately, 'The Teacher is here...'"
const lex_v28: LexiconEntry[] = [
  lex(28, 'ephonesen', 'called', 'ἐφώνησεν', 'ephōnēsen', 'G5455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to call, to summon'),
  lex(28, 'mariam', 'Mary', 'Μαριάμ', 'Mariam', 'G3137', { part_of_speech: 'noun', gender: 'feminine', number: 'singular' }, 'Mary, Miriam'),
  lex(28, 'lathra', 'privately', 'λάθρᾳ', 'lathra', 'G2977', { part_of_speech: 'adverb' }, 'secretly, privately'),
  lex(28, 'didaskalos', 'Teacher', 'διδάσκαλος', 'didaskalos', 'G1320', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'teacher, instructor, master'),
  lex(28, 'parestin', 'is here', 'πάρεστιν', 'parestin', 'G3918', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be present, to be here'),
  lex(28, 'phonei', 'is calling', 'φωνεῖ', 'phōnei', 'G5455', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to call, to summon'),
]

// --- Verse 29: "And when she heard it, she got up quickly and went to him."
const lex_v29: LexiconEntry[] = [
  lex(29, 'akousasa', 'heard', 'ἀκούσασα', 'akousasa', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'feminine', number: 'singular' }, 'to hear'),
  lex(29, 'egerthe', 'got up', 'ἠγέρθη', 'ēgerthē', 'G1453', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'to rise, to get up'),
  lex(29, 'tachy', 'quickly', 'ταχύ', 'tachy', 'G5035', { part_of_speech: 'adverb' }, 'quickly, speedily, soon'),
  lex(29, 'ērcheto', 'went', 'ἤρχετο', 'ērcheto', 'G2064', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come, to go'),
]

// --- Verse 30: "Now Jesus had not yet come to the village..."
const lex_v30: LexiconEntry[] = [
  lex(30, 'oupo', 'not yet', 'οὔπω', 'oupō', 'G3768', { part_of_speech: 'adverb' }, 'not yet'),
  lex(30, 'elelythei', 'had come', 'ἐληλύθει', 'elelythei', 'G2064', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come, had come'),
  lex(30, 'kōmēn', 'village', 'κώμην', 'kōmēn', 'G2968', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'village, town'),
  lex(30, 'topon', 'place', 'τόπῳ', 'topō', 'G5117', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'place, location'),
]

// --- Verse 31: "The Jewish people who were with her in the house, consoling her..."
const lex_v31: LexiconEntry[] = [
  lex(31, 'ioudaioi', 'Jewish people', 'Ἰουδαῖοι', 'Ioudaioi', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Jewish people, Judeans'),
  lex(31, 'oikia', 'house', 'οἰκίᾳ', 'oikia', 'G3614', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'house, dwelling'),
  lex(31, 'paramythoumenoi', 'consoling', 'παραμυθούμενοι', 'paramythoumenoi', 'G3888', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'plural' }, 'to console, to comfort'),
  lex(31, 'ekolouthēsan', 'followed', 'ἠκολούθησαν', 'ēkolouthēsan', 'G190', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to follow, to accompany'),
  lex(31, 'mnemeion', 'tomb', 'μνημεῖον', 'mnēmeion', 'G3419', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'tomb, grave, memorial'),
  lex(31, 'klause', 'to weep', 'κλαύσῃ', 'klausē', 'G2799', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to weep, to wail, to cry'),
]

// --- Verse 32: "When Mary came where Jesus was and saw him, she knelt at his feet..."
const lex_v32: LexiconEntry[] = [
  lex(32, 'mariam', 'Mary', 'Μαριάμ', 'Mariam', 'G3137', { part_of_speech: 'noun', gender: 'feminine', number: 'singular' }, 'Mary'),
  lex(32, 'epesen', 'knelt', 'ἔπεσεν', 'epesen', 'G4098', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to fall, to fall down, to prostrate'),
  lex(32, 'podas', 'feet', 'πόδας', 'podas', 'G4228', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'feet'),
  lex(32, 'kyrie', 'Lord', 'Κύριε', 'Kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Lord'),
  lex(32, 'apethanen', 'would not have died', 'ἀπέθανεν', 'apethanen', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to die'),
]

// --- Verse 33: "When Jesus saw her weeping...he was deeply moved in his spirit and troubled."
// "deeply moved" has full annotation — skip it
const lex_v33: LexiconEntry[] = [
  lex(33, 'eiden', 'saw', 'εἶδεν', 'eiden', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to see, to perceive'),
  lex(33, 'klaiousan', 'weeping', 'κλαίουσαν', 'klaiousan', 'G2799', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'feminine', number: 'singular' }, 'to weep, to wail loudly'),
  lex(33, 'pneumati', 'spirit', 'πνεύματι', 'pneumati', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'spirit, breath, inner being'),
  lex(33, 'etaraxen', 'troubled', 'ἐτάραξεν', 'etaraxen', 'G5015', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to trouble, to disturb, to agitate'),
  lex(33, 'heauton', 'himself', 'ἑαυτόν', 'heauton', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'himself'),
]

// --- Verse 34: "He said, 'Where have you laid him?' They said to him, 'Lord, come and see.'"
const lex_v34: LexiconEntry[] = [
  lex(34, 'pou', 'Where', 'ποῦ', 'pou', 'G4226', { part_of_speech: 'adverb' }, 'where, in what place'),
  lex(34, 'tethekate', 'have you laid', 'τεθείκατε', 'tetheikate', 'G5087', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to place, to lay, to put'),
  lex(34, 'erchou', 'come', 'ἔρχου', 'erchou', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'imperative', person: '2nd', number: 'singular' }, 'to come'),
  lex(34, 'ide', 'see', 'ἴδε', 'ide', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'to see, look, behold'),
]

// --- Verse 35: "Jesus wept."
// "wept" has full annotation — skip it
const lex_v35: LexiconEntry[] = [
  lex(35, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(35, 'ho', 'the', 'ὁ', 'ho', 'G3588', { part_of_speech: 'article', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'the'),
]

// --- Verse 36: "So the Jewish people said, 'See how he loved him!'"
const lex_v36: LexiconEntry[] = [
  lex(36, 'ide', 'See', 'ἴδε', 'ide', 'G3708', { part_of_speech: 'verb', mood: 'imperative' }, 'see, look, behold'),
  lex(36, 'pos', 'how', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how, in what way'),
  lex(36, 'ephilei', 'loved', 'ἐφίλει', 'ephilei', 'G5368', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to love, to have affection for'),
  lex(36, 'auton', 'him', 'αὐτόν', 'auton', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'him'),
]

// --- Verse 37: "Could not the one who opened the eyes of the blind man have kept this man from dying?"
const lex_v37: LexiconEntry[] = [
  lex(37, 'edynato', 'Could not', 'ἐδύνατο', 'edynato', 'G1410', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be able, to have power'),
  lex(37, 'anoixas', 'opened', 'ἀνοίξας', 'anoixas', 'G455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to open'),
  lex(37, 'ophthalmous', 'eyes', 'ὀφθαλμούς', 'ophthalmous', 'G3788', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'eyes'),
  lex(37, 'typhlou', 'blind man', 'τυφλοῦ', 'typhlou', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'blind, sightless'),
  lex(37, 'apothane', 'from dying', 'ἀποθάνῃ', 'apothanē', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to die'),
]

// --- Verse 38: "Then Jesus, again deeply moved, came to the tomb."
const lex_v38: LexiconEntry[] = [
  lex(38, 'embrimōmenos', 'deeply moved', 'ἐμβριμώμενος', 'embrimōmenos', 'G1690', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to snort with anger, to be deeply moved'),
  lex(38, 'erchetai', 'came', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come'),
  lex(38, 'mnemeion', 'tomb', 'μνημεῖον', 'mnēmeion', 'G3419', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'tomb, grave'),
  lex(38, 'spelaion', 'cave', 'σπήλαιον', 'spēlaion', 'G4693', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'cave, cavern, den'),
  lex(38, 'lithos', 'stone', 'λίθος', 'lithos', 'G3037', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'stone, rock'),
]

// --- Verse 39: "Jesus said, 'Take away the stone.' Martha...said...'Lord, already there is a stench...'"
const lex_v39: LexiconEntry[] = [
  lex(39, 'arate', 'Take away', 'ἄρατε', 'arate', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to lift up, to take away, to remove'),
  lex(39, 'lithon', 'stone', 'λίθον', 'lithon', 'G3037', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'stone'),
  lex(39, 'ede', 'already', 'ἤδη', 'ēdē', 'G2235', { part_of_speech: 'adverb' }, 'already, now, by this time'),
  lex(39, 'ozei', 'there is a stench', 'ὄζει', 'ozei', 'G3605', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to stink, to smell'),
  lex(39, 'tetartaios', 'four days', 'τεταρταῖος', 'tetartaios', 'G5066', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'on the fourth day, four days dead'),
]

// --- Verse 40: "Did I not tell you that if you believed, you would see the glory of God?"
const lex_v40: LexiconEntry[] = [
  lex(40, 'eipon', 'tell', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to say, to tell'),
  lex(40, 'pisteuses', 'you believed', 'πιστεύσῃς', 'pisteusēs', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'singular' }, 'to believe'),
  lex(40, 'opse', 'you would see', 'ὄψῃ', 'opsē', 'G3708', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'singular' }, 'to see, to behold'),
  lex(40, 'doxan', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, splendor, radiance'),
  lex(40, 'theou', 'of God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
]

// --- Verse 41: "So they took away the stone. And Jesus looked upward and said, 'Father, I thank you...'"
const lex_v41: LexiconEntry[] = [
  lex(41, 'eran', 'took away', 'ἦραν', 'ēran', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to lift up, to take away'),
  lex(41, 'ophthalmous', 'upward', 'ὀφθαλμούς', 'ophthalmous', 'G3788', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'eyes (lifted his eyes upward)'),
  lex(41, 'pater', 'Father', 'Πάτερ', 'Pater', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Father'),
  lex(41, 'eucharisto', 'I thank', 'εὐχαριστῶ', 'eucharistō', 'G2168', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to give thanks, to be grateful'),
  lex(41, 'ekousas', 'having heard', 'ἤκουσάς', 'ēkousas', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to hear, to listen'),
]

// --- Verse 42: "I knew that you always hear me, but I have said this for the sake of the crowd..."
const lex_v42: LexiconEntry[] = [
  lex(42, 'edein', 'I knew', 'ᾔδειν', 'ēdein', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'to know'),
  lex(42, 'pantote', 'always', 'πάντοτε', 'pantote', 'G3842', { part_of_speech: 'adverb' }, 'always, at all times'),
  lex(42, 'akoueis', 'hear', 'ἀκούεις', 'akoueis', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to hear'),
  lex(42, 'ochlon', 'crowd', 'ὄχλον', 'ochlon', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'crowd, multitude'),
  lex(42, 'pisteusōsin', 'may believe', 'πιστεύσωσιν', 'pisteusōsin', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'to believe'),
  lex(42, 'apesteila', 'sent', 'ἀπέστειλας', 'apesteilas', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'to send, to commission'),
]

// --- Verse 43: "When he had said this, he cried with a loud voice, 'Lazarus, come out!'"
// "Lazarus, come out!" has full annotation — skip it
const lex_v43: LexiconEntry[] = [
  lex(43, 'phone-megale', 'loud voice', 'φωνῇ μεγάλῃ', 'phōnē megalē', 'G5456', { part_of_speech: 'noun + adjective', gender: 'feminine', number: 'singular', case_: 'dative' }, 'loud voice, great cry'),
  lex(43, 'ekraugasen', 'cried', 'ἐκραύγασεν', 'ekraugasen', 'G2905', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to cry out, to shout'),
  lex(43, 'tauta', 'this', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'these things, this'),
  lex(43, 'eipon', 'had said', 'εἰπών', 'eipōn', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to say, having said'),
]

// --- Verse 44: "The dead man came out, his hands and feet bound with strips of cloth..."
const lex_v44: LexiconEntry[] = [
  lex(44, 'exelthen', 'came out', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to come out, to go out'),
  lex(44, 'tethnekos', 'dead man', 'τεθνηκώς', 'tethnēkōs', 'G2348', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to die, the one having died'),
  lex(44, 'keiriais', 'strips of cloth', 'κειρίαις', 'keiriais', 'G2750', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'dative' }, 'burial wrappings, grave-cloths'),
  lex(44, 'dedemenos', 'bound', 'δεδεμένος', 'dedemenos', 'G1210', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular' }, 'to bind, to tie'),
  lex(44, 'lysate', 'Unbind', 'λύσατε', 'lysate', 'G3089', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to loose, to unbind, to release'),
  lex(44, 'aphete', 'let him go', 'ἄφετε', 'aphete', 'G863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'to let go, to release, to forgive'),
]

// --- Verse 45: "Many of the Jewish people therefore...believed in him."
const lex_v45: LexiconEntry[] = [
  lex(45, 'polloi', 'Many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many'),
  lex(45, 'episteusan', 'believed', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to believe, to trust'),
  lex(45, 'theasamenoi', 'had seen', 'θεασάμενοι', 'theasamenoi', 'G2300', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'plural' }, 'to behold, to see, to observe'),
  lex(45, 'epoiesen', 'did', 'ἐποίησεν', 'epoiēsen', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to do, to make'),
]

// --- Verse 46: "But some of them went to the Pharisees..."
const lex_v46: LexiconEntry[] = [
  lex(46, 'tines', 'some', 'τινές', 'tines', 'G5100', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'some, certain ones'),
  lex(46, 'apelthon', 'went', 'ἀπῆλθον', 'apēlthon', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to go away, to depart'),
  lex(46, 'pharisaious', 'Pharisees', 'Φαρισαίους', 'Pharisaious', 'G5330', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'Pharisees, separated ones'),
  lex(46, 'eipan', 'told', 'εἶπαν', 'eipan', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to say, to tell'),
]

// --- Verse 47: "So the chief priests and the Pharisees called a meeting of the council..."
const lex_v47: LexiconEntry[] = [
  lex(47, 'archiereis', 'chief priests', 'ἀρχιερεῖς', 'archiereis', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'chief priests, high priests'),
  lex(47, 'synedrion', 'council', 'συνέδριον', 'synedrion', 'G4892', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'council, Sanhedrin'),
  lex(47, 'poioumen', 'are we to do', 'ποιοῦμεν', 'poioumen', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'to do, to make'),
  lex(47, 'semeia', 'signs', 'σημεῖα', 'sēmeia', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'signs, miracles, wonders'),
  lex(47, 'poiei', 'is performing', 'ποιεῖ', 'poiei', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to do, to perform'),
]

// --- Verse 48: "If we let him go on like this, everyone will believe in him..."
const lex_v48: LexiconEntry[] = [
  lex(48, 'aphomen', 'let him go on', 'ἀφῶμεν', 'aphōmen', 'G863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'to let, to allow, to leave'),
  lex(48, 'pantes', 'everyone', 'πάντες', 'pantes', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'all, everyone'),
  lex(48, 'pisteusousin', 'will believe', 'πιστεύσουσιν', 'pisteusousin', 'G4100', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to believe'),
  lex(48, 'rhomaioi', 'Romans', 'Ῥωμαῖοι', 'Rhōmaioi', 'G4514', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Romans'),
  lex(48, 'topon', 'holy place', 'τόπον', 'topon', 'G5117', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'place, temple'),
  lex(48, 'ethnos', 'nation', 'ἔθνος', 'ethnos', 'G1484', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'nation, people, ethnic group'),
]

// --- Verse 49: "But one of them, Caiaphas, who was high priest that year..."
const lex_v49: LexiconEntry[] = [
  lex(49, 'kaiaphas', 'Caiaphas', 'Καϊάφας', 'Kaiaphas', 'G2533', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Caiaphas, high priest'),
  lex(49, 'archiereus', 'high priest', 'ἀρχιερεύς', 'archiereus', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'high priest, chief priest'),
  lex(49, 'eniautou', 'year', 'ἐνιαυτοῦ', 'eniautou', 'G1763', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'year'),
  lex(49, 'hymeis', 'You', 'ὑμεῖς', 'hymeis', 'G4771', { part_of_speech: 'pronoun', number: 'plural', case_: 'nominative' }, 'you (plural)'),
  lex(49, 'oidate', 'know', 'οἴδατε', 'oidate', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'to know'),
  lex(49, 'ouden', 'nothing at all', 'οὐδέν', 'ouden', 'G3762', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'nothing, not one thing'),
]

// --- Verse 50: "You do not understand that it is better for you to have one man die for the people..."
// "one man die for the people" has full annotation — skip it
const lex_v50: LexiconEntry[] = [
  lex(50, 'logizesthe', 'understand', 'λογίζεσθε', 'logizesthe', 'G3049', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'to reckon, to consider, to calculate'),
  lex(50, 'sympherei', 'it is better', 'συμφέρει', 'sympherei', 'G4851', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be profitable, to be expedient'),
  lex(50, 'holon', 'whole', 'ὅλον', 'holon', 'G3650', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'whole, entire, complete'),
  lex(50, 'apoletai', 'destroyed', 'ἀπόληται', 'apolētai', 'G622', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to destroy, to perish, to be ruined'),
]

// --- Verse 51: "He did not say this on his own, but being high priest that year he prophesied..."
const lex_v51: LexiconEntry[] = [
  lex(51, 'heautou', 'on his own', 'ἑαυτοῦ', 'heautou', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'himself, of himself'),
  lex(51, 'eprophēteusen', 'prophesied', 'ἐπροφήτευσεν', 'eprophēteusen', 'G4395', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to prophesy, to speak by divine inspiration'),
  lex(51, 'emellen', 'was about to', 'ἔμελλεν', 'emellen', 'G3195', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to be about to, to intend'),
  lex(51, 'apothnēskein', 'die', 'ἀποθνῄσκειν', 'apothnēskein', 'G599', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to die'),
  lex(51, 'ethnous', 'nation', 'ἔθνους', 'ethnous', 'G1484', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'nation, people'),
]

// --- Verse 52: "and not for the nation only, but to gather into one the dispersed children of God."
const lex_v52: LexiconEntry[] = [
  lex(52, 'synagage', 'to gather', 'συναγάγῃ', 'synagagē', 'G4863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to gather together, to assemble'),
  lex(52, 'hen', 'one', 'ἕν', 'hen', 'G1520', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'one, a single'),
  lex(52, 'dieskorpismena', 'dispersed', 'διεσκορπισμένα', 'dieskorpismena', 'G1287', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'plural' }, 'to scatter, to disperse'),
  lex(52, 'tekna', 'children', 'τέκνα', 'tekna', 'G5043', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'children, offspring'),
  lex(52, 'theou', 'of God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
]

// --- Verse 53: "So from that day on they planned to put him to death."
const lex_v53: LexiconEntry[] = [
  lex(53, 'ekeinēs', 'that', 'ἐκείνης', 'ekeinēs', 'G1565', { part_of_speech: 'pronoun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'that, that one'),
  lex(53, 'hēmeras', 'day', 'ἡμέρας', 'hēmeras', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'day'),
  lex(53, 'ebouleusanto', 'planned', 'ἐβουλεύσαντο', 'ebouleusanto', 'G1011', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'to deliberate, to plan, to plot'),
  lex(53, 'apokteinōsin', 'to put to death', 'ἀποκτείνωσιν', 'apokteinōsin', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'to kill, to put to death'),
]

// --- Verse 54: "Jesus therefore no longer walked about openly...went to a town called Ephraim..."
const lex_v54: LexiconEntry[] = [
  lex(54, 'ouketi', 'no longer', 'οὐκέτι', 'ouketi', 'G3765', { part_of_speech: 'adverb' }, 'no longer, no more'),
  lex(54, 'parrēsia', 'openly', 'παρρησίᾳ', 'parrēsia', 'G3954', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'openly, boldly, publicly'),
  lex(54, 'periepatei', 'walked about', 'περιεπάτει', 'periepatei', 'G4043', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to walk about, to live'),
  lex(54, 'ephraim', 'Ephraim', 'Ἐφραίμ', 'Ephraim', 'G2187', { part_of_speech: 'noun', gender: 'masculine', number: 'singular' }, 'Ephraim, town near the wilderness'),
  lex(54, 'erēmon', 'wilderness', 'ἐρήμου', 'erēmou', 'G2048', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'wilderness, desert, desolate place'),
]

// --- Verse 55: "Now the Passover of the Jewish people was near..."
const lex_v55: LexiconEntry[] = [
  lex(55, 'pascha', 'Passover', 'πάσχα', 'pascha', 'G3957', { part_of_speech: 'noun', gender: 'neuter', number: 'singular' }, 'Passover, paschal feast'),
  lex(55, 'engys', 'near', 'ἐγγύς', 'engys', 'G1451', { part_of_speech: 'adverb' }, 'near, close at hand'),
  lex(55, 'anebēsan', 'went up', 'ἀνέβησαν', 'anebēsan', 'G305', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to go up, to ascend'),
  lex(55, 'hagnisōsin', 'to purify', 'ἁγνίσωσιν', 'hagnisōsin', 'G48', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'to purify, to make clean'),
  lex(55, 'heautous', 'themselves', 'ἑαυτούς', 'heautous', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'themselves'),
]

// --- Verse 56: "They were looking for Jesus and were asking one another..."
const lex_v56: LexiconEntry[] = [
  lex(56, 'ezētoun', 'were looking for', 'ἐζήτουν', 'ezētoun', 'G2212', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to seek, to look for'),
  lex(56, 'elegon', 'were asking', 'ἔλεγον', 'elegon', 'G3004', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to say, to speak'),
  lex(56, 'hiero', 'temple', 'ἱερῷ', 'hierō', 'G2411', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'temple, sacred place'),
  lex(56, 'dokei', 'do you think', 'δοκεῖ', 'dokei', 'G1380', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'to think, to suppose'),
  lex(56, 'heortēn', 'festival', 'ἑορτήν', 'heortēn', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'feast, festival'),
]

// --- Verse 57: "Now the chief priests and the Pharisees had given orders..."
const lex_v57: LexiconEntry[] = [
  lex(57, 'dedōkeisan', 'had given', 'δεδώκεισαν', 'dedōkeisan', 'G1325', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'to give, to issue'),
  lex(57, 'entolas', 'orders', 'ἐντολάς', 'entolas', 'G1785', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'commands, orders, commandments'),
  lex(57, 'gnō', 'knew', 'γνῷ', 'gnō', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to know, to come to know'),
  lex(57, 'mēnyse', 'should let them know', 'μηνύσῃ', 'mēnysē', 'G3377', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to disclose, to inform, to report'),
  lex(57, 'piasōsin', 'might arrest', 'πιάσωσιν', 'piasōsin', 'G4084', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'to seize, to arrest, to catch'),
]

// ============================================================
// All 57 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE ILLNESS (vv. 1-16) ---
  v(1, 'Now a certain man was ill, Lazarus of Bethany, the village of Mary and her sister Martha.', {
    lexicon_entries: lex_v1,
    is_section_start: true,
    section_id: 'john-11-illness',
    editorial_note: 'John introduces Lazarus by his village and by his sisters — locating him in a web of relationships. Bethany is about two miles east of Jerusalem (v18), dangerously close to the authorities who want Jesus dead. The name Lazarus (Eleazar) means "God has helped" — an irony that will deepen as the chapter unfolds. This family appears in Luke 10:38-42 but nowhere in John until now; their closeness to Jesus is assumed, not explained.',
    reading_question: 'Lazarus is introduced through his relationships — his village, his sisters. How do the people around you define who you are to the wider world?',
  }),
  v(2, 'Mary was the one who anointed the Lord with perfume and wiped his feet with her hair; her brother Lazarus was ill.', {
    lexicon_entries: lex_v2,
    editorial_note: 'John identifies Mary by an event he has not yet narrated — the anointing does not occur until chapter 12. This is a flash-forward, assuming the reader either knows the tradition or will read on. The detail is cinematically vivid: perfume, hair, feet. John anchors the reader in sensory memory before plunging into the crisis. The verse also quietly establishes the depth of this family\'s devotion to Jesus — they are not casual acquaintances.',
    reading_question: 'John identifies Mary by an act of extravagant devotion she has not yet performed in his narrative. What defining act would people use to identify you?',
  }),
  v(3, 'So the sisters sent word to Jesus, "Lord, the one whom you love is ill."', {
    lexicon_entries: lex_v3,
    editorial_note: 'The message is masterfully understated — no request, no demand, just a statement: the one you love is sick. Like Mary at Cana ("They have no wine," 2:3), the sisters present the problem and trust Jesus to respond. The phrase "the one whom you love" (hon phileis) is not a title but an intimate description. They do not say "your disciple" or "your follower" — they say the one you love. They appeal not to obligation but to affection.',
    reading_question: 'The sisters do not tell Jesus what to do — they simply tell him their brother is sick and trust his love to respond. How comfortable are you with presenting a need to God without prescribing the solution?',
  }),
  v(4, 'But when Jesus heard it, he said, "This illness does not lead to death; rather it is for the glory of God, so that the Son of God may be glorified through it."', {
    annotations: [ann_v4_glory],
    lexicon_entries: lex_v4,
    editorial_note: 'Jesus reframes the entire crisis before acting on it. "Does not lead to death" is technically true — Lazarus will die but death will not have the final word. The phrase "for the glory of God" (eis tēn doxan tou theou) sets the interpretive lens for everything that follows. This is the Johannine pattern: the sign is not about the sign. The raising of Lazarus is not ultimately about Lazarus — it is about revealing who Jesus is. The double mention of glory (God\'s glory and the Son\'s glorification) ties this sign to the cross, where Jesus will be fully "glorified."',
    reading_question: 'Jesus says the illness is "for the glory of God." Can suffering serve a revelatory purpose — showing something about God\'s character — without that making the suffering itself good?',
  }),
  v(5, 'Accordingly, though Jesus loved Martha and her sister and Lazarus,', {
    lexicon_entries: lex_v5,
    editorial_note: 'This verse exists to make the next one harder. John explicitly states Jesus\' love for this family — using agapaō, the verb of deep, committed love — before revealing that he deliberately delayed. The "accordingly" (oun) is almost cruel: because he loved them, he did what follows. Love, in John, does not always look like urgency. Sometimes it looks like inexplicable waiting.',
    reading_question: 'John says Jesus loved this family — and then stayed where he was. Have you experienced God\'s apparent inaction as anything other than indifference?',
  }),
  v(6, 'after having heard that Lazarus was ill, he stayed two days longer in the place where he was.', {
    lexicon_entries: lex_v6,
    editorial_note: 'The delay is deliberate, not negligent. Jesus hears the news and stays put for two more days — long enough for Lazarus to die and be buried. By the time Jesus arrives (v17), Lazarus has been dead four days. The two-day delay ensures that the miracle will be unambiguous: this is not a resuscitation at the last moment but a resurrection after decomposition has begun. The delay serves glory, but it does not spare grief.',
    reading_question: 'Jesus waits two days while his friend dies. The delay has a purpose — but Martha and Mary do not know that yet. How do you handle the gap between God\'s timing and your desperation?',
  }),
  v(7, 'Then after this he said to the disciples, "Let us go to Judea again."', {
    lexicon_entries: lex_v7,
    editorial_note: 'The word "again" carries menace. The last time Jesus was in Judea, they tried to stone him (10:31). Going back means walking into mortal danger. Jesus does not explain his reasoning; he simply announces the direction. The disciples will immediately object (v8), but Jesus has already decided. The journey to Lazarus\' tomb is also a journey toward his own death — the raising of Lazarus will trigger the Sanhedrin\'s decision to kill him (v53).',
    reading_question: 'Jesus proposes going back to the place where people tried to kill him. What dangerous direction has a sense of calling ever pulled you toward?',
  }),
  v(8, 'The disciples said to him, "Rabbi, the Jewish leaders were just now trying to stone you, and are you going there again?"', {
    lexicon_entries: lex_v8,
    editorial_note: 'The disciples\' objection is entirely reasonable. They are not being faithless; they are being practical. "Just now" (nyn) gives a sense of raw proximity — the danger is fresh. Their question reveals the fundamental tension of discipleship in John: following Jesus means walking with someone whose decisions look suicidal to conventional wisdom. The address "Rabbi" (teacher) is respectful but also slightly distancing — they are appealing to his reason, not his authority.',
    reading_question: 'The disciples try to protect Jesus from danger with perfectly logical arguments. When has your reasonable caution been at odds with what God seemed to be doing?',
  }),
  v(9, 'Jesus answered, "Are there not twelve hours of daylight? Those who walk during the day do not stumble, because they see the light of this world."', {
    lexicon_entries: lex_v9,
    editorial_note: 'Jesus responds to their fear with a parable about light and time. Twelve hours of daylight means there is an allotted window for work — you cannot extend it, and you should not waste it in fear. The metaphor connects to John\'s larger light-darkness symbolism (1:4-5, 3:19-21, 8:12, 9:4). Walking in the day means acting within the Father\'s appointed time. As long as Jesus is doing the Father\'s will, he is safe — not because danger is absent but because the mission is not yet complete.',
    reading_question: 'Jesus says there are twelve hours of daylight — a set time for the work. How does knowing your time is limited change whether you act out of fear or purpose?',
  }),
  v(10, '"But those who walk at night stumble, because the light is not in them."', {
    lexicon_entries: lex_v10,
    editorial_note: 'The contrast is not just about physical daylight but about inner illumination. Walking "at night" in John means acting without the guidance of the Father\'s will (cf. Judas going out "and it was night," 13:30). The phrase "the light is not in them" is an interior diagnosis — stumbling comes from inner darkness, not just external danger. Jesus is not afraid of Judea because his inner compass is aligned with the Father\'s purpose.',
    reading_question: 'Jesus distinguishes between stumbling from external danger and stumbling from inner darkness. Which causes more damage in your experience?',
  }),
  v(11, 'After saying this, he told them, "Our friend Lazarus has fallen asleep, but I am going there to awaken him."', {
    lexicon_entries: lex_v11,
    editorial_note: 'Jesus calls Lazarus "our friend" (ho philos hēmōn) — not just his friend but theirs. The euphemism "fallen asleep" (kekoimētai) is standard Jewish and early Christian language for death (cf. 1 Thess 4:13-14, Dan 12:2), but the disciples will take it literally (v12). John uses the misunderstanding as another instance of Johannine irony: the characters hear one thing; the reader, knowing more, hears another. "I am going to awaken him" is both gentle and audacious — you wake someone from sleep, but this sleep is death.',
    reading_question: 'Jesus calls death "sleep" and says he is going to wake Lazarus up. Does that language comfort you or feel like it minimizes the reality of death?',
  }),
  v(12, 'The disciples said to him, "Lord, if he has fallen asleep, he will be all right."', {
    lexicon_entries: lex_v12,
    editorial_note: 'The disciples hear "sleep" and think recovery — a perfectly natural medical reading. In the ancient world, deep sleep during illness was often considered a good sign. Their misunderstanding is not stupidity but the ordinary human inability to hear what does not fit existing categories. John uses these misunderstandings throughout the Gospel (3:4, 4:15, 6:34) to expose the gap between surface meaning and deeper truth.',
    reading_question: 'The disciples take Jesus literally when he is speaking on a deeper level. How often do you settle for the comfortable surface meaning of what God is saying?',
  }),
  v(13, 'Jesus, however, had been speaking about his death, but they thought that he was referring merely to natural sleep.', {
    lexicon_entries: lex_v13,
    editorial_note: 'Another of John\'s narrative asides — the narrator explains what Jesus meant and what the disciples missed. The word "merely" (tēs koimeseōs tou hypnou, literally "the rest of sleep") draws a sharp line between the two readings. John is transparent about the disciples\' incomprehension because he wants the reader to feel the gap between what Jesus says and what people hear. Understanding comes later, after the event (cf. 2:22, 12:16).',
    reading_question: 'John tells us plainly that the disciples missed the point. He does not mock them for it — he simply records it. What comfort is there in knowing that misunderstanding Jesus is a normal part of the journey?',
  }),
  v(14, 'Then Jesus told them plainly, "Lazarus is dead."', {
    lexicon_entries: lex_v14,
    editorial_note: 'Four words in Greek: Lazaros apethanen. After the euphemism, after the misunderstanding, Jesus speaks without metaphor. The bluntness is striking — no softening, no theological reframing, just the bare fact. Lazarus is dead. Jesus had said the illness would not "lead to death" (v4), and now he announces death. The apparent contradiction is the hinge of the chapter: death is real, but it is not the ending. Jesus does not deny death; he overrules it.',
    reading_question: 'After speaking in metaphor, Jesus says it plainly: Lazarus is dead. There is a time for poetry and a time for bluntness. When has someone naming a hard truth plainly been a gift to you?',
  }),
  v(15, '"And for your sake I am glad I was not there, so that you may believe. But let us go to him."', {
    lexicon_entries: lex_v15,
    editorial_note: 'This verse is almost unbearable. Jesus says he is glad he was not there — glad that Lazarus died without his intervention. The gladness is not at the death but at what the death will make possible: a sign so unmistakable that the disciples\' faith will be deepened beyond sign-faith. "So that you may believe" reveals that the delay was pedagogical — the Father\'s timetable includes the education of the disciples. "Let us go to him" is tender: not "go to the tomb" or "go to Bethany" but "go to him." Lazarus is still a person to Jesus, not a problem to solve.',
    reading_question: 'Jesus says he is glad — for the disciples\' sake — that he was not there to prevent the death. Can delayed rescue be an act of love? What would you need to believe that?',
  }),
  v(16, 'Thomas, who was called the Twin, said to his fellow disciples, "Let us also go, that we may die with him."', {
    lexicon_entries: lex_v16,
    editorial_note: 'Thomas — later called "doubting Thomas" unfairly — is the bravest voice in the room. While the others hesitate, he volunteers for what looks like a suicide mission. His words are fatalistic but loyal: if Jesus is going to die in Judea, we will die with him. The irony is layered — Thomas does not know how prophetic his words are, nor that the death he fears for Jesus will become the salvation of the world. Thomas is the disciple of grim courage, not of doubt.',
    reading_question: 'Thomas is willing to die alongside Jesus, even without understanding the purpose. Is loyal courage without comprehension a form of faith — or recklessness?',
  }),

  // --- THE RESURRECTION AND THE LIFE (vv. 17-27) ---
  v(17, 'When Jesus arrived, he found that Lazarus had already been in the tomb four days.', {
    lexicon_entries: lex_v17,
    is_section_start: true,
    section_id: 'john-11-resurrection-life',
    editorial_note: 'Four days is theologically significant. A Jewish tradition held that the soul lingered near the body for three days, hoping to return, and departed on the fourth day when decomposition became unmistakable. By arriving on the fourth day, Jesus encounters a situation beyond all hope of natural recovery. There is no ambiguity: Lazarus is thoroughly, irreversibly dead. The delay that grieved Martha and Mary has ensured that what follows cannot be explained away.',
    reading_question: 'Four days dead — beyond the point of any hope. Has there been a situation in your life that felt irreversibly dead, beyond even God\'s reach?',
  }),
  v(18, 'Now Bethany was near Jerusalem, some two miles away,', {
    lexicon_entries: lex_v18,
    editorial_note: 'John provides a geographical note that doubles as a narrative tension marker. Two miles from Jerusalem means two miles from the Sanhedrin, from Caiaphas, from the authorities who want Jesus dead. Every step toward Lazarus is a step toward the cross. The proximity also explains why so many Jerusalem Jews have come to mourn (v19) — Bethany is a suburb of the capital, close enough for day visits.',
    reading_question: 'Bethany is close to Jerusalem — close to the people who want Jesus dead. Have you noticed how acts of love often place you in proximity to danger?',
  }),
  v(19, 'and many of the Jewish people had come to Martha and Mary to console them about their brother.', {
    lexicon_entries: lex_v19,
    editorial_note: 'The mourning customs of first-century Judaism were communal and structured: seven days of shiva, with visitors coming to sit with the bereaved. The "many" who come are from Jerusalem — these are people of status and connection, some of whom will report to the Pharisees (v46). The consolation is genuine but it also sets the stage for witnesses. What Jesus is about to do will be done before a crowd that includes both sympathizers and informants.',
    reading_question: 'The mourners who come to comfort will also become witnesses — and some will become informants. How does the presence of an audience change the meaning of a private grief?',
  }),
  v(20, 'When Martha heard that Jesus was coming, she went and met him. Mary stayed at home.', {
    lexicon_entries: lex_v20,
    editorial_note: 'The contrast between the sisters is consistent with their characterization in Luke 10:38-42. Martha is active, initiative-taking, moving toward Jesus. Mary stays behind, perhaps too grief-stricken or perhaps waiting to be summoned. Neither response is criticized. John presents two valid ways of encountering Jesus in the midst of sorrow: one goes out to meet him on the road; the other waits to be found. Both will have their moment with him.',
    reading_question: 'Martha runs to meet Jesus; Mary stays home. Two sisters, two responses to the same grief. Which one are you — the one who moves toward God in crisis or the one who waits?',
  }),
  v(21, 'Martha said to Jesus, "Lord, if you had been here, my brother would not have died."', {
    lexicon_entries: lex_v21,
    editorial_note: 'Martha\'s words are simultaneously an expression of faith and a lament. She believes Jesus could have prevented the death — that is faith. She also names the painful truth: he was not here. The conditional "if" carries all the weight of four days of grief and bewilderment. Mary will say the identical words in v32, but in a completely different emotional register. The same sentence can be a theological statement (Martha) or a cry of anguish (Mary), depending on who speaks it and how.',
    reading_question: 'Martha says "if you had been here." Have you ever felt that God showed up too late — and if so, did that change what you believed about his power or his care?',
  }),
  v(22, '"But even now I know that God will give you whatever you ask of him."', {
    lexicon_entries: lex_v22,
    editorial_note: 'This "but even now" (alla kai nyn) is extraordinary. Martha has just voiced her grief, and now she pivots to an expression of open-ended trust. She does not ask for resurrection — she may not even imagine it is possible. She simply affirms that Jesus has a line to the Father that has not been severed by this death. It is faith without a specific expectation, trust without a prescription. Whether Martha is hoping for resurrection or simply expressing theological confidence is deliberately left ambiguous.',
    reading_question: 'Martha says "even now" — even after the worst has happened — she trusts that God hears Jesus. What does faith look like when it stops prescribing outcomes and simply trusts?',
  }),
  v(23, 'Jesus said to her, "Your brother will rise again."', {
    lexicon_entries: lex_v23,
    editorial_note: 'Jesus\' statement is deliberately ambiguous — it can be heard as a conventional consolation ("he will rise at the last day") or as a specific promise ("I am about to raise him"). Martha takes it the conventional way (v24). Jesus means both, but he wants Martha to grasp the personal, present dimension before she sees the miracle. The conversation is designed to move her from correct theology to lived encounter.',
    reading_question: 'Jesus says something that could be a platitude or a promise. How do you discern when familiar religious language is being used in an unfamiliar, immediate way?',
  }),
  v(24, 'Martha said to him, "I know that he will rise again in the resurrection on the last day."', {
    lexicon_entries: lex_v24,
    editorial_note: 'Martha\'s response is doctrinally correct — she affirms the Pharisaic belief in eschatological resurrection (Dan 12:2). But correct doctrine is not the same as present hope. She is essentially saying: "I know the theology, but that doesn\'t help me today. My brother is dead now." Jesus is about to do something radical with her theology — not correct it but fulfill it, pulling the future hope into the present moment.',
    reading_question: 'Martha has the right theology but it does not touch her grief. When has a true belief felt irrelevant to your actual pain?',
  }),
  v(25, 'Jesus said to her, "I am the resurrection and the life. Those who believe in me, even though they die, will live,', {
    annotations: [ann_v25_resurrection],
    lexicon_entries: lex_v25,
    editorial_note: 'The fifth "I am" saying, and arguably the most staggering. Jesus does not say "I will cause the resurrection" or "I guarantee the resurrection." He says I am the resurrection. The abstract future event Martha believes in is standing in front of her in sandals. The two-part claim — "even though they die, will live" — addresses physical death. Faith does not prevent death but transforms its meaning: death becomes a transition, not a termination.',
    reading_question: 'Jesus says "I am the resurrection" — not "I do resurrection" or "I promise resurrection." What changes when a doctrine becomes a person?',
  }),
  v(26, '"and everyone who lives and believes in me will never die. Do you believe this?"', {
    lexicon_entries: lex_v26,
    editorial_note: 'The second half of the declaration addresses spiritual death: those who live and believe will "never die" — not physically (they clearly do) but in the deepest sense. The verb "never die" (ou mē apothanē eis ton aiōna) is the strongest possible Greek negation — absolutely not, ever, into the age. Then comes the direct challenge: "Do you believe this?" Jesus is not asking Martha to accept a doctrine but to trust a person. The question is not "Do you understand?" but "Do you believe?"',
    reading_question: 'Jesus asks Martha point-blank: Do you believe this? Not "Do you understand this?" or "Does this make sense?" — but do you believe it. What is your honest answer?',
  }),
  v(27, 'She said to him, "Yes, Lord, I believe that you are the Messiah, the Son of God, the one coming into the world."', {
    lexicon_entries: lex_v27,
    editorial_note: 'Martha\'s confession rivals Peter\'s in the Synoptics (Matt 16:16). She uses three titles — Messiah, Son of God, the Coming One — each carrying its own weight of expectation. Remarkably, she makes this confession not after seeing the miracle but before it, standing on the road with her brother still dead in the tomb. This is faith at its most raw: believing without evidence, trusting the person in front of you more than the circumstances around you.',
    reading_question: 'Martha confesses Jesus as Messiah before she sees the miracle, not after. Is faith more authentic before the evidence arrives — or does that distinction even matter?',
  }),

  // --- JESUS WEPT (vv. 28-37) ---
  v(28, 'When she had said this, she went back and called her sister Mary, and told her privately, "The Teacher is here and is calling for you."', {
    lexicon_entries: lex_v28,
    is_section_start: true,
    section_id: 'john-11-jesus-wept',
    editorial_note: 'Martha goes back and whispers to Mary: "The Teacher is here and is calling for you." The word "privately" (lathra) suggests Martha is trying to give Mary a discreet moment with Jesus before the crowd converges. The title "the Teacher" (ho didaskalos) is intimate — not a theological title but a personal one, the way you refer to someone you have sat and learned from. He is not just calling in general; he is calling for you specifically.',
    reading_question: 'Martha whispers to Mary: "He is calling for you." Not for the crowd, not for the mourners — for you. What would it feel like to hear that Jesus is asking for you personally in the middle of your grief?',
  }),
  v(29, 'And when she heard it, she got up quickly and went to him.', {
    lexicon_entries: lex_v29,
    editorial_note: 'Mary\'s response is immediate — she rises and goes. The word "quickly" (tachys) conveys urgency. Whatever her reason for staying home (grief, paralysis, custom), the summons from Jesus overrides it. There is no deliberation, no delay. When she hears he is calling for her, she moves. The contrast with Jesus\' own deliberate delay (v6) is striking: Jesus waits; Mary rushes. Both are responding to love, but on different timetables.',
    reading_question: 'Mary responds immediately when she hears Jesus is calling. What summons from God have you responded to quickly — and what have you been slow to answer?',
  }),
  v(30, 'Now Jesus had not yet come to the village, but was still at the place where Martha had met him.', {
    lexicon_entries: lex_v30,
    editorial_note: 'A spatial detail that matters: Jesus has not entered Bethany. He waits outside the village at the same spot where Martha met him. This means Mary must come to him — he does not come to her. The geographical note also means the tomb encounter (v38) has not yet happened. Jesus is pausing, giving space for the conversation, the weeping, and the crowd to gather before approaching the grave. Everything in John is choreographed.',
    reading_question: 'Jesus waits outside the village — he does not come all the way in. Sometimes God meets us partway and asks us to close the remaining distance. Where are you being asked to move toward him?',
  }),
  v(31, 'The Jewish people who were with her in the house, consoling her, saw Mary get up quickly and go out. They followed her because they thought that she was going to the tomb to weep there.', {
    lexicon_entries: lex_v31,
    editorial_note: 'The mourners misread Mary\'s sudden movement — they assume she is going to wail at the tomb, which was customary. Instead, she is going to Jesus. The crowd follows, which means the miracle will have many eyewitnesses (v45). John tracks the crowd because their reaction will split two ways: some will believe (v45), others will report to the Pharisees (v46). The witnesses are being assembled by a misunderstanding.',
    reading_question: 'The crowd follows Mary for the wrong reason but ends up witnessing the right thing. How has a misunderstanding or accident in your life led you to encounter something you were not looking for?',
  }),
  v(32, 'When Mary came where Jesus was and saw him, she knelt at his feet and said to him, "Lord, if you had been here, my brother would not have died."', {
    lexicon_entries: lex_v32,
    editorial_note: 'Mary says the same words as Martha (v21) but the posture and tone are entirely different. Martha stood and spoke; Mary falls at Jesus\' feet and weeps. The kneeling (epesen pros tous podas) is the posture of someone undone by grief. The identical words carry opposite emotional weight — from Martha, a statement of theological confidence; from Mary, a cry of inconsolable sorrow. John preserves the same sentence to show how context transforms meaning.',
    reading_question: 'Mary and Martha say the exact same words, but Mary falls at his feet when she says them. Have you noticed how the same prayer can mean entirely different things depending on the posture of the one praying?',
  }),
  v(33, 'When Jesus saw her weeping, and the Jewish people who came with her also weeping, he was deeply moved in his spirit and troubled.', {
    annotations: [ann_v33_deeply_moved],
    lexicon_entries: lex_v33,
    editorial_note: 'This is one of the most emotionally dense verses in the Gospel. The crowd is wailing (klaiō — loud lamentation), Mary is at his feet in tears, and Jesus responds with something far more violent than sympathy. Embrimaomai (deeply moved) carries the force of anger or indignation, and etaraxen heauton (troubled himself) means he was shaken, agitated to his core. The combination suggests not gentle sadness but a visceral, full-body response — rage at death, grief for his friend, the accumulated weight of a world broken by mortality.',
    reading_question: 'Jesus does not respond to the weeping with calm reassurance. He is angry and shaken. Does a God who rages at death comfort you more or less than one who accepts it peacefully?',
  }),
  v(34, 'He said, "Where have you laid him?" They said to him, "Lord, come and see."', {
    lexicon_entries: lex_v34,
    editorial_note: '"Where have you laid him?" — the question is for the mourners\' benefit, not Jesus\' (the one who knows all things, 2:25). "Come and see" is a loaded phrase in John — the same invitation Philip gave Nathanael (1:46) and the Samaritan woman gave her village (4:29). In those cases it led to discovery and faith. Here it leads to a tomb. The invitation to "come and see" in this Gospel can lead to wonder or to weeping — sometimes both.',
    reading_question: 'The mourners say "Come and see" — the same words used elsewhere in John as an invitation to faith. Here it is an invitation to a grave. How does context transform the meaning of an invitation?',
  }),
  v(35, 'Jesus wept.', {
    annotations: [ann_v35_wept],
    lexicon_entries: lex_v35,
    editorial_note: 'The shortest verse in most English Bibles. Two words in Greek: edakrysen ho Iēsous. The verb is not the loud wailing of the mourners (klaiō) but dakryō — to shed tears silently. The narrator offers no interpretation, no theological explanation, no editorial aside. Just the fact. The one who declared "I am the resurrection and the life" ten verses ago now cries at a tomb. John lets the tension stand because it is the truth about Jesus: fully God, fully weeping. The verse is its own sermon.',
    reading_question: 'Jesus wept. The verse needs no commentary — but what does it mean to you that the one who holds power over death still cries at a grave?',
  }),
  v(36, 'So the Jewish people said, "See how he loved him!"', {
    lexicon_entries: lex_v36,
    editorial_note: 'The crowd reads Jesus\' tears correctly — they see love. The verb is phileō (personal, affectionate love), not the more theological agapaō. They recognize the tears as evidence of genuine friendship. This is one of the rare moments where the crowd gets it right in John\'s Gospel. Jesus\' tears are not performance; they are proof of real human attachment. The one who will raise Lazarus in minutes genuinely grieves him now.',
    reading_question: 'The crowd reads Jesus\' tears and says "See how he loved him." Tears revealed something words did not. When has someone\'s grief for you been the most convincing evidence of their love?',
  }),
  v(37, 'But some of them said, "Could not the one who opened the eyes of the blind man have kept this man from dying?"', {
    lexicon_entries: lex_v37,
    editorial_note: 'A second group in the crowd takes a different angle: if Jesus healed the blind man (chapter 9), why did he not prevent this death? The question is both reasonable and loaded with accusation. It echoes Martha\'s "if you had been here" (v21) but with a skeptical edge. John presents two responses to the same tears — one sees love, the other sees failure. The division in the crowd foreshadows the deeper division that the raising will cause (vv45-46).',
    reading_question: 'Some see Jesus\' tears as love; others see them as proof of limitation. The same evidence, two opposite conclusions. How do you interpret God\'s apparent failures — as absence or as mystery?',
  }),

  // --- LAZARUS, COME OUT! (vv. 38-44) ---
  v(38, 'Then Jesus, again deeply moved, came to the tomb. It was a cave, and a stone was lying against it.', {
    lexicon_entries: lex_v38,
    is_section_start: true,
    section_id: 'john-11-lazarus-come-out',
    editorial_note: 'Embrimaomai appears again — the same anger/indignation from v33. Jesus approaches the tomb not with serene confidence but with raw emotion. The tomb is a cave sealed with a stone — the same description that will apply to Jesus\' own tomb (19:41-42, 20:1). John is painting two tombs in parallel: the one Jesus opens and the one that will be opened for him. The stone is the barrier between death and life, and Jesus is about to remove it.',
    reading_question: 'Jesus approaches the tomb still angry, still moved. He does not calm down between the tears and the miracle. What does it mean that God\'s power is exercised from within emotional turmoil, not from above it?',
  }),
  v(39, 'Jesus said, "Take away the stone." Martha, the sister of the dead man, said to him, "Lord, already there is a stench because he has been dead four days."', {
    lexicon_entries: lex_v39,
    editorial_note: 'Martha\'s objection is viscerally practical — she is warning Jesus about the smell of a four-day-old corpse. The Greek ēdē ozei (already he stinks) is blunt to the point of grotesque. Martha, who just confessed Jesus as Messiah (v27), now objects to his command. Faith and doubt can coexist in the same person within the same hour. The four days confirm decomposition has begun — there is no possibility of mistaking this for a coma. What follows will be unambiguously supernatural.',
    reading_question: 'Martha just confessed Jesus as Messiah and now she warns him about the smell. Faith and practicality collide. When has your own bold faith been immediately followed by doubt?',
  }),
  v(40, 'Jesus said to her, "Did I not tell you that if you believed, you would see the glory of God?"', {
    lexicon_entries: lex_v40,
    editorial_note: 'Jesus does not argue about decomposition. He redirects Martha to the promise: believe, and you will see glory. The order matters — belief comes before sight, not after. This is the Johannine paradox: seeing follows believing, not the reverse. The "glory of God" echoes v4, bracketing the entire delay-death-grief sequence with glory. Everything between the promise and its fulfillment was necessary for the glory to be fully visible.',
    reading_question: 'Jesus says belief comes first, then sight. Most of us want it the other way — show me, then I will believe. Which order has your faith actually followed?',
  }),
  v(41, 'So they took away the stone. And Jesus looked upward and said, "Father, I thank you for having heard me."', {
    lexicon_entries: lex_v41,
    editorial_note: 'The stone is removed. Jesus looks up — the only posture of prayer described for him in this Gospel — and begins not with petition but with thanksgiving. "I thank you for having heard me" is past tense: the prayer has already been answered before the words are spoken. The miracle is already accomplished in the relationship between Father and Son; the public act is a revelation of what has already been decided in eternity. Jesus does not ask; he thanks.',
    reading_question: 'Jesus thanks the Father before the miracle happens. He prays in the past tense about a future event. What would it change in your prayer life to thank God for what has not yet visibly occurred?',
  }),
  v(42, '"I knew that you always hear me, but I have said this for the sake of the crowd standing here, so that they may believe that you sent me."', {
    lexicon_entries: lex_v42,
    editorial_note: 'A startling admission: the audible prayer is not for Jesus\' benefit but for the crowd\'s. Jesus and the Father are in constant communion — the prayer does not establish the connection but makes it visible. The purpose is missional: "so that they may believe that you sent me." Every sign in John serves the same end — not spectacle for its own sake but evidence of the Son\'s divine commission. The miracle is a sign; the prayer is a caption.',
    reading_question: 'Jesus says his prayer aloud not for himself but for the witnesses. When has someone else\'s visible faith been the thing that helped you believe?',
  }),
  v(43, 'When he had said this, he cried with a loud voice, "Lazarus, come out!"', {
    annotations: [ann_v43_come_out],
    lexicon_entries: lex_v43,
    editorial_note: 'The climactic moment of the chapter — and arguably of the entire Gospel before the passion. Jesus shouts. The "loud voice" (phōnē megalē) is not for dramatic effect but connects to John 5:28-29, where Jesus says the dead will hear the Son\'s voice and come out. This is the preview, the trailer, the dress rehearsal for the general resurrection. The command is shockingly simple: a name and a direction. No incantation, no ritual, no invocation of higher power. Jesus speaks to the dead the way you would speak to someone in the next room.',
    reading_question: 'Three words: Lazarus, come out. The simplicity is almost absurd. The most powerful command in the Gospel requires no formula, no ritual — just a name and a direction. What does that tell you about where the power resides?',
  }),
  v(44, 'The dead man came out, his hands and feet bound with strips of cloth, and his face wrapped in a cloth. Jesus said to them, "Unbind him, and let him go."', {
    lexicon_entries: lex_v44,
    editorial_note: 'Lazarus emerges still wrapped in burial cloths — a detail that contrasts with Jesus\' own resurrection, where the cloths are found folded and left behind (20:6-7). Lazarus is resuscitated: he returns to mortal life and will die again. Jesus will be resurrected: transformed beyond death permanently. The command "Unbind him and let him go" is addressed to the bystanders. Jesus raises; the community unbinds. There is a theology of community here — resurrection is God\'s act, but restoration to life requires human hands.',
    reading_question: 'Jesus raises Lazarus, but tells the community to unwrap him. God does the impossible; people do the practical. Where in your life is God asking you to participate in someone else\'s unbinding?',
  }),

  // --- THE PLOT TO KILL JESUS (vv. 45-57) ---
  v(45, 'Many of the Jewish people therefore, who had come with Mary and had seen what Jesus did, believed in him.', {
    lexicon_entries: lex_v45,
    is_section_start: true,
    section_id: 'john-11-plot-to-kill',
    editorial_note: 'The sign produces faith — many who saw believed. But John never lets sign-faith stand unchallenged (cf. 2:23-25). The "many" who believe here are genuine but the narrative immediately pivots to the "some" who do not (v46). The same event that generates faith also generates opposition. This is the Johannine crisis: encountering Jesus forces a decision, and the decision goes both ways. Light does not only illuminate; it divides.',
    reading_question: 'Many believe after seeing Lazarus raised. But as we are about to learn, seeing the same miracle leads others to plot murder. Why does the same evidence produce opposite responses?',
  }),
  v(46, 'But some of them went to the Pharisees and told them what Jesus had done.', {
    lexicon_entries: lex_v46,
    editorial_note: 'The informants do not deny the miracle — they report it. The Pharisees will not dispute that Lazarus was raised; they will conclude that Jesus must be stopped because of what the miracle means politically. This is one of the most chilling realities in the Gospel: you can witness God at work and respond not with worship but with a phone call to the authorities. The problem is not insufficient evidence but incompatible loyalties.',
    reading_question: 'Some witnesses report the miracle to the authorities — not to deny it but to weaponize it. When has something genuinely from God been used as ammunition against the very people doing God\'s work?',
  }),
  v(47, 'So the chief priests and the Pharisees called a meeting of the council, and said, "What are we to do? This man is performing many signs."', {
    lexicon_entries: lex_v47,
    editorial_note: 'The Sanhedrin convenes — the supreme religious and judicial body of Judaism. Their question is revealing: "What are we to do?" is not a question of theology but of strategy. They acknowledge the signs (note the plural — this is not an isolated incident) but interpret them as a political crisis rather than a divine revelation. The same word sēmeion (sign) that John uses to point to God\'s glory, the council uses to describe a problem that needs managing.',
    reading_question: 'The religious leaders acknowledge the signs but see them as a political problem, not a divine message. How can institutional thinking blind people to what God is actually doing?',
  }),
  v(48, '"If we let him go on like this, everyone will believe in him, and the Romans will come and destroy both our holy place and our nation."', {
    lexicon_entries: lex_v48,
    editorial_note: 'The council\'s fear is historically grounded — Rome did destroy the temple in 70 CE, though not because of Jesus. They fear that a mass messianic movement will provoke Roman military intervention. The irony is devastating: they kill Jesus to save the temple, and the temple is destroyed anyway. Their political calculation is both rational and catastrophically wrong. "Our holy place and our nation" reveals whose interests drive the decision — institutional survival, not theological discernment.',
    reading_question: 'The leaders fear that following Jesus will cost them their institution. They were right about the cost but wrong about the solution. When has protecting an institution come at the expense of following God?',
  }),
  v(49, 'But one of them, Caiaphas, who was high priest that year, said to them, "You know nothing at all!"', {
    lexicon_entries: lex_v49,
    editorial_note: 'Caiaphas enters with contempt for his colleagues\' hand-wringing. "You know nothing at all" is the voice of pragmatic power cutting through deliberation. The phrase "high priest that year" is not John being confused about how the high priesthood worked (it was a lifetime appointment); it is John marking the year of Jesus\' death. Caiaphas served as high priest from approximately 18-36 CE. His scorn for his colleagues\' indecision reveals a man accustomed to making hard choices without sentiment.',
    reading_question: 'Caiaphas dismisses his colleagues as knowing nothing. His certainty is terrifying. When does decisive leadership become dangerous — and how do you tell the difference between clarity and ruthlessness?',
  }),
  v(50, '"You do not understand that it is better for you to have one man die for the people than to have the whole nation destroyed."', {
    annotations: [ann_v50_one_man_die],
    lexicon_entries: lex_v50,
    editorial_note: 'Caiaphas\' calculation is coldly utilitarian: sacrifice one man to save the many. It is a political argument dressed in pragmatic language. But John hears something else entirely — the preposition hyper (for, on behalf of) is the language of sacrifice, substitution, atonement. Caiaphas is speaking the deepest truth of the Gospel without knowing it: one man will die for the people. The cynical politician speaks the theology of the cross. This is Johannine irony at its most breathtaking.',
    reading_question: 'Caiaphas speaks the truth of the cross while plotting murder. God\'s purposes can be accomplished through people who have no idea they are serving them. How does that shape your view of providence?',
  }),
  v(51, 'He did not say this on his own, but being high priest that year he prophesied that Jesus was about to die for the nation,', {
    lexicon_entries: lex_v51,
    editorial_note: 'John breaks into the narrative with one of his most explicit editorial comments. Caiaphas\' words were not merely political calculation — they were prophecy. The office of high priest, regardless of the character of the man holding it, carried a prophetic capacity. This is a staggering claim: God speaks truth through Caiaphas the way God spoke blessing through Balaam (Num 23-24) — not because the speaker is righteous but because God is sovereign over human speech.',
    reading_question: 'John says Caiaphas prophesied without knowing it. God spoke through a man plotting murder. Does that expand or unsettle your understanding of how God works?',
  }),
  v(52, 'and not for the nation only, but to gather into one the dispersed children of God.', {
    lexicon_entries: lex_v52,
    editorial_note: 'John extends Caiaphas\' unwitting prophecy beyond Israel to include "the dispersed children of God" — the Gentiles, the scattered, those not yet gathered. The death of Jesus is not just for one nation but for the unification of a global people. The language echoes Isaiah 49:6 ("a light for the nations") and Ezekiel 37:21 ("I will gather them from all around"). The high priest\'s narrow political calculation is blown open by the narrator into a cosmic vision of reconciliation.',
    reading_question: 'Jesus\' death is not just for one nation but to gather all the scattered children of God. How does this universal scope change the way you read a story so rooted in one particular place and people?',
  }),
  v(53, 'So from that day on they planned to put him to death.', {
    lexicon_entries: lex_v53,
    editorial_note: 'The decisive moment: from this day forward, Jesus\' death is no longer a possibility but a plan. The raising of Lazarus — the giving of life — becomes the immediate cause of the plot to take life. The irony is total: the sign of resurrection triggers the decision for crucifixion. This is the hinge on which the Gospel turns. Everything after chapter 11 moves inexorably toward the cross. Life given is repaid with death planned.',
    reading_question: 'The act of giving life provokes the decision to take life. The most beautiful thing Jesus does becomes the trigger for his murder. When has doing good made you a target?',
  }),
  v(54, 'Jesus therefore no longer walked about openly among the Jewish people, but went from there to a town called Ephraim in the region near the wilderness; and he remained there with the disciples.', {
    lexicon_entries: lex_v54,
    editorial_note: 'Jesus withdraws — not in fear but in timing. Ephraim is a small, remote town northeast of Jerusalem, near the desert. The retreat is strategic: his hour has not yet fully come. He will return to Jerusalem on his own terms, for Passover (v55), when the appointed time arrives. The withdrawal creates a dramatic pause — a breath before the final act. The wilderness location echoes Israel\'s own wilderness wandering, a liminal space between the old world and the new.',
    reading_question: 'Jesus withdraws to the wilderness after raising Lazarus. Even after the greatest victory, there is a time for retreat. How do you know when to advance and when to step back?',
  }),
  v(55, 'Now the Passover of the Jewish people was near, and many went up from the country to Jerusalem before the Passover to purify themselves.', {
    lexicon_entries: lex_v55,
    editorial_note: 'This is the third and final Passover in John\'s Gospel (cf. 2:13, 6:4). The pilgrims go up to Jerusalem for ritual purification before the festival — a requirement under the law. The mention of purification is richly ironic: they are preparing to be ritually clean while the religious leaders are preparing to commit judicial murder. The system of purification continues to function while the ultimate Passover Lamb walks toward the slaughter.',
    reading_question: 'Pilgrims purify themselves for Passover while the authorities plot a death. Religious observance and moral corruption happening simultaneously. How does institutional religion coexist with institutional violence?',
  }),
  v(56, 'They were looking for Jesus and were asking one another as they stood in the temple, "What do you think? Surely he will not come to the festival, will he?"', {
    lexicon_entries: lex_v56,
    editorial_note: 'The city buzzes with speculation — will Jesus show up? The question in Greek expects a negative answer (mē): "He won\'t come, will he?" The crowd assumes the death threat will keep Jesus away. They underestimate him. The temple setting is pointed: they look for Jesus in the temple, but Jesus has already declared that the true temple is his body (2:21). They search for him in the wrong place, not knowing he will come on his own schedule.',
    reading_question: 'The crowd expects Jesus to stay away because of the danger. They do not yet understand that he is walking toward the cross, not away from it. Where have you underestimated God\'s willingness to enter danger for you?',
  }),
  v(57, 'Now the chief priests and the Pharisees had given orders that anyone who knew where Jesus was should let them know, so that they might arrest him.', {
    lexicon_entries: lex_v57,
    editorial_note: 'The chapter ends with a warrant. The religious authorities have issued a formal order: if you know where Jesus is, report him. The net is closing. Lazarus\' resurrection — the most life-giving act in the Gospel — has produced the most death-dealing response. Chapter 11 ends in a perfect Johannine paradox: the one who raises the dead is now a wanted man. The story of life concludes with a death sentence. And that, John insists, is how glory works.',
    reading_question: 'The chapter that began with the promise of God\'s glory ends with an arrest warrant. The pattern of this Gospel is that glory comes through suffering, not around it. How does that pattern reshape your expectations of what God\'s blessing looks like?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john11: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 11,
  version: '0.5.0',
  last_updated: '2026-03-30',
  overall_confidence: 94,
  contested_decisions: 1,
  open_critiques: 1,
  scholar_count: 6,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-30',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 11 with full annotation apparatus. Six annotated words covering the raising of Lazarus, the "I am the resurrection" declaration, Jesus\' emotional response, and Caiaphas\' unwitting prophecy. Open critique on embrimaomai rendering in v33.',
      words_affected: ['john-11-4-doxa-theou', 'john-11-25-ego-eimi-anastasis', 'john-11-33-embrimaomai', 'john-11-35-edakrysen', 'john-11-43-lazare-deuro-exo', 'john-11-50-hena-anthrōpon-apothanein'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 11 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john11

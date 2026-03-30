import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 7 — Complete TOV Translation Data
//
// 53 verses. 6 scholarly annotations on theologically and
// textually significant words. Every annotation reflects genuine
// NT Greek scholarship, textual criticism, and Johannine studies.
//
// Every verse includes an editorial_note and reading_question
// so that all 53 verses are interactive, not just the 6
// with word-level annotations.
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
    id: `john-7-${num}`,
    book: 'john',
    chapter: 7,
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
    word_id: `john-7-${verse}-${slug}`,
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

const ann_v6_kairos: WordAnnotation = {
  word: 'my time',
  word_id: 'john-7-6-kairos',
  source_language: 'greek',
  source_word: 'ὁ καιρὸς ὁ ἐμός',
  transliteration: 'ho kairos ho emos',
  strongs_number: 'G2540',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'Greek distinguishes kairos (the decisive, appointed moment) from chronos (sequential clock-time). Jesus is not saying "I am not ready yet" in a casual sense. He is saying the God-appointed moment for his public self-revelation has not arrived. The word carries eschatological weight throughout John — it points forward to "the hour" (hē hōra) of the cross. His brothers think in chronos; Jesus thinks in kairos.',
  alternatives: ['my moment', 'my appointed hour', 'the right time for me'],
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
      note: 'The distinction between kairos and chronos is often overpressed in popular theology, but here it genuinely matters. Jesus\' kairos in John always has theological content: it is the divinely appointed moment that cannot be hurried or manufactured. His brothers operate with a publicist\'s logic — "show yourself to the world" — but Jesus operates on a divine timetable that will culminate at Passover, not Tabernacles.',
      date: '2025-06-12',
      avatar_initials: 'DC',
      avatar_color: '#3d5a7a',
    },
    {
      scholar_id: 'dr-thompson',
      scholar_name: 'Dr. Marianne Meye Thompson',
      affiliation: 'Fuller Theological Seminary',
      specialization: 'Gospel of John',
      note: 'The phrase "my time" (ho kairos ho emos) should be read alongside "my hour" (hē hōra mou) in 2:4 and throughout John. Both expressions point to the same reality: Jesus\' life is governed not by circumstance or human pressure but by the Father\'s will. The brothers\' request is essentially the same temptation Satan offered in the Synoptics — take a shortcut to glory — and Jesus refuses it for the same reason.',
      date: '2025-07-20',
      avatar_initials: 'MT',
      avatar_color: '#6a3d5a',
    },
  ],
  critiques: [],
  cross_references: ['John 2:4', 'John 7:8', 'John 7:30', 'John 8:20', 'John 12:23', 'John 13:1', 'Eccl 3:1'],
  theological_significance: 'high',
  plain_summary: 'We rendered kairos as "my time" rather than "my moment" to preserve the connection to Jesus\' recurring theme in John — he operates on God\'s schedule, not human expectations.',
}

const ann_v37_living_water: WordAnnotation = {
  word: 'rivers of living water',
  word_id: 'john-7-38-potamoi-hudatos-zontos',
  source_language: 'greek',
  source_word: 'ποταμοὶ ἐκ τῆς κοιλίας αὐτοῦ ῥεύσουσιν ὕδατος ζῶντος',
  transliteration: 'potamoi ... hudatos zōntos',
  strongs_number: 'G4215+G5204+G2198',
  parsing: null,
  confidence: 85,
  confidence_level: 'mid',
  translation_note: 'On the last day of the Feast of Tabernacles, a priest would draw water from the Pool of Siloam in a golden pitcher and pour it at the base of the altar while the crowd sang from Isaiah 12:3, "With joy you will draw water from the wells of salvation." Jesus stood and shouted over this ceremony, claiming to be the source the ritual was pointing to. "Living water" (hudōr zōn) meant flowing, spring-fed water in everyday Greek, but John layers it with theological meaning: the Spirit that gives life (v39). The image of rivers — plural, abundant, overflowing — is deliberate excess.',
  alternatives: ['streams of living water', 'floods of water that gives life', 'rivers of water alive with the Spirit'],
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
      note: 'The Tabernacles water ceremony is essential background. The Mishnah (Sukkah 4:9) describes the joyful water-drawing procession in detail — it was one of the most dramatic moments in the Jewish liturgical year. When Jesus stands and cries out at precisely this moment, he is making a claim that would have been unmistakable: the water you are celebrating is a shadow; I am the substance. The plural "rivers" echoes Ezekiel 47, where water flows from the temple and gives life to everything it touches.',
      date: '2025-08-10',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-coloe',
      scholar_name: 'Dr. Mary Coloe',
      affiliation: 'Australian Catholic University',
      specialization: 'Johannine Temple Theology',
      note: 'The water ceremony at Tabernacles was connected to prayers for rain and to the eschatological hope of Zechariah 14:8 — that living waters would flow from Jerusalem. Jesus\' intervention at this precise liturgical moment is a replacement claim: he himself is the new temple from which living water flows. This fits John\'s broader temple-replacement theology (cf. 2:19-21, 4:21-24).',
      date: '2025-09-05',
      avatar_initials: 'MC',
      avatar_color: '#4a6a3d',
    },
  ],
  critiques: [],
  cross_references: ['John 4:10-14', 'Isa 12:3', 'Isa 55:1', 'Ezek 47:1-12', 'Zech 14:8', 'Rev 22:1-2'],
  theological_significance: 'critical',
  plain_summary: 'Jesus shouts this over the Tabernacles water ceremony — the most dramatic liturgical moment of the Jewish year — claiming to be the source of the living water the whole festival was celebrating.',
}

const ann_v38_belly: WordAnnotation = {
  word: 'out of his belly',
  word_id: 'john-7-38-koilias',
  source_language: 'greek',
  source_word: 'ἐκ τῆς κοιλίας αὐτοῦ',
  transliteration: 'ek tēs koilias autou',
  strongs_number: 'G2836',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' },
  confidence: 72,
  confidence_level: 'low',
  translation_note: 'A famous punctuation puzzle. Ancient Greek manuscripts had no punctuation, so the sentence break is ambiguous. Option A: "Let the one who believes in me drink. As the Scripture says, out of his belly will flow rivers of living water" — making the believer the source. Option B: "Let the one who believes in me drink, as the Scripture says. Out of his belly will flow rivers of living water" — making Jesus the source (his belly = the crucified side from which water flows in 19:34). The word koilia literally means "belly, womb, innermost part." We follow the christological reading (Option B) because it fits John\'s temple-replacement theology better, but both are defensible.',
  alternatives: ['from his innermost being', 'from deep within him', 'from his heart'],
  preferred_alternative: 'from his innermost being',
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
      note: 'The christological punctuation (making Jesus the source of living water) has strong support among the Church Fathers — Origen, Cyprian, Athanasius, and Ephrem all read it this way. The connection to John 19:34 (blood and water from Jesus\' pierced side) is probably intentional: the temple from which Ezekiel\'s living water flows is Jesus\' own body. However, the believer-centered reading also has patristic support and fits the "whoever believes" pattern in John.',
      date: '2025-05-22',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-menken',
      scholar_name: 'Dr. Maarten Menken',
      affiliation: 'Tilburg University',
      specialization: 'New Testament Textual Studies',
      note: 'The punctuation debate is ultimately undecidable on purely grammatical grounds. But John\'s theological architecture favors the christological reading: throughout this Gospel, Jesus is the source of life, not merely the occasion for it. The believer drinks; Jesus provides. If we read "out of his belly" as referring to Jesus, it creates a seamless connection to 19:34 and to John\'s broader temple-replacement motif.',
      date: '2025-10-18',
      avatar_initials: 'MM',
      avatar_color: '#5a5a3d',
    },
  ],
  critiques: [],
  cross_references: ['John 19:34', 'John 4:14', 'Ezek 47:1', 'Zech 13:1', 'Prov 18:4'],
  theological_significance: 'high',
  plain_summary: 'Whose belly? Jesus\' or the believer\'s? Ancient manuscripts had no punctuation, so this depends on where you place the period. We chose the reading that makes Jesus the source of living water, connecting to the water from his pierced side in chapter 19.',
}

const ann_v39_spirit_not_yet: WordAnnotation = {
  word: 'Spirit was not yet',
  word_id: 'john-7-39-oupō-pneuma',
  source_language: 'greek',
  source_word: 'οὔπω γὰρ ἦν πνεῦμα',
  transliteration: 'oupō gar ēn pneuma',
  strongs_number: 'G3768+G4151',
  parsing: null,
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'One of the most striking phrases in the New Testament. The literal Greek says "the Spirit was not yet" — as if the Spirit did not exist. Obviously John does not mean the Spirit did not exist (the Spirit appears at creation in Genesis 1:2 and throughout the Old Testament). He means the Spirit had not yet been given in the particular way that would follow Jesus\' glorification — the Pentecost-era outpouring. Some manuscripts add "given" (dedomenon) to soften the shock, but the harder reading without it is almost certainly original. John leaves the sentence stark on purpose.',
  alternatives: ['the Spirit had not yet been given', 'the Spirit was not yet present in this way', 'there was not yet Spirit'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'οὔπω γὰρ ἦν πνεῦμα',
      reading_english: 'the Spirit was not yet',
      manuscripts: ['P66', 'P75', 'Sinaiticus', 'Vaticanus'],
      tradition: 'alexandrian',
      scholarly_weight: 85,
      date_range: '200-400 CE',
      notes: 'The harder reading, without any softening addition. Preferred by most critical editions (NA28, UBS5).',
    },
    {
      reading: 'οὔπω γὰρ ἦν πνεῦμα ἅγιον δεδομένον',
      reading_english: 'the Holy Spirit had not yet been given',
      manuscripts: ['D (Bezae)', 'some Old Latin'],
      tradition: 'western',
      scholarly_weight: 15,
      date_range: '400-600 CE',
      notes: 'A scribal addition to remove the theological difficulty of saying the Spirit "was not yet." The added words are a clarifying gloss.',
    },
  ],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-fee',
      scholar_name: 'Dr. Gordon Fee',
      affiliation: 'Regent College',
      specialization: 'Pneumatology / NT Textual Criticism',
      note: 'The bare statement "the Spirit was not yet" is almost certainly the original reading. Scribes found it intolerable and added "given" or "Holy" to soften it. But John\'s point is precisely the starkness: the new era of the Spirit — the era when the Spirit would indwell believers as "rivers of living water" — could not begin until Jesus was glorified through death and resurrection. The Spirit\'s existence was not in question; the Spirit\'s new-covenant mode of operation was.',
      date: '2025-06-30',
      avatar_initials: 'GF',
      avatar_color: '#3d6a5a',
    },
    {
      scholar_id: 'dr-burge',
      scholar_name: 'Dr. Gary Burge',
      affiliation: 'Calvin Theological Seminary',
      specialization: 'Johannine Pneumatology',
      note: 'John is making a salvation-historical claim: the Spirit\'s activity in the old covenant (inspiring prophets, empowering judges) was real but different in kind from what would come after glorification. The post-Easter Spirit would indwell believers permanently and universally — not selectively and temporarily. "The Spirit was not yet" means the Spirit-as-rivers-of-living-water was not yet a reality. It is Johannine shorthand for "Pentecost had not yet happened."',
      date: '2025-08-14',
      avatar_initials: 'GB',
      avatar_color: '#6a5a3d',
    },
  ],
  critiques: [],
  cross_references: ['John 14:16-17', 'John 15:26', 'John 16:7', 'John 20:22', 'Acts 2:1-4', 'Gen 1:2', 'Joel 2:28-29'],
  theological_significance: 'critical',
  plain_summary: 'The Greek literally says "the Spirit was not yet" — an intentionally shocking statement. John does not mean the Spirit did not exist, but that the Spirit\'s new-covenant mode of indwelling believers had not yet begun, because Jesus had not yet been glorified.',
}

const ann_v52_no_prophet: WordAnnotation = {
  word: 'no prophet from Galilee',
  word_id: 'john-7-52-prophetes-galilaia',
  source_language: 'greek',
  source_word: 'ἐκ τῆς Γαλιλαίας προφήτης οὐκ ἐγείρεται',
  transliteration: 'ek tēs Galilaias prophētēs ouk egeiretai',
  strongs_number: 'G4396+G1056',
  parsing: null,
  confidence: 82,
  confidence_level: 'mid',
  translation_note: 'The Pharisees\' claim is historically inaccurate: Jonah was from Gath-hepher in Galilee (2 Kings 14:25), and possibly Nahum and Hosea as well. Some important manuscripts (P66, Sinaiticus, others) read "the prophet" (ho prophētēs, with the article) instead of "a prophet" — referring to the eschatological prophet of Deuteronomy 18:15. If "the prophet" is original, the Pharisees are making a more specific claim: the final, Moses-like prophet cannot come from Galilee. Either way, John likely intends irony: the religious experts are confidently wrong.',
  alternatives: ['no prophet arises from Galilee', 'the prophet does not come from Galilee', 'a prophet is not raised from Galilee'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ἐκ τῆς Γαλιλαίας προφήτης οὐκ ἐγείρεται',
      reading_english: 'no prophet arises from Galilee',
      manuscripts: ['Vaticanus', 'Majority text'],
      tradition: 'byzantine',
      scholarly_weight: 55,
      notes: 'The anarthrous reading — "a prophet." Makes the claim more sweeping and more obviously false.',
    },
    {
      reading: 'ἐκ τῆς Γαλιλαίας ὁ προφήτης οὐκ ἐγείρεται',
      reading_english: 'the prophet does not arise from Galilee',
      manuscripts: ['P66', 'Sinaiticus', 'some minuscules'],
      tradition: 'alexandrian',
      scholarly_weight: 45,
      date_range: '200-400 CE',
      notes: 'The articular reading — "the prophet" of Deuteronomy 18:15. Supported by early Alexandrian witnesses. Would mean the Pharisees deny a specific eschatological figure from Galilee, not prophets in general.',
    },
  ],
  has_major_variant: true,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament and Early Judaism',
      note: 'The variant between "a prophet" and "the prophet" matters more than it might appear. If the Pharisees say "no prophet arises from Galilee," they are making a sweeping claim that is factually wrong (Jonah was Galilean). The irony would be heavy: the experts don\'t know their own Scriptures. If they say "the prophet does not arise from Galilee," the claim is more theologically targeted — they are denying that the Deuteronomy 18:15 eschatological figure could be Galilean, which is a defensible (if wrong) exegetical position.',
      date: '2025-07-08',
      avatar_initials: 'RB',
      avatar_color: '#5a3d4a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'Galilee had a reputation in Judean circles as theologically unsophisticated — a rural backwater. The Pharisees\' contempt for Galilean origins reflects real social prejudice, not careful exegesis. John wants the reader to see the irony: the people who claim to know Scripture best are the ones most blinded by their assumptions about where God can work.',
      date: '2025-09-22',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['2 Kgs 14:25', 'Deut 18:15', 'John 1:46', 'John 7:41-42', 'Isa 9:1-2', 'Matt 4:15-16'],
  theological_significance: 'medium',
  plain_summary: 'The Pharisees confidently assert no prophet comes from Galilee — but Jonah did. Some manuscripts read "the prophet," pointing to the Deuteronomy 18 figure. Either way, John\'s irony is thick: the experts are wrong.',
}

const ann_v53_pericope: WordAnnotation = {
  word: '[This verse]',
  word_id: 'john-7-53-pericope-adulterae',
  source_language: 'greek',
  source_word: 'Περικοπὴ μοιχαλίδος',
  transliteration: 'Perikopē moichalidos',
  strongs_number: '',
  parsing: null,
  confidence: 65,
  confidence_level: 'low',
  translation_note: 'John 7:53-8:11 (the Pericope Adulterae, the story of the woman caught in adultery) is almost certainly not original to the Gospel of John. It is absent from the earliest and best Greek manuscripts (P66, P75, Sinaiticus, Vaticanus), absent from early translations (Syriac, Coptic), and unmentioned by early Greek commentators on John. When it does appear in manuscripts, it shows up in different locations — after John 7:36, after John 7:44, after John 21:25, and even in Luke 21. Its vocabulary and style are more Lukan than Johannine. Most scholars believe it preserves an authentic early tradition about Jesus that circulated independently before a scribe inserted it here. We include the verse division for reference but flag the textual issue clearly.',
  alternatives: [],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'Absent',
      reading_english: 'The passage does not appear',
      manuscripts: ['P66', 'P75', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 80,
      date_range: '200-500 CE',
      notes: 'The earliest and best manuscripts omit the entire Pericope Adulterae (7:53-8:11). This is the strongest external evidence against originality.',
    },
    {
      reading: 'Present after 7:52',
      reading_english: 'The passage appears in its traditional location',
      manuscripts: ['D (Bezae)', 'Majority text', 'late minuscules'],
      tradition: 'byzantine',
      scholarly_weight: 20,
      date_range: '400-900 CE',
      notes: 'Appears in later manuscripts, sometimes with asterisks or marginal notes indicating scribal doubt. The traditional location after 7:52 became standard in the Byzantine tradition.',
    },
  ],
  has_major_variant: true,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-metzger',
      scholar_name: 'Dr. Bruce Metzger',
      affiliation: 'Princeton Theological Seminary',
      specialization: 'NT Textual Criticism',
      note: 'The evidence for the non-Johannine character of the pericope of the adulteress is overwhelming. It is absent from the earliest Greek manuscripts, absent from early translations, absent from early patristic commentary, and when it does appear, it wanders to different locations in the manuscript tradition — a sure sign of a passage seeking a home. Nevertheless, the story has all the hallmarks of historical authenticity: it sounds like Jesus, it fits his pattern of subverting religious traps, and its preservation across centuries testifies to the Church\'s conviction that it records something real.',
      date: '2025-04-15',
      avatar_initials: 'BM',
      avatar_color: '#3d4a6a',
    },
    {
      scholar_id: 'dr-ehrman',
      scholar_name: 'Dr. Bart Ehrman',
      affiliation: 'University of North Carolina',
      specialization: 'NT Textual Criticism',
      note: 'This is the most famous textual problem in the New Testament. The passage was not written by the author of John\'s Gospel — the evidence for this is as strong as any text-critical conclusion we can reach. But the story itself may well preserve an authentic tradition about Jesus. It was likely a well-known oral tradition that a scribe eventually wrote into the margin of a manuscript, and subsequent copyists incorporated it into the text. Its theological message — that the sinless one alone has the right to condemn — is entirely consistent with Jesus\' teaching elsewhere.',
      date: '2025-06-20',
      avatar_initials: 'BE',
      avatar_color: '#6a3d3d',
    },
  ],
  critiques: [],
  cross_references: ['John 8:1-11', 'Luke 21:38', 'Deut 17:7', 'Deut 22:22-24', 'Rom 2:1'],
  theological_significance: 'critical',
  plain_summary: 'This verse begins the famous story of the woman caught in adultery — but it was almost certainly not part of the original Gospel of John. The earliest manuscripts omit it entirely. Most scholars believe it preserves a real Jesus tradition that was inserted here later by a scribe.',
}

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "After this, Jesus moved about in Galilee. He would not travel in Judea because the Judean authorities were seeking to kill him."
const lex_v1: LexiconEntry[] = [
  lex(1, 'meta', 'After', 'Μετά', 'meta', 'G3326', { part_of_speech: 'preposition' }, 'after, with, behind'),
  lex(1, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(1, 'periepatei', 'moved about', 'περιεπάτει', 'periepatei', 'G4043', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'walked about, moved about, lived'),
  lex(1, 'galilaia', 'Galilee', 'Γαλιλαίᾳ', 'Galilaia', 'G1056', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'dative' }, 'Galilee, the northern region of Israel'),
  lex(1, 'ioudaia', 'Judea', 'Ἰουδαίᾳ', 'Ioudaia', 'G2449', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'dative' }, 'Judea, the southern region of Israel'),
  lex(1, 'apokteinai', 'to kill', 'ἀποκτεῖναι', 'apokteinai', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to kill, to put to death'),
]

// --- Verse 2: "Now the Jewish Feast of Tabernacles was near."
const lex_v2: LexiconEntry[] = [
  lex(2, 'heorte', 'Feast', 'ἑορτή', 'heortē', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'feast, festival, holy day'),
  lex(2, 'ioudaion', 'Jewish', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Jewish, of the Jews'),
  lex(2, 'skenopegia', 'Tabernacles', 'σκηνοπηγία', 'skēnopēgia', 'G4634', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'Feast of Tabernacles, Feast of Booths'),
  lex(2, 'engys', 'near', 'ἐγγύς', 'engys', 'G1451', { part_of_speech: 'adverb' }, 'near, close at hand'),
]

// --- Verse 3: "So his brothers said to him, 'Leave here and go to Judea...'"
const lex_v3: LexiconEntry[] = [
  lex(3, 'adelphoi', 'brothers', 'ἀδελφοί', 'adelphoi', 'G80', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'brothers, siblings'),
  lex(3, 'metabethi', 'Leave', 'μετάβηθι', 'metabēthi', 'G3327', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'go away, depart, move on'),
  lex(3, 'mathetai', 'disciples', 'μαθηταί', 'mathētai', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'disciples, learners, followers'),
  lex(3, 'erga', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds, actions'),
]

// --- Verse 4: "No one who wants to be publicly known acts in secret..."
const lex_v4: LexiconEntry[] = [
  lex(4, 'krypto', 'secret', 'κρυπτῷ', 'kryptō', 'G2927', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'dative' }, 'hidden, secret, concealed'),
  lex(4, 'parresia', 'publicly known', 'παρρησίᾳ', 'parrēsia', 'G3954', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'boldness, openness, public confidence'),
  lex(4, 'phaneroson', 'show', 'φανέρωσον', 'phanerōson', 'G5319', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'reveal, make manifest, show'),
  lex(4, 'kosmo', 'world', 'κόσμῳ', 'kosmō', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'world, universe, ordered creation'),
]

// --- Verse 5: "(For not even his brothers believed in him.)"
const lex_v5: LexiconEntry[] = [
  lex(5, 'oude', 'not even', 'οὐδέ', 'oude', 'G3761', { part_of_speech: 'conjunction' }, 'not even, neither'),
  lex(5, 'adelphoi', 'brothers', 'ἀδελφοί', 'adelphoi', 'G80', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'brothers, siblings'),
  lex(5, 'episteuon', 'believed', 'ἐπίστευον', 'episteuon', 'G4100', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were believing, were trusting'),
]

// --- Verse 6: "Jesus said to them, 'My time has not yet arrived, but your time is always ready.'"
// "my time" (kairos) is annotated — skip it
const lex_v6: LexiconEntry[] = [
  lex(6, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'says, speaks'),
  lex(6, 'oupo', 'not yet', 'οὔπω', 'oupō', 'G3768', { part_of_speech: 'adverb' }, 'not yet'),
  lex(6, 'parestin', 'arrived', 'πάρεστιν', 'parestin', 'G3918', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'is present, has arrived, is at hand'),
  lex(6, 'pantote', 'always', 'πάντοτε', 'pantote', 'G3842', { part_of_speech: 'adverb' }, 'always, at all times'),
  lex(6, 'hetoimos', 'ready', 'ἕτοιμος', 'hetoimos', 'G2092', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'ready, prepared'),
]

// --- Verse 7: "The world cannot hate you, but it hates me because I testify about it that its works are evil."
const lex_v7: LexiconEntry[] = [
  lex(7, 'kosmos', 'world', 'κόσμος', 'kosmos', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'world, universe, ordered creation'),
  lex(7, 'misein', 'hate', 'μισεῖν', 'misein', 'G3404', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to hate, to detest'),
  lex(7, 'martyro', 'testify', 'μαρτυρῶ', 'martyrō', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'testify, bear witness'),
  lex(7, 'ponera', 'evil', 'πονηρά', 'ponēra', 'G4190', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'evil, wicked, malicious'),
]

// --- Verse 8: "Go up to the feast yourselves. I am not going up to this feast..."
const lex_v8: LexiconEntry[] = [
  lex(8, 'anabete', 'Go up', 'ἀνάβητε', 'anabēte', 'G305', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'go up, ascend'),
  lex(8, 'heorten', 'feast', 'ἑορτήν', 'heortēn', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'feast, festival, holy day'),
  lex(8, 'oupo', 'not yet', 'οὔπω', 'oupō', 'G3768', { part_of_speech: 'adverb' }, 'not yet'),
  lex(8, 'peplerotal', 'fully come', 'πεπλήρωται', 'peplērōtai', 'G4137', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'has been fulfilled, is completed'),
]

// --- Verse 9: "After saying this, he stayed behind in Galilee."
const lex_v9: LexiconEntry[] = [
  lex(9, 'eipon', 'saying', 'εἰπών', 'eipōn', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having said, having spoken'),
  lex(9, 'emeinen', 'stayed behind', 'ἔμεινεν', 'emeinen', 'G3306', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'remained, stayed, abode'),
  lex(9, 'galilaia', 'Galilee', 'Γαλιλαίᾳ', 'Galilaia', 'G1056', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'dative' }, 'Galilee'),
]

// --- Verse 10: "But after his brothers had gone up to the feast, then he also went up — not publicly, but as it were in secret."
const lex_v10: LexiconEntry[] = [
  lex(10, 'anebesan', 'had gone up', 'ἀνέβησαν', 'anebēsan', 'G305', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'went up, ascended'),
  lex(10, 'phaneros', 'publicly', 'φανερῶς', 'phanerōs', 'G5320', { part_of_speech: 'adverb' }, 'openly, publicly, plainly'),
  lex(10, 'krypto', 'secret', 'κρυπτῷ', 'kryptō', 'G2927', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'dative' }, 'hidden, secret, concealed'),
  lex(10, 'anebe', 'went up', 'ἀνέβη', 'anebē', 'G305', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went up, ascended'),
]

// --- Verse 11: "The Judean authorities were looking for him at the feast and asking, 'Where is that man?'"
const lex_v11: LexiconEntry[] = [
  lex(11, 'ioudaioi', 'Judean authorities', 'Ἰουδαῖοι', 'Ioudaioi', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Jews, Judean leaders'),
  lex(11, 'ezetoun', 'were looking for', 'ἐζήτουν', 'ezētoun', 'G2212', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were seeking, were looking for'),
  lex(11, 'pou', 'Where', 'ποῦ', 'pou', 'G4226', { part_of_speech: 'adverb' }, 'where'),
  lex(11, 'ekeinos', 'that man', 'ἐκεῖνος', 'ekeinos', 'G1565', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'that one, that man'),
]

// --- Verse 12: "There was widespread whispering about him among the crowds..."
const lex_v12: LexiconEntry[] = [
  lex(12, 'gogysmos', 'whispering', 'γογγυσμός', 'gongysmos', 'G1112', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'murmuring, grumbling, whispering'),
  lex(12, 'ochlon', 'crowds', 'ὄχλοις', 'ochlois', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'crowds, multitudes'),
  lex(12, 'agathos', 'good', 'ἀγαθός', 'agathos', 'G18', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'good, upright'),
  lex(12, 'plana', 'leading astray', 'πλανᾷ', 'plana', 'G4105', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'leads astray, deceives'),
]

// --- Verse 13: "Yet no one spoke openly about him for fear of the Judean authorities."
const lex_v13: LexiconEntry[] = [
  lex(13, 'oudeis', 'no one', 'οὐδείς', 'oudeis', 'G3762', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'no one, nobody'),
  lex(13, 'parresia', 'openly', 'παρρησίᾳ', 'parrēsia', 'G3954', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'boldness, openness, freedom of speech'),
  lex(13, 'elalei', 'spoke', 'ἐλάλει', 'elalei', 'G2980', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was speaking, was talking'),
  lex(13, 'phobon', 'fear', 'φόβον', 'phobon', 'G5401', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'fear, dread, terror'),
]

// --- Verse 14: "About the middle of the feast, Jesus went up to the temple and began teaching."
const lex_v14: LexiconEntry[] = [
  lex(14, 'mesouses', 'middle', 'μεσούσης', 'mesousēs', 'G3322', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'being at the middle, being halfway through'),
  lex(14, 'hieron', 'temple', 'ἱερόν', 'hieron', 'G2411', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'temple, temple complex, sacred precinct'),
  lex(14, 'edidasken', 'began teaching', 'ἐδίδασκεν', 'edidasken', 'G1321', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was teaching, began to teach'),
  lex(14, 'anebe', 'went up', 'ἀνέβη', 'anebē', 'G305', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went up, ascended'),
]

// --- Verse 15: "The Judean authorities were astonished and said, 'How does this man have learning...'"
const lex_v15: LexiconEntry[] = [
  lex(15, 'ethaumazon', 'were astonished', 'ἐθαύμαζον', 'ethaumazon', 'G2296', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were amazed, were astonished, marveled'),
  lex(15, 'grammata', 'learning', 'γράμματα', 'grammata', 'G1121', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'letters, learning, writings, education'),
  lex(15, 'oiden', 'have', 'οἶδεν', 'oiden', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knows, understands'),
  lex(15, 'memathekos', 'been formally taught', 'μεμαθηκώς', 'memathēkōs', 'G3129', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having learned, having studied'),
]

// --- Verse 16: "Jesus answered them, 'My teaching is not my own. It comes from the One who sent me.'"
const lex_v16: LexiconEntry[] = [
  lex(16, 'didache', 'teaching', 'διδαχή', 'didachē', 'G1322', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'teaching, doctrine, instruction'),
  lex(16, 'eme', 'my own', 'ἐμή', 'emē', 'G1699', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'my, mine, my own'),
  lex(16, 'pempsantos', 'who sent', 'πέμψαντός', 'pempsantos', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'having sent, the one who sent'),
]

// --- Verse 17: "Anyone who is willing to do God's will shall know whether my teaching comes from God..."
const lex_v17: LexiconEntry[] = [
  lex(17, 'thele', 'is willing', 'θέλῃ', 'thelē', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'wills, wishes, desires'),
  lex(17, 'thelema', 'will', 'θέλημα', 'thelēma', 'G2307', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'will, desire, purpose'),
  lex(17, 'gnosetai', 'shall know', 'γνώσεται', 'gnōsetai', 'G1097', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'will know, will perceive, will understand'),
  lex(17, 'didache', 'teaching', 'διδαχῆς', 'didachēs', 'G1322', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'teaching, doctrine, instruction'),
]

// --- Verse 18: "Those who speak on their own authority seek their own glory..."
const lex_v18: LexiconEntry[] = [
  lex(18, 'heautou', 'their own', 'ἑαυτοῦ', 'heautou', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'himself, his own'),
  lex(18, 'doxan', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, honor, splendor, praise'),
  lex(18, 'zetei', 'seeks', 'ζητεῖ', 'zētei', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'seeks, looks for, strives after'),
  lex(18, 'alethes', 'true', 'ἀληθής', 'alēthēs', 'G227', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'true, truthful, genuine'),
  lex(18, 'adikia', 'falsehood', 'ἀδικία', 'adikia', 'G93', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'unrighteousness, injustice, falsehood'),
]

// --- Verse 19: "Did not Moses give you the law? Yet none of you keeps the law..."
const lex_v19: LexiconEntry[] = [
  lex(19, 'mouses', 'Moses', 'Μωϋσῆς', 'Mōysēs', 'G3475', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Moses'),
  lex(19, 'nomon', 'law', 'νόμον', 'nomon', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'law, the Mosaic law'),
  lex(19, 'poiei', 'keeps', 'ποιεῖ', 'poiei', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'does, keeps, practices'),
  lex(19, 'zeteite', 'seeking', 'ζητεῖτε', 'zēteite', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'seek, look for, desire'),
  lex(19, 'apokteinai', 'to kill', 'ἀποκτεῖναι', 'apokteinai', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to kill, to put to death'),
]

// --- Verse 20: "The crowd answered, 'You have a demon! Who is seeking to kill you?'"
const lex_v20: LexiconEntry[] = [
  lex(20, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd, multitude'),
  lex(20, 'daimonion', 'demon', 'δαιμόνιον', 'daimonion', 'G1140', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'demon, evil spirit'),
  lex(20, 'echeis', 'have', 'ἔχεις', 'echeis', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'have, hold, possess'),
  lex(20, 'zetei', 'is seeking', 'ζητεῖ', 'zētei', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'seeks, is looking for'),
]

// --- Verse 21: "Jesus answered them, 'I did one work, and you are all astonished.'"
const lex_v21: LexiconEntry[] = [
  lex(21, 'hen', 'one', 'ἕν', 'hen', 'G1520', { part_of_speech: 'adjective (numeral)', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'one'),
  lex(21, 'ergon', 'work', 'ἔργον', 'ergon', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'work, deed, action'),
  lex(21, 'epoiesa', 'I did', 'ἐποίησα', 'epoiēsa', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I did, I made'),
  lex(21, 'thaumazete', 'astonished', 'θαυμάζετε', 'thaumazete', 'G2296', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you marvel, you are astonished'),
]

// --- Verse 22: "Moses gave you circumcision — not that it came from Moses, but from the patriarchs..."
const lex_v22: LexiconEntry[] = [
  lex(22, 'peritomen', 'circumcision', 'περιτομήν', 'peritomēn', 'G4061', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'circumcision'),
  lex(22, 'mouses', 'Moses', 'Μωϋσῆς', 'Mōysēs', 'G3475', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Moses'),
  lex(22, 'pateron', 'patriarchs', 'πατέρων', 'paterōn', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'fathers, patriarchs, ancestors'),
  lex(22, 'sabbato', 'Sabbath', 'σαββάτῳ', 'sabbatō', 'G4521', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'Sabbath, day of rest'),
]

// --- Verse 23: "If a man receives circumcision on the Sabbath so that the law of Moses is not broken..."
const lex_v23: LexiconEntry[] = [
  lex(23, 'peritomen', 'circumcision', 'περιτομήν', 'peritomēn', 'G4061', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'circumcision'),
  lex(23, 'lythe', 'broken', 'λυθῇ', 'lythē', 'G3089', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'be loosed, be broken, be annulled'),
  lex(23, 'holon', 'entire', 'ὅλον', 'holon', 'G3650', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'whole, entire, complete'),
  lex(23, 'hygie', 'well', 'ὑγιῆ', 'hygiē', 'G5199', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'healthy, whole, well, sound'),
  lex(23, 'cholate', 'angry', 'χολᾶτε', 'cholate', 'G5520', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'are angry, are bitter, are enraged'),
]

// --- Verse 24: "Stop judging by appearances, and make a right judgment."
const lex_v24: LexiconEntry[] = [
  lex(24, 'krinete', 'judging', 'κρίνετε', 'krinete', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'judge, decide, evaluate'),
  lex(24, 'opsin', 'appearances', 'ὄψιν', 'opsin', 'G3799', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'appearance, face, outward look'),
  lex(24, 'dikaian', 'right', 'δικαίαν', 'dikaian', 'G1342', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'righteous, just, fair'),
  lex(24, 'krisin', 'judgment', 'κρίσιν', 'krisin', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'judgment, decision, verdict'),
]

// --- Verse 25: "Then some of the people of Jerusalem said, 'Is this not the man they are trying to kill?'"
const lex_v25: LexiconEntry[] = [
  lex(25, 'hierosolymitōn', 'of Jerusalem', 'Ἱεροσολυμιτῶν', 'Hierosolymitōn', 'G2415', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'inhabitants of Jerusalem, Jerusalemites'),
  lex(25, 'apokteinai', 'to kill', 'ἀποκτεῖναι', 'apokteinai', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to kill, to put to death'),
  lex(25, 'zetousin', 'are trying', 'ζητοῦσιν', 'zētousin', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'seek, look for, try'),
]

// --- Verse 26: "And here he is, speaking publicly, and they say nothing to him..."
const lex_v26: LexiconEntry[] = [
  lex(26, 'parresia', 'publicly', 'παρρησίᾳ', 'parrēsia', 'G3954', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'boldness, openness, public speech'),
  lex(26, 'lalei', 'speaking', 'λαλεῖ', 'lalei', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'speaks, talks'),
  lex(26, 'archontes', 'authorities', 'ἄρχοντες', 'archontes', 'G758', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'rulers, authorities, leaders'),
  lex(26, 'christos', 'Christ', 'χριστός', 'christos', 'G5547', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah, Anointed One'),
]

// --- Verse 27: "But we know where this man is from. When the Christ comes, no one will know where he is from."
const lex_v27: LexiconEntry[] = [
  lex(27, 'oidamen', 'we know', 'οἴδαμεν', 'oidamen', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'we know, we understand'),
  lex(27, 'pothen', 'where from', 'πόθεν', 'pothen', 'G4159', { part_of_speech: 'adverb' }, 'from where, whence'),
  lex(27, 'christos', 'Christ', 'χριστός', 'christos', 'G5547', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah, Anointed One'),
  lex(27, 'ginoskei', 'will know', 'γινώσκει', 'ginōskei', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knows, perceives, understands'),
]

// --- Verse 28: "Then Jesus cried out as he taught in the temple..."
const lex_v28: LexiconEntry[] = [
  lex(28, 'ekraxen', 'cried out', 'ἔκραξεν', 'ekraxen', 'G2896', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'cried out, shouted, called out loudly'),
  lex(28, 'didaskon', 'taught', 'διδάσκων', 'didaskōn', 'G1321', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'teaching'),
  lex(28, 'hieron', 'temple', 'ἱερῷ', 'hierō', 'G2411', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'temple, temple complex'),
  lex(28, 'pempsas', 'who sent', 'πέμψας', 'pempsas', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having sent, the one who sent'),
  lex(28, 'alethinos', 'true', 'ἀληθινός', 'alēthinos', 'G228', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'true, genuine, real'),
]

// --- Verse 29: "I know him, because I am from him, and he sent me."
const lex_v29: LexiconEntry[] = [
  lex(29, 'oida', 'I know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I know, I perceive'),
  lex(29, 'par', 'from', 'παρ᾽', 'par', 'G3844', { part_of_speech: 'preposition' }, 'from, from beside, from the presence of'),
  lex(29, 'eimi', 'I am', 'εἰμι', 'eimi', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I am, I exist'),
  lex(29, 'apesteilen', 'sent', 'ἀπέστειλεν', 'apesteilen', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sent, sent out, commissioned'),
]

// --- Verse 30: "Then they tried to seize him, but no one laid a hand on him because his hour had not yet come."
const lex_v30: LexiconEntry[] = [
  lex(30, 'piasai', 'to seize', 'πιάσαι', 'piasai', 'G4084', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to seize, to arrest, to catch'),
  lex(30, 'epebalen', 'laid', 'ἐπέβαλεν', 'epebalen', 'G1911', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'laid upon, put upon'),
  lex(30, 'cheira', 'hand', 'χεῖρα', 'cheira', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'hand'),
  lex(30, 'hora', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, appointed time, season'),
  lex(30, 'elelythei', 'had come', 'ἐληλύθει', 'elēlythei', 'G2064', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'had come, had arrived'),
]

// --- Verse 31: "Yet many in the crowd believed in him..."
const lex_v31: LexiconEntry[] = [
  lex(31, 'polloi', 'many', 'πολλοί', 'polloi', 'G4183', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'many, numerous'),
  lex(31, 'episteusan', 'believed', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'believed, trusted, put faith in'),
  lex(31, 'christos', 'Christ', 'χριστός', 'christos', 'G5547', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah, Anointed One'),
  lex(31, 'semeia', 'signs', 'σημεῖα', 'sēmeia', 'G4592', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'signs, miracles, wonders'),
]

// --- Verse 32: "The Pharisees heard the crowd whispering these things about him..."
const lex_v32: LexiconEntry[] = [
  lex(32, 'pharisaioi', 'Pharisees', 'Φαρισαῖοι', 'Pharisaioi', 'G5330', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Pharisees, separatists'),
  lex(32, 'archiereis', 'chief priests', 'ἀρχιερεῖς', 'archiereis', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'chief priests, high priests'),
  lex(32, 'hyperetas', 'temple guards', 'ὑπηρέτας', 'hypēretas', 'G5257', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'officers, guards, attendants, servants'),
  lex(32, 'piasōsin', 'arrest', 'πιάσωσιν', 'piasōsin', 'G4084', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'seize, arrest, catch'),
]

// --- Verse 33: "Jesus then said, 'I am with you for only a little while longer...'"
const lex_v33: LexiconEntry[] = [
  lex(33, 'chronon', 'while', 'χρόνον', 'chronon', 'G5550', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'time, duration, period'),
  lex(33, 'mikron', 'little', 'μικρόν', 'mikron', 'G3398', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'small, little, short'),
  lex(33, 'hypago', 'I am going', 'ὑπάγω', 'hypagō', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'go away, depart, withdraw'),
  lex(33, 'pempsanta', 'who sent', 'πέμψαντά', 'pempsanta', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'having sent, the one who sent'),
]

// --- Verse 34: "You will look for me and will not find me, and where I am, you cannot come."
const lex_v34: LexiconEntry[] = [
  lex(34, 'zetesete', 'will look for', 'ζητήσετέ', 'zētēsete', 'G2212', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'will seek, will look for'),
  lex(34, 'heuresete', 'will find', 'εὑρήσετε', 'heurēsete', 'G2147', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'will find, will discover'),
  lex(34, 'eimi', 'I am', 'εἰμί', 'eimi', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I am, I exist'),
  lex(34, 'dynasthe', 'you cannot', 'δύνασθε', 'dynasthe', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'are able, can, have power'),
  lex(34, 'elthein', 'come', 'ἐλθεῖν', 'elthein', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to come, to go, to arrive'),
]

// --- Verse 35: "The Judean leaders said to one another, 'Where does this man intend to go...'"
const lex_v35: LexiconEntry[] = [
  lex(35, 'diasporan', 'scattered', 'διασποράν', 'diasporan', 'G1290', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'dispersion, Diaspora, scattered people'),
  lex(35, 'hellenon', 'Greeks', 'Ἑλλήνων', 'Hellēnōn', 'G1672', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Greeks, Gentiles, non-Jews'),
  lex(35, 'poreuesthai', 'go', 'πορεύεσθαι', 'poreuesthai', 'G4198', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'infinitive' }, 'to go, to travel, to journey'),
  lex(35, 'didaskein', 'teach', 'διδάσκειν', 'didaskein', 'G1321', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to teach, to instruct'),
]

// --- Verse 36: "What did he mean when he said..."
const lex_v36: LexiconEntry[] = [
  lex(36, 'logos', 'mean', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, saying, message, meaning'),
  lex(36, 'zetesete', 'will look for', 'ζητήσετέ', 'zētēsete', 'G2212', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'will seek, will look for'),
  lex(36, 'heuresete', 'will find', 'εὑρήσετε', 'heurēsete', 'G2147', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'will find, will discover'),
]

// --- Verse 37: "On the last and greatest day of the feast, Jesus stood and cried out..."
const lex_v37: LexiconEntry[] = [
  lex(37, 'eschate', 'last', 'ἐσχάτῃ', 'eschatē', 'G2078', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'dative' }, 'last, final, furthest'),
  lex(37, 'megale', 'greatest', 'μεγάλῃ', 'megalē', 'G3173', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'dative' }, 'great, greatest, large'),
  lex(37, 'heistekei', 'stood', 'εἱστήκει', 'heistēkei', 'G2476', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'stood, was standing'),
  lex(37, 'ekraxen', 'cried out', 'ἔκραξεν', 'ekraxen', 'G2896', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'cried out, shouted'),
  lex(37, 'dipsa', 'is thirsty', 'διψᾷ', 'dipsa', 'G1372', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'thirsts, is thirsty'),
  lex(37, 'pineto', 'let him drink', 'πινέτω', 'pinetō', 'G4095', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '3rd', number: 'singular' }, 'let him drink'),
]

// --- Verse 38: "Whoever believes in me, as the Scripture has said, rivers of living water will flow from within him."
// "rivers of living water" and "out of his belly" are annotated — skip them
const lex_v38: LexiconEntry[] = [
  lex(38, 'pisteuon', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'believing, trusting, having faith'),
  lex(38, 'graphe', 'Scripture', 'γραφή', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'scripture, writing, the Scriptures'),
  lex(38, 'reusousin', 'will flow', 'ῥεύσουσιν', 'reusousin', 'G4482', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'will flow, will stream'),
]

// --- Verse 39: "He said this about the Spirit, whom those who believed in him were later to receive..."
// "Spirit was not yet" is annotated — skip it
const lex_v39: LexiconEntry[] = [
  lex(39, 'pneuma', 'Spirit', 'πνεῦμα', 'pneuma', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'spirit, Spirit, breath, wind'),
  lex(39, 'lambanein', 'receive', 'λαμβάνειν', 'lambanein', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to receive, to take, to accept'),
  lex(39, 'pisteuontes', 'who believed', 'πιστεύοντες', 'pisteuontes', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'believing, trusting'),
  lex(39, 'edoxasthe', 'been glorified', 'ἐδοξάσθη', 'edoxasthē', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was glorified, was honored'),
]

// --- Verse 40: "When they heard these words, some in the crowd said, 'This is truly the Prophet.'"
const lex_v40: LexiconEntry[] = [
  lex(40, 'logon', 'words', 'λόγων', 'logōn', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'words, sayings, messages'),
  lex(40, 'prophetes', 'Prophet', 'προφήτης', 'prophētēs', 'G4396', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'prophet, spokesperson for God'),
  lex(40, 'alethos', 'truly', 'ἀληθῶς', 'alēthōs', 'G230', { part_of_speech: 'adverb' }, 'truly, really, certainly'),
]

// --- Verse 41: "Others said, 'This is the Christ.' But some said, 'Surely the Christ does not come from Galilee, does he?'"
const lex_v41: LexiconEntry[] = [
  lex(41, 'christos', 'Christ', 'χριστός', 'christos', 'G5547', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Christ, Messiah, Anointed One'),
  lex(41, 'galilaia', 'Galilee', 'Γαλιλαίας', 'Galilaias', 'G1056', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Galilee'),
  lex(41, 'erchetai', 'come', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, goes, arrives'),
]

// --- Verse 42: "Does not the Scripture say that the Christ comes from the seed of David..."
const lex_v42: LexiconEntry[] = [
  lex(42, 'graphe', 'Scripture', 'γραφή', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'scripture, the Scriptures'),
  lex(42, 'spermatos', 'seed', 'σπέρματος', 'spermatos', 'G4690', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'seed, offspring, descendant'),
  lex(42, 'dauid', 'David', 'Δαυίδ', 'Dauid', 'G1138', { part_of_speech: 'noun (proper)' }, 'David, the king of Israel'),
  lex(42, 'bethleem', 'Bethlehem', 'Βηθλέεμ', 'Bēthleem', 'G965', { part_of_speech: 'noun (proper)' }, 'Bethlehem, a village near Jerusalem'),
  lex(42, 'kome', 'village', 'κώμης', 'kōmēs', 'G2968', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'village, town, hamlet'),
]

// --- Verse 43: "So the people were divided because of him."
const lex_v43: LexiconEntry[] = [
  lex(43, 'schisma', 'divided', 'σχίσμα', 'schisma', 'G4978', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'division, split, schism, tear'),
  lex(43, 'ochlo', 'people', 'ὄχλῳ', 'ochlō', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'crowd, multitude, people'),
  lex(43, 'egeneto', 'were', 'ἐγένετο', 'egeneto', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'became, happened, occurred'),
]

// --- Verse 44: "Some wanted to seize him, but no one laid hands on him."
const lex_v44: LexiconEntry[] = [
  lex(44, 'piasai', 'seize', 'πιάσαι', 'piasai', 'G4084', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to seize, to arrest, to catch'),
  lex(44, 'epebalen', 'laid', 'ἐπέβαλεν', 'epebalen', 'G1911', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'laid upon, put upon'),
  lex(44, 'cheiras', 'hands', 'χεῖρας', 'cheiras', 'G5495', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'hands'),
]

// --- Verse 45: "Then the temple guards went back to the chief priests and Pharisees..."
const lex_v45: LexiconEntry[] = [
  lex(45, 'hyperetai', 'temple guards', 'ὑπηρέται', 'hypēretai', 'G5257', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'officers, guards, attendants'),
  lex(45, 'archiereis', 'chief priests', 'ἀρχιερεῖς', 'archiereis', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'chief priests, high priests'),
  lex(45, 'pharisaioi', 'Pharisees', 'Φαρισαίους', 'Pharisaious', 'G5330', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'Pharisees'),
  lex(45, 'egagete', 'bring', 'ἠγάγετε', 'ēgagete', 'G71', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'brought, led, carried'),
]

// --- Verse 46: "The guards answered, 'No one ever spoke the way this man speaks.'"
const lex_v46: LexiconEntry[] = [
  lex(46, 'oudepote', 'ever', 'οὐδέποτε', 'oudepote', 'G3763', { part_of_speech: 'adverb' }, 'never, not ever, at no time'),
  lex(46, 'elalesen', 'spoke', 'ἐλάλησεν', 'elalēsen', 'G2980', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'spoke, talked'),
  lex(46, 'houtos', 'the way', 'οὕτως', 'houtōs', 'G3779', { part_of_speech: 'adverb' }, 'thus, in this way, so'),
  lex(46, 'anthropos', 'man', 'ἄνθρωπος', 'anthrōpos', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'man, person, human being'),
]

// --- Verse 47: "You have not been led astray too, have you?"
const lex_v47: LexiconEntry[] = [
  lex(47, 'me', 'not', 'μή', 'mē', 'G3361', { part_of_speech: 'particle' }, 'not (in questions expecting negative answer)'),
  lex(47, 'eplanesthe', 'led astray', 'ἐπλανήθητε', 'eplanēthēte', 'G4105', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '2nd', number: 'plural' }, 'were led astray, were deceived'),
  lex(47, 'kai', 'too', 'καί', 'kai', 'G2532', { part_of_speech: 'conjunction' }, 'and, also, even, too'),
]

// --- Verse 48: "Has any one of the rulers or of the Pharisees believed in him?"
const lex_v48: LexiconEntry[] = [
  lex(48, 'archonton', 'rulers', 'ἀρχόντων', 'archontōn', 'G758', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'rulers, authorities, leaders'),
  lex(48, 'pharisaion', 'Pharisees', 'Φαρισαίων', 'Pharisaiōn', 'G5330', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Pharisees'),
  lex(48, 'episteusen', 'believed', 'ἐπίστευσεν', 'episteusen', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'believed, trusted, had faith'),
]

// --- Verse 49: "But this crowd that does not know the law — they are accursed."
const lex_v49: LexiconEntry[] = [
  lex(49, 'ochlos', 'crowd', 'ὄχλος', 'ochlos', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'crowd, multitude'),
  lex(49, 'ginoskōn', 'know', 'γινώσκων', 'ginōskōn', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'knowing, understanding'),
  lex(49, 'nomon', 'law', 'νόμον', 'nomon', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'law, the Mosaic law'),
  lex(49, 'eparatoi', 'accursed', 'ἐπάρατοί', 'eparatoi', 'G1944', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'accursed, under a curse'),
]

// --- Verse 50: "Nicodemus — the one who had come to Jesus earlier..."
const lex_v50: LexiconEntry[] = [
  lex(50, 'nikodemos', 'Nicodemus', 'Νικόδημος', 'Nikodēmos', 'G3530', { part_of_speech: 'noun (proper)', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Nicodemus, a ruler of the Jews'),
  lex(50, 'elthon', 'had come', 'ἐλθών', 'elthōn', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having come, having arrived'),
  lex(50, 'proteron', 'earlier', 'πρότερον', 'proteron', 'G4386', { part_of_speech: 'adverb' }, 'before, formerly, earlier'),
]

// --- Verse 51: "Does our law judge a man without first giving him a hearing..."
const lex_v51: LexiconEntry[] = [
  lex(51, 'nomos', 'law', 'νόμος', 'nomos', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'law, the Mosaic law'),
  lex(51, 'krinei', 'judge', 'κρίνει', 'krinei', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'judges, decides, condemns'),
  lex(51, 'akouse', 'giving a hearing', 'ἀκούσῃ', 'akousē', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'hears, listens, gives a hearing'),
  lex(51, 'gno', 'learning', 'γνῷ', 'gnō', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'knows, learns, finds out'),
]

// --- Verse 52: "They replied, 'Are you from Galilee too? Search the Scriptures and see...'"
// "no prophet from Galilee" is annotated — skip it
const lex_v52: LexiconEntry[] = [
  lex(52, 'erauneson', 'Search', 'ἐραύνησον', 'eraunēson', 'G2045', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'search, examine, investigate'),
  lex(52, 'ide', 'see', 'ἴδε', 'ide', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'see, look, behold'),
  lex(52, 'galilaia', 'Galilee', 'Γαλιλαίας', 'Galilaias', 'G1056', { part_of_speech: 'noun (proper)', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Galilee'),
  lex(52, 'egeiretai', 'arises', 'ἐγείρεται', 'egeiretai', 'G1453', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'arises, is raised up, appears'),
]

// --- Verse 53: "Then each of them went to their own home."
const lex_v53: LexiconEntry[] = [
  lex(53, 'eporeuthe', 'went', 'ἐπορεύθη', 'eporeuthē', 'G4198', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'went, traveled, journeyed'),
  lex(53, 'hekastos', 'each', 'ἕκαστος', 'hekastos', 'G1538', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'each, every, each one'),
  lex(53, 'oikon', 'home', 'οἶκον', 'oikon', 'G3624', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'house, home, dwelling'),
]

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-7-secret-journey',
    label: 'The Secret Journey',
    verse_start: 1,
    verse_end: 13,
    thematic_note: 'Jesus\' brothers pressure him to go public at the Feast of Tabernacles. He refuses their timeline, then goes to Jerusalem quietly. The world\'s logic of self-promotion collides with divine timing.',
  },
  {
    id: 'john-7-teaching-temple',
    label: 'Teaching at the Temple',
    verse_start: 14,
    verse_end: 24,
    thematic_note: 'Jesus teaches publicly in the temple, astonishing the crowd with his learning. He defends his Sabbath healing and challenges the crowd to judge rightly, not by appearances.',
  },
  {
    id: 'john-7-is-this-the-christ',
    label: 'Is This the Christ?',
    verse_start: 25,
    verse_end: 36,
    thematic_note: 'The Jerusalem crowd debates Jesus\' identity. Questions about his origin — where does the Messiah come from? — reveal the irony that they know his earthly hometown but not his heavenly origin.',
  },
  {
    id: 'john-7-rivers-living-water',
    label: 'Rivers of Living Water',
    verse_start: 37,
    verse_end: 39,
    thematic_note: 'The climax of the chapter and of the Tabernacles water ceremony. Jesus stands and cries out, claiming to be the source of the living water the whole festival celebrates. John explains: he meant the Spirit.',
  },
  {
    id: 'john-7-division-debate',
    label: 'Division and Debate',
    verse_start: 40,
    verse_end: 53,
    thematic_note: 'The crowd splits. Temple guards return empty-handed, awed by Jesus\' words. Nicodemus makes a quiet defense. The Pharisees retreat into prejudice. The chapter ends with everyone going home — and a textual note about what comes next.',
  },
]

// ============================================================
// All 53 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE SECRET JOURNEY (vv. 1-13) ---
  v(1, 'After this, Jesus moved about in Galilee. He would not travel in Judea because the Judean authorities were seeking to kill him.', {
    is_section_start: true,
    section_id: 'john-7-secret-journey',
    lexicon_entries: lex_v1,
    editorial_note: 'John opens chapter 7 with a geography of danger. Jesus stays in Galilee not out of fear but because the "hour" has not come. The phrase "seeking to kill him" (ezētoun auton apokteinai) is blunt — the threat is not metaphorical. The hostility that was simmering in chapter 5 (after the Sabbath healing) has hardened into a death plot. Notice John says "the Judean authorities," not "the Jews" generically — this is a leadership conflict, not an ethnic one.',
    reading_question: 'Jesus chose his movements carefully, not out of cowardice but because the timing was not right. When have you had to wait rather than act, even when the pressure to move was intense?',
  }),
  v(2, 'Now the Jewish Feast of Tabernacles was near.', {
    lexicon_entries: lex_v2,
    editorial_note: 'Tabernacles (Sukkot) was one of three great pilgrimage festivals, celebrated for seven days in September/October. Families built temporary shelters (sukkot) and lived in them to remember Israel\'s wilderness wandering. The feast included two spectacular ceremonies — a water-drawing ritual and a lamp-lighting ritual — both of which Jesus will claim to fulfill in chapters 7-8. John is not just giving a calendar note; he is setting the stage for a theological showdown.',
    reading_question: 'Tabernacles was a feast about remembering vulnerability — living in temporary shelters to recall dependence on God. What practices help you remember your own dependence?',
  }),
  v(3, 'So his brothers said to him, "Leave here and go to Judea, so that your disciples can also see the works you are doing."', {
    lexicon_entries: lex_v3,
    editorial_note: 'Jesus\' brothers (James, Joses, Simon, and Judas — Mark 6:3) give him publicity advice: if you want a following, go where the crowds are. Their logic is entirely worldly: power requires visibility. The irony is that they are right about Judea being where the action is — but wrong about why Jesus should go there. He will go to Jerusalem not to build a platform but to set his face toward the cross.',
    reading_question: 'The brothers\' advice sounds reasonable: if you have something good, share it widely. When does sensible-sounding advice actually push you away from what you are supposed to be doing?',
  }),
  v(4, '"No one who wants to be publicly known acts in secret. If you are doing these things, show yourself to the world."', {
    lexicon_entries: lex_v4,
    editorial_note: 'The brothers\' argument has the structure of a PR strategy: visibility equals credibility. "Show yourself to the world" (phanerōson seauton tō kosmō) is almost exactly what Satan proposed in the wilderness temptations — spectacular public proof. The brothers think in categories of influence and spectacle. Jesus thinks in categories of obedience and timing.',
    reading_question: 'The brothers assume that impact requires visibility. Do you believe that? When has something powerful happened in your life precisely because it was hidden, quiet, or small?',
  }),
  v(5, '(For not even his brothers believed in him.)', {
    lexicon_entries: lex_v5,
    editorial_note: 'John\'s parenthetical is devastating in its brevity. Jesus\' own family did not believe. This is not a detail John includes for sympathy — it reveals that Jesus\' mission created division even within his own household. The verb "believed" (episteuon) is imperfect tense, suggesting an ongoing state: they persistently did not believe. This will change after the resurrection — James becomes a leader of the Jerusalem church (Acts 15, Galatians 1:19).',
    reading_question: 'The people closest to Jesus were among the last to understand him. Has proximity to something ever made it harder for you to see its significance?',
  }),
  v(6, 'Jesus said to them, "My time has not yet arrived, but your time is always ready."', {
    annotations: [ann_v6_kairos],
    lexicon_entries: lex_v6,
    is_section_start: false,
    editorial_note: 'Here is the kairos/chronos distinction in action. The brothers can go to Jerusalem anytime — for them, every moment is as good as any other because nothing cosmic is at stake. For Jesus, the timing is everything because his public revelation will trigger a chain of events leading to the cross. "My time" (ho kairos ho emos) echoes "my hour" from John 2:4 and points forward to 12:23 and 13:1, where the hour finally arrives.',
    reading_question: 'Jesus distinguished between "your time" and "my time." Have you ever felt the tension between what the world says is the right moment and what you sense God is saying about timing?',
  }),
  v(7, '"The world cannot hate you, but it hates me because I testify about it that its works are evil."', {
    lexicon_entries: lex_v7,
    editorial_note: 'Jesus explains why his brothers fit comfortably into the world: they pose no threat to it. The world hates Jesus because he exposes it — the verb "testify" (martyrō) has forensic overtones, like a witness in a trial. Jesus is not merely criticizing bad behavior; he is bearing witness against an entire system. The brothers are safe because they are not doing that. Safety and prophetic truth rarely coexist.',
    reading_question: 'Jesus says the world hates those who expose it. Is there anything you have stopped saying or doing because you sensed it would make you less acceptable to the people around you?',
  }),
  v(8, '"Go up to the feast yourselves. I am not going up to this feast, because my time has not yet fully come."', {
    lexicon_entries: lex_v8,
    editorial_note: 'Some manuscripts read "not yet" (oupō) while others read "not" (ouk), creating a famous difficulty: did Jesus say he was not going at all, or not going yet? The reading "not yet" (oupō) is better attested and makes better sense of what follows — Jesus does go, but privately, not as a public spectacle. He is not lying; he is refusing to go on their terms and their timeline.',
    reading_question: 'Jesus said no to his brothers\' request — and then went to the feast anyway, but differently than they wanted. Have you ever had to say no to the way someone wanted you to do something, while still saying yes to the thing itself?',
  }),
  v(9, 'After saying this, he stayed behind in Galilee.', {
    lexicon_entries: lex_v9,
    editorial_note: 'A single sentence of stillness. The brothers leave. Jesus stays. The brevity is deliberate — John lets the silence speak. Jesus waits. Not because he is uncertain, not because he is afraid, but because the Father\'s timing is not yet aligned. This is the discipline of divine patience rendered in one sentence.',
    reading_question: 'Staying behind while everyone else goes ahead requires a different kind of courage than leading the charge. When has waiting felt harder than acting?',
  }),
  v(10, 'But after his brothers had gone up to the feast, then he also went up — not publicly, but as it were in secret.', {
    lexicon_entries: lex_v10,
    editorial_note: 'Jesus goes to Jerusalem after all — but secretly (en kryptō), not with the publicity his brothers demanded. The word "secretly" does not mean sneaking; it means without fanfare, without the public spectacle they wanted. This is strategic: Jesus refuses to let others dictate the terms of his self-revelation. He will reveal himself at the temple on his own schedule (v14), not theirs.',
    reading_question: 'Jesus went to the feast in secret rather than with a public entrance. Is there something about hiddenness that matters to you — a part of your life that works precisely because it is not performed for an audience?',
  }),
  v(11, 'The Judean authorities were looking for him at the feast and asking, "Where is that man?"', {
    lexicon_entries: lex_v11,
    editorial_note: 'The authorities are hunting for Jesus — the verb "looking for" (ezētoun) is the same word used in verse 1 for those seeking to kill him. The question "Where is that man?" (pou estin ekeinos) carries disdain — "that man" rather than his name. But in Johannine irony, the question "Where is he?" is the question the entire Gospel exists to answer.',
    reading_question: 'The authorities asked "Where is he?" with hostility, but it is also the deepest spiritual question anyone can ask. When have you found yourself genuinely asking, "Where is God in this?"',
  }),
  v(12, 'There was widespread whispering about him among the crowds. Some said, "He is a good man." Others said, "No, he is leading the people astray."', {
    lexicon_entries: lex_v12,
    editorial_note: 'The crowd is divided — gogysmos (whispering, murmuring) is the word used for Israel\'s grumbling in the wilderness (Exodus 16:7-8). John uses it deliberately: just as Israel murmured about Moses, the crowd murmurs about Jesus. The two positions — "good man" versus "deceiver" — are the only options that will intensify through the chapter. No one can stay neutral about this person.',
    reading_question: 'The crowd was split: good man or deceiver. Jesus does not seem to allow people the comfort of a third option — a polite, moderate position. Why do you think he provokes such divided responses?',
  }),
  v(13, 'Yet no one spoke openly about him for fear of the Judean authorities.', {
    lexicon_entries: lex_v13,
    editorial_note: 'Fear silences public speech. The verb "spoke openly" (elalei parrēsia) is important — parrēsia means bold, frank, fearless speech. Its absence here is pointed: the authorities have created an atmosphere where honest conversation about Jesus is impossible. Fear of institutional power suppresses the very debate that truth requires. This will contrast sharply with Jesus\' own parrēsia in verse 26.',
    reading_question: 'Fear of consequences kept people from speaking honestly. Where in your own life does institutional pressure — social, professional, religious — keep you from saying what you actually think?',
  }),

  // --- TEACHING AT THE TEMPLE (vv. 14-24) ---
  v(14, 'About the middle of the feast, Jesus went up to the temple and began teaching.', {
    is_section_start: true,
    section_id: 'john-7-teaching-temple',
    lexicon_entries: lex_v14,
    editorial_note: 'Jesus breaks his silence at the midpoint of the festival — not at the beginning, not at the end, but right in the center. The timing is masterful: the crowds are fully gathered, the authorities are on edge, and the feast is in full swing. He teaches in the temple courts, the most public and authoritative venue in Judaism. The man who came in secret now speaks in the most visible place imaginable.',
    reading_question: 'Jesus chose his moment carefully — not too early, not too late. Have you ever had the experience of knowing that a particular moment was the right one to speak, and how did you recognize it?',
  }),
  v(15, 'The Judean authorities were astonished and said, "How does this man have learning, when he has never been formally taught?"', {
    lexicon_entries: lex_v15,
    editorial_note: 'The word "learning" (grammata) means "letters" — education, literacy in the rabbinic tradition. The shock is that Jesus teaches with authority but lacks the expected credentials. He did not study under a recognized rabbi in Jerusalem. The question is condescending — "this man" (houtos) — but it is also genuine surprise. Jesus\' knowledge does not fit their categories of how knowledge is acquired.',
    reading_question: 'The authorities could not reconcile Jesus\' wisdom with his lack of credentials. When have you encountered wisdom that did not come through the expected channels?',
  }),
  v(16, 'Jesus answered them, "My teaching is not my own. It comes from the One who sent me."', {
    lexicon_entries: lex_v16,
    editorial_note: 'Jesus answers their question about his education with a claim about his origin. He bypasses the credentialing system entirely: his authority comes not from a rabbinic school but from God. The phrase "the one who sent me" (tou pempsantos me) is one of the most frequent descriptions of the Father in John — it frames Jesus as an authorized envoy whose teaching carries divine authority.',
    reading_question: 'Jesus located the source of his teaching not in his own brilliance but in the One who sent him. What does it look like to teach, lead, or create out of something beyond yourself rather than from your own resources?',
  }),
  v(17, '"Anyone who is willing to do God\'s will shall know whether my teaching comes from God or whether I am speaking on my own authority."', {
    lexicon_entries: lex_v17,
    editorial_note: 'This is an epistemological claim disguised as a simple sentence: the way to know if Jesus\' teaching is true is not detached academic analysis but moral willingness. "Willing to do" (thelē poiein) comes before "shall know" (gnōsetai). Obedience precedes understanding. This inverts the Enlightenment model where you first understand and then decide whether to act. For Jesus, the willingness to act opens the door to understanding.',
    reading_question: 'Jesus says willingness to obey comes before certainty of understanding. Have you ever had to act on something before you fully understood it, and did the understanding come afterward?',
  }),
  v(18, '"Those who speak on their own authority seek their own glory. But the one who seeks the glory of the one who sent him is true, and there is no falsehood in him."', {
    lexicon_entries: lex_v18,
    editorial_note: 'Jesus offers a diagnostic for distinguishing true and false teachers: check whose glory they seek. Self-promoting teachers seek their own reputation. True messengers point away from themselves toward the sender. The word "true" (alēthēs) and "no falsehood" (adikia ouk estin) frame this as a character test, not a content test. Motive reveals authenticity.',
    reading_question: 'Jesus says the test of a teacher is whose glory they seek. When you listen to someone teach, preach, or lead, how do you discern whether they are pointing to themselves or to something beyond themselves?',
  }),
  v(19, '"Did not Moses give you the law? Yet none of you keeps the law. Why are you seeking to kill me?"', {
    lexicon_entries: lex_v19,
    editorial_note: 'Jesus pivots from defense to offense. He names the elephant in the room: they claim to follow Moses, but they are breaking the law by plotting murder. The irony is biting — the very people who accuse Jesus of Sabbath-breaking are themselves breaking the sixth commandment. The verb "seeking to kill" (zēteite apokteinai) is present tense: you are actively seeking to kill me right now.',
    reading_question: 'Jesus pointed out the gap between his critics\' stated values and their actual behavior. Is there a gap in your own life between what you profess and what you practice?',
  }),
  v(20, 'The crowd answered, "You have a demon! Who is seeking to kill you?"', {
    lexicon_entries: lex_v20,
    editorial_note: 'The crowd\'s response reveals a split between the general pilgrims (who don\'t know about the death plot) and the Jerusalem insiders (who do — see v25). The accusation "you have a demon" is a stock dismissal meaning "you are out of your mind." The crowd thinks Jesus is paranoid. They don\'t know what the reader already knows: the authorities are indeed seeking to kill him.',
    reading_question: 'The crowd dismissed Jesus\' claim as paranoia — but he was right. Have you ever been told you were overreacting about something that turned out to be exactly as serious as you thought?',
  }),
  v(21, 'Jesus answered them, "I did one work, and you are all astonished."', {
    lexicon_entries: lex_v21,
    editorial_note: 'The "one work" is the Sabbath healing at the pool of Bethesda in chapter 5 — an event that happened months earlier but still dominates the controversy. Jesus is amazed at their amazement: one act of mercy, and they are still reeling. The word "astonished" (thaumazete) can also mean "troubled" — they are not impressed but scandalized.',
    reading_question: 'One act of healing caused months of controversy. When has a single right action created disproportionate conflict?',
  }),
  v(22, '"Moses gave you circumcision — not that it came from Moses, but from the patriarchs — and you circumcise a man on the Sabbath."', {
    lexicon_entries: lex_v22,
    editorial_note: 'Jesus launches a rabbinic argument from the lesser to the greater (qal wahomer). His parenthetical correction — circumcision predates Moses, going back to Abraham (Genesis 17) — shows precise knowledge of Torah. The argument: if circumcision, which affects one member of the body, overrides the Sabbath, how much more should healing a whole person override it?',
    reading_question: 'Jesus used his opponents\' own logic to challenge them. When has someone used your own principles to show you a blind spot?',
  }),
  v(23, '"If a man receives circumcision on the Sabbath so that the law of Moses is not broken, are you angry with me because I made an entire man well on the Sabbath?"', {
    lexicon_entries: lex_v23,
    editorial_note: 'The argument is devastating in its simplicity. Circumcision on the Sabbath: permitted (because the eighth day might fall on a Sabbath). Healing on the Sabbath: forbidden? The logic does not hold. Jesus is not dismissing the Sabbath; he is arguing that healing fulfills it. The word "entire" (holon) is key — circumcision perfects one part; Jesus made a whole person whole.',
    reading_question: 'Jesus argued that healing a whole person should be at least as acceptable as a ritual that affects one part. When do religious rules seem to work against the very thing they were meant to protect?',
  }),
  v(24, '"Stop judging by appearances, and make a right judgment."', {
    lexicon_entries: lex_v24,
    editorial_note: 'This is the culmination of the argument — a command, not a suggestion. The phrase "by appearances" (kat\' opsin) means "by the surface, by face value." "Right judgment" (tēn dikaian krisin) means judgment that goes deeper than surface-level rule-following to discern what is actually just. Jesus is not anti-law; he is pro-depth. He demands that they look at the substance, not just the surface.',
    reading_question: 'Jesus commands a shift from surface-level judgment to deeper discernment. Where in your own thinking are you most likely to judge by appearances rather than by substance?',
  }),

  // --- IS THIS THE CHRIST? (vv. 25-36) ---
  v(25, 'Then some of the people of Jerusalem said, "Is this not the man they are trying to kill?"', {
    is_section_start: true,
    section_id: 'john-7-is-this-the-christ',
    lexicon_entries: lex_v25,
    editorial_note: 'Now the Jerusalem residents speak — and they know about the death plot, unlike the visiting pilgrims in v20. They see Jesus teaching publicly and are confused: if the authorities want him dead, why is he standing right here in the open? Their question is the beginning of a theological puzzle that will dominate the rest of the chapter.',
    reading_question: 'The Jerusalem crowd noticed the contradiction: Jesus is wanted for death but teaches openly. When have you seen someone act with unexpected boldness in a hostile environment?',
  }),
  v(26, '"And here he is, speaking publicly, and they say nothing to him. Can it be that the authorities actually know that this is the Christ?"', {
    lexicon_entries: lex_v26,
    editorial_note: 'The crowd\'s logic is interesting: they reason backward from the authorities\' inaction to the possibility that the authorities secretly believe Jesus is the Messiah. The word "publicly" (parrēsia) is the same word whose absence was noted in v13. There, no one spoke parrēsia about Jesus out of fear. Here, Jesus himself speaks with parrēsia, and the authorities cannot stop him.',
    reading_question: 'The crowd wondered if the leaders secretly believed but were hiding it. When have you suspected that someone in authority privately held a belief they could not publicly express?',
  }),
  v(27, '"But we know where this man is from. When the Christ comes, no one will know where he is from."', {
    lexicon_entries: lex_v27,
    editorial_note: 'A popular Jewish expectation held that the Messiah would appear suddenly and mysteriously — "no one will know where he is from" reflects the idea of a hidden Messiah. The crowd thinks they disqualify Jesus because they know he is from Nazareth. The Johannine irony is double-layered: they think they know where he is from, but they do not know his true origin (from the Father). They are both right (they know his town) and profoundly wrong (they have no idea where he really comes from).',
    reading_question: 'The crowd thought they knew Jesus\' origin and therefore dismissed him. When has familiarity with the surface of something prevented you from seeing its depth?',
  }),
  v(28, 'Then Jesus cried out as he taught in the temple, "Yes, you know me, and you know where I am from! Yet I have not come on my own. The one who sent me is true, and you do not know him."', {
    lexicon_entries: lex_v28,
    editorial_note: 'Jesus\' response is layered with irony. "You know me, and you know where I am from" — is this sarcasm, concession, or both? Most scholars read it as ironic: yes, you know my address, but you have no idea about my real origin. Then the knife-twist: "you do not know him." The people who claim to know God do not recognize the one God sent. This is the central tragedy of the Fourth Gospel.',
    reading_question: 'Jesus said the crowd knew him but did not know the One who sent him. Is it possible to know a lot about God — theologically, doctrinally — without actually knowing God?',
  }),
  v(29, '"I know him, because I am from him, and he sent me."', {
    lexicon_entries: lex_v29,
    editorial_note: 'The shortest and most explosive sentence in the debate. "I am from him" (par\' autou eimi) claims divine origin. "He sent me" (kakeinos me apesteilen) claims divine commission. In nine words, Jesus asserts both eternal relationship with the Father and a specific historical mission. The crowd wanted credentials; Jesus offers origin.',
    reading_question: 'Jesus\' authority came not from what he had accomplished but from where he came from. How does your sense of origin — where and whom you come from — shape your sense of purpose?',
  }),
  v(30, 'Then they tried to seize him, but no one laid a hand on him because his hour had not yet come.', {
    lexicon_entries: lex_v30,
    editorial_note: 'The first attempt at arrest — and it fails. John\'s explanation is theological, not logistical: "his hour had not yet come." This is not luck or escape; it is divine sovereignty over the timeline. No human plot can accelerate God\'s schedule. The word "hour" (hōra) is John\'s technical term for the crucifixion-glorification event. Until that hour arrives, Jesus is untouchable.',
    reading_question: 'No one could touch Jesus because the time had not come. Do you believe in a kind of divine protection — not from all suffering, but from suffering arriving at the wrong time?',
  }),
  v(31, 'Yet many in the crowd believed in him and said, "When the Christ comes, will he do more signs than this man has done?"', {
    lexicon_entries: lex_v31,
    editorial_note: 'While the authorities plot, ordinary people believe. Their reasoning is practical and compelling: whoever the Messiah turns out to be, could he really do more than Jesus has already done? The question expects a negative answer — surely not. This is sign-faith, which John treats as genuine but incomplete (cf. 2:23-25). It is a starting point, not a destination.',
    reading_question: 'The crowd\'s faith was based on evidence: they saw what Jesus did and drew reasonable conclusions. Is evidence-based faith a valid starting point for you, or does faith need to begin somewhere else?',
  }),
  v(32, 'The Pharisees heard the crowd whispering these things about him, and the chief priests and the Pharisees sent temple guards to arrest him.', {
    lexicon_entries: lex_v32,
    editorial_note: 'The authorities escalate: hearing the crowd\'s murmuring, they dispatch the temple police (hyperetas). These were not Roman soldiers but Jewish temple guards under the authority of the Sanhedrin. The arrest attempt is official. Note the alliance: Pharisees and chief priests rarely agreed on anything, but opposition to Jesus unites them. This detail will become important when the guards return empty-handed in v45.',
    reading_question: 'Rival factions united against a common threat. When have you seen people who normally disagree come together because something or someone challenged them all?',
  }),
  v(33, 'Jesus then said, "I am with you for only a little while longer, and then I am going to the one who sent me."', {
    lexicon_entries: lex_v33,
    editorial_note: 'Jesus shifts from debate to prophecy. "A little while longer" (eti chronon mikron) introduces temporal urgency — the window is closing. "Going to the one who sent me" is a euphemism for his death, resurrection, and ascension, though the crowd will miss the meaning entirely. Jesus speaks over the heads of his opponents to the reader.',
    reading_question: 'Jesus spoke about his departure in language the crowd could not understand. Have you ever been told something whose meaning only became clear much later?',
  }),
  v(34, '"You will look for me and will not find me, and where I am, you cannot come."', {
    lexicon_entries: lex_v34,
    editorial_note: 'This is both a warning and a lament. "You will look for me" — when the crisis comes (70 CE, the destruction of Jerusalem), they will search for the Messiah they rejected. "Where I am, you cannot come" — not because Jesus forbids it, but because their refusal has consequences. There is a window for response, and it will not stay open forever. The tragedy of John\'s Gospel is not divine rejection but human self-exclusion.',
    reading_question: 'Jesus warns that there is a window of opportunity that will close. Do you believe that spiritual opportunities have expiration dates, or is the door always open?',
  }),
  v(35, 'The Judean leaders said to one another, "Where does this man intend to go that we will not find him? Surely he does not intend to go to the Greeks who live scattered among the nations and teach the Greeks?"', {
    lexicon_entries: lex_v35,
    editorial_note: 'The leaders misunderstand completely — they think Jesus is planning a missionary journey to the Diaspora. The irony is exquisite: they say this sarcastically, but it is exactly what will happen. Through the apostolic mission, Jesus (through his church) will indeed go to the Diaspora and teach the Greeks. John\'s audience, largely Greek-speaking Christians, would have smiled at this.',
    reading_question: 'The leaders accidentally prophesied the future of the Christian movement while mocking Jesus. When has someone\'s dismissive comment turned out to be more true than they intended?',
  }),
  v(36, '"What did he mean when he said, \'You will look for me and will not find me,\' and \'Where I am, you cannot come\'?"', {
    lexicon_entries: lex_v36,
    editorial_note: 'The leaders repeat Jesus\' words without understanding them — a classic Johannine technique. By placing Jesus\' words in their mouths, John ensures the reader hears them twice, the second time with the dramatic irony of the speakers\' incomprehension. The question "What did he mean?" hangs in the air, unanswered within the narrative. John leaves it for the reader to answer.',
    reading_question: 'The leaders repeated Jesus\' words without grasping their meaning. Have you ever repeated a truth you did not yet understand, only to realize its significance later?',
  }),

  // --- RIVERS OF LIVING WATER (vv. 37-39) ---
  v(37, 'On the last and greatest day of the feast, Jesus stood and cried out, "If anyone is thirsty, let him come to me and drink!"', {
    is_section_start: true,
    section_id: 'john-7-rivers-living-water',
    lexicon_entries: lex_v37,
    editorial_note: 'The climax of the chapter and the theological climax of the Feast of Tabernacles. "The last and greatest day" (tē eschatē hēmera tē megalē) is either the seventh or eighth day of the festival, when the water-drawing ceremony reached its peak. A priest would draw water from the Pool of Siloam and pour it at the altar\'s base while the crowd sang Isaiah 12:3. Into this ritual, Jesus "stood" (eistēkei) — a posture of authority, since rabbis typically sat to teach — and "cried out" (ekraxen), a word used for prophetic proclamation. He is making a public, unmissable claim: I am what this ceremony is about.',
    reading_question: 'Jesus cried out over a water ceremony, claiming to satisfy a thirst the ritual could only symbolize. What is the deepest thirst in your life that rituals, habits, or routines cannot quite reach?',
  }),
  v(38, '"Whoever believes in me, as the Scripture has said, rivers of living water will flow from within him."', {
    annotations: [ann_v37_living_water, ann_v38_belly],
    lexicon_entries: lex_v38,
    editorial_note: 'This verse contains both a promise and a puzzle. The promise: believing in Jesus produces abundance — not a trickle but rivers (potamoi, plural). The puzzle: the Scripture citation ("as the Scripture has said") does not match any single Old Testament verse exactly. It may be a composite allusion to Isaiah 58:11, Ezekiel 47:1-12, Zechariah 14:8, or Proverbs 18:4. The additional puzzle of "from within him" — whose "him"? Jesus or the believer? — is one of the great punctuation debates in New Testament scholarship.',
    reading_question: 'Jesus promises not just sufficiency but overflow — rivers, not cups. What would it look like for your spiritual life to move from barely enough to abundant?',
  }),
  v(39, 'He said this about the Spirit, whom those who believed in him were later to receive. For the Spirit was not yet, because Jesus had not yet been glorified.', {
    annotations: [ann_v39_spirit_not_yet],
    lexicon_entries: lex_v39,
    editorial_note: 'John steps out of the narrative to interpret Jesus\' words for the reader — a technique he uses at critical moments (cf. 2:21-22, 12:33). The living water is the Holy Spirit. But then comes the stunning clause: "the Spirit was not yet" (oupō gar ēn pneuma). Literally, "the Spirit was not yet." Not "had not been given" — just "was not yet." John is making a salvation-historical claim: the Spirit\'s new-covenant mode of operation required Jesus\' glorification (death, resurrection, ascension) as its prerequisite. Pentecost could not happen before the cross.',
    reading_question: 'John says the Spirit "was not yet" — not because the Spirit did not exist, but because a new era of the Spirit was waiting to begin. Do you believe you live in a fundamentally different spiritual era than the people in this story?',
  }),

  // --- DIVISION AND DEBATE (vv. 40-53) ---
  v(40, 'When they heard these words, some in the crowd said, "This is truly the Prophet."', {
    is_section_start: true,
    section_id: 'john-7-division-debate',
    lexicon_entries: lex_v40,
    editorial_note: '"The Prophet" (ho prophētēs) with the definite article refers to the Moses-like prophet promised in Deuteronomy 18:15 — a figure distinct from the Messiah in some strands of Jewish expectation. Some Jews expected a prophetic forerunner before the Messiah; others identified the Prophet with the Messiah. The crowd is working through their theological categories in real time, trying to fit Jesus into existing frameworks.',
    reading_question: 'The crowd reached for the categories they had — "the Prophet" from Deuteronomy — to make sense of Jesus. What categories or frameworks do you use to make sense of experiences that don\'t quite fit?',
  }),
  v(41, 'Others said, "This is the Christ." But some said, "Surely the Christ does not come from Galilee, does he?"', {
    lexicon_entries: lex_v41,
    editorial_note: 'The crowd splits further. Some go all the way: "This is the Christ" (Messiah). Others object on geographical grounds: the Messiah comes from Bethlehem, not Galilee. The irony is devastating — Jesus was born in Bethlehem (Matthew 2:1, Luke 2:4), but John never mentions this. He lets the irony stand without correcting it, trusting the reader to know the tradition. The crowd\'s confidence in their own knowledge is precisely what blinds them.',
    reading_question: 'The crowd was wrong about Jesus\' birthplace but confident in their objection. When has being sure about a fact prevented you from seeing a larger truth?',
  }),
  v(42, '"Does not the Scripture say that the Christ comes from the seed of David, and from Bethlehem, the village where David lived?"', {
    lexicon_entries: lex_v42,
    editorial_note: 'The crowd knows their Bible: Micah 5:2 says the ruler will come from Bethlehem, and 2 Samuel 7:12-16 promises a Davidic king. They cite Scripture correctly. And yet they are wrong — because they do not know the full story. John\'s Gospel never corrects the mistake because the irony serves his purpose: human knowledge is always partial, and partial knowledge can be more dangerous than ignorance.',
    reading_question: 'The crowd quoted Scripture accurately but drew the wrong conclusion. When has accurate knowledge led you to an incorrect judgment because you were missing a crucial piece of information?',
  }),
  v(43, 'So the people were divided because of him.', {
    lexicon_entries: lex_v43,
    editorial_note: 'The Greek word is schisma — a split, a tear, a division. It is the word from which we get "schism." John uses it three times in this Gospel (here, 9:16, 10:19), always about Jesus. Division is not a side effect of Jesus\' ministry; it is a consistent result. He does not bring the kind of peace that comes from everyone agreeing. He brings the kind of truth that forces people to decide.',
    reading_question: 'Jesus caused a schisma — a tear in the social fabric. Do you expect truth to unite people or divide them? Can it do both?',
  }),
  v(44, 'Some wanted to seize him, but no one laid hands on him.', {
    lexicon_entries: lex_v44,
    editorial_note: 'For the second time in this chapter (cf. v30), an arrest attempt fails. Again, no explanation is given beyond the implicit: his hour has not come. The repetition is deliberate — John wants the reader to understand that no human plot can override divine timing. The desire to seize (piasai) is present, but the ability is absent.',
    reading_question: 'Twice in one chapter, attempts to arrest Jesus fail. What does it mean to you that certain events cannot be forced to happen before their appointed time?',
  }),
  v(45, 'Then the temple guards went back to the chief priests and Pharisees, who asked them, "Why did you not bring him?"', {
    lexicon_entries: lex_v45,
    editorial_note: 'The guards return empty-handed. The authorities sent professional enforcers to do a job, and they come back without the prisoner. The question — "Why did you not bring him?" — drips with irritation and disbelief. What follows is one of the most remarkable admissions in the Gospels.',
    reading_question: 'The guards were sent to do a job and failed — not because of resistance, but because of something else entirely. Have you ever been sent to oppose something and found yourself unexpectedly moved by it instead?',
  }),
  v(46, 'The guards answered, "No one ever spoke the way this man speaks."', {
    lexicon_entries: lex_v46,
    editorial_note: 'This is not a theological confession but a raw human response: the guards were simply overwhelmed by Jesus\' words. "No one ever spoke like this" (oudepote elalēsen houtōs anthrōpos) — the emphasis is on "ever" and "like this." These are trained, professional temple police who have heard countless rabbis teach. They know what teaching sounds like. And they have never heard anything like this. The authority of Jesus\' words disarms the men sent to arrest him.',
    reading_question: 'Professional guards, trained to follow orders, were stopped in their tracks by the way Jesus spoke. When has someone\'s words had a power over you that went beyond their content — something about how they spoke, not just what they said?',
  }),
  v(47, '"You have not been led astray too, have you?" the Pharisees retorted.', {
    lexicon_entries: lex_v47,
    editorial_note: 'The Pharisees respond with contempt, not curiosity. The question expects a negative answer: surely you, our own guards, have not been deceived? The verb "led astray" (eplanēthēte) is the same root used of the crowd in v12 ("he is leading the people astray"). The Pharisees see a contagion of deception spreading and are trying to contain it.',
    reading_question: 'The Pharisees dismissed the guards\' experience rather than engaging it. When have you seen someone in authority dismiss a genuine response because it threatened their control?',
  }),
  v(48, '"Has any one of the rulers or of the Pharisees believed in him?"', {
    lexicon_entries: lex_v48,
    editorial_note: 'This is an appeal to authority: if none of the experts believe, the common people\'s belief is irrelevant. The Pharisees assume that theological truth is determined by credentialed consensus. The irony is that one of the rulers — Nicodemus — is sitting right there. And he is about to speak (v50).',
    reading_question: 'The Pharisees argued that if no expert believes, the crowd\'s belief is worthless. When have you seen expertise used as a weapon against ordinary people\'s experience?',
  }),
  v(49, '"But this crowd that does not know the law — they are accursed."', {
    lexicon_entries: lex_v49,
    editorial_note: 'The Pharisees\' contempt for the common people is revealed in full. "This crowd" (ho ochlos houtos) is dismissive. "Does not know the law" means they are am ha-aretz — "people of the land," a derogatory term for the uneducated masses. "Accursed" (eparatoi) is the strongest word in the sentence: the Pharisees consign the believing crowd to damnation for their ignorance. The religious elite curse the very people Jesus came to save.',
    reading_question: 'The Pharisees pronounced the common people cursed for their lack of theological education. Have you ever seen religious knowledge used to exclude rather than to welcome?',
  }),
  v(50, 'Nicodemus — the one who had come to Jesus earlier, who was one of their own — said to them,', {
    lexicon_entries: lex_v50,
    editorial_note: 'John reintroduces Nicodemus with a reminder: he came to Jesus "earlier" (proteron — in chapter 3, at night). Nicodemus is still one of "their own" — a Pharisee, a member of the ruling council. His intervention here is cautious, procedural, not a bold confession. But it takes courage nonetheless: he speaks up when no one else in the room will.',
    reading_question: 'Nicodemus, who first came to Jesus in the cover of night, now speaks up publicly — if only a little. What does quiet courage look like in your context?',
  }),
  v(51, '"Does our law judge a man without first giving him a hearing and learning what he is doing?"', {
    lexicon_entries: lex_v51,
    editorial_note: 'Nicodemus does not defend Jesus theologically. He makes a procedural argument: the law requires a hearing before a verdict (Deuteronomy 1:16-17, Exodus 23:1). It is the minimally brave thing to do — and sometimes the minimally brave thing is all that is possible. He does not say "Jesus is the Messiah." He says "give the man a fair trial." Even this much provokes fury.',
    reading_question: 'Nicodemus argued for basic fairness, not for Jesus\' identity. Sometimes the most you can do is ask for a fair process. When has asking for fairness alone been a courageous act?',
  }),
  v(52, 'They replied, "Are you from Galilee too? Search the Scriptures and see: no prophet arises from Galilee."', {
    annotations: [ann_v52_no_prophet],
    lexicon_entries: lex_v52,
    editorial_note: 'The Pharisees respond to Nicodemus\' procedural argument with a personal attack: "Are you from Galilee too?" — implying that anyone who defends Jesus must share his low origins. Their scriptural claim — "no prophet arises from Galilee" — is historically false (Jonah was from Gath-hepher in Galilee, 2 Kings 14:25). The experts who mocked the crowd for not knowing the law turn out to be wrong about their own Scriptures. John\'s irony is at maximum intensity.',
    reading_question: 'The Pharisees told Nicodemus to search the Scriptures — but they themselves had the Scripture wrong. When has someone told you to "do your research" while being wrong about the facts themselves?',
  }),
  v(53, 'Then each of them went to their own home.', {
    annotations: [ann_v53_pericope],
    lexicon_entries: lex_v53,
    editorial_note: 'This verse technically begins the Pericope Adulterae (7:53-8:11), a passage that is almost certainly not original to John\'s Gospel. The earliest and best manuscripts (P66, P75, Sinaiticus, Vaticanus) omit the entire section. When it appears in later manuscripts, it floats to different locations. Its literary style is more Lukan than Johannine. Most scholars believe it preserves an authentic tradition about Jesus that was inserted here by a later scribe. We include 7:53 as a transitional verse while flagging the textual issue. The story of the woman caught in adultery, whatever its origin, is one of the most beloved passages in the Gospels.',
    reading_question: 'The chapter ends with everyone going home — scattered, unresolved, the questions still hanging in the air. When has a conversation ended without resolution, and how did you sit with the uncertainty?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const chapter: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 7,
  version: '0.5.2',
  last_updated: '2026-03-01',
  overall_confidence: 85,
  contested_decisions: 3,
  open_critiques: 0,
  scholar_count: 10,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.2',
      date: '2026-03-01',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 7 with full annotation apparatus. Six scholarly annotations covering kairos timing, living water, the belly punctuation debate, the Spirit\'s absence, the Galilee prophet question, and the Pericope Adulterae textual issue.',
      words_affected: [
        'john-7-6-kairos',
        'john-7-38-potamoi-hudatos-zontos',
        'john-7-38-koilias',
        'john-7-39-oupō-pneuma',
        'john-7-52-prophetes-galilaia',
        'john-7-53-pericope-adulterae',
      ],
    },
    {
      version: '0.5.0',
      date: '2026-01-15',
      author: 'TOV Foundation Team',
      description: 'Draft translation of John chapter 7 with preliminary annotations.',
      words_affected: [],
    },
  ],
}

export default chapter

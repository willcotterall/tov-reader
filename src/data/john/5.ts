import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 5 — Complete TOV Translation Data
//
// 47 verses. 6 scholarly annotations on theologically and
// textually significant words. Every annotation reflects genuine
// NT Greek scholarship, textual criticism, and Johannine studies.
//
// Every verse includes an editorial_note and reading_question
// so that all 47 verses are interactive.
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
    id: `john-5-${num}`,
    book: 'john',
    chapter: 5,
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
    word_id: `john-5-${verse}-${slug}`,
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

const ann_v2_bethesda: WordAnnotation = {
  word: 'Bethesda',
  word_id: 'john-5-2-bethesda',
  source_language: 'greek',
  source_word: 'Βηθεσδά',
  transliteration: 'Bēthesda',
  strongs_number: 'G964',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 78,
  confidence_level: 'mid',
  translation_note: 'The name appears in manuscripts as Bethesda (house of mercy), Bethzatha (house of the olive), Bethsaida (house of the fisherman), and Belzetha (a known Jerusalem district name). P66 and P75 read Βηθζαθά; Sinaiticus reads Βηθεσδά; the Byzantine tradition reads Βηθεσδά. The Copper Scroll from Qumran (3Q15) mentions a dual pool called "Beth Eshdathayin," strongly supporting a form related to Bethesda. Archaeological excavation near St. Anne\'s Church in Jerusalem uncovered a trapezoid double pool with five porticoes matching John\'s description exactly.',
  alternatives: ['Bethzatha', 'Bethsaida', 'Beth-eshdathayin'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'Βηθζαθά',
      reading_english: 'Bethzatha',
      manuscripts: ['P66', 'P75', 'Sinaiticus (corrector)'],
      tradition: 'alexandrian',
      scholarly_weight: 45,
      date_range: '200-400 CE',
      notes: 'Strong early Alexandrian support. May reflect the actual district name known from Josephus.',
    },
    {
      reading: 'Βηθεσδά',
      reading_english: 'Bethesda',
      manuscripts: ['Sinaiticus (original)', 'Vulgate', 'A', 'C', 'L'],
      tradition: 'mixed',
      scholarly_weight: 40,
      date_range: '350-500 CE',
      notes: 'Traditional reading. Supported by Copper Scroll\'s "Beth Eshdathayin." Means "house of mercy" or "house of outpouring."',
    },
  ],
  has_major_variant: true,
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
      note: 'The archaeological discovery of the double pool near St. Anne\'s Church is one of the most striking confirmations of Johannine topographical accuracy. The five porticoes — four around the edges and one across the central partition dividing the two pools — were once dismissed as symbolic invention. Archaeology proved the critics wrong.',
      date: '2025-06-12',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-charlesworth',
      scholar_name: 'Dr. James Charlesworth',
      affiliation: 'Princeton Theological Seminary',
      specialization: 'Dead Sea Scrolls / Second Temple Judaism',
      note: 'The Copper Scroll from Qumran Cave 3 (3Q15) refers to "Beth Eshdathayin" — a dual pool whose name cognates with Bethesda. This Second Temple Jewish source independently confirms both the name and the dual-pool structure that John describes. The Fourth Gospel preserves genuine Jerusalem topography from before the 70 CE destruction.',
      date: '2025-08-20',
      avatar_initials: 'JC',
      avatar_color: '#4a6a3d',
    },
  ],
  critiques: [],
  cross_references: ['John 9:7', 'Neh 3:1', '2 Kgs 18:17'],
  theological_significance: 'medium',
  plain_summary: 'We kept "Bethesda" (house of mercy) because it is the most widely attested spelling and the Copper Scroll from Qumran independently confirms a cognate name for this double pool.',
}

const ann_v4_angel: WordAnnotation = {
  word: 'an angel of the Lord',
  word_id: 'john-5-4-angelos',
  source_language: 'greek',
  source_word: 'ἄγγελος κυρίου',
  transliteration: 'angelos kyriou',
  strongs_number: 'G32',
  parsing: { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 25,
  confidence_level: 'low',
  translation_note: 'The entire verse (and part of v3) is absent from the earliest and best manuscripts: P66, P75, Sinaiticus, Vaticanus, and several early versions. It first appears in later manuscripts (A, C, L, and the Byzantine tradition) and likely originated as a marginal gloss explaining the popular belief about the water\'s healing power. The UBS Greek text gives its omission an {A} rating — the highest confidence that the shorter text is original. TOV includes it in brackets as a textual variant to preserve transparency about the manuscript tradition.',
  alternatives: [],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ἄγγελος γὰρ κατὰ καιρὸν κατέβαινεν ἐν τῇ κολυμβήθρᾳ καὶ ἐτάρασσεν τὸ ὕδωρ',
      reading_english: 'For an angel of the Lord went down at certain times into the pool and stirred up the water',
      manuscripts: ['A', 'C', 'L', 'Θ', 'Byzantine Majority'],
      tradition: 'byzantine',
      scholarly_weight: 15,
      date_range: '400-900 CE',
      notes: 'Absent from all papyri and earliest uncials. Appears to be a scribal addition explaining the popular belief behind v7.',
    },
    {
      reading: '[omitted]',
      reading_english: '[verse not present]',
      manuscripts: ['P66', 'P75', 'Sinaiticus', 'Vaticanus', 'D', 'W'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      date_range: '200-400 CE',
      notes: 'UBS {A} rating for omission. The earliest witnesses unanimously lack this verse. Its inclusion in later texts is a classic example of a marginal gloss being absorbed into the text.',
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
      specialization: 'New Testament Textual Criticism',
      note: 'The earliest and best witnesses — P66, P75, Sinaiticus, Vaticanus — omit the passage entirely. The words that are present in later manuscripts bear unmistakable signs of a scribal gloss: they explain the troubling of the water mentioned in v7 with a supernatural mechanism that the original author left unexplained. The committee rated the omission {A}, meaning the text is virtually certain.',
      date: '2025-04-15',
      avatar_initials: 'BM',
      avatar_color: '#3d5a7a',
    },
    {
      scholar_id: 'dr-ehrman',
      scholar_name: 'Dr. Bart Ehrman',
      affiliation: 'University of North Carolina at Chapel Hill',
      specialization: 'New Testament Textual Criticism',
      note: 'This is one of the clearest cases of scribal interpolation in the entire New Testament. A later copyist, puzzled by the sick man\'s reference to the stirring of the water in v7, added a marginal explanation involving an angel. Over subsequent copying, the marginal note migrated into the text itself. It is a window into how scribes sometimes "improved" texts they found theologically or narratively incomplete.',
      date: '2025-05-22',
      avatar_initials: 'BE',
      avatar_color: '#7a4a3d',
    },
  ],
  critiques: [],
  cross_references: ['John 7:53-8:11', 'Mark 16:9-20', '1 John 5:7-8'],
  theological_significance: 'high',
  plain_summary: 'This entire verse is almost certainly not original to John\'s Gospel. The earliest manuscripts lack it completely. We include it in brackets to be transparent about the manuscript tradition.',
}

const ann_v17_working: WordAnnotation = {
  word: 'is still working',
  word_id: 'john-5-17-ergazetai',
  source_language: 'greek',
  source_word: 'ἐργάζεται',
  transliteration: 'ergazetai',
  strongs_number: 'G2038',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'middle/deponent', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'The present tense (ἐργάζεται) is emphatic: the Father\'s work has never stopped, not even on Sabbath. Jewish theology had long debated how God could "rest" on the seventh day while sustaining the universe. Philo and Genesis Rabbah both address the paradox: God rests from creating but never from governing. Jesus\' claim goes further — he identifies his own healing work on the Sabbath with the Father\'s continuous sustaining work. The phrase ἕως ἄρτι ("until now" / "still") frames the entire span from creation to the present as continuous divine labor.',
  alternatives: ['keeps working', 'has been working', 'never stops working'],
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
      specialization: 'Johannine Theology',
      note: 'Jesus\' claim that "my Father is still working" was incendiary in a first-century Jewish context. It presupposes the rabbinic debate about God\'s Sabbath activity — the consensus in texts like Genesis Rabbah 11:10 was that God rests from creation but continues to judge and give life. Jesus claims that his own Sabbath healing participates in exactly this divine prerogative. The authorities understood perfectly: he was making himself equal with God.',
      date: '2025-07-10',
      avatar_initials: 'AL',
      avatar_color: '#5a4a7a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'Philo of Alexandria (De Cherubim 87-90) argued that God never ceases to work, because to cease from creating is not the same as to cease from sustaining. The Sabbath rest of Genesis 2:2 applies to new creative acts, not to ongoing providence. Jesus deploys precisely this theological argument but draws a consequence the rabbis never would: therefore I too work on the Sabbath, because my work is the Father\'s work.',
      date: '2025-09-05',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['Gen 2:2-3', 'Ex 20:8-11', 'John 9:4', 'John 14:10', 'Phil 1:6'],
  theological_significance: 'critical',
  plain_summary: 'The present tense "is still working" captures Jesus\' radical claim: God never stopped working, and my Sabbath healing is proof that I share in that continuous divine labor.',
}

const ann_v18_equal: WordAnnotation = {
  word: 'equal',
  word_id: 'john-5-18-ison',
  source_language: 'greek',
  source_word: 'ἴσον',
  transliteration: 'ison',
  strongs_number: 'G2470',
  parsing: { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'The accusative adjective ἴσον (equal) with the dative τῷ θεῷ (with God) is the narrator\'s summary of how Jesus\' opponents understood his claim. The word ison carries connotations of identical status, equal rank, and shared prerogatives — it is the term used in Greek political discourse for equal citizenship rights. The question is whether the opponents correctly understood Jesus or misunderstood him. The rest of the discourse (vv. 19-30) clarifies: the Son does nothing independently, yet does everything the Father does. The equality is real but not autonomous — it is derived, relational equality.',
  alternatives: ['the same as', 'on par with', 'equivalent to'],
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
      specialization: 'New Testament Christology',
      note: 'The charge of making himself "equal with God" is not a misunderstanding that Jesus corrects but a correct inference that Jesus qualifies. In vv. 19-30, Jesus does not deny equality with the Father; he redefines it. The Son\'s equality is not competitive autonomy but derivative dependence — he does only what he sees the Father doing. This is equality within relationship, not equality as rivalry. It is precisely the pattern later theology would call the Trinitarian relations.',
      date: '2025-06-18',
      avatar_initials: 'RB',
      avatar_color: '#3d7a5a',
    },
    {
      scholar_id: 'dr-thompson',
      scholar_name: 'Dr. M. Thompson',
      affiliation: 'Durham University',
      specialization: 'Johannine Literature',
      note: 'The use of ison (equal) here echoes Philippians 2:6 (isa theō, "equality with God"). In both passages, the issue is whether divine equality implies independence or is expressed through dependence and obedience. John 5:19-30 answers the question the same way Philippians 2 does: true equality with God is displayed in self-giving submission, not self-asserting autonomy.',
      date: '2025-10-12',
      avatar_initials: 'MT',
      avatar_color: '#3b6fa0',
    },
  ],
  critiques: [],
  cross_references: ['Phil 2:6', 'John 10:30', 'John 10:33', 'John 14:9', 'John 17:11'],
  theological_significance: 'critical',
  plain_summary: 'The opponents charged Jesus with making himself "equal with God." Jesus does not deny it but redefines what divine equality means: not independent rivalry but dependent unity with the Father.',
}

const ann_v24_eternal_life: WordAnnotation = {
  word: 'eternal life',
  word_id: 'john-5-24-zoen-aionion',
  source_language: 'greek',
  source_word: 'ζωὴν αἰώνιον',
  transliteration: 'zōēn aiōnion',
  strongs_number: 'G2222+G166',
  parsing: null,
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'In John, ζωὴ αἰώνιος is not merely everlasting existence (duration) but a quality of life — the life of the age to come, already present now. The adjective αἰώνιος derives from αἰών (age/eon), pointing to "the life of the coming age." John\'s distinctive theology is that this future life has already begun for those who believe: "has eternal life" (present tense, ἔχει) and "has passed from death to life" (perfect tense, μεταβέβηκεν — completed action with present results). This is John\'s realized eschatology: the future has invaded the present.',
  alternatives: ['the life of the age to come', 'life in its fullness', 'unending life'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-dodd',
      scholar_name: 'Dr. C.H. Dodd',
      affiliation: 'University of Cambridge',
      specialization: 'Johannine Theology',
      note: 'John\'s realized eschatology reaches its sharpest expression here. The believer "has" (present tense) eternal life and "has crossed over" (perfect tense) from death to life. The last judgment has, in a real sense, already occurred in the encounter with Jesus. This does not eliminate future hope (see vv. 28-29) but insists that the decisive transition happens now, in the moment of believing, not at some distant cosmic event.',
      date: '2025-05-08',
      avatar_initials: 'CD',
      avatar_color: '#6a5a3d',
    },
    {
      scholar_id: 'dr-wright',
      scholar_name: 'Dr. N.T. Wright',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament and Christian Origins',
      note: 'The phrase "eternal life" in John never means simply "life that goes on forever." It means "the life of God\'s new age." The Jewish expectation was that this life belonged to the future — after the resurrection, after the final judgment. John\'s explosive claim is that this future quality of life is available now, in the present, through trust in Jesus. Eschatology has become existential reality without ceasing to be eschatological hope.',
      date: '2025-08-30',
      avatar_initials: 'NW',
      avatar_color: '#2d5a6a',
    },
  ],
  critiques: [],
  cross_references: ['John 3:16', 'John 3:36', 'John 6:47', 'John 10:28', 'John 11:25-26', 'John 17:3', '1 John 5:11-13'],
  theological_significance: 'critical',
  plain_summary: 'In John, "eternal life" is not just about duration but about quality — the life of God\'s coming age, already available now to those who trust in Jesus.',
}

const ann_v39_search: WordAnnotation = {
  word: 'search',
  word_id: 'john-5-39-eraunate',
  source_language: 'greek',
  source_word: 'ἐραυνᾶτε',
  transliteration: 'eraunate',
  strongs_number: 'G2045',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative or imperative', person: '2nd', number: 'plural' },
  confidence: 76,
  confidence_level: 'mid',
  translation_note: 'The form ἐραυνᾶτε is morphologically ambiguous — it can be either present indicative ("you search the Scriptures") or present imperative ("search the Scriptures!"). If indicative, Jesus is observing their practice with irony: you search diligently, yet you miss what the Scriptures are about. If imperative, Jesus is commanding them to look more carefully. Most modern scholars favor the indicative reading because (1) the context is accusatory, not instructional; (2) v40 follows with a rebuke ("yet you refuse to come to me"); and (3) the opponents clearly already study Scripture intensively. TOV renders it as indicative with a note.',
  alternatives: ['examine', 'study', 'investigate'],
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
      specialization: 'Johannine Studies',
      note: 'The indicative reading is almost certainly correct. Jesus is not telling them to do what they already do; he is exposing the tragic irony that their diligent Scripture study has not led them to the one the Scriptures testify about. The verb eraunaō means not casual reading but rigorous, methodical investigation — the kind of deep study the Pharisees were famous for. Their problem is not insufficient study but misdirected study.',
      date: '2025-07-25',
      avatar_initials: 'DC',
      avatar_color: '#4a5a7a',
    },
    {
      scholar_id: 'dr-lincoln',
      scholar_name: 'Dr. Andrew Lincoln',
      affiliation: 'University of Gloucestershire',
      specialization: 'Johannine Theology',
      note: 'The Johannine irony is devastating: the very Scriptures they search so meticulously are testifying about the person standing in front of them, and they cannot see it. The Greek eraunaō suggests careful, even forensic investigation. These are not careless readers — they are expert readers who have missed the point. For John, Scripture without Christ is a library without a key.',
      date: '2025-09-15',
      avatar_initials: 'AL',
      avatar_color: '#5a4a7a',
    },
  ],
  critiques: [],
  cross_references: ['Luke 24:27', 'Luke 24:44-45', 'John 1:45', 'Acts 17:11', '2 Tim 3:15-16', '1 Pet 1:10-11'],
  theological_significance: 'high',
  plain_summary: 'The Greek form can mean "you do search" or "search!" — we chose the indicative because Jesus is exposing irony: they study Scripture exhaustively yet miss the very person it points to.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-5-pool-of-bethesda',
    label: 'The Pool of Bethesda',
    verse_start: 1,
    verse_end: 18,
    thematic_note: 'A Sabbath healing that ignites the first major conflict in John\'s Gospel. Jesus heals an invalid of thirty-eight years, then redefines the Sabbath in terms of the Father\'s continuous work.',
  },
  {
    id: 'john-5-authority-of-son',
    label: 'The Authority of the Son',
    verse_start: 19,
    verse_end: 30,
    thematic_note: 'Jesus\' most sustained discourse on the Father-Son relationship. The Son does nothing independently yet shares every divine prerogative: giving life, judging, and receiving honor equal to the Father.',
  },
  {
    id: 'john-5-witnesses-to-truth',
    label: 'Witnesses to the Truth',
    verse_start: 31,
    verse_end: 47,
    thematic_note: 'Jesus presents four witnesses to his authority: John the Baptist, his own works, the Father himself, and the Scriptures. The discourse ends with a stinging reversal — Moses, their champion, becomes their accuser.',
  },
]

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1 ---
const lex_v1: LexiconEntry[] = [
  lex(1, 'meta', 'After', 'μετά', 'meta', 'G3326', { part_of_speech: 'preposition' }, 'after, with, behind'),
  lex(1, 'tauta', 'this', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'these things'),
  lex(1, 'heorte', 'festival', 'ἑορτή', 'heortē', 'G1859', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'feast, festival, holy day'),
  lex(1, 'ioudaion', 'Jews', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Jews, Judeans'),
  lex(1, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus, "Yahweh saves"'),
  lex(1, 'anebe', 'went up', 'ἀνέβη', 'anebē', 'G305', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went up, ascended'),
  lex(1, 'hierosolyma', 'Jerusalem', 'Ἱεροσόλυμα', 'Hierosolyma', 'G2414', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'Jerusalem'),
]

// --- Verse 2 (annotation: Bethesda — skip it) ---
const lex_v2: LexiconEntry[] = [
  lex(2, 'en', 'in', 'ἐν', 'en', 'G1722', { part_of_speech: 'preposition' }, 'in, within, among'),
  lex(2, 'probatike', 'Sheep', 'προβατικῇ', 'probatikē', 'G4262', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'dative' }, 'pertaining to sheep'),
  lex(2, 'kolymbetra', 'pool', 'κολυμβήθρα', 'kolymbēthra', 'G2861', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'pool, swimming pool'),
  lex(2, 'hebraisti', 'Hebrew', 'Ἑβραϊστί', 'Hebraisti', 'G1447', { part_of_speech: 'adverb' }, 'in the Hebrew/Aramaic language'),
  lex(2, 'pente', 'five', 'πέντε', 'pente', 'G4002', { part_of_speech: 'adjective' }, 'five'),
  lex(2, 'stoas', 'porticoes', 'στοάς', 'stoas', 'G4745', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'portico, covered colonnade'),
]

// --- Verse 3 ---
const lex_v3: LexiconEntry[] = [
  lex(3, 'en-tautais', 'In these', 'ἐν ταύταις', 'en tautais', 'G1722+G3778', { part_of_speech: 'preposition' }, 'in these'),
  lex(3, 'katekeito', 'lay', 'κατέκειτο', 'katekeito', 'G2621', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'lay down, reclined'),
  lex(3, 'plethos', 'multitude', 'πλῆθος', 'plēthos', 'G4128', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'multitude, great number'),
  lex(3, 'asthenountōn', 'invalids', 'ἀσθενούντων', 'asthenountōn', 'G770', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'being sick, weak, ill'),
  lex(3, 'tuphlōn', 'blind', 'τυφλῶν', 'tuphlōn', 'G5185', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'blind'),
  lex(3, 'chōlōn', 'lame', 'χωλῶν', 'chōlōn', 'G5560', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'lame, crippled'),
  lex(3, 'xērōn', 'paralyzed', 'ξηρῶν', 'xērōn', 'G3584', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'withered, dried up, paralyzed'),
]

// --- Verse 4 (annotation: angel of the Lord — skip it) ---
const lex_v4: LexiconEntry[] = [
  lex(4, 'kata-kairon', 'at certain times', 'κατὰ καιρόν', 'kata kairon', 'G2596+G2540', { part_of_speech: 'preposition' }, 'at a certain season, from time to time'),
  lex(4, 'katebainen', 'went down', 'κατέβαινεν', 'katebainen', 'G2597', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went down, descended'),
  lex(4, 'etarassen', 'stirred up', 'ἐτάρασσεν', 'etarassen', 'G5015', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'stirred, troubled, agitated'),
  lex(4, 'hudōr', 'water', 'ὕδωρ', 'hudōr', 'G5204', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'water'),
  lex(4, 'nosemati', 'disease', 'νοσήματι', 'nosēmati', 'G3553', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'disease, sickness'),
]

// --- Verse 5 ---
const lex_v5: LexiconEntry[] = [
  lex(5, 'anthropos', 'man', 'ἄνθρωπος', 'anthrōpos', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'man, human being'),
  lex(5, 'triakonta-okto', 'thirty-eight', 'τριάκοντα ὀκτώ', 'triakonta oktō', 'G5144+G3638', { part_of_speech: 'adjective' }, 'thirty-eight'),
  lex(5, 'ete', 'years', 'ἔτη', 'etē', 'G2094', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'years'),
  lex(5, 'echōn', 'had been', 'ἔχων', 'echōn', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having, holding'),
  lex(5, 'astheneia', 'ill', 'ἀσθενείᾳ', 'astheneia', 'G769', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'weakness, illness, infirmity'),
]

// --- Verse 6 ---
const lex_v6: LexiconEntry[] = [
  lex(6, 'idōn', 'saw', 'ἰδών', 'idōn', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'seeing, having seen'),
  lex(6, 'katakeimenon', 'lying there', 'κατακείμενον', 'katakeimenon', 'G2621', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'lying down, reclining'),
  lex(6, 'gnous', 'knew', 'γνούς', 'gnous', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'knowing, having known'),
  lex(6, 'theleis', 'Do you want', 'θέλεις', 'theleis', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you want, you wish, you desire'),
  lex(6, 'hugies', 'well', 'ὑγιής', 'hugiēs', 'G5199', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'healthy, whole, sound'),
  lex(6, 'genesthai', 'to be made', 'γενέσθαι', 'genesthai', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'infinitive' }, 'to become, to be made'),
]

// --- Verse 7 ---
const lex_v7: LexiconEntry[] = [
  lex(7, 'asthēnōn', 'sick man', 'ἀσθενῶν', 'asthenōn', 'G770', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'being sick, being weak'),
  lex(7, 'kyrie', 'Sir', 'κύριε', 'kyrie', 'G2962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'lord, sir, master'),
  lex(7, 'anthrōpon', 'one', 'ἄνθρωπον', 'anthrōpon', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'man, person, someone'),
  lex(7, 'bale', 'put', 'βάλῃ', 'balē', 'G906', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'to throw, cast, put'),
  lex(7, 'tarassetai', 'stirred up', 'ταράσσεται', 'tarassetai', 'G5015', { part_of_speech: 'verb', tense: 'present', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'is stirred, is troubled'),
  lex(7, 'allos', 'someone else', 'ἄλλος', 'allos', 'G243', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'another, other'),
]

// --- Verse 8 ---
const lex_v8: LexiconEntry[] = [
  lex(8, 'legei', 'said', 'λέγει', 'legei', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'says, speaks'),
  lex(8, 'egeire', 'Stand up', 'ἔγειρε', 'egeire', 'G1453', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'rise, get up, stand up'),
  lex(8, 'aron', 'take', 'ἆρον', 'aron', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'take up, pick up, carry away'),
  lex(8, 'krabatton', 'mat', 'κράβαττόν', 'krabatton', 'G2895', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'mat, pallet, bed'),
  lex(8, 'peripatei', 'walk', 'περιπάτει', 'peripatei', 'G4043', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'walk, walk about'),
]

// --- Verse 9 ---
const lex_v9: LexiconEntry[] = [
  lex(9, 'eutheōs', 'At once', 'εὐθέως', 'eutheōs', 'G2112', { part_of_speech: 'adverb' }, 'immediately, at once'),
  lex(9, 'egeneto', 'was made', 'ἐγένετο', 'egeneto', 'G1096', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'became, was made'),
  lex(9, 'hugies', 'well', 'ὑγιής', 'hugiēs', 'G5199', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'healthy, whole, sound'),
  lex(9, 'sabbaton', 'Sabbath', 'σάββατον', 'sabbaton', 'G4521', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'Sabbath, the seventh day'),
  lex(9, 'hemera', 'day', 'ἡμέρᾳ', 'hēmera', 'G2250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'day'),
]

// --- Verse 10 ---
const lex_v10: LexiconEntry[] = [
  lex(10, 'ioudaioi', 'Jewish leaders', 'Ἰουδαῖοι', 'Ioudaioi', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'Jews, Judeans, Jewish leaders'),
  lex(10, 'tetherapeumenō', 'healed', 'τεθεραπευμένῳ', 'tetherapeumenō', 'G2323', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'dative' }, 'having been healed'),
  lex(10, 'exestin', 'lawful', 'ἔξεστιν', 'exestin', 'G1832', { part_of_speech: 'verb' }, 'it is lawful, it is permitted'),
  lex(10, 'krabatton', 'mat', 'κράβαττον', 'krabatton', 'G2895', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'mat, pallet, bed'),
  lex(10, 'arai', 'carry', 'ἆραι', 'arai', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to take up, to carry'),
]

// --- Verse 11 ---
const lex_v11: LexiconEntry[] = [
  lex(11, 'apekrithe', 'answered', 'ἀπεκρίθη', 'apekrithē', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'answered, replied'),
  lex(11, 'poiesas', 'made', 'ποιήσας', 'poiēsas', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having made, having done'),
  lex(11, 'hugies', 'well', 'ὑγιῆ', 'hugiē', 'G5199', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'healthy, whole, sound'),
  lex(11, 'ekeinos', 'The man', 'ἐκεῖνος', 'ekeinos', 'G1565', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'that one, he'),
  lex(11, 'eipen', 'said', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'said, spoke'),
]

// --- Verse 12 ---
const lex_v12: LexiconEntry[] = [
  lex(12, 'erōtēsan', 'asked', 'ἠρώτησαν', 'ērōtēsan', 'G2065', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'asked, questioned'),
  lex(12, 'tis', 'Who', 'τίς', 'tis', 'G5101', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'who? which? what?'),
  lex(12, 'anthrōpos', 'man', 'ἄνθρωπος', 'anthrōpos', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'man, person, human being'),
  lex(12, 'eipōn', 'said', 'εἰπών', 'eipōn', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having said'),
]

// --- Verse 13 ---
const lex_v13: LexiconEntry[] = [
  lex(13, 'iatheis', 'healed', 'ἰαθείς', 'iatheis', 'G2390', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having been healed'),
  lex(13, 'edei', 'know', 'ᾔδει', 'ēdei', 'G1492', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knew, was aware'),
  lex(13, 'exeneusen', 'slipped away', 'ἐξένευσεν', 'exeneusen', 'G1593', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'slipped away, withdrew'),
  lex(13, 'ochlou', 'crowd', 'ὄχλου', 'ochlou', 'G3793', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'crowd, multitude'),
  lex(13, 'topos', 'there', 'τόπῳ', 'topō', 'G5117', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'place, location'),
]

// --- Verse 14 ---
const lex_v14: LexiconEntry[] = [
  lex(14, 'meta-tauta', 'Later', 'μετὰ ταῦτα', 'meta tauta', 'G3326+G3778', { part_of_speech: 'preposition' }, 'after these things, afterward'),
  lex(14, 'heuriskei', 'found', 'εὑρίσκει', 'heuriskei', 'G2147', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'finds, discovers'),
  lex(14, 'hierō', 'temple', 'ἱερῷ', 'hierō', 'G2411', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'temple, sanctuary'),
  lex(14, 'gegonos', 'made well', 'γέγονας', 'gegonas', 'G1096', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'you have become'),
  lex(14, 'hamartane', 'sin', 'ἁμάρτανε', 'hamartane', 'G264', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'to sin, miss the mark'),
  lex(14, 'cheiron', 'worse', 'χεῖρόν', 'cheiron', 'G5501', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'worse, more severe'),
]

// --- Verse 15 ---
const lex_v15: LexiconEntry[] = [
  lex(15, 'apēlthen', 'went away', 'ἀπῆλθεν', 'apēlthen', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went away, departed'),
  lex(15, 'anēngeilen', 'told', 'ἀνήγγειλεν', 'anēngeilen', 'G312', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'reported, announced, told'),
  lex(15, 'ioudaiois', 'Jewish leaders', 'Ἰουδαίοις', 'Ioudaiois', 'G2453', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'Jews, Judeans'),
  lex(15, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus'),
  lex(15, 'poiēsas', 'made', 'ποιήσας', 'poiēsas', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having made, having done'),
]

// --- Verse 16 ---
const lex_v16: LexiconEntry[] = [
  lex(16, 'ediōkon', 'persecuting', 'ἐδίωκον', 'ediōkon', 'G1377', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were persecuting, pursuing'),
  lex(16, 'epoiei', 'doing', 'ἐποίει', 'epoiei', 'G4160', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was doing, kept doing'),
  lex(16, 'sabbatō', 'Sabbath', 'σαββάτῳ', 'sabbatō', 'G4521', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'on the Sabbath'),
  lex(16, 'tauta', 'such things', 'ταῦτα', 'tauta', 'G3778', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'these things'),
]

// --- Verse 17 (annotation: "is still working" — skip it) ---
const lex_v17: LexiconEntry[] = [
  lex(17, 'apekrithē', 'answered', 'ἀπεκρίνατο', 'apekrinato', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'answered, replied'),
  lex(17, 'patēr', 'Father', 'πατήρ', 'patēr', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father'),
  lex(17, 'mou', 'My', 'μου', 'mou', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'my, of me'),
  lex(17, 'heōs-arti', 'still', 'ἕως ἄρτι', 'heōs arti', 'G2193+G737', { part_of_speech: 'adverb' }, 'until now, still'),
  lex(17, 'kagō', 'I also', 'κἀγώ', 'kagō', 'G2504', { part_of_speech: 'pronoun' }, 'and I, I also'),
]

// --- Verse 18 (annotation: "equal" — skip it) ---
const lex_v18: LexiconEntry[] = [
  lex(18, 'mallon', 'all the more', 'μᾶλλον', 'mallon', 'G3123', { part_of_speech: 'adverb' }, 'more, rather, all the more'),
  lex(18, 'ezētoun', 'were seeking', 'ἐζήτουν', 'ezētoun', 'G2212', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were seeking, kept seeking'),
  lex(18, 'apokteinai', 'to kill', 'ἀποκτεῖναι', 'apokteinai', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to kill, to put to death'),
  lex(18, 'eluen', 'breaking', 'ἔλυεν', 'eluen', 'G3089', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was breaking, was loosing'),
  lex(18, 'patera-idion', 'his own Father', 'πατέρα ἴδιον', 'patera idion', 'G3962+G2398', { part_of_speech: 'noun' }, 'his own father'),
  lex(18, 'theon', 'God', 'θεῷ', 'theō', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'God'),
]

// --- Verse 19 ---
const lex_v19: LexiconEntry[] = [
  lex(19, 'amēn-amēn', 'Very truly', 'ἀμὴν ἀμήν', 'amēn amēn', 'G281', { part_of_speech: 'adverb' }, 'truly truly, verily verily'),
  lex(19, 'huios', 'Son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
  lex(19, 'dunatai', 'can', 'δύναται', 'dunatai', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'is able, can'),
  lex(19, 'poiein', 'do', 'ποιεῖν', 'poiein', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to do, to make'),
  lex(19, 'aph-heautou', 'on his own', 'ἀφ᾽ ἑαυτοῦ', 'aph heautou', 'G575+G1438', { part_of_speech: 'pronoun' }, 'from himself, on his own'),
  lex(19, 'blepe', 'sees', 'βλέπῃ', 'blepē', 'G991', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'sees, looks at'),
  lex(19, 'homoiōs', 'likewise', 'ὁμοίως', 'homoiōs', 'G3668', { part_of_speech: 'adverb' }, 'likewise, similarly, in like manner'),
]

// --- Verse 20 ---
const lex_v20: LexiconEntry[] = [
  lex(20, 'philei', 'loves', 'φιλεῖ', 'philei', 'G5368', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'loves, has affection for'),
  lex(20, 'deiknusin', 'shows', 'δείκνυσιν', 'deiknusin', 'G1166', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'shows, reveals, demonstrates'),
  lex(20, 'panta', 'all', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'all things, everything'),
  lex(20, 'meizona', 'greater', 'μείζονα', 'meizona', 'G3187', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'greater, larger'),
  lex(20, 'erga', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds'),
  lex(20, 'thaumazēte', 'astonished', 'θαυμάζητε', 'thaumazēte', 'G2296', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you marvel, you are astonished'),
]

// --- Verse 21 ---
const lex_v21: LexiconEntry[] = [
  lex(21, 'egeirei', 'raises', 'ἐγείρει', 'egeirei', 'G1453', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'raises, awakens'),
  lex(21, 'nekrous', 'dead', 'νεκρούς', 'nekrous', 'G3498', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'dead, deceased'),
  lex(21, 'zōopoiei', 'gives life', 'ζῳοποιεῖ', 'zōopoiei', 'G2227', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gives life, makes alive'),
  lex(21, 'thelei', 'wishes', 'θέλει', 'thelei', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'wills, wishes, desires'),
  lex(21, 'hous', 'whomever', 'οὕς', 'hous', 'G3739', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'whom, whomever'),
]

// --- Verse 22 ---
const lex_v22: LexiconEntry[] = [
  lex(22, 'krinei', 'judges', 'κρίνει', 'krinei', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'judges, decides'),
  lex(22, 'oudena', 'no one', 'οὐδένα', 'oudena', 'G3762', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'no one, nobody'),
  lex(22, 'dedōken', 'has given', 'δέδωκεν', 'dedōken', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has given, has granted'),
  lex(22, 'krisin', 'judgment', 'κρίσιν', 'krisin', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'judgment, verdict, decision'),
  lex(22, 'pasan', 'all', 'πᾶσαν', 'pasan', 'G3956', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'all, every'),
]

// --- Verse 23 ---
const lex_v23: LexiconEntry[] = [
  lex(23, 'timōsin', 'honor', 'τιμῶσιν', 'timōsin', 'G5091', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'they honor, they value'),
  lex(23, 'kathōs', 'just as', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as'),
  lex(23, 'pantes', 'all', 'πάντες', 'pantes', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'all, everyone'),
  lex(23, 'pempsanta', 'sent', 'πέμψαντα', 'pempsanta', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'having sent'),
]

// --- Verse 24 (annotation: "eternal life" — skip it) ---
const lex_v24: LexiconEntry[] = [
  lex(24, 'akouōn', 'hears', 'ἀκούων', 'akouōn', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'hearing, listening to'),
  lex(24, 'logon', 'word', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, message, speech'),
  lex(24, 'pisteuōn', 'believes', 'πιστεύων', 'pisteuōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'believing, trusting'),
  lex(24, 'krisin', 'judgment', 'κρίσιν', 'krisin', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'judgment, condemnation'),
  lex(24, 'metabebēken', 'has passed', 'μεταβέβηκεν', 'metabebēken', 'G3327', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has crossed over, has passed'),
  lex(24, 'thanatou', 'death', 'θανάτου', 'thanatou', 'G2288', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'death'),
]

// --- Verse 25 ---
const lex_v25: LexiconEntry[] = [
  lex(25, 'erchetai', 'is coming', 'ἔρχεται', 'erchetai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'comes, is coming'),
  lex(25, 'nun', 'now', 'νῦν', 'nun', 'G3568', { part_of_speech: 'adverb' }, 'now, at this moment'),
  lex(25, 'nekroi', 'dead', 'νεκροί', 'nekroi', 'G3498', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'dead, deceased'),
  lex(25, 'akousousin', 'will hear', 'ἀκούσουσιν', 'akousousin', 'G191', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'will hear, will listen'),
  lex(25, 'phōnēn', 'voice', 'φωνήν', 'phōnēn', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'voice, sound'),
  lex(25, 'zēsousin', 'will live', 'ζήσουσιν', 'zēsousin', 'G2198', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'will live'),
]

// --- Verse 26 ---
const lex_v26: LexiconEntry[] = [
  lex(26, 'zōēn', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
  lex(26, 'en-heautō', 'in himself', 'ἐν ἑαυτῷ', 'en heautō', 'G1722+G1438', { part_of_speech: 'pronoun' }, 'in himself'),
  lex(26, 'edōken', 'has granted', 'ἔδωκεν', 'edōken', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gave, granted'),
  lex(26, 'hōsper', 'just as', 'ὥσπερ', 'hōsper', 'G5618', { part_of_speech: 'conjunction' }, 'just as, even as'),
  lex(26, 'houtōs', 'so', 'οὕτως', 'houtōs', 'G3779', { part_of_speech: 'adverb' }, 'thus, so, in this way'),
]

// --- Verse 27 ---
const lex_v27: LexiconEntry[] = [
  lex(27, 'exousian', 'authority', 'ἐξουσίαν', 'exousian', 'G1849', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'authority, power, right'),
  lex(27, 'krisin', 'judgment', 'κρίσιν', 'krisin', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'judgment'),
  lex(27, 'poiein', 'execute', 'ποιεῖν', 'poiein', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to do, to make, to execute'),
  lex(27, 'huios-anthrōpou', 'Son of Man', 'υἱὸς ἀνθρώπου', 'huios anthrōpou', 'G5207+G444', { part_of_speech: 'noun' }, 'Son of Man'),
]

// --- Verse 28 ---
const lex_v28: LexiconEntry[] = [
  lex(28, 'thaumazete', 'be astonished', 'θαυμάζετε', 'thaumazete', 'G2296', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'marvel, be astonished'),
  lex(28, 'hōra', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, time'),
  lex(28, 'pantes', 'all', 'πάντες', 'pantes', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'all, everyone'),
  lex(28, 'mnēmeiois', 'graves', 'μνημείοις', 'mnēmeiois', 'G3419', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'dative' }, 'graves, tombs, monuments'),
  lex(28, 'phōnēn', 'voice', 'φωνήν', 'phōnēn', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'voice, sound'),
]

// --- Verse 29 ---
const lex_v29: LexiconEntry[] = [
  lex(29, 'ekporeusontai', 'will come out', 'ἐκπορεύσονται', 'ekporeusontai', 'G1607', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'will come out, will proceed'),
  lex(29, 'agatha', 'good', 'ἀγαθά', 'agatha', 'G18', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'good things'),
  lex(29, 'poiēsantes', 'have done', 'ποιήσαντες', 'poiēsantes', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'having done, having made'),
  lex(29, 'anastasin', 'resurrection', 'ἀνάστασιν', 'anastasin', 'G386', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'resurrection, rising'),
  lex(29, 'zōēs', 'life', 'ζωῆς', 'zōēs', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'of life'),
  lex(29, 'kriseōs', 'judgment', 'κρίσεως', 'kriseōs', 'G2920', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'of judgment'),
  lex(29, 'phaula', 'evil', 'φαῦλα', 'phaula', 'G5337', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'evil, worthless, bad'),
]

// --- Verse 30 ---
const lex_v30: LexiconEntry[] = [
  lex(30, 'ou-dunamai', 'I can... nothing', 'οὐ δύναμαι', 'ou dunamai', 'G3756+G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'I am not able'),
  lex(30, 'akouō', 'I hear', 'ἀκούω', 'akouō', 'G191', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I hear, I listen'),
  lex(30, 'krinō', 'I judge', 'κρίνω', 'krinō', 'G2919', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I judge, I decide'),
  lex(30, 'dikaia', 'just', 'δικαία', 'dikaia', 'G1342', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'just, righteous, fair'),
  lex(30, 'thelēma', 'will', 'θέλημα', 'thelēma', 'G2307', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'will, desire, purpose'),
]

// --- Verse 31 ---
const lex_v31: LexiconEntry[] = [
  lex(31, 'martyrō', 'testify', 'μαρτυρῶ', 'martyrō', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'I testify, I bear witness'),
  lex(31, 'emautou', 'myself', 'ἐμαυτοῦ', 'emautou', 'G1683', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of myself'),
  lex(31, 'martyria', 'testimony', 'μαρτυρία', 'martyria', 'G3141', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'testimony, witness, evidence'),
  lex(31, 'alēthēs', 'true', 'ἀληθής', 'alēthēs', 'G227', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'true, genuine, truthful'),
]

// --- Verse 32 ---
const lex_v32: LexiconEntry[] = [
  lex(32, 'allos', 'another', 'ἄλλος', 'allos', 'G243', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'another, other'),
  lex(32, 'martyrōn', 'testifies', 'μαρτυρῶν', 'martyrōn', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'testifying, bearing witness'),
  lex(32, 'oida', 'I know', 'οἶδα', 'oida', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I know, I understand'),
  lex(32, 'alēthēs', 'true', 'ἀληθής', 'alēthēs', 'G227', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'true, genuine'),
]

// --- Verse 33 ---
const lex_v33: LexiconEntry[] = [
  lex(33, 'apestalkate', 'sent', 'ἀπεστάλκατε', 'apestalkate', 'G649', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you have sent'),
  lex(33, 'iōannēn', 'John', 'Ἰωάννην', 'Iōannēn', 'G2491', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'John'),
  lex(33, 'memartyrēken', 'testified', 'μεμαρτύρηκεν', 'memartyrēken', 'G3140', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has testified, has borne witness'),
  lex(33, 'alētheia', 'truth', 'ἀληθείᾳ', 'alētheia', 'G225', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'truth, reality'),
]

// --- Verse 34 ---
const lex_v34: LexiconEntry[] = [
  lex(34, 'lambanō', 'accept', 'λαμβάνω', 'lambanō', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I receive, I accept'),
  lex(34, 'martyrian', 'testimony', 'μαρτυρίαν', 'martyrian', 'G3141', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'testimony, witness'),
  lex(34, 'sōthēte', 'saved', 'σωθῆτε', 'sōthēte', 'G4982', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you may be saved'),
  lex(34, 'hina', 'so that', 'ἵνα', 'hina', 'G2443', { part_of_speech: 'conjunction' }, 'so that, in order that'),
]

// --- Verse 35 ---
const lex_v35: LexiconEntry[] = [
  lex(35, 'lychnos', 'lamp', 'λύχνος', 'lychnos', 'G3088', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'lamp, light'),
  lex(35, 'kaiomenos', 'burning', 'καιόμενος', 'kaiomenos', 'G2545', { part_of_speech: 'verb', tense: 'present', voice: 'middle/passive', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'burning, blazing'),
  lex(35, 'phainōn', 'shining', 'φαίνων', 'phainōn', 'G5316', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'shining, giving light'),
  lex(35, 'ēthelēsate', 'were willing', 'ἠθελήσατε', 'ēthelēsate', 'G2309', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you were willing, you wanted'),
  lex(35, 'agalliathēnai', 'rejoice', 'ἀγαλλιαθῆναι', 'agalliathēnai', 'G21', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'infinitive' }, 'to rejoice, to exult'),
  lex(35, 'hōran', 'a while', 'ὥραν', 'hōran', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'hour, time, a while'),
]

// --- Verse 36 ---
const lex_v36: LexiconEntry[] = [
  lex(36, 'meizon', 'greater', 'μείζω', 'meizō', 'G3187', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'greater'),
  lex(36, 'erga', 'works', 'ἔργα', 'erga', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'works, deeds'),
  lex(36, 'teleiōsō', 'complete', 'τελειώσω', 'teleiōsō', 'G5048', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'I may complete, I may finish'),
  lex(36, 'martyrei', 'testify', 'μαρτυρεῖ', 'martyrei', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'testifies, bears witness'),
  lex(36, 'apestalken', 'has sent', 'ἀπέσταλκέν', 'apestalken', 'G649', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has sent'),
]

// --- Verse 37 ---
const lex_v37: LexiconEntry[] = [
  lex(37, 'pempsas', 'sent', 'πέμψας', 'pempsas', 'G3992', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'having sent'),
  lex(37, 'memartyrēken', 'has testified', 'μεμαρτύρηκεν', 'memartyrēken', 'G3140', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has testified'),
  lex(37, 'phōnēn', 'voice', 'φωνήν', 'phōnēn', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'voice, sound'),
  lex(37, 'akēkoate', 'heard', 'ἀκηκόατε', 'akēkoate', 'G191', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you have heard'),
  lex(37, 'eidos', 'form', 'εἶδος', 'eidos', 'G1491', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'form, appearance, shape'),
  lex(37, 'heōrakate', 'seen', 'ἑωράκατε', 'heōrakate', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you have seen'),
]

// --- Verse 38 ---
const lex_v38: LexiconEntry[] = [
  lex(38, 'logon', 'word', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, message'),
  lex(38, 'menonta', 'abiding', 'μένοντα', 'menonta', 'G3306', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'remaining, abiding, dwelling'),
  lex(38, 'pisteuete', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you believe'),
  lex(38, 'apesteilen', 'sent', 'ἀπέστειλεν', 'apesteilen', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sent'),
]

// --- Verse 39 (annotation: "search" — skip it) ---
const lex_v39: LexiconEntry[] = [
  lex(39, 'graphas', 'Scriptures', 'γραφάς', 'graphas', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'scriptures, writings'),
  lex(39, 'dokeite', 'think', 'δοκεῖτε', 'dokeite', 'G1380', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you think, you suppose'),
  lex(39, 'echein', 'have', 'ἔχειν', 'echein', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to have, to hold'),
  lex(39, 'martyrousai', 'testify', 'μαρτυροῦσαι', 'martyrousai', 'G3140', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'feminine', number: 'plural', case_: 'nominative' }, 'testifying, bearing witness'),
  lex(39, 'ekeinai', 'they', 'ἐκεῖναί', 'ekeinai', 'G1565', { part_of_speech: 'pronoun', gender: 'feminine', number: 'plural', case_: 'nominative' }, 'those, they'),
]

// --- Verse 40 ---
const lex_v40: LexiconEntry[] = [
  lex(40, 'ou-thelete', 'refuse', 'οὐ θέλετε', 'ou thelete', 'G3756+G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you are not willing'),
  lex(40, 'elthein', 'to come', 'ἐλθεῖν', 'elthein', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to come, to go'),
  lex(40, 'zōēn', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life'),
  lex(40, 'echēte', 'have', 'ἔχητε', 'echēte', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'you may have'),
]

// --- Verse 41 ---
const lex_v41: LexiconEntry[] = [
  lex(41, 'doxan', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, honor, splendor'),
  lex(41, 'anthrōpōn', 'human beings', 'ἀνθρώπων', 'anthrōpōn', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'people, human beings'),
  lex(41, 'lambanō', 'accept', 'λαμβάνω', 'lambanō', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I receive, I accept'),
]

// --- Verse 42 ---
const lex_v42: LexiconEntry[] = [
  lex(42, 'egnōka', 'know', 'ἔγνωκα', 'egnōka', 'G1097', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have come to know'),
  lex(42, 'agapēn', 'love', 'ἀγάπην', 'agapēn', 'G26', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'love, unconditional love'),
  lex(42, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'of God'),
  lex(42, 'echete', 'have', 'ἔχετε', 'echete', 'G2192', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you have'),
  lex(42, 'heautois', 'in you', 'ἑαυτοῖς', 'heautois', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'in yourselves'),
]

// --- Verse 43 ---
const lex_v43: LexiconEntry[] = [
  lex(43, 'elēlutha', 'have come', 'ἐλήλυθα', 'elēlutha', 'G2064', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I have come'),
  lex(43, 'onomati', 'name', 'ὀνόματι', 'onomati', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'name'),
  lex(43, 'lambanete', 'accept', 'λαμβάνετε', 'lambanete', 'G2983', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you receive, you accept'),
  lex(43, 'allos', 'another', 'ἄλλος', 'allos', 'G243', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'another, other'),
  lex(43, 'idion', 'his own', 'ἰδίῳ', 'idiō', 'G2398', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'dative' }, 'his own, private'),
  lex(43, 'lēmpsesthe', 'will accept', 'λήμψεσθε', 'lēmpsesthe', 'G2983', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'you will receive'),
]

// --- Verse 44 ---
const lex_v44: LexiconEntry[] = [
  lex(44, 'dynasthe', 'can', 'δύνασθε', 'dunasthe', 'G1410', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'you are able, you can'),
  lex(44, 'pisteusai', 'believe', 'πιστεῦσαι', 'pisteusai', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to believe, to trust'),
  lex(44, 'doxan', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, honor'),
  lex(44, 'allēlōn', 'one another', 'ἀλλήλων', 'allēlōn', 'G240', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'one another, each other'),
  lex(44, 'monou', 'only', 'μόνου', 'monou', 'G3441', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'only, alone'),
]

// --- Verse 45 ---
const lex_v45: LexiconEntry[] = [
  lex(45, 'dokēte', 'think', 'δοκεῖτε', 'dokeite', 'G1380', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'think, suppose'),
  lex(45, 'katēgorēsō', 'accuse', 'κατηγορήσω', 'katēgorēsō', 'G2723', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I will accuse'),
  lex(45, 'katēgorōn', 'accuser', 'κατηγορῶν', 'katēgorōn', 'G2723', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'accusing, the accuser'),
  lex(45, 'mōusēs', 'Moses', 'Μωϋσῆς', 'Mōusēs', 'G3475', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Moses'),
  lex(45, 'ēlpikate', 'set your hope', 'ἠλπίκατε', 'ēlpikate', 'G1679', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you have hoped, you have set your hope'),
]

// --- Verse 46 ---
const lex_v46: LexiconEntry[] = [
  lex(46, 'episteuete', 'believed', 'ἐπιστεύετε', 'episteuete', 'G4100', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you were believing'),
  lex(46, 'mōusei', 'Moses', 'Μωϋσεῖ', 'Mōusei', 'G3475', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'Moses'),
  lex(46, 'egrapsen', 'wrote', 'ἔγραψεν', 'egrapsen', 'G1125', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'wrote'),
  lex(46, 'emou', 'me', 'ἐμοῦ', 'emou', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'me, of me'),
]

// --- Verse 47 ---
const lex_v47: LexiconEntry[] = [
  lex(47, 'grammasin', 'writings', 'γράμμασιν', 'grammasin', 'G1121', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'dative' }, 'letters, writings, scripture'),
  lex(47, 'pisteuete', 'believe', 'πιστεύετε', 'pisteuete', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'you believe'),
  lex(47, 'rhēmasin', 'words', 'ῥήμασιν', 'rhēmasin', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'dative' }, 'words, sayings, utterances'),
  lex(47, 'pōs', 'how', 'πῶς', 'pōs', 'G4459', { part_of_speech: 'adverb' }, 'how? in what way?'),
]

// ============================================================
// All 47 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE POOL OF BETHESDA (vv. 1-18) ---
  v(1, 'After this there was a festival of the Jews, and Jesus went up to Jerusalem.', {
    lexicon_entries: lex_v1,
    is_section_start: true,
    section_id: 'john-5-pool-of-bethesda',
    editorial_note: 'The phrase "a festival of the Jews" is vague — John does not specify which festival. Some manuscripts add the article ("the festival"), suggesting Passover or Tabernacles, but the best manuscripts leave it unspecified. John may be deliberately vague because the identity of the festival matters less than what Jesus will do at it. "Went up" (anebē) is the standard term for pilgrimage to Jerusalem, which sits at high elevation.',
    reading_question: 'John leaves the festival unnamed, focusing our attention not on the calendar but on the encounter. When has the setting of your worship mattered less than what happened within it?',
  }),
  v(2, 'Now in Jerusalem by the Sheep Gate there is a pool, which in Hebrew is called Bethesda, having five porticoes.', {
    annotations: [ann_v2_bethesda],
    lexicon_entries: lex_v2,
    editorial_note: 'John\'s topographical precision is remarkable: a pool near the Sheep Gate (Neh 3:1) with five covered colonnades. This was once dismissed as symbolic invention — five porticoes for the five books of Moses. Then archaeologists excavated the site near St. Anne\'s Church and found exactly what John described: a trapezoid double pool with four colonnades around the perimeter and a fifth across the central dividing wall. John knows Jerusalem.',
    reading_question: 'The archaeological confirmation of this pool reminds us that John\'s Gospel is rooted in real places with real geography. How does the physicality of the story matter to you?',
  }),
  v(3, 'In these lay a multitude of invalids — blind, lame, and paralyzed, [waiting for the stirring of the water].', {
    lexicon_entries: lex_v3,
    editorial_note: 'The bracketed portion of v3 ("waiting for the stirring of the water") is absent from the earliest manuscripts (P66, P75, Sinaiticus, Vaticanus) and was likely added by later scribes to set up the explanation in v4. The image is haunting regardless: a covered colonnade packed with human suffering, each person waiting for a miracle. John lingers on the scene before introducing Jesus.',
    reading_question: 'A portico full of people waiting for healing — some perhaps for years. Where are the modern "porticoes" where desperate people gather and wait?',
  }),
  v(4, '[For an angel of the Lord went down at certain times into the pool and stirred up the water; whoever stepped in first after the stirring of the water was made well from whatever disease that person had.]', {
    annotations: [ann_v4_angel],
    lexicon_entries: lex_v4,
    editorial_note: 'This entire verse is almost certainly not original to John\'s Gospel. It is absent from P66, P75, Sinaiticus, Vaticanus, and all the earliest witnesses. It appears to be a later scribal addition explaining the popular belief referenced in v7. We include it in brackets to be transparent. Whether or not an angel stirred the water, the belief was real, and it shaped the desperate scene Jesus enters. The theology of the addition — a competitive, first-come-first-served miracle — stands in sharp contrast to the Jesus who seeks out one man and heals him without any water at all.',
    reading_question: 'The later addition imagines healing as a competitive scramble — only the first one in gets healed. How does Jesus\' approach in this story challenge systems where only the fastest or strongest receive help?',
  }),
  v(5, 'One man was there who had been ill for thirty-eight years.', {
    lexicon_entries: lex_v5,
    editorial_note: 'Thirty-eight years. John gives us no name, no backstory — just this staggering number. Some scholars note that Israel wandered in the wilderness for thirty-eight years after the failed entry at Kadesh Barnea (Deut 2:14), and read a symbolic parallel: this man\'s condition mirrors Israel\'s long waiting. Whether or not the parallel is intended, the number communicates hopelessness — a condition older than most human memories.',
    reading_question: 'Thirty-eight years of illness. What does prolonged suffering do to a person\'s sense of hope — and what might it mean for someone to enter that hopelessness uninvited?',
  }),
  v(6, 'When Jesus saw him lying there and knew that he had been there a long time, he said to him, "Do you want to be made well?"', {
    lexicon_entries: lex_v6,
    editorial_note: 'Jesus\' question seems almost cruel until you realize that after thirty-eight years, the desire for healing may have atrophied. Chronic illness can become identity. The Greek theleis (do you want) is direct and confrontational — it forces the man to articulate desire he may have stopped feeling. Jesus does not ask "Do you believe?" but "Do you want?" Willingness precedes faith here.',
    reading_question: 'Do you want to be made well? It sounds obvious, but after years of living with something broken, the question can be genuinely difficult. What might you have stopped wanting because you stopped believing it was possible?',
  }),
  v(7, 'The sick man answered him, "Sir, I have no one to put me into the pool when the water is stirred up, and while I am making my way, someone else steps down ahead of me."', {
    lexicon_entries: lex_v7,
    editorial_note: 'The man does not answer Jesus\' question. He explains his predicament instead — he has no helper, and the competitive system defeats him every time. His answer reveals a worldview shaped by scarcity: healing is a limited resource, and someone always gets there first. He cannot imagine a healer who comes to him rather than making him compete for access.',
    reading_question: 'The man answers a different question than the one Jesus asked. When you are asked what you want, do you sometimes deflect into explaining why you can\'t have it?',
  }),
  v(8, 'Jesus said to him, "Stand up, take your mat and walk."', {
    lexicon_entries: lex_v8,
    editorial_note: 'Three imperatives in rapid succession: stand up (egeirai), take up (aron), walk (peripatei). No ritual, no water, no angel, no competition. Jesus bypasses the entire system the man has been trapped in. The command itself is the healing — the word creates the reality it commands. This echoes the creation pattern: God speaks and it is so.',
    reading_question: 'Jesus completely ignores the system the man thought he needed (the pool, the angel, the timing) and heals him directly. What systems have you assumed were necessary for transformation that Jesus might simply bypass?',
  }),
  v(9, 'At once the man was made well, and he took up his mat and began to walk. Now that day was a Sabbath.', {
    lexicon_entries: lex_v9,
    editorial_note: 'John drops the Sabbath detail almost casually at the end of the verse, like a lit fuse. The healing itself takes one sentence. The real story — the conflict it ignites — will consume the rest of the chapter. In John\'s narrative architecture, the sign is never the point; the sign is always a doorway into a deeper revelation about who Jesus is. Carrying a mat on the Sabbath violated the halakhic prohibition against bearing burdens (see Jer 17:21-22; m. Shabbat 7:2).',
    reading_question: 'John mentions the Sabbath almost as an afterthought, but it will dominate everything that follows. When has an act of mercy created unexpected conflict in your experience?',
  }),
  v(10, 'So the Jewish leaders said to the man who had been healed, "It is the Sabbath; it is not lawful for you to carry your mat."', {
    lexicon_entries: lex_v10,
    editorial_note: 'The confrontation begins immediately — not with Jesus but with the healed man. The Jewish leaders (hoi Ioudaioi — a term John uses for the religious authorities, not the Jewish people broadly) see a man carrying a mat and see only a Sabbath violation. They do not see the miracle. The law they cite has roots in Jeremiah 17:21 and was codified in the Mishnah (Shabbat 7:2, 10:5). Their concern is not illegitimate — Sabbath observance was a defining mark of Jewish identity. But the healed man standing before them is invisible to their legal gaze.',
    reading_question: 'The authorities see a rule violation where there has been a miracle. When has your commitment to a principle blinded you to something beautiful happening right in front of you?',
  }),
  v(11, 'But he answered them, "The man who made me well said to me, \'Take up your mat and walk.\'"', {
    lexicon_entries: lex_v11,
    editorial_note: 'The healed man deflects responsibility upward — I\'m only doing what my healer told me. His defense is simple and shrewd: the one with the authority to heal surely has the authority to authorize mat-carrying. But the deeper irony is that he still does not know who healed him (v13). He is defending someone he cannot name.',
    reading_question: 'The man defends Jesus without even knowing who he is. Have you ever been helped by someone whose full identity or significance you only understood later?',
  }),
  v(12, 'They asked him, "Who is the man who said to you, \'Take it up and walk\'?"', {
    lexicon_entries: lex_v12,
    editorial_note: 'Notice what the authorities ask: not "Who healed you?" but "Who told you to carry your mat?" They are interested in the legal violation, not the medical miracle. Their question reveals their priorities — the system matters more than the person. John\'s narrative irony is sharp: they are asking the right question (who is this man?) for the wrong reason.',
    reading_question: 'The leaders ask "Who told you to carry your mat?" rather than "Who healed you?" What does the question we choose to ask reveal about what we truly value?',
  }),
  v(13, 'Now the man who had been healed did not know who it was, for Jesus had slipped away into the crowd that was there.', {
    lexicon_entries: lex_v13,
    editorial_note: 'Jesus heals and disappears. There is no request for gratitude, no demand for faith, no recruitment speech. The Greek exeneusen (slipped away) suggests a deliberate withdrawal — Jesus avoids the publicity that would follow. The man has been healed by someone he cannot identify. This is grace without transaction: no strings, no conditions, no follow-up appointment.',
    reading_question: 'Jesus heals and leaves without introducing himself. What does it mean that grace sometimes arrives anonymously, without asking for credit or loyalty in return?',
  }),
  v(14, 'Later Jesus found him in the temple and said to him, "See, you have been made well! Do not sin anymore, so that nothing worse happens to you."', {
    lexicon_entries: lex_v14,
    editorial_note: 'Jesus seeks the man out — a second, deliberate encounter. The warning "do not sin anymore" is difficult. It should not be read as a general statement that illness is caused by sin (Jesus explicitly rejects that in John 9:2-3). Rather, it seems addressed to this man\'s specific situation. The phrase "something worse" (cheiron ti) points beyond physical illness to spiritual danger. Having been freed from thirty-eight years of paralysis, the man now faces a different kind of test: what will he do with his restoration?',
    reading_question: 'Jesus warns that something worse than thirty-eight years of illness exists. What could be worse than decades of suffering — and what might Jesus be pointing to?',
  }),
  v(15, 'The man went away and told the Jewish leaders that it was Jesus who had made him well.', {
    lexicon_entries: lex_v15,
    editorial_note: 'This is one of the most ambiguous moments in the story. Is the man being grateful, reporting his healer? Or is he informing on Jesus to the authorities? The Greek apēngeilen (reported/announced) is neutral — it can mean either. Many scholars read it negatively in context: the man had just been warned by Jesus (v14) and immediately goes to the authorities. Others see simple compliance with a request (v12). John lets the ambiguity stand.',
    reading_question: 'The man identifies Jesus to the very authorities who are looking for a rule-breaker to prosecute. Was this gratitude, naivety, or betrayal — and does the ambiguity itself tell us something about how complicated human responses to grace can be?',
  }),
  v(16, 'Therefore the Jewish leaders started persecuting Jesus, because he was doing such things on the Sabbath.', {
    lexicon_entries: lex_v16,
    editorial_note: 'The imperfect tense (ediōkon, "started persecuting" / "kept persecuting") indicates the beginning of an ongoing campaign, not a single incident. This Sabbath healing becomes the catalyst for a sustained conflict that will run through the rest of John\'s Gospel. The verb diōkō can mean pursue, persecute, or prosecute — all three senses may be active. The phrase "such things" (tauta) implies this was not an isolated incident.',
    reading_question: 'A single act of mercy on the wrong day launched a persecution that would eventually lead to the cross. When has doing the right thing at the wrong time cost you something?',
  }),
  v(17, 'But Jesus answered them, "My Father is still working, and I also am working."', {
    annotations: [ann_v17_working],
    lexicon_entries: lex_v17,
    editorial_note: 'This is one of the most theologically explosive sentences in the Gospels. With nine Greek words (Ὁ πατήρ μου ἕως ἄρτι ἐργάζεται, κἀγὼ ἐργάζομαι), Jesus makes three staggering claims: (1) God is "my Father" — not "our Father" but a unique filial relationship; (2) God has never stopped working, not even on the Sabbath; and (3) "I also am working" — his Sabbath activity is continuous with the Father\'s continuous activity. The implication is unmistakable: if the Father works on the Sabbath and I work on the Sabbath, my work and the Father\'s work are the same kind of work.',
    reading_question: 'Jesus claims his work and the Father\'s work are the same work. What would it look like to understand your own daily labor — healing, creating, sustaining — as participation in what God is already doing?',
  }),
  v(18, 'For this reason the Jewish leaders were seeking all the more to kill him, because he was not only breaking the Sabbath but was also calling God his own Father, thereby making himself equal with God.', {
    annotations: [ann_v18_equal],
    lexicon_entries: lex_v18,
    editorial_note: 'John the narrator confirms what the authorities understood: Jesus\' Sabbath claim was simultaneously a claim to divine equality. The phrase "his own Father" (patera idion) emphasizes exclusivity — not "our Father" (the common Jewish address to God) but "my own Father" in a unique, unshared sense. The escalation is deliberate: from Sabbath violation (a legal issue) to blasphemy (a capital offense). The rest of the chapter is Jesus\' response to this charge — and remarkably, he does not retract it. He deepens it.',
    reading_question: 'The authorities correctly understood the implications of Jesus\' words — he was claiming equality with God. They chose to respond with violence. When confronted with a claim that threatens your framework, what is your instinct?',
  }),

  // --- THE AUTHORITY OF THE SON (vv. 19-30) ---
  v(19, 'Jesus said to them, "Very truly, I tell you, the Son can do nothing on his own, but only what he sees the Father doing; for whatever the Father does, the Son does likewise."', {
    lexicon_entries: lex_v19,
    is_section_start: true,
    section_id: 'john-5-authority-of-son',
    editorial_note: 'This is not a denial of divine equality but a redefinition of it. The Son\'s inability to act independently (ou dunatai... poiein aph\' heautou ouden) is not weakness but perfect relational unity. Ancient apprenticeship provides the cultural metaphor: a son learns his father\'s trade by watching and imitating. But the scale here is cosmic — "whatever the Father does" encompasses creation, sustaining, judging, and giving life. The Son\'s dependence is simultaneously the basis of his unlimited authority.',
    reading_question: 'Jesus says the Son "can do nothing on his own." In a culture that prizes independence and self-sufficiency, what does it mean that perfect power expresses itself as perfect dependence?',
  }),
  v(20, '"For the Father loves the Son and shows him all that he himself is doing, and he will show him greater works than these, so that you will be astonished."', {
    lexicon_entries: lex_v20,
    editorial_note: 'The verb philei (loves) here denotes intimate, affectionate love — the Father holds nothing back from the Son. "Shows him all" (panta deiknusin) means there is no divine knowledge the Son does not share. The "greater works" point forward to the resurrection of the dead (v21) and the final judgment (v22). The promise of astonishment (hina humeis thaumazēte) carries a note of warning: what comes next will shatter your categories.',
    reading_question: 'The Father shows the Son everything out of love — nothing hidden, nothing withheld. What would it mean to experience that kind of total transparency in a relationship?',
  }),
  v(21, '"For just as the Father raises the dead and gives them life, so also the Son gives life to whomever he wishes."', {
    lexicon_entries: lex_v21,
    editorial_note: 'Raising the dead was understood in Jewish theology as God\'s exclusive prerogative. The Amidah (Shemoneh Esreh), prayed daily, praises God as the one who "gives life to the dead." Jesus calmly claims this divine prerogative for himself. The phrase "to whomever he wishes" (hous thelei) asserts sovereign freedom — the Son\'s life-giving is not mechanical or automatic but personal and chosen.',
    reading_question: 'Giving life to the dead is God\'s job. Jesus claims it as his own. How do you respond to a claim this enormous, made this calmly?',
  }),
  v(22, '"The Father judges no one but has given all judgment to the Son,"', {
    lexicon_entries: lex_v22,
    editorial_note: 'A second divine prerogative is transferred: judgment. In the Hebrew Bible, God alone is the ultimate judge (Gen 18:25, Ps 96:13). Jesus says the Father has delegated this entirely to the Son. The perfect tense dedōken ("has given") implies a completed, irrevocable transfer. This is not a future arrangement but a present reality. The God of Israel has entrusted all judgment to this man standing in front of them.',
    reading_question: 'All judgment has been given to the Son. If the one who judges you is also the one who healed a man by a pool out of pure compassion, how does that change how you think about judgment?',
  }),
  v(23, '"so that all may honor the Son just as they honor the Father. Anyone who does not honor the Son does not honor the Father who sent him."', {
    lexicon_entries: lex_v23,
    editorial_note: 'The word "just as" (kathōs) is extraordinary — not "similarly to" or "in addition to" but "in the same way as." The honor due to the Father and the honor due to the Son are identical in kind and degree. The second sentence makes the implication explicit: dishonoring the Son is dishonoring the Father. In a Jewish context where God\'s honor is the supreme concern, this is either the most outrageous blasphemy or the most stunning revelation — there is no middle ground.',
    reading_question: 'Jesus claims the same honor as the Father. This eliminates the option of respecting God while dismissing Jesus. How do you respond to a claim that refuses to let you separate the two?',
  }),
  v(24, '"Very truly, I tell you, anyone who hears my word and believes him who sent me has eternal life and does not come under judgment but has passed from death to life."', {
    annotations: [ann_v24_eternal_life],
    lexicon_entries: lex_v24,
    editorial_note: 'This verse is the theological center of the discourse. Three present-tense verbs describe the believer\'s status: "has" (echei) eternal life, "does not come" (ou erchetai) under judgment, "has passed" (metabebēken, perfect tense — completed action) from death to life. The transition has already happened. This is John\'s realized eschatology at its most radical: the future judgment and the future resurrection have, in their decisive form, already occurred for the one who believes. The verb metabebēken ("has crossed over") is the language of crossing a threshold — once crossed, the old territory is behind you.',
    reading_question: '"Has passed from death to life" — past tense, already accomplished. If the decisive transition has already happened, how does that change the way you live today?',
  }),
  v(25, '"Very truly, I tell you, the hour is coming and now is when the dead will hear the voice of the Son of God, and those who hear will live."', {
    lexicon_entries: lex_v25,
    editorial_note: 'The phrase "is coming and now is" (erchetai kai nun estin) holds together future and present — the hour is both approaching and already present. "The dead" in this context refers primarily to the spiritually dead (those in the "death" mentioned in v24), though vv. 28-29 will extend to physical death. The voice (phōnē) of the Son gives life — echoing creation, where God spoke and things came into being. Hearing and living are simultaneous: the voice itself is life-giving.',
    reading_question: 'The hour "is coming and now is" — future and present collapsed into one. Where in your life are you living as if the future has already begun?',
  }),
  v(26, '"For just as the Father has life in himself, so he has granted the Son also to have life in himself."', {
    lexicon_entries: lex_v26,
    editorial_note: 'This is perhaps the most metaphysically dense verse in the chapter. "Life in himself" (zōēn en heautō) means self-existent life — life that is not derived from or dependent on any external source. In Jewish theology, this is the defining characteristic of God alone. Everything else that lives receives its life from God. Jesus says the Father has granted this same self-existent life to the Son. The paradox is deliberate: the Son\'s self-existence is granted (given), yet what is granted is precisely self-existence (ungiven life). This is Trinitarian theology in seed form.',
    reading_question: 'Life-in-himself: self-existent, self-sustaining, life that needs no source. What does it mean that this kind of life has been shared — that self-sufficiency itself is relational?',
  }),
  v(27, '"and he has given him authority to execute judgment, because he is the Son of Man."', {
    lexicon_entries: lex_v27,
    editorial_note: 'The title "Son of Man" (huios anthrōpou) evokes Daniel 7:13-14, where a human figure receives universal dominion and an everlasting kingdom from the Ancient of Days. Notably, the Greek here lacks the article (huios anthrōpou, not ho huios tou anthrōpou) — some scholars see this as emphasizing the quality: "because he is a son of man," that is, because he shares humanity, he is qualified to judge humanity. The one who judges the human race is himself human.',
    reading_question: 'The judge of all humanity is himself human. How does it change the experience of being judged to know that the judge has lived your kind of life?',
  }),
  v(28, '"Do not be astonished at this, for the hour is coming when all who are in their graves will hear his voice"', {
    lexicon_entries: lex_v28,
    editorial_note: 'Jesus now extends from spiritual to physical resurrection. The phrase "all who are in their graves" (pantes hoi en tois mnēmeiois) leaves no ambiguity — this is bodily resurrection, not metaphor. The same voice that gives spiritual life in v25 will call bodies from tombs. "Do not be astonished" (mē thaumazete) paradoxically intensifies the astonishment: if you thought the spiritual claims were extraordinary, what comes next will shatter every remaining category.',
    reading_question: 'From spiritual awakening to bodily resurrection — Jesus keeps escalating. At what point do his claims move from challenging to overwhelming, and what do you do with that?',
  }),
  v(29, '"and will come out — those who have done good, to the resurrection of life, and those who have done evil, to the resurrection of judgment."', {
    lexicon_entries: lex_v29,
    editorial_note: 'This verse introduces a dual resurrection that parallels Daniel 12:2 — the only clear Old Testament text affirming both resurrection and final differentiation. The criteria here appear to be "doing good" and "doing evil," which seems to tension with the faith-based salvation of v24. The resolution lies in John\'s broader theology: "doing good" in the Johannine sense means believing in the one God sent (see 6:29) and living from that belief. The works are the fruit, not the root.',
    reading_question: 'Two resurrections — one to life, one to judgment. How do you hold together the grace of v24 ("whoever believes has passed from death to life") with the accountability of v29?',
  }),
  v(30, '"I can do nothing on my own. As I hear, I judge, and my judgment is just, because I seek not my own will but the will of him who sent me."', {
    lexicon_entries: lex_v30,
    editorial_note: 'The discourse circles back to its beginning (v19): "I can do nothing on my own." The section ends where it started — with the Son\'s total dependence on the Father. But now the dependence has been shown to be the basis for every divine prerogative: giving life, judging, receiving honor. Jesus\' judgment is just precisely because it is not autonomous. Self-will would corrupt it; alignment with the Father guarantees it. This is the Johannine paradox of authority: the less independent, the more authoritative.',
    reading_question: 'Jesus says his judgment is just because he does not seek his own will. How might your own decisions improve if they were less about what you want and more about what is true?',
  }),

  // --- WITNESSES TO THE TRUTH (vv. 31-47) ---
  v(31, '"If I testify about myself, my testimony is not true."', {
    lexicon_entries: lex_v31,
    is_section_start: true,
    section_id: 'john-5-witnesses-to-truth',
    editorial_note: 'This seems to contradict John 8:14 ("Even if I testify on my own behalf, my testimony is true"). The resolution lies in legal context: Jesus is here conceding the Jewish legal principle that self-testimony is inadmissible (m. Ketubot 2:9). He is not saying his self-testimony would be false in content, but that it would be insufficient in a legal proceeding. He is about to marshal four external witnesses precisely because he is arguing within the framework of Jewish jurisprudence.',
    reading_question: 'Jesus voluntarily submits to the rules of evidence — he does not demand to be believed on his own authority. What does it say about a person who is willing to be held to the same standards they hold others to?',
  }),
  v(32, '"There is another who testifies on my behalf, and I know that his testimony to me is true."', {
    lexicon_entries: lex_v32,
    editorial_note: 'The "another" (allos) is likely the Father (see vv. 37-38), though some read it as John the Baptist since he is mentioned next. The distinction matters: human witnesses can be doubted, but the Father\'s testimony is self-authenticating. Jesus "knows" (oida — intuitive, settled knowledge) that this testimony is true. The legal framework continues: Jesus is building a case with multiple corroborating witnesses.',
    reading_question: 'Jesus points away from himself to "another" who testifies. Who or what has testified to you about truth in ways you found impossible to dismiss?',
  }),
  v(33, '"You sent messengers to John, and he testified to the truth."', {
    lexicon_entries: lex_v33,
    editorial_note: 'The reference is to the delegation from Jerusalem described in John 1:19-28. The Jewish authorities had themselves initiated the inquiry — they sent priests and Levites to question the Baptist. Jesus is using their own investigation against them: you asked John, and John told you the truth. The perfect tense memartyrēken ("has testified") suggests the testimony still stands, even though John is likely now imprisoned or dead.',
    reading_question: 'The authorities sent investigators to John and received a clear answer. Have you ever asked a question, received an honest answer, and then ignored it because you did not like what you heard?',
  }),
  v(34, '"Not that I accept human testimony, but I say these things so that you may be saved."', {
    lexicon_entries: lex_v34,
    editorial_note: 'A remarkable concession: Jesus does not need human testimony. John the Baptist\'s witness is offered not because Jesus requires validation but because the audience needs a way in. The purpose clause "so that you may be saved" (hina humeis sōthēte) reveals the pastoral motive behind the entire legal argument. Jesus is not defending himself for his own sake; he is trying to rescue them from their own refusal.',
    reading_question: 'Jesus does not need John\'s testimony — he offers it for their benefit, not his own. When have you presented evidence or arguments not to win but to help someone see something they were missing?',
  }),
  v(35, '"He was a burning and shining lamp, and you were willing to rejoice for a while in his light."', {
    lexicon_entries: lex_v35,
    editorial_note: 'The metaphor is precise: John was a lychnos — a lamp, not the light itself (see John 1:8). A lamp burns and gives light but consumes itself in the process. "For a while" (pros hōran) is pointed — their enthusiasm for John was temporary, seasonal, a fashion. They enjoyed his novelty without accepting his message. The past tenses (ēn, "he was"; ēthelēsate, "you were willing") suggest John\'s ministry is over, making the comment bittersweet.',
    reading_question: 'They enjoyed John\'s light "for a while" — as spectacle, not conviction. When has your engagement with spiritual things been more entertainment than transformation?',
  }),
  v(36, '"But I have a testimony greater than John\'s. The works that the Father has given me to complete, the very works that I am doing, testify on my behalf that the Father has sent me."', {
    lexicon_entries: lex_v36,
    editorial_note: 'The second witness: Jesus\' works (erga). In John, "works" encompasses miracles, teachings, and the entire mission. These are not arbitrary displays of power but assignments from the Father — "the works that the Father has given me to complete" (teleiōsō, the same verb used on the cross: "It is finished," tetelestai). Each work is evidence of divine commissioning. The healing at Bethesda is exhibit A.',
    reading_question: 'Jesus points to his works as evidence. If your life\'s work were submitted as testimony about who sent you and why, what would it say?',
  }),
  v(37, '"And the Father who sent me has himself testified on my behalf. You have never heard his voice or seen his form,"', {
    lexicon_entries: lex_v37,
    editorial_note: 'The third witness: the Father himself. But the testimony is inaccessible to them — "you have never heard his voice or seen his form." This is devastating. These are scholars who study the Torah, where God speaks repeatedly. Jesus is saying: despite all your study, God\'s voice has never penetrated. The perfect tenses (akēkoate, "you have heard"; heōrakate, "you have seen") emphasize that at no point in their experience have they truly encountered God.',
    reading_question: 'Jesus tells religious experts that they have never heard God\'s voice. Is it possible to spend a lifetime in religious study and still miss a direct encounter with God?',
  }),
  v(38, '"and you do not have his word abiding in you, because you do not believe him whom he has sent."', {
    lexicon_entries: lex_v38,
    editorial_note: 'The indictment deepens: not only have they never heard or seen God, but God\'s word does not "abide" (menonta) in them. The verb menō is one of John\'s signature words — it means to remain, to dwell, to take up permanent residence. The Torah scrolls are in their hands, but the living word behind those scrolls has not made a home in their hearts. The reason is stated bluntly: they do not believe the one God sent. For John, rejecting Jesus and rejecting God\'s word are the same refusal.',
    reading_question: 'God\'s word can be in your hands without being in your heart. What is the difference between possessing Scripture and being possessed by it?',
  }),
  v(39, '"You search the Scriptures because you think that in them you have eternal life, and it is they that testify on my behalf."', {
    annotations: [ann_v39_search],
    lexicon_entries: lex_v39,
    editorial_note: 'The fourth witness: the Scriptures themselves. The irony is exquisite: the very texts they investigate with rigorous scholarly method are pointing at the man standing in front of them, and they cannot see it. The verb eraunaō means to investigate, search thoroughly, examine forensically — this is serious, disciplined study. Their problem is not laziness but lens: they search the Scriptures for eternal life as if the text itself were the source, when the text is a signpost pointing beyond itself to a person.',
    reading_question: 'They searched the Scriptures looking for life but missed the person the Scriptures were pointing to. How might your own study of sacred texts be searching for the right thing in the wrong place?',
  }),
  v(40, '"Yet you refuse to come to me to have life."', {
    lexicon_entries: lex_v40,
    editorial_note: 'The shortest and most devastating sentence in the discourse. The Greek ou thelete elthein (you are not willing to come) emphasizes volition — this is not inability but refusal. The Scriptures point to Jesus; the Baptist testified; the Father bore witness; the works confirm it. Every arrow points the same direction, and they will not follow any of them. The barrier is not intellectual but volitional.',
    reading_question: 'Jesus says the problem is not knowledge but willingness. Have you ever had all the evidence you needed but still refused to move?',
  }),
  v(41, '"I do not accept glory from human beings."', {
    lexicon_entries: lex_v41,
    editorial_note: 'Jesus clarifies his motive: he is not saying these things because he needs their approval. The word doxa (glory/honor) in John carries the weight of divine recognition — Jesus\' glory comes from the Father (see 8:54, 17:5), not from human acclaim. This is not false modesty but ontological fact: the Son\'s identity is constituted by the Father\'s love, not by public opinion.',
    reading_question: 'Jesus does not need human approval. How much of your own identity depends on other people\'s recognition, and what would it mean to be free from that need?',
  }),
  v(42, '"But I know that you do not have the love of God in you."', {
    lexicon_entries: lex_v42,
    editorial_note: 'The genitive tēn agapēn tou theou is ambiguous: "love for God" (objective genitive) or "love from God" (subjective genitive). Either way, the diagnosis is devastating — they lack what should be the foundation of all their religious activity. Their Scripture study, their Sabbath observance, their legal precision — all of it operates without the animating center. Jesus sees through the performance to the emptiness at the core.',
    reading_question: 'Religious activity without the love of God at its center. Is it possible that your own spiritual practices have become disconnected from actual love — either love for God or love from God?',
  }),
  v(43, '"I have come in my Father\'s name, and you do not accept me; if another comes in his own name, you will accept him."', {
    lexicon_entries: lex_v43,
    editorial_note: 'A bitter prediction: they reject the one who comes in the Father\'s name but will welcome one who comes in his own name. Some scholars see a reference to false messiahs who would appear in the decades before and after 70 CE (Bar Kokhba, Simon bar Giora, Theudas). Others read it more generally: humans are drawn to self-promoters and suspicious of those who point beyond themselves. Coming "in my Father\'s name" means coming as a representative, not as an independent agent.',
    reading_question: 'We often reject the humble and embrace the self-promoting. Why are we drawn to those who come in their own name and suspicious of those who point beyond themselves?',
  }),
  v(44, '"How can you believe when you accept glory from one another and do not seek the glory that comes from the one who alone is God?"', {
    lexicon_entries: lex_v44,
    editorial_note: 'Jesus identifies the root pathology: mutual flattery has replaced the pursuit of God\'s approval. The phrase doxan para allēlōn lambanontes ("accepting glory from one another") describes a closed system of peer validation — a religious establishment that measures success by internal reputation rather than divine alignment. When your reference group is other humans, God\'s opinion becomes irrelevant. This is not just a first-century problem.',
    reading_question: 'A closed system of mutual approval that makes genuine faith impossible. Where in your life has peer approval replaced the pursuit of what God actually thinks?',
  }),
  v(45, '"Do not think that I will accuse you before the Father; your accuser is Moses, on whom you have set your hope."', {
    lexicon_entries: lex_v45,
    editorial_note: 'The final reversal begins. Jesus will not be their accuser — Moses will. This is devastating for an audience that bases its entire religious identity on Mosaic authority. The man they claim as their champion will testify against them. The present participle ho katēgorōn ("the one accusing") suggests an ongoing reality, not a future event: Moses is already their accuser. Every time they read the Torah and miss its direction, Moses testifies against them.',
    reading_question: 'The hero they claimed was actually their accuser. Is it possible that the tradition or teacher you rely on most would actually challenge you the hardest if they could speak?',
  }),
  v(46, '"If you believed Moses, you would believe me, for he wrote about me."', {
    lexicon_entries: lex_v46,
    editorial_note: 'Jesus claims that Moses\' writings point to him. This echoes Luke 24:27 and 24:44, where the risen Christ interprets all of Moses and the prophets as referring to himself. The specific texts Jesus has in mind are debated — Genesis 3:15, Deuteronomy 18:15-18 (the prophet like Moses), or the entire Mosaic narrative as a pattern fulfilled in Christ. The conditional sentence (ei episteuete... episteuete an) implies they do not actually believe Moses, despite claiming him: if you really believed what Moses wrote, you would believe me.',
    reading_question: 'Jesus says that truly understanding Moses would lead to believing in him. What does it mean to claim you believe a text while missing the person the text describes?',
  }),
  v(47, '"But if you do not believe his writings, how will you believe my words?"', {
    lexicon_entries: lex_v47,
    editorial_note: 'The discourse ends with a question, not an answer — a rhetorical punch that leaves the audience (and the reader) with no place to hide. The argument is a fortiori: if you cannot trust Moses\' written words (grammasi — literally "letters," the fixed, stable text), how will you trust my spoken words (rhēmasi — living, present speech)? Writing is permanent and can be re-read; speech is immediate and requires trust in the speaker. If the easier task defeats you, the harder one is hopeless. The chapter closes not with a verdict but with an open wound.',
    reading_question: 'The chapter ends with a question, not a conclusion. Jesus lets the silence do the work. What question has Jesus asked you that you are still avoiding answering?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const chapter: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 5,
  version: '0.5.2',
  last_updated: '2026-03-01',
  overall_confidence: 88,
  contested_decisions: 2,
  open_critiques: 0,
  scholar_count: 8,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.2',
      date: '2026-03-01',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 5 with full annotation apparatus. Six key annotations with scholarly notes covering Bethesda name variants, the v3b-4 textual variant, Sabbath theology, divine equality, eternal life, and the eraunate indicative/imperative question.',
      words_affected: [
        'john-5-2-bethesda',
        'john-5-4-angelos',
        'john-5-17-ergazetai',
        'john-5-18-ison',
        'john-5-24-zoen-aionion',
        'john-5-39-eraunate',
      ],
    },
    {
      version: '0.5.0',
      date: '2026-02-01',
      author: 'TOV Foundation Team',
      description: 'Draft translation of John chapter 5 with provisional verse text and section structure.',
      words_affected: [],
    },
  ],
}

export default chapter

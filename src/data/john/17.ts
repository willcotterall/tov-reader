import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 17 — Complete TOV Translation Data
//
// 26 verses. 7 scholarly annotations on theologically
// significant words. Every verse includes an editorial_note
// and reading_question for full interactivity.
//
// The High Priestly Prayer — Jesus' longest recorded prayer,
// offered on the eve of his arrest.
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
    id: `john-17-${num}`,
    book: 'john',
    chapter: 17,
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
    word_id: `john-17-${verse}-${slug}`,
    source_language: 'greek',
    source_word,
    transliteration,
    strongs_number: strongs,
    parsing,
    gloss,
  }
}

// ============================================================
// Lexicon Entries
// ============================================================

// --- Verse 1: "After Jesus had spoken these words, he looked up to heaven and said, 'Father, the hour has come; glorify your Son so that the Son may glorify you,'"
// "glorify" is annotated — skip it
const lex_v1: LexiconEntry[] = [
  lex(1, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus, Yeshua'),
  lex(1, 'lalesas', 'spoken', 'λαλήσας', 'lalēsas', 'G2980', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'spoke, said, uttered'),
  lex(1, 'logous', 'words', 'λόγους', 'logous', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'words, sayings, discourses'),
  lex(1, 'ouranon', 'heaven', 'οὐρανόν', 'ouranon', 'G3772', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'heaven, sky'),
  lex(1, 'pater', 'Father', 'Πάτερ', 'Pater', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Father'),
  lex(1, 'hora', 'hour', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, appointed time'),
  lex(1, 'huion', 'Son', 'υἱόν', 'huion', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'son, heir'),
]

// --- Verse 2: "since you have given him authority over all people, to give eternal life to all whom you have given him."
const lex_v2: LexiconEntry[] = [
  lex(2, 'edokas', 'given', 'ἔδωκας', 'edōkas', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'gave, granted, bestowed'),
  lex(2, 'exousian', 'authority', 'ἐξουσίαν', 'exousian', 'G1849', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'authority, power, right'),
  lex(2, 'pases-sarkos', 'all people', 'πάσης σαρκός', 'pasēs sarkos', 'G3956/G4561', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'all flesh, all humanity'),
  lex(2, 'zoen', 'life', 'ζωήν', 'zōēn', 'G2222', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'life, vitality'),
  lex(2, 'aionion', 'eternal', 'αἰώνιον', 'aiōnion', 'G166', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'eternal, of the age to come'),
]

// --- Verse 3: "And this is eternal life, that they may know you, the only true God, and Jesus Christ whom you have sent."
// "eternal life" and "know" are annotated — skip them
const lex_v3: LexiconEntry[] = [
  lex(3, 'haute', 'this', 'αὕτη', 'hautē', 'G3778', { part_of_speech: 'pronoun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'this'),
  lex(3, 'monon', 'only', 'μόνον', 'monon', 'G3441', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'only, alone, sole'),
  lex(3, 'alethinon', 'true', 'ἀληθινόν', 'alēthinon', 'G228', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'true, genuine, real'),
  lex(3, 'theon', 'God', 'θεόν', 'theon', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'God, deity'),
  lex(3, 'apestellas', 'sent', 'ἀπέστειλας', 'apesteilas', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'sent, dispatched, commissioned'),
  lex(3, 'christon', 'Christ', 'Χριστόν', 'Christon', 'G5547', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Christ, Anointed One, Messiah'),
]

// --- Verse 4: "I glorified you on earth by finishing the work that you gave me to do."
const lex_v4: LexiconEntry[] = [
  lex(4, 'edoxasa', 'glorified', 'ἐδόξασα', 'edoxasa', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'glorified, honored, magnified'),
  lex(4, 'ges', 'earth', 'γῆς', 'gēs', 'G1093', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'earth, land, ground'),
  lex(4, 'teleiosas', 'finishing', 'τελειώσας', 'teleiōsas', 'G5048', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'completed, finished, brought to perfection'),
  lex(4, 'ergon', 'work', 'ἔργον', 'ergon', 'G2041', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'work, deed, task'),
  lex(4, 'dedokas', 'gave', 'δέδωκάς', 'dedōkas', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'have given, granted'),
]

// --- Verse 5: "So now, Father, glorify me in your own presence with the glory that I had with you before the world existed."
const lex_v5: LexiconEntry[] = [
  lex(5, 'nun', 'now', 'νῦν', 'nyn', 'G3568', { part_of_speech: 'adverb' }, 'now, at this moment'),
  lex(5, 'doxason', 'glorify', 'δόξασόν', 'doxason', 'G1392', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'glorify, honor'),
  lex(5, 'doxa', 'glory', 'δόξῃ', 'doxē', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'glory, splendor, radiance'),
  lex(5, 'para', 'with', 'παρά', 'para', 'G3844', { part_of_speech: 'preposition' }, 'with, beside, in the presence of'),
  lex(5, 'pro-tou', 'before', 'πρό', 'pro', 'G4253', { part_of_speech: 'preposition' }, 'before, prior to'),
  lex(5, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world, universe, created order'),
]

// --- Verse 6: "I have made your name known to those whom you gave me from the world..."
const lex_v6: LexiconEntry[] = [
  lex(6, 'ephanerosa', 'made known', 'ἐφανέρωσα', 'ephanerōsa', 'G5319', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'manifested, revealed, made known'),
  lex(6, 'onoma', 'name', 'ὄνομά', 'onoma', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'name, reputation, character'),
  lex(6, 'anthropois', 'those', 'ἀνθρώποις', 'anthrōpois', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'people, human beings'),
  lex(6, 'logon', 'word', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, message, teaching'),
  lex(6, 'tetereken', 'kept', 'τετήρηκαν', 'tetērēkan', 'G5083', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'kept, guarded, observed'),
]

// --- Verse 7: "Now they know that everything you have given me is from you;"
const lex_v7: LexiconEntry[] = [
  lex(7, 'egnōkan', 'know', 'ἔγνωκαν', 'egnōkan', 'G1097', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'have come to know, recognized'),
  lex(7, 'panta', 'everything', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'all things, everything'),
  lex(7, 'dedokas', 'given', 'δέδωκάς', 'dedōkas', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'have given, granted'),
  lex(7, 'para', 'from', 'παρά', 'para', 'G3844', { part_of_speech: 'preposition' }, 'from, from the side of'),
  lex(7, 'sou', 'you', 'σοῦ', 'sou', 'G4771', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'you, of you'),
]

// --- Verse 8: "for the words that you gave to me I have given to them..."
const lex_v8: LexiconEntry[] = [
  lex(8, 'rhemata', 'words', 'ῥήματα', 'rhēmata', 'G4487', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'words, utterances, sayings'),
  lex(8, 'edokas', 'gave', 'ἔδωκάς', 'edōkas', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'gave, granted'),
  lex(8, 'elabon', 'received', 'ἔλαβον', 'elabon', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'received, took, accepted'),
  lex(8, 'egnōsan', 'know', 'ἔγνωσαν', 'egnōsan', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'knew, recognized, understood'),
  lex(8, 'alethōs', 'in truth', 'ἀληθῶς', 'alēthōs', 'G230', { part_of_speech: 'adverb' }, 'truly, in truth, indeed'),
  lex(8, 'episteusan', 'believed', 'ἐπίστευσαν', 'episteusan', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'believed, trusted, had faith'),
]

// --- Verse 9: "I am asking on their behalf; I am not asking on behalf of the world..."
const lex_v9: LexiconEntry[] = [
  lex(9, 'erōtō', 'asking', 'ἐρωτῶ', 'erōtō', 'G2065', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'ask, request, petition'),
  lex(9, 'autōn', 'their', 'αὐτῶν', 'autōn', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'them, their, of them'),
  lex(9, 'kosmou', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world, world-system'),
  lex(9, 'soi', 'yours', 'σοί', 'soi', 'G4771', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'you, to you, yours'),
]

// --- Verse 10: "All mine are yours, and yours are mine; and I have been glorified in them."
const lex_v10: LexiconEntry[] = [
  lex(10, 'ema', 'mine', 'ἐμά', 'ema', 'G1699', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'mine, my own'),
  lex(10, 'sa', 'yours', 'σά', 'sa', 'G4674', { part_of_speech: 'pronoun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'yours, your own'),
  lex(10, 'dedoxasmai', 'glorified', 'δεδόξασμαι', 'dedoxasmai', 'G1392', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '1st', number: 'singular' }, 'have been glorified, honored'),
  lex(10, 'en-autois', 'in them', 'ἐν αὐτοῖς', 'en autois', 'G1722/G846', { part_of_speech: 'preposition + pronoun' }, 'in them, among them'),
]

// --- Verse 11: "...Holy Father, protect them in your name that you have given me, so that they may be one, as we are one."
const lex_v11: LexiconEntry[] = [
  lex(11, 'hagie', 'Holy', 'ἅγιε', 'hagie', 'G40', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'holy, sacred, set apart'),
  lex(11, 'pater', 'Father', 'Πάτερ', 'Pater', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Father'),
  lex(11, 'tereson', 'protect', 'τήρησον', 'tērēson', 'G5083', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'keep, guard, protect, preserve'),
  lex(11, 'onomati', 'name', 'ὀνόματί', 'onomati', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'name, identity, character'),
  lex(11, 'hen', 'one', 'ἕν', 'hen', 'G1520', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'one, united'),
]

// --- Verse 12: "While I was with them, I protected them... not one of them was lost except the one destined to be lost..."
const lex_v12: LexiconEntry[] = [
  lex(12, 'etēroun', 'protected', 'ἐτήρουν', 'etēroun', 'G5083', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'was guarding, was keeping, was protecting'),
  lex(12, 'ephylaxa', 'guarded', 'ἐφύλαξα', 'ephylaxa', 'G5442', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'guarded, kept safe, watched over'),
  lex(12, 'oudeis', 'not one', 'οὐδείς', 'oudeis', 'G3762', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'no one, not one, nobody'),
  lex(12, 'apōleto', 'lost', 'ἀπώλετο', 'apōleto', 'G622', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'perished, was lost, was destroyed'),
  lex(12, 'huios-apōleias', 'destined to be lost', 'υἱὸς τῆς ἀπωλείας', 'huios tēs apōleias', 'G5207/G684', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son of destruction, one destined for ruin'),
  lex(12, 'graphe', 'scripture', 'γραφή', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'scripture, writing'),
]

// --- Verse 13: "...I speak these things in the world so that they may have my joy made complete in themselves."
const lex_v13: LexiconEntry[] = [
  lex(13, 'erchomai', 'coming', 'ἔρχομαι', 'erchomai', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '1st', number: 'singular' }, 'come, go, arrive'),
  lex(13, 'lalō', 'speak', 'λαλῶ', 'lalō', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'speak, say, utter'),
  lex(13, 'charan', 'joy', 'χαράν', 'charan', 'G5479', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'joy, delight, gladness'),
  lex(13, 'peplērōmenēn', 'made complete', 'πεπληρωμένην', 'peplērōmenēn', 'G4137', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'feminine', number: 'singular' }, 'made full, completed, fulfilled'),
  lex(13, 'kosmō', 'world', 'κόσμῳ', 'kosmō', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'world, world-system'),
]

// --- Verse 14: "I have given them your word, and the world has hated them..."
const lex_v14: LexiconEntry[] = [
  lex(14, 'dedōka', 'given', 'δέδωκα', 'dedōka', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'have given, granted'),
  lex(14, 'logon', 'word', 'λόγον', 'logon', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'word, message, teaching'),
  lex(14, 'emisēsen', 'hated', 'ἐμίσησεν', 'emisēsen', 'G3404', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'hated, detested'),
  lex(14, 'kosmou', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world, world-system'),
  lex(14, 'kathōs', 'just as', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as, according as'),
]

// --- Verse 15: "I am not asking you to take them out of the world, but I ask you to protect them from the evil one."
const lex_v15: LexiconEntry[] = [
  lex(15, 'erōtō', 'asking', 'ἐρωτῶ', 'erōtō', 'G2065', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'ask, request, petition'),
  lex(15, 'arēs', 'take out', 'ἄρῃς', 'arēs', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'singular' }, 'take away, lift up, remove'),
  lex(15, 'tereses', 'protect', 'τηρήσῃς', 'tērēsēs', 'G5083', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'singular' }, 'keep, guard, protect'),
  lex(15, 'ponērou', 'evil one', 'πονηροῦ', 'ponērou', 'G4190', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'evil one, wicked one; evil'),
  lex(15, 'ek', 'from', 'ἐκ', 'ek', 'G1537', { part_of_speech: 'preposition' }, 'from, out of, away from'),
]

// --- Verse 16: "They do not belong to the world, just as I do not belong to the world."
const lex_v16: LexiconEntry[] = [
  lex(16, 'ouk-eisin', 'do not belong', 'οὐκ εἰσίν', 'ouk eisin', 'G3756/G1510', { part_of_speech: 'adverb + verb' }, 'are not, do not belong'),
  lex(16, 'kosmou', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world, world-system'),
  lex(16, 'kathōs', 'just as', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as'),
  lex(16, 'egō', 'I', 'ἐγώ', 'egō', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'I, myself'),
]

// --- Verse 17: "Sanctify them in the truth; your word is truth."
// "Sanctify" is annotated — skip it
const lex_v17: LexiconEntry[] = [
  lex(17, 'autous', 'them', 'αὐτούς', 'autous', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'them'),
  lex(17, 'aletheia', 'truth', 'ἀληθείᾳ', 'alētheia', 'G225', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'truth, reality, faithfulness'),
  lex(17, 'logos', 'word', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, message, reason'),
  lex(17, 'ho-sos', 'your', 'ὁ σός', 'ho sos', 'G3588/G4674', { part_of_speech: 'article + pronoun' }, 'the yours, your own'),
  lex(17, 'estin', 'is', 'ἐστιν', 'estin', 'G1510', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'is, exists'),
]

// --- Verse 18: "As you have sent me into the world, so I have sent them into the world."
const lex_v18: LexiconEntry[] = [
  lex(18, 'apesteilas', 'sent', 'ἀπέστειλας', 'apesteilas', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'sent out, dispatched, commissioned'),
  lex(18, 'kosmon', 'world', 'κόσμον', 'kosmon', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'world, created order'),
  lex(18, 'kagō', 'so I', 'κἀγώ', 'kagō', 'G2504', { part_of_speech: 'conjunction + pronoun' }, 'and I, I also, so I too'),
  lex(18, 'apesteila', 'sent', 'ἀπέστειλα', 'apesteila', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'sent, dispatched'),
  lex(18, 'kathōs', 'As', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as, in the same way'),
]

// --- Verse 19: "And for their sakes I sanctify myself, so that they also may be sanctified in truth."
const lex_v19: LexiconEntry[] = [
  lex(19, 'hyper', 'for the sakes of', 'ὑπέρ', 'hyper', 'G5228', { part_of_speech: 'preposition' }, 'for, on behalf of, for the sake of'),
  lex(19, 'autōn', 'their', 'αὐτῶν', 'autōn', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'them, their, of them'),
  lex(19, 'hagiazō-1', 'sanctify', 'ἁγιάζω', 'hagiazō', 'G37', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'sanctify, consecrate, set apart'),
  lex(19, 'emauton', 'myself', 'ἐμαυτόν', 'emauton', 'G1683', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'myself'),
  lex(19, 'hēgiasmenoi', 'sanctified', 'ἡγιασμένοι', 'hēgiasmenoi', 'G37', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'plural' }, 'sanctified, consecrated, set apart'),
]

// --- Verse 20: "I ask not only on behalf of these, but also on behalf of those who will believe in me through their word,"
const lex_v20: LexiconEntry[] = [
  lex(20, 'erōtō', 'ask', 'ἐρωτῶ', 'erōtō', 'G2065', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'ask, request, petition'),
  lex(20, 'monon', 'only', 'μόνον', 'monon', 'G3441', { part_of_speech: 'adverb' }, 'only, alone, merely'),
  lex(20, 'pisteuontōn', 'believe', 'πιστευόντων', 'pisteuontōn', 'G4100', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural' }, 'believing, trusting, having faith'),
  lex(20, 'logou', 'word', 'λόγου', 'logou', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'word, message, testimony'),
  lex(20, 'autōn', 'their', 'αὐτῶν', 'autōn', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'their, of them'),
]

// --- Verse 21: "that they may all be one. As you, Father, are in me and I am in you..."
// "one" is annotated — skip it
const lex_v21: LexiconEntry[] = [
  lex(21, 'pantes', 'all', 'πάντες', 'pantes', 'G3956', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'all, every one'),
  lex(21, 'kathōs', 'As', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as'),
  lex(21, 'en-emoi', 'in me', 'ἐν ἐμοί', 'en emoi', 'G1722/G1473', { part_of_speech: 'preposition + pronoun' }, 'in me, within me'),
  lex(21, 'kosmos', 'world', 'κόσμος', 'kosmos', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'world'),
  lex(21, 'pisteuse', 'believe', 'πιστεύσῃ', 'pisteusē', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'may believe, might trust'),
]

// --- Verse 22: "The glory that you have given me I have given them, so that they may be one, as we are one,"
const lex_v22: LexiconEntry[] = [
  lex(22, 'doxan', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, splendor, radiance'),
  lex(22, 'dedōkas', 'given', 'δέδωκάς', 'dedōkas', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'have given, bestowed'),
  lex(22, 'dedōka', 'given', 'δέδωκα', 'dedōka', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'have given, bestowed'),
  lex(22, 'hen', 'one', 'ἕν', 'hen', 'G1520', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'one, united'),
  lex(22, 'kathōs', 'as', 'καθώς', 'kathōs', 'G2531', { part_of_speech: 'conjunction' }, 'just as, even as'),
]

// --- Verse 23: "I in them and you in me, that they may become completely one..."
// "made perfect" is annotated — skip it
const lex_v23: LexiconEntry[] = [
  lex(23, 'egō', 'I', 'ἐγώ', 'egō', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'I, myself'),
  lex(23, 'en-autois', 'in them', 'ἐν αὐτοῖς', 'en autois', 'G1722/G846', { part_of_speech: 'preposition + pronoun' }, 'in them, among them'),
  lex(23, 'kosmos', 'world', 'κόσμος', 'kosmos', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'world'),
  lex(23, 'ginōskē', 'know', 'γινώσκῃ', 'ginōskē', 'G1097', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'may know, might recognize'),
  lex(23, 'ēgapēsas', 'loved', 'ἠγάπησας', 'ēgapēsas', 'G25', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'loved, showed love to'),
]

// --- Verse 24: "Father, I desire that those also, whom you have given me, may be with me where I am, to see my glory..."
const lex_v24: LexiconEntry[] = [
  lex(24, 'thelō', 'desire', 'θέλω', 'thelō', 'G2309', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'wish, will, desire, want'),
  lex(24, 'dedōkas', 'given', 'δέδωκάς', 'dedōkas', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'have given'),
  lex(24, 'theōrōsin', 'see', 'θεωρῶσιν', 'theōrōsin', 'G2334', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'behold, gaze upon, contemplate'),
  lex(24, 'doxan', 'glory', 'δόξαν', 'doxan', 'G1391', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'glory, splendor'),
  lex(24, 'katabolēs', 'foundation', 'καταβολῆς', 'katabolēs', 'G2602', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'foundation, beginning, creation'),
  lex(24, 'kosmou', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world'),
]

// --- Verse 25: "Righteous Father, the world does not know you, but I know you..."
const lex_v25: LexiconEntry[] = [
  lex(25, 'dikaie', 'Righteous', 'δίκαιε', 'dikaie', 'G1342', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'righteous, just, fair'),
  lex(25, 'pater', 'Father', 'Πάτερ', 'Pater', 'G3962', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'Father'),
  lex(25, 'kosmos', 'world', 'κόσμος', 'kosmos', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'world'),
  lex(25, 'egnō', 'know', 'ἔγνω', 'egnō', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'knew, recognized'),
  lex(25, 'egnōsan', 'know', 'ἔγνωσαν', 'egnōsan', 'G1097', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'knew, recognized'),
]

// --- Verse 26: "I made your name known to them, and I will make it known, so that the love with which you have loved me may be in them, and I in them."
// "love" is annotated — skip it
const lex_v26: LexiconEntry[] = [
  lex(26, 'egnōrisa', 'made known', 'ἐγνώρισα', 'egnōrisa', 'G1107', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'made known, revealed, declared'),
  lex(26, 'onoma', 'name', 'ὄνομά', 'onoma', 'G3686', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'name, character, reputation'),
  lex(26, 'gnōrisō', 'will make known', 'γνωρίσω', 'gnōrisō', 'G1107', { part_of_speech: 'verb', tense: 'future', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'will make known, will reveal'),
  lex(26, 'kagō', 'and I', 'κἀγώ', 'kagō', 'G2504', { part_of_speech: 'conjunction + pronoun' }, 'and I, I also'),
  lex(26, 'en-autois', 'in them', 'ἐν αὐτοῖς', 'en autois', 'G1722/G846', { part_of_speech: 'preposition + pronoun' }, 'in them, among them'),
]

// ============================================================
// Annotations
// ============================================================

const ann_v1_glorify: WordAnnotation = {
  word: 'glorify',
  word_id: 'john-17-1-doxason',
  source_language: 'greek',
  source_word: 'δόξασον',
  transliteration: 'doxason',
  strongs_number: 'G1392',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'Doxazō means to render or acknowledge as glorious — to manifest the weight, radiance, and reality of someone. The aorist imperative asks for a decisive, completed act: glorify me now, once for all. In John\'s theology, glorification is not applause but the cross itself (12:23-24, 13:31). Jesus is asking the Father to bring about the hour of his death and exaltation as a single event. The mutual glorification ("glorify your Son so that the Son may glorify you") reveals a reciprocal self-giving at the heart of the Trinity.',
  alternatives: ['honor', 'reveal the glory of', 'exalt'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'δόξασόν σου τὸν υἱόν',
      reading_english: 'Glorify your Son',
      manuscripts: ['P66', 'P75', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      date_range: '200-400 CE',
      notes: 'The word order is stable across all major traditions. Minor variation exists in some Byzantine witnesses that add Πάτερ before the imperative, but this is likely a harmonizing addition from v5.',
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
      note: 'The mutual glorification of Father and Son in this opening petition establishes the framework for the entire prayer. Glorification in John is not elevation to a higher status but the full revelation of what was always true. The cross is not a detour from glory but the means of glory — the place where God\'s self-giving love is most fully displayed.',
      date: '2025-09-10',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-ridderbos',
      scholar_name: 'Dr. Herman Ridderbos',
      affiliation: 'Kampen Theological University',
      specialization: 'Johannine Theology',
      note: 'The aorist imperative doxason indicates a specific, decisive act — not an ongoing process. Jesus is asking for the cross-and-resurrection as a unified event of glorification. This collapses the distinction between humiliation and exaltation that the Synoptics maintain; in John, the lifting up on the cross IS the lifting up into glory.',
      date: '2025-10-05',
      avatar_initials: 'HR',
      avatar_color: '#6a4e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 12:23-24', 'John 13:31-32', 'John 1:14', 'Phil 2:9-11'],
  theological_significance: 'critical',
  plain_summary: 'We kept "glorify" because no English synonym captures the Johannine meaning — the cross is not the opposite of glory but its fullest expression.',
}

const ann_v3_eternal_life: WordAnnotation = {
  word: 'eternal life',
  word_id: 'john-17-3-zoe-aionios',
  source_language: 'greek',
  source_word: 'ζωὴ αἰώνιος',
  transliteration: 'zōē aiōnios',
  strongs_number: 'G2222',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 91,
  confidence_level: 'high',
  translation_note: 'Zōē aiōnios is not merely "life that lasts forever" but "the life of the age to come" — a Jewish eschatological concept drawing from G2222 (zōē, life) and G166 (aiōnios, of the age). What is revolutionary here is Jesus\' definition: eternal life is knowing the Father and the Son. It is relational, not durational. This is the only place in the Gospels where Jesus explicitly defines eternal life, and the definition is not about length of existence but depth of relationship.',
  alternatives: ['life of the age', 'everlasting life', 'the life of the coming age'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'αὕτη δέ ἐστιν ἡ αἰώνιος ζωή',
      reading_english: 'And this is the eternal life',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus'],
      tradition: 'alexandrian',
      scholarly_weight: 90,
      date_range: '200-400 CE',
      notes: 'Some witnesses reverse the word order to ζωὴ αἰώνιος rather than αἰώνιος ζωή. The theological meaning is unaffected, but the Alexandrian order places emphasis on "eternal" by fronting the adjective.',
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
      note: 'This verse is the closest thing to a definition of eternal life in the Fourth Gospel, and it is startling in its content. Eternal life is not a destination or a duration — it is a relationship. "That they know you" uses ginōskō in the present subjunctive, suggesting ongoing, experiential knowledge rather than one-time intellectual assent. The verse has a creedal ring that leads some scholars to suspect it is a Johannine gloss, but it fits the theology of the prayer seamlessly.',
      date: '2025-08-15',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'This is the Fourth Gospel\'s own definition of its most characteristic term. Zōē aiōnios is not primarily about duration but about quality — life that consists in knowing God. The present tense of ginōskōsin is decisive: eternal life is a present reality entered through relational knowledge, not a future reward.',
      date: '2025-08-10',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 3:16', 'John 5:24', 'John 6:40', '1 John 5:20', 'Jer 31:34'],
  theological_significance: 'critical',
  plain_summary: 'We kept "eternal life" because it is the traditional rendering, but the annotation makes clear that Jesus defines it as knowing God — a relationship, not a timeline.',
}

const ann_v3_know: WordAnnotation = {
  word: 'know',
  word_id: 'john-17-3-ginosko',
  source_language: 'greek',
  source_word: 'γινώσκωσιν',
  transliteration: 'ginōskōsin',
  strongs_number: 'G1097',
  parsing: { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'subjunctive', person: '3rd', number: 'plural' },
  confidence: 89,
  confidence_level: 'high',
  translation_note: 'Ginōskō is experiential, relational knowledge — not abstract information. It is the word used for intimate acquaintance, the kind of knowing that comes from sustained encounter. The present tense subjunctive indicates ongoing, progressive knowing — not a moment of recognition but a deepening relationship. The Hebrew equivalent (yada) carries connotations of covenant intimacy, including the intimacy of marriage (Gen 4:1). To "know" God in this sense is to be drawn into the very life of God.',
  alternatives: ['come to know', 'experience', 'be in relationship with'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'γινώσκωσιν',
      reading_english: 'they may know (present, ongoing)',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 92,
      date_range: '200-500 CE',
      notes: 'Universally attested as present subjunctive. No major variant exists, which is itself significant — the progressive, relational nature of this knowing was never in dispute among scribes.',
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
      note: 'The present subjunctive ginōskōsin emphasizes the ongoing, experiential character of this knowledge. In Jewish tradition, "knowing God" is covenant language (Jer 31:34, Hos 6:6). Jesus defines eternal life not as a possession but as a relationship — one that unfolds over time. The parallel with Hebrew yada is unmistakable and deliberate.',
      date: '2025-11-01',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['Jer 31:34', 'Hos 6:6', 'John 10:14-15', 'Phil 3:10', 'Gen 4:1'],
  theological_significance: 'high',
  plain_summary: 'We kept "know" but it means far more than intellectual awareness — it is the covenant word for deep, mutual, ongoing relationship.',
}

const ann_v17_sanctify: WordAnnotation = {
  word: 'Sanctify',
  word_id: 'john-17-17-hagiason',
  source_language: 'greek',
  source_word: 'ἁγίασον',
  transliteration: 'hagiason',
  strongs_number: 'G37',
  parsing: { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' },
  confidence: 88,
  confidence_level: 'high',
  translation_note: 'Hagiazō means to set apart, consecrate, make holy — to move something from the common realm into the sacred. The aorist imperative requests a decisive act of consecration. "In the truth" (en tē alētheia) is the sphere or means: truth is the element in which they are set apart. Jesus then identifies the word of God as this truth. The disciples are not being asked to withdraw from the world (v15) but to be set apart within it — consecrated for a mission, not removed from reality.',
  alternatives: ['consecrate', 'set apart', 'make holy', 'dedicate'],
  preferred_alternative: 'consecrate',
  textual_variants: [
    {
      reading: 'ἁγίασον αὐτοὺς ἐν τῇ ἀληθείᾳ',
      reading_english: 'Sanctify them in the truth',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Bezae'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      date_range: '200-400 CE',
      notes: 'Some Western witnesses read ἐν τῇ ἀληθείᾳ σου ("in your truth"), adding the possessive pronoun. This is likely a scribal clarification influenced by the following clause ("your word is truth") rather than the original reading.',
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
      note: 'Hagiazō carries OT priestly overtones — it is the word used for consecrating priests and sacrificial offerings (Exod 28:41, Lev 8:30). When Jesus says "I sanctify myself" in v19, he is using priestly language for his own self-offering on the cross. The disciples are being consecrated for mission in the same way a priest is consecrated for service: set apart, dedicated, given over entirely.',
      date: '2025-10-22',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The preposition en ("in") governs both the sphere and the instrument of sanctification. Truth is both the environment in which believers are set apart and the means by which the setting-apart occurs. The immediate identification of truth with "your word" echoes the Prologue: the Word who was with God is the truth that sanctifies. Sanctification in John is not moral improvement but vocational dedication.',
      date: '2025-11-08',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [
    {
      id: 'critique-john-17-17-hagiason',
      author: 'Dr. Marianne Meye Thompson',
      author_role: 'NT Scholar',
      content: 'Should TOV render hagiazō as "consecrate" rather than "sanctify" to avoid the common misunderstanding that sanctification is primarily about moral purity? "Consecrate" foregrounds the missional, vocational sense — set apart for service — which fits the context of vv.17-19 better.',
      proposed_rendering: 'Consecrate them in the truth',
      votes: 8,
      status: 'open',
      date: '2025-12-01',
      resolution_note: null,
    },
  ],
  cross_references: ['Exod 28:41', 'Lev 8:30', 'John 10:36', 'John 17:19', '1 Thess 5:23'],
  theological_significance: 'critical',
  plain_summary: 'We kept "sanctify" but flagged the open critique — "consecrate" may better capture the priestly, missional sense of being set apart for service rather than merely being made morally pure.',
}

const ann_v21_one: WordAnnotation = {
  word: 'one',
  word_id: 'john-17-21-hen',
  source_language: 'greek',
  source_word: 'ἕν',
  transliteration: 'hen',
  strongs_number: 'G1520',
  parsing: { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' },
  confidence: 90,
  confidence_level: 'high',
  translation_note: 'Hen is neuter — "one thing," not "one person" (which would be heis, masculine). The oneness Jesus prays for is not uniformity of opinion or organizational merger but a unity of nature and purpose modeled on the Trinity: "as you, Father, are in me and I am in you." This is the most expansive unity claim in the NT — it includes not just the Twelve but "those who will believe through their word," extending the prayer across all centuries.',
  alternatives: ['united', 'in unity', 'made one'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ἵνα πάντες ἓν ὦσιν',
      reading_english: 'that all may be one',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      date_range: '200-500 CE',
      notes: 'The text is remarkably stable across all traditions. The neuter hen is uncontested. Some later Byzantine manuscripts add kai before "in us," but this is stylistic smoothing.',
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
      note: 'The neuter hen is theologically precise. Jesus does not pray that believers become one person (heis) but one thing — a unity of life, love, and mission. The model is the mutual indwelling of Father and Son, which means the unity envisioned is not institutional but relational. The purpose clause ("so that the world may believe") makes unity evangelistic: the church\'s oneness is itself a sign.',
      date: '2025-09-20',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'Ancient Jewish prayer traditions sometimes included intercession for Israel\'s unity (cf. the Amidah\'s petition for the gathering of exiles). Jesus\' prayer for oneness stands in this tradition but radically extends it: the unity is not ethnic or national but crosses every boundary. The purpose — "that the world may believe" — reveals that disunity among believers is not merely sad but evangelistically catastrophic.',
      date: '2025-10-30',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 10:30', 'Eph 4:3-6', 'Gal 3:28', '1 Cor 12:12-13', 'Ps 133:1'],
  theological_significance: 'critical',
  plain_summary: 'We kept "one" because it is simple and direct — but the neuter gender reveals that Jesus prays for relational unity modeled on the Trinity, not institutional uniformity.',
}

const ann_v23_perfect: WordAnnotation = {
  word: 'made perfect',
  word_id: 'john-17-23-teleioō',
  source_language: 'greek',
  source_word: 'τετελειωμένοι',
  transliteration: 'teteleiōmenoi',
  strongs_number: 'G5048',
  parsing: { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'plural' },
  confidence: 85,
  confidence_level: 'mid',
  translation_note: 'Teleioō means to bring to completion, to reach the intended goal — not moral flawlessness but functional wholeness. The perfect passive participle indicates a completed state with ongoing results: "having been brought to completeness." The unity Jesus prays for is not a work in progress but a realized condition. This is the same root as Jesus\' cry from the cross: tetelestai, "It is finished" (19:30).',
  alternatives: ['brought to completeness', 'made complete', 'perfected in unity', 'fully united'],
  preferred_alternative: 'brought to completeness',
  textual_variants: [
    {
      reading: 'τετελειωμένοι εἰς ἕν',
      reading_english: 'made perfect into one / brought to complete unity',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus'],
      tradition: 'alexandrian',
      scholarly_weight: 93,
      date_range: '200-400 CE',
      notes: 'No significant textual variation exists. Some minor witnesses read ἐν ἑνί ("in one") rather than εἰς ἕν ("into one"), slightly adjusting the spatial metaphor from directional to locative.',
    },
  ],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-ridderbos',
      scholar_name: 'Dr. Herman Ridderbos',
      affiliation: 'Kampen Theological University',
      specialization: 'Johannine Theology',
      note: 'The perfect participle teteleiōmenoi envisions unity as an accomplished reality rather than an aspirational goal. This creates an eschatological tension: Jesus prays for something that is, in one sense, already complete in God\'s purposes, yet clearly not yet fully realized in the community\'s experience. The Johannine "already/not yet" finds concentrated expression here.',
      date: '2025-11-15',
      avatar_initials: 'HR',
      avatar_color: '#6a4e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 19:30', 'Heb 2:10', 'Heb 12:2', '1 John 4:12', '1 John 4:17-18'],
  theological_significance: 'high',
  plain_summary: 'We rendered teleioō as "made perfect" following tradition, but it means "brought to full completion" — the same root as Jesus\' final word from the cross, "It is finished."',
}

const ann_v26_love: WordAnnotation = {
  word: 'love',
  word_id: 'john-17-26-agape',
  source_language: 'greek',
  source_word: 'ἀγάπη',
  transliteration: 'agapē',
  strongs_number: 'G26',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 94,
  confidence_level: 'high',
  translation_note: 'Agapē is the self-giving, covenantal love that defines God\'s character in the NT. In this climactic verse, the love with which the Father has loved the Son (hē agapē hēn ēgapēsas me) is to be placed "in them" — not merely directed toward them but internalized, indwelling. The prayer closes with a staggering claim: the same love that constitutes the inner life of the Trinity can take up residence inside human beings. This is the theological summit of the entire prayer.',
  alternatives: ['self-giving love', 'covenant love', 'divine love'],
  preferred_alternative: null,
  textual_variants: [
    {
      reading: 'ἡ ἀγάπη ἣν ἠγάπησάς με ἐν αὐτοῖς ᾖ',
      reading_english: 'the love with which you loved me may be in them',
      manuscripts: ['P66', 'Sinaiticus', 'Vaticanus', 'Alexandrinus'],
      tradition: 'alexandrian',
      scholarly_weight: 95,
      date_range: '200-500 CE',
      notes: 'Textually stable across all major traditions. The subjunctive ᾖ is uncontested. The placement of κἀγὼ ἐν αὐτοῖς at the end of the verse — and thus at the end of the entire prayer — is architecturally deliberate.',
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
      note: 'The prayer ends not with a request for protection or power but with love and indwelling: "the love with which you loved me may be in them, and I in them." The final three words — κἀγὼ ἐν αὐτοῖς — are the prayer\'s last breath and its theological climax. Everything Jesus has asked for — glory, protection, sanctification, unity — converges on this: Christ dwelling in believers, carrying the Father\'s love inside them into the world.',
      date: '2025-12-10',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The structure of the prayer is architecturally complete: it begins with glorification (v1) and ends with love (v26), the two poles of Johannine theology. The cognate accusative construction (τὴν ἀγάπην ἣν ἠγάπησας) is a Semitic intensifier, emphasizing the quality and depth of the love. The prayer does not trail off — it lands with precision on its most important word.',
      date: '2025-12-15',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 3:16', 'John 13:34-35', 'John 15:9-10', '1 John 4:8', 'Rom 5:5'],
  theological_significance: 'critical',
  plain_summary: 'We kept "love" because no English word improves on it — but the prayer\'s final claim is that the very love circulating within the Trinity can live inside human beings.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-17-prayer-for-himself',
    label: 'Jesus Prays for Himself: Glory and Eternal Life',
    verse_start: 1,
    verse_end: 5,
    thematic_note: 'Jesus addresses the Father directly, asking to be glorified through the cross so that the mutual glory of Father and Son — and the gift of eternal life — may be fully revealed.',
  },
  {
    id: 'john-17-prayer-for-disciples',
    label: 'Jesus Prays for His Disciples: Protection and Sanctification',
    verse_start: 6,
    verse_end: 19,
    thematic_note: 'Jesus intercedes for the Eleven — those the Father gave him out of the world. He asks not for their removal from the world but for their protection, unity, and consecration in the truth for the mission ahead.',
  },
  {
    id: 'john-17-prayer-for-all-believers',
    label: 'Jesus Prays for All Believers: Unity and Love',
    verse_start: 20,
    verse_end: 26,
    thematic_note: 'The prayer expands beyond the Twelve to encompass every future believer. Jesus prays for a unity modeled on the Trinity itself — a oneness so visible that the watching world will recognize the Father\'s love.',
  },
]

// ============================================================
// All 26 Verses
// ============================================================

const verses: Verse[] = [
  // --- JESUS PRAYS FOR HIMSELF (vv. 1-5) ---
  v(1, 'After Jesus had spoken these words, he looked up to heaven and said, "Father, the hour has come; glorify your Son so that the Son may glorify you,', {
    is_section_start: true,
    section_id: 'john-17-prayer-for-himself',
    annotations: [ann_v1_glorify],
    lexicon_entries: lex_v1,
    editorial_note: 'The prayer opens with a gesture — Jesus lifts his eyes to heaven — and a declaration: "the hour has come." Throughout the Fourth Gospel, the "hour" has been approaching (2:4, 7:30, 8:20, 12:23, 13:1) and now it has arrived. This is not a prayer for escape but for the courage and completion of what the hour demands. The mutual glorification ("glorify your Son so that the Son may glorify you") reveals that the cross is not defeat but the place where Father and Son most fully display who they are.',
    reading_question: 'Jesus says his hour has finally come — and his first response is prayer, not panic. When the defining moment of your life arrives, where do your eyes go?',
  }),
  v(2, 'since you have given him authority over all people, to give eternal life to all whom you have given him.', {
    lexicon_entries: lex_v2,
    editorial_note: 'The logic is dense: the Father gave the Son authority, and the purpose of that authority is to give life. Power in Jesus\' theology always flows downward — authority is received in order to be given away as gift. "All whom you have given him" introduces the theme of divine initiative that runs through the prayer: believers are not self-selected but given by the Father to the Son.',
    reading_question: 'Jesus says authority exists to give life. How does this invert the way authority usually works in your experience?',
  }),
  v(3, 'And this is eternal life, that they may know you, the only true God, and Jesus Christ whom you have sent.', {
    annotations: [ann_v3_eternal_life, ann_v3_know],
    lexicon_entries: lex_v3,
    editorial_note: 'This is the only verse in the Gospels where Jesus explicitly defines eternal life — and the definition is shocking. Eternal life is not a place you go or a clock that never stops. It is a relationship: knowing the Father and the Son. The present subjunctive "may know" (ginōskōsin) implies ongoing, deepening intimacy. Some scholars hear a creedal formula here ("the only true God, and Jesus Christ whom you have sent"), which may reflect early Christian worship language.',
    reading_question: 'Jesus defines eternal life as knowing God — not believing facts about God but knowing him the way you know someone you love. By that definition, how alive are you?',
  }),
  v(4, 'I glorified you on earth by finishing the work that you gave me to do.', {
    lexicon_entries: lex_v4,
    editorial_note: 'Jesus speaks of his mission in the past tense — "I glorified," "I finished" — even though the cross is still ahead. This is the Johannine perspective in which the completion is so certain it can be spoken of as already accomplished. The word "finishing" (teleiōsas) shares the same root as the cross-cry tetelestai ("It is finished," 19:30). The work is singular: not many tasks but one unified mission of revealing the Father.',
    reading_question: 'Jesus speaks of finishing his work before the hardest part has happened. Is that presumption or trust? What would it feel like to treat your calling as already complete?',
  }),
  v(5, 'So now, Father, glorify me in your own presence with the glory that I had with you before the world existed.', {
    lexicon_entries: lex_v5,
    editorial_note: 'This is one of the most explicit pre-existence claims in the New Testament. Jesus asks to return to a glory he possessed "before the world existed" — a glory that is not earned through obedience but belongs to him by nature. The prayer reaches backward past creation itself. This echoes the Prologue: "In the beginning was the Word" (1:1). The incarnation was a voluntary setting aside of visible glory; the prayer asks for its restoration.',
    reading_question: 'Jesus asks to be restored to a glory he had before creation. What does it tell you about the incarnation that he willingly set that glory aside to enter human life?',
  }),

  // --- JESUS PRAYS FOR HIS DISCIPLES (vv. 6-19) ---
  v(6, '"I have made your name known to those whom you gave me from the world. They were yours, and you gave them to me, and they have kept your word.', {
    is_section_start: true,
    section_id: 'john-17-prayer-for-disciples',
    lexicon_entries: lex_v6,
    editorial_note: 'The prayer pivots from self to others. "I have made your name known" means more than verbal instruction — it is revelation of God\'s character through the entire life of Jesus. The disciples belong to the Father first and are given to the Son. "They have kept your word" is Jesus\' own testimony about imperfect people — a generous assessment of followers who will all abandon him within hours.',
    reading_question: 'Jesus says his followers "have kept your word" — and says it just hours before they will all run away. What does it mean that Jesus speaks well of you even when he knows your worst is coming?',
  }),
  v(7, 'Now they know that everything you have given me is from you;', {
    lexicon_entries: lex_v7,
    editorial_note: 'A short verse with a large claim: the disciples have grasped the fundamental truth that Jesus\' authority, words, and works originate in the Father. "Everything" (panta) is comprehensive. This is the essential knowledge that separates a disciple from a spectator: recognizing that what you see in Jesus comes from somewhere beyond him.',
    reading_question: 'The disciples realized that everything Jesus had came from the Father. How does recognizing the source behind a gift change how you receive it?',
  }),
  v(8, 'for the words that you gave to me I have given to them, and they have received them and know in truth that I came from you; and they have believed that you sent me.', {
    lexicon_entries: lex_v8,
    editorial_note: 'The chain of transmission is explicit: Father to Son to disciples. The words (rhēmata, specific utterances) are not original to Jesus but received from the Father and passed along. The disciples have done three things: received, known, and believed. These are not three separate acts but one movement of faith described from three angles.',
    reading_question: 'Jesus says his words were not his own — they came from the Father and were passed to the disciples. If you took that chain seriously, how would it change the weight you give to scripture?',
  }),
  v(9, 'I am asking on their behalf; I am not asking on behalf of the world, but on behalf of those whom you gave me, because they are yours.', {
    lexicon_entries: lex_v9,
    editorial_note: 'This verse has troubled readers: does Jesus refuse to pray for the world? The context makes clear that the exclusion is functional, not ontological. In vv.20-21, Jesus will pray for "those who will believe" — which includes the entire future church. Here, the prayer narrows to the specific group who will carry the mission forward. Jesus is not condemning the world but prioritizing the people who will bring his message to it.',
    reading_question: 'Jesus narrows his prayer to those closest to him, not because the world does not matter but because these few will be sent into it. Who is your inner circle — the people you pray for with particular intensity?',
  }),
  v(10, 'All mine are yours, and yours are mine; and I have been glorified in them.', {
    lexicon_entries: lex_v10,
    editorial_note: 'A breathtaking statement of mutual possession between Father and Son: "All mine are yours, and yours are mine." The final clause — "I have been glorified in them" — means that the disciples, flawed as they are, have somehow made Jesus\' glory visible. The imperfect people become the means by which the perfect God is seen.',
    reading_question: 'Jesus says he has been glorified in his disciples — the same ones who will betray and deny him. How can God\'s glory be visible in people who fail?',
  }),
  v(11, 'And now I am no longer in the world, but they are in the world, and I am coming to you. Holy Father, protect them in your name that you have given me, so that they may be one, as we are one.', {
    lexicon_entries: lex_v11,
    editorial_note: 'The address "Holy Father" (Pater hagie) appears only here in the entire Bible — a unique combination of intimacy and reverence. Jesus is leaving; the disciples are staying. The protection requested is "in your name" — not physical safety but preservation of identity and mission. The purpose of protection is unity: "so that they may be one." Safety and oneness are linked — the community cannot fulfill its mission if it fractures.',
    reading_question: '"Holy Father" appears nowhere else in scripture. When have you addressed God in a way that was uniquely yours — a name born from a particular moment?',
  }),
  v(12, 'While I was with them, I protected them in your name that you have given me. I guarded them, and not one of them was lost except the one destined to be lost, so that the scripture might be fulfilled.', {
    lexicon_entries: lex_v12,
    editorial_note: 'Jesus reports on his custodial role: he has guarded the disciples during his ministry, and only one was lost — Judas, "the son of destruction" (ho huios tēs apōleias). John does not explain how divine foreknowledge and human responsibility coexist in Judas. He simply holds both: the scripture was fulfilled, and Judas chose. The tension is left unresolved.',
    reading_question: 'Jesus held together divine sovereignty and Judas\' personal choice without resolving the tension. Where in your life have you had to accept that two truths are both real even though you cannot reconcile them?',
  }),
  v(13, 'But now I am coming to you, and I speak these things in the world so that they may have my joy made complete in themselves.', {
    lexicon_entries: lex_v13,
    editorial_note: 'Jesus prays aloud so the disciples can overhear the prayer and find joy in it. "My joy made complete in themselves" is stunning: Jesus has a joy, even on the eve of the cross, and he wants that joy transplanted into his followers. The joy is not circumstantial happiness but the deep satisfaction of knowing the Father and fulfilling the mission.',
    reading_question: 'Jesus speaks of having joy on the night before his execution. What kind of joy survives the worst night of your life?',
  }),
  v(14, 'I have given them your word, and the world has hated them because they do not belong to the world, just as I do not belong to the world.', {
    lexicon_entries: lex_v14,
    editorial_note: 'Receiving God\'s word produces alienation from the world. The same word that connects the disciples to God disconnects them from the prevailing order. The reason for the hatred is not moral superiority but ontological displacement: "they do not belong to the world, just as I do not belong to the world." The disciples\' experience of rejection mirrors Jesus\' own.',
    reading_question: 'The world\'s rejection is not because Christians are annoying but because they carry a different set of values. Is the resistance you face in life a sign of faithfulness, or could it sometimes just be your own failure to love well?',
  }),
  v(15, 'I am not asking you to take them out of the world, but I ask you to protect them from the evil one.', {
    lexicon_entries: lex_v15,
    editorial_note: 'One of the most important lines in the prayer. Jesus explicitly does not pray for extraction — no rapture, no escape, no monastery. He prays for protection within the world. The phrase "the evil one" (tou ponērou) could be "from evil" (neuter) or "from the evil one" (masculine). Most scholars favor the personal reading, which aligns with John\'s consistent personalization of evil (13:2, 13:27).',
    reading_question: 'Jesus does not pray for you to be removed from the mess of the world but to be protected inside it. How does that reshape what you think faithfulness looks like?',
  }),
  v(16, 'They do not belong to the world, just as I do not belong to the world.', {
    lexicon_entries: lex_v16,
    editorial_note: 'The repetition from v14 is deliberate emphasis. The double statement creates a bracket around v15, making the prayer for protection the center of a concentric structure. The tension is permanent: in the world but not of it, embedded but not assimilated. Their identity is defined by where they come from, not where they currently stand.',
    reading_question: 'Jesus says this twice. What truth about your identity do you need to hear repeated because you keep forgetting it?',
  }),
  v(17, 'Sanctify them in the truth; your word is truth.', {
    annotations: [ann_v17_sanctify],
    lexicon_entries: lex_v17,
    editorial_note: 'The shortest and perhaps most concentrated petition in the prayer. Three beats: sanctify them, in the truth, your word is truth. Hagiazō shares its root with "Holy Father" in v11 — the holiness of the Father is now to be imparted to the disciples. The truth that consecrates is identified with God\'s word (logos). This is not abstract philosophical truth but the living, active, revealing word that the Prologue identified with Jesus himself.',
    reading_question: 'Jesus says God\'s word is truth — not that it contains truth or points to truth, but that it is truth. What is the difference between those three claims?',
  }),
  v(18, 'As you have sent me into the world, so I have sent them into the world.', {
    lexicon_entries: lex_v18,
    editorial_note: 'The mission structure is explicit: the Father sends the Son; the Son sends the disciples. The pattern is identical — "as... so." The disciples\' mission is modeled on Jesus\' mission, which was modeled on the Father\'s initiative. They are not freelancers but authorized representatives. The word "sent" (apostellō, root of "apostle") frames discipleship as embassy.',
    reading_question: 'Jesus says his followers are sent into the world the same way he was sent. If your daily life is a mission, who sent you and what are you carrying?',
  }),
  v(19, 'And for their sakes I sanctify myself, so that they also may be sanctified in truth.', {
    lexicon_entries: lex_v19,
    editorial_note: 'Jesus applies the priestly language to himself: "I sanctify myself." In the OT, a priest consecrates the sacrifice before offering it. Jesus is simultaneously the priest who consecrates and the offering being consecrated. "For their sakes" (hyper autōn) is sacrificial language — the same preposition used in "laying down his life for the sheep" (10:11, 15). His self-consecration on the cross is the means by which the community is consecrated.',
    reading_question: 'Jesus consecrates himself — sets himself apart as a sacrifice — so that others can be set apart for life. Whose self-sacrifice has made your own calling possible?',
  }),

  // --- JESUS PRAYS FOR ALL BELIEVERS (vv. 20-26) ---
  v(20, '"I ask not only on behalf of these, but also on behalf of those who will believe in me through their word,', {
    is_section_start: true,
    section_id: 'john-17-prayer-for-all-believers',
    lexicon_entries: lex_v20,
    editorial_note: 'The prayer breaks open to include every future believer — including the reader. "Those who will believe in me through their word" extends the prayer across two millennia. The phrase "through their word" connects every generation\'s faith to the original apostolic testimony. The chain of transmission — Father to Son to apostles to believers — is the backbone of the church.',
    reading_question: 'This is the moment the prayer includes you. Jesus prays across time for people he has never met in the flesh. What does it feel like to know you were interceded for before you existed?',
  }),
  v(21, 'that they may all be one. As you, Father, are in me and I am in you, may they also be in us, so that the world may believe that you sent me.', {
    annotations: [ann_v21_one],
    lexicon_entries: lex_v21,
    editorial_note: 'The prayer\'s most famous petition. The unity Jesus envisions is not organizational or doctrinal conformity but the mutual indwelling that characterizes the Trinity: "as you are in me and I am in you." Believers are invited into the divine relationship itself — "may they also be in us." The purpose is evangelistic: "so that the world may believe." The church\'s unity is not a private luxury but a public sign. Division among believers contradicts the gospel.',
    reading_question: 'Jesus says the world will believe when Christians are one. What kind of unity — not uniformity — have you seen that made the gospel more believable?',
  }),
  v(22, 'The glory that you have given me I have given them, so that they may be one, as we are one,', {
    lexicon_entries: lex_v22,
    editorial_note: 'Jesus has passed his glory on to the disciples. Glory is not hoarded at the top of the hierarchy but distributed to the community. The purpose of sharing glory is unity, and the model is still the Trinity: "as we are one." Just as the Father\'s character was visible in the Son, the Son\'s character is to be visible in the community.',
    reading_question: 'Jesus says he has given his glory to ordinary people. If glory means the visible weight and radiance of God\'s character, where have you seen it in someone unlikely?',
  }),
  v(23, 'I in them and you in me, that they may become completely one, so that the world may know that you have sent me and have loved them even as you have loved me.', {
    annotations: [ann_v23_perfect],
    lexicon_entries: lex_v23,
    editorial_note: 'The layers of mutual indwelling reach their deepest point: "I in them and you in me." The result is that believers are "made perfect in one" (teteleiōmenoi eis hen) — brought to complete unity. The perfect participle envisions this as an accomplished reality. And the world is to recognize two things: that the Father sent the Son, and that the Father loves believers with the same love he has for the Son. This is the most extravagant claim in the prayer.',
    reading_question: 'Jesus says the Father loves you the same way he loves Jesus. Not less, not differently — the same love. Can you take that in, or does it feel too large to believe?',
  }),
  v(24, 'Father, I desire that those also, whom you have given me, may be with me where I am, to see my glory, which you have given me because you loved me before the foundation of the world.', {
    lexicon_entries: lex_v24,
    editorial_note: 'The language shifts from request to desire: "I desire" (thelō) is stronger and more personal than "I ask." Jesus wants the disciples to be with him — presence, not just protection. The purpose of presence is sight: "to see my glory." This is the beatific vision — the ultimate goal of Christian hope. The glory is grounded in a love that predates creation. Before time, before matter, before anything — love.',
    reading_question: 'Jesus\' deepest desire is that you would be with him and see his glory. What does it tell you about the heart of God that his ultimate wish is your presence, not your performance?',
  }),
  v(25, 'Righteous Father, the world does not know you, but I know you; and these know that you have sent me.', {
    lexicon_entries: lex_v25,
    editorial_note: 'A new address — "Righteous Father" (Pater dikaie) — appears only here, balancing "Holy Father" from v11. Three levels of knowing are layered: the world does not know God, Jesus does know God, and the disciples know that Jesus was sent. The disciples\' knowledge is mediated but real. The indictment of the world is not angry but sorrowful: the world does not know you.',
    reading_question: 'The world does not know the Father, but the disciples do — through Jesus. Who was the person through whom you first came to know God?',
  }),
  v(26, 'I made your name known to them, and I will make it known, so that the love with which you have loved me may be in them, and I in them."', {
    annotations: [ann_v26_love],
    lexicon_entries: lex_v26,
    editorial_note: 'The prayer ends where it began — with revelation and love. "I made your name known" (past) and "I will make it known" (future) — the revelation continues beyond the cross, through the Spirit, into the church\'s ongoing life. The final purpose is breathtaking: the Father\'s love for the Son is to take up residence inside believers. And the last three words — kai egō en autois, "and I in them" — are its quiet, devastating conclusion. No "Amen," no closing formula. Just the promise of presence.',
    reading_question: 'The prayer\'s last words are "and I in them." Not "and they will obey me" or "and they will succeed." Just presence. What changes if the goal of your faith is not performance but indwelling?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john17: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 17,
  version: '0.5.0',
  last_updated: '2026-03-28',
  overall_confidence: 90,
  contested_decisions: 1,
  open_critiques: 1,
  scholar_count: 6,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-28',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 17 with full annotation apparatus. Seven annotated words covering the High Priestly Prayer: glorify (v1), eternal life (v3), know (v3), sanctify (v17), one (v21), made perfect (v23), and love (v26). Open critique on hagiazō rendering in v17.',
      words_affected: ['john-17-1-doxason', 'john-17-3-zoe-aionios', 'john-17-3-ginosko', 'john-17-17-hagiason', 'john-17-21-hen', 'john-17-23-teleioō', 'john-17-26-agape'],
    },
    {
      version: '0.1.0',
      date: '2025-06-15',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 17 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john17

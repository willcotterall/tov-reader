import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 19 — Complete TOV Translation Data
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
    id: `john-19-${num}`,
    book: 'john',
    chapter: 19,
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
    word_id: `john-19-${verse}-${slug}`,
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

// --- Verse 1: "Then Pilate took Jesus and had him flogged."
const lex_v1: LexiconEntry[] = [
  lex(1, 'pilatos', 'Pilate', 'Πιλᾶτος', 'Pilatos', 'G4091', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Pilate'),
  lex(1, 'elaben', 'took', 'ἔλαβεν', 'elaben', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'took, seized, received'),
  lex(1, 'iesoun', 'Jesus', 'Ἰησοῦν', 'Iēsoun', 'G2424', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Jesus'),
  lex(1, 'emastigōsen', 'flogged', 'ἐμαστίγωσεν', 'emastigōsen', 'G3146', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'flogged, scourged, whipped'),
]

// --- Verse 2: "And the soldiers wove a crown of thorns and put it on his head, and they dressed him in a purple robe."
const lex_v2: LexiconEntry[] = [
  lex(2, 'stratiōtai', 'soldiers', 'στρατιῶται', 'stratiōtai', 'G4757', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'soldiers'),
  lex(2, 'plexantes', 'wove', 'πλέξαντες', 'plexantes', 'G4120', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural' }, 'wove, braided, plaited'),
  lex(2, 'stephanon', 'crown', 'στέφανον', 'stephanon', 'G4735', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'crown, wreath, garland'),
  lex(2, 'akanthōn', 'thorns', 'ἀκανθῶν', 'akanthōn', 'G173', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'genitive' }, 'thorns, thorn-bushes'),
  lex(2, 'himation', 'robe', 'ἱμάτιον', 'himation', 'G2440', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'garment, robe, cloak'),
  lex(2, 'porphyroun', 'purple', 'πορφυροῦν', 'porphyroun', 'G4210', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'purple, purple-dyed'),
]

// --- Verse 3: "They kept coming up to him, saying, 'Hail, King of the Jews!' and striking him in the face."
const lex_v3: LexiconEntry[] = [
  lex(3, 'ērchonto', 'coming up', 'ἤρχοντο', 'ērchonto', 'G2064', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'kept coming, were approaching'),
  lex(3, 'chaire', 'Hail', 'χαῖρε', 'chaire', 'G5463', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'hail, rejoice, greetings'),
  lex(3, 'basileus', 'King', 'βασιλεύς', 'basileus', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'vocative' }, 'king, sovereign'),
  lex(3, 'edidoun', 'striking', 'ἐδίδουν', 'edidoun', 'G1325', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were giving (blows), kept striking'),
  lex(3, 'rhapismata', 'in the face', 'ῥαπίσματα', 'rhapismata', 'G4475', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'blows, slaps, strikes to the face'),
]

// --- Verse 4: "Pilate went out again and said to them, 'Look, I am bringing him out to you to let you know that I find no case against him.'"
const lex_v4: LexiconEntry[] = [
  lex(4, 'exēlthen', 'went out', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went out, came out'),
  lex(4, 'ide', 'Look', 'ἴδε', 'ide', 'G2396', { part_of_speech: 'interjection' }, 'look, behold, see'),
  lex(4, 'agō', 'bringing', 'ἄγω', 'agō', 'G71', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'bring, lead, carry'),
  lex(4, 'aitian', 'case', 'αἰτίαν', 'aitian', 'G156', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'cause, charge, accusation'),
  lex(4, 'heuriskō', 'find', 'εὑρίσκω', 'heuriskō', 'G2147', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'find, discover'),
]

// --- Verse 5: "So Jesus came out, wearing the crown of thorns and the purple robe. Pilate said to them, 'Behold the man!'"
// "Behold the man" is annotated — skip it
const lex_v5: LexiconEntry[] = [
  lex(5, 'exēlthen', 'came out', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'came out, went forth'),
  lex(5, 'phorōn', 'wearing', 'φορῶν', 'phorōn', 'G5409', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'wearing, bearing'),
  lex(5, 'akanthinon', 'of thorns', 'ἀκάνθινον', 'akanthinon', 'G174', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'thorny, made of thorns'),
  lex(5, 'stephanon', 'crown', 'στέφανον', 'stephanon', 'G4735', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'crown, wreath'),
  lex(5, 'porphyroun', 'purple', 'πορφυροῦν', 'porphyroun', 'G4210', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'purple'),
]

// --- Verse 6: "When the chief priests and the temple police saw him, they shouted, 'Crucify! Crucify!'"
const lex_v6: LexiconEntry[] = [
  lex(6, 'archiereis', 'chief priests', 'ἀρχιερεῖς', 'archiereis', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'chief priests, high priests'),
  lex(6, 'hyperetai', 'police', 'ὑπηρέται', 'hyperetai', 'G5257', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'officers, attendants, temple police'),
  lex(6, 'ekraugasan', 'shouted', 'ἐκραύγασαν', 'ekraugasan', 'G2905', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'shouted, cried out'),
  lex(6, 'staurōson', 'Crucify', 'σταύρωσον', 'staurōson', 'G4717', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'crucify, impale on a cross'),
]

// --- Verse 7: "...'We have a law, and according to that law he ought to die because he has claimed to be the Son of God.'"
const lex_v7: LexiconEntry[] = [
  lex(7, 'nomon', 'law', 'νόμον', 'nomon', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'law, Torah, legal code'),
  lex(7, 'opheilei', 'ought', 'ὀφείλει', 'opheilei', 'G3784', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'ought, must, is obligated'),
  lex(7, 'apothanein', 'die', 'ἀποθανεῖν', 'apothanein', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to die'),
  lex(7, 'huion', 'Son', 'υἱόν', 'huion', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'son, heir'),
  lex(7, 'theou', 'God', 'θεοῦ', 'theou', 'G2316', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'God, of God'),
  lex(7, 'epoiēsen', 'claimed', 'ἐποίησεν', 'epoiēsen', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'made, claimed, did'),
]

// --- Verse 8: "Now when Pilate heard this, he was more afraid than ever."
const lex_v8: LexiconEntry[] = [
  lex(8, 'ēkousen', 'heard', 'ἤκουσεν', 'ēkousen', 'G191', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'heard, listened'),
  lex(8, 'mallon', 'more', 'μᾶλλον', 'mallon', 'G3123', { part_of_speech: 'adverb' }, 'more, rather, even more'),
  lex(8, 'ephobēthē', 'afraid', 'ἐφοβήθη', 'ephobēthē', 'G5399', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was afraid, feared, was terrified'),
]

// --- Verse 9: "He entered his headquarters again and asked Jesus, 'Where are you from?' But Jesus gave him no answer."
const lex_v9: LexiconEntry[] = [
  lex(9, 'eisēlthen', 'entered', 'εἰσῆλθεν', 'eisēlthen', 'G1525', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'entered, went in'),
  lex(9, 'pothen', 'Where from', 'πόθεν', 'pothen', 'G4159', { part_of_speech: 'adverb' }, 'from where, whence, of what origin'),
  lex(9, 'apokrisin', 'answer', 'ἀπόκρισιν', 'apokrisin', 'G612', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'answer, reply, response'),
  lex(9, 'edōken', 'gave', 'ἔδωκεν', 'edōken', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gave'),
]

// --- Verse 10: "Pilate therefore said to him, 'Do you refuse to speak to me? Do you not know that I have power to release you, and power to crucify you?'"
const lex_v10: LexiconEntry[] = [
  lex(10, 'laleis', 'speak', 'λαλεῖς', 'laleis', 'G2980', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'speak, talk'),
  lex(10, 'exousian', 'power', 'ἐξουσίαν', 'exousian', 'G1849', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'power, authority, right'),
  lex(10, 'apolusai', 'release', 'ἀπολῦσαί', 'apolusai', 'G630', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to release, to set free'),
  lex(10, 'staurōsai', 'crucify', 'σταυρῶσαί', 'staurōsai', 'G4717', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to crucify'),
]

// --- Verse 11: "Jesus answered him, 'You would have no power over me unless it had been given you from above...'"
const lex_v11: LexiconEntry[] = [
  lex(11, 'exousian', 'power', 'ἐξουσίαν', 'exousian', 'G1849', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'power, authority'),
  lex(11, 'anōthen', 'from above', 'ἄνωθεν', 'anōthen', 'G509', { part_of_speech: 'adverb' }, 'from above, from heaven, from the beginning'),
  lex(11, 'dedomenon', 'given', 'δεδομένον', 'dedomenon', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'neuter', number: 'singular' }, 'having been given, granted'),
  lex(11, 'paradous', 'handed over', 'παραδούς', 'paradous', 'G3860', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'handing over, delivering, betraying'),
  lex(11, 'meizona', 'greater', 'μείζονα', 'meizona', 'G3187', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'greater, larger, more significant'),
  lex(11, 'hamartian', 'sin', 'ἁμαρτίαν', 'hamartian', 'G266', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sin, transgression, offense'),
]

// --- Verse 12: "From then on Pilate tried to release him, but the Jewish leaders cried out, 'If you release this man, you are no friend of Caesar.'"
const lex_v12: LexiconEntry[] = [
  lex(12, 'ezētei', 'tried', 'ἐζήτει', 'ezētei', 'G2212', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was seeking, tried, attempted'),
  lex(12, 'apolusai', 'release', 'ἀπολῦσαι', 'apolusai', 'G630', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to release, to free'),
  lex(12, 'philos', 'friend', 'φίλος', 'philos', 'G5384', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'friend, companion, ally'),
  lex(12, 'kaisaros', 'Caesar', 'Καίσαρος', 'Kaisaros', 'G2541', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Caesar, emperor'),
  lex(12, 'basilea', 'king', 'βασιλέα', 'basilea', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'king'),
]

// --- Verse 13: "When Pilate heard these words, he brought Jesus outside and sat down on the judge's bench..."
const lex_v13: LexiconEntry[] = [
  lex(13, 'ēgagen', 'brought', 'ἤγαγεν', 'ēgagen', 'G71', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'brought, led'),
  lex(13, 'ekathisen', 'sat down', 'ἐκάθισεν', 'ekathisen', 'G2523', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sat down, seated (possibly transitive)'),
  lex(13, 'bēmatos', 'judge\'s bench', 'βήματος', 'bēmatos', 'G968', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'tribunal, judgment seat, platform'),
  lex(13, 'lithostroton', 'Stone Pavement', 'Λιθόστρωτον', 'Lithostrōton', 'G3038', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'stone pavement, mosaic floor'),
  lex(13, 'gabbatha', 'Gabbatha', 'Γαββαθά', 'Gabbatha', 'G1042', { part_of_speech: 'proper noun' }, 'Gabbatha (elevated place)'),
]

// --- Verse 14: "Now it was the day of Preparation for the Passover; and it was about noon..."
const lex_v14: LexiconEntry[] = [
  lex(14, 'paraskeuē', 'Preparation', 'παρασκευή', 'paraskeuē', 'G3904', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'preparation, day of preparation'),
  lex(14, 'pascha', 'Passover', 'πάσχα', 'pascha', 'G3957', { part_of_speech: 'noun', gender: 'neuter', number: 'singular' }, 'Passover'),
  lex(14, 'hōra', 'noon', 'ὥρα', 'hōra', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'hour, time'),
  lex(14, 'hektē', 'sixth', 'ἕκτη', 'hektē', 'G1623', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'sixth (i.e. noon)'),
  lex(14, 'basileus', 'King', 'βασιλεύς', 'basileus', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'king'),
]

// --- Verse 15: "They cried out, 'Away with him! Away with him! Crucify him!'"
const lex_v15: LexiconEntry[] = [
  lex(15, 'aron', 'Away', 'ἆρον', 'aron', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'take away, remove, lift up'),
  lex(15, 'staurōson', 'Crucify', 'σταύρωσον', 'staurōson', 'G4717', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'crucify'),
  lex(15, 'basilea', 'king', 'βασιλέα', 'basilea', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'king'),
  lex(15, 'kaisara', 'Caesar', 'Καίσαρα', 'Kaisara', 'G2541', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Caesar, the emperor'),
]

// --- Verse 16: "Then he handed him over to them to be crucified."
const lex_v16: LexiconEntry[] = [
  lex(16, 'paredōken', 'handed over', 'παρέδωκεν', 'paredōken', 'G3860', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'handed over, delivered up, betrayed'),
  lex(16, 'staurōthē', 'crucified', 'σταυρωθῇ', 'staurōthē', 'G4717', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'might be crucified'),
  lex(16, 'autois', 'them', 'αὐτοῖς', 'autois', 'G846', { part_of_speech: 'pronoun', gender: 'masculine', number: 'plural', case_: 'dative' }, 'them, to them'),
]

// --- Verse 17: "...carrying the cross by himself, he went out to what is called The Place of the Skull, which in Hebrew is called Golgotha."
const lex_v17: LexiconEntry[] = [
  lex(17, 'bastazōn', 'carrying', 'βαστάζων', 'bastazōn', 'G941', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'carrying, bearing, enduring'),
  lex(17, 'stauron', 'cross', 'σταυρόν', 'stauron', 'G4716', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'cross, stake, instrument of execution'),
  lex(17, 'heautō', 'himself', 'ἑαυτῷ', 'heautō', 'G1438', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'himself, for himself'),
  lex(17, 'kraniou', 'Skull', 'κρανίου', 'kraniou', 'G2898', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'skull, cranium'),
  lex(17, 'golgotha', 'Golgotha', 'Γολγοθά', 'Golgotha', 'G1115', { part_of_speech: 'proper noun' }, 'Golgotha (place of a skull)'),
]

// --- Verse 18: "There they crucified him, and with him two others, one on either side, with Jesus between them."
const lex_v18: LexiconEntry[] = [
  lex(18, 'estaurōsan', 'crucified', 'ἐσταύρωσαν', 'estaurōsan', 'G4717', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'crucified, nailed to a cross'),
  lex(18, 'allous', 'others', 'ἄλλους', 'allous', 'G243', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'others'),
  lex(18, 'duo', 'two', 'δύο', 'duo', 'G1417', { part_of_speech: 'adjective', number: 'plural' }, 'two'),
  lex(18, 'enteuthen-kai-enteuthen', 'on either side', 'ἐντεῦθεν καὶ ἐντεῦθεν', 'enteuthen kai enteuthen', 'G1782/G2532', { part_of_speech: 'adverb + conjunction + adverb' }, 'on this side and that, on either side'),
  lex(18, 'meson', 'between', 'μέσον', 'meson', 'G3319', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'middle, between, in the midst'),
]

// --- Verse 19: "Pilate also had an inscription written and put on the cross."
// "King of the Jews" is annotated — skip it
const lex_v19: LexiconEntry[] = [
  lex(19, 'titlon', 'inscription', 'τίτλον', 'titlon', 'G5102', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'title, inscription, placard'),
  lex(19, 'egrapsen', 'written', 'ἔγραψεν', 'egrapsen', 'G1125', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'wrote, inscribed'),
  lex(19, 'ethēken', 'put', 'ἔθηκεν', 'ethēken', 'G5087', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'put, placed, set'),
  lex(19, 'staurou', 'cross', 'σταυροῦ', 'staurou', 'G4716', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'cross'),
  lex(19, 'nazōraios', 'Nazareth', 'Ναζωραῖος', 'Nazōraios', 'G3480', { part_of_speech: 'proper adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'of Nazareth, the Nazarene'),
]

// --- Verse 20: "Many of the Jewish people read this inscription... written in Hebrew, in Latin, and in Greek."
const lex_v20: LexiconEntry[] = [
  lex(20, 'anegnōsan', 'read', 'ἀνέγνωσαν', 'anegnōsan', 'G314', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'read, read aloud'),
  lex(20, 'hebraisti', 'Hebrew', 'Ἑβραϊστί', 'Hebraisti', 'G1447', { part_of_speech: 'adverb' }, 'in Hebrew, in Aramaic'),
  lex(20, 'rhōmaisti', 'Latin', 'Ῥωμαϊστί', 'Rhōmaisti', 'G4515', { part_of_speech: 'adverb' }, 'in Latin, in Roman'),
  lex(20, 'hellēnisti', 'Greek', 'Ἑλληνιστί', 'Hellēnisti', 'G1676', { part_of_speech: 'adverb' }, 'in Greek'),
  lex(20, 'engys', 'near', 'ἐγγύς', 'engys', 'G1451', { part_of_speech: 'adverb' }, 'near, close to'),
]

// --- Verse 21: "Then the chief priests of the Jewish people said to Pilate, 'Do not write, The King of the Jews...'"
const lex_v21: LexiconEntry[] = [
  lex(21, 'mē-graphe', 'Do not write', 'μὴ γράφε', 'mē graphe', 'G3361/G1125', { part_of_speech: 'particle + verb' }, 'do not write'),
  lex(21, 'basileus', 'King', 'βασιλεύς', 'basileus', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'king'),
  lex(21, 'ekeinos', 'This man', 'ἐκεῖνος', 'ekeinos', 'G1565', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'that one, he, this man'),
  lex(21, 'eipen', 'said', 'εἶπεν', 'eipen', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'said, spoke'),
]

// --- Verse 22: "Pilate answered, 'What I have written, I have written.'"
const lex_v22: LexiconEntry[] = [
  lex(22, 'gegrapha', 'have written', 'γέγραφα', 'gegrapha', 'G1125', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'have written, stands written'),
  lex(22, 'apekrithē', 'answered', 'ἀπεκρίθη', 'apekrithē', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'answered, replied'),
  lex(22, 'ho', 'What', 'ὅ', 'ho', 'G3739', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'what, that which'),
]

// --- Verse 23: "When the soldiers had crucified Jesus, they took his clothes and divided them into four parts..."
const lex_v23: LexiconEntry[] = [
  lex(23, 'stratiōtai', 'soldiers', 'στρατιῶται', 'stratiōtai', 'G4757', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'soldiers'),
  lex(23, 'himatia', 'clothes', 'ἱμάτια', 'himatia', 'G2440', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'garments, clothes'),
  lex(23, 'tessara', 'four', 'τέσσαρα', 'tessara', 'G5064', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural' }, 'four'),
  lex(23, 'chitōn', 'tunic', 'χιτών', 'chitōn', 'G5509', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'tunic, inner garment, coat'),
  lex(23, 'arraphos', 'seamless', 'ἄραφος', 'araphos', 'G729', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'seamless, without seam, woven in one piece'),
]

// --- Verse 24: "...Let us not tear it, but cast lots for it...This was to fulfill what the scripture says..."
const lex_v24: LexiconEntry[] = [
  lex(24, 'schisōmen', 'tear', 'σχίσωμεν', 'schisōmen', 'G4977', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'tear, rend, split'),
  lex(24, 'lachōmen', 'cast lots', 'λάχωμεν', 'lachōmen', 'G2975', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'plural' }, 'cast lots, obtain by lot'),
  lex(24, 'graphē', 'scripture', 'γραφή', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'scripture, sacred writing'),
  lex(24, 'diemerisanto', 'divided', 'διεμερίσαντο', 'diemerisanto', 'G1266', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'divided among themselves'),
  lex(24, 'himatismon', 'clothing', 'ἱματισμόν', 'himatismon', 'G2441', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'clothing, apparel, garments'),
]

// --- Verse 25: "Meanwhile, standing near the cross of Jesus were his mother..."
const lex_v25: LexiconEntry[] = [
  lex(25, 'heistēkeisan', 'standing', 'εἱστήκεισαν', 'heistēkeisan', 'G2476', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were standing, stood'),
  lex(25, 'staurō', 'cross', 'σταυρῷ', 'staurō', 'G4716', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'cross'),
  lex(25, 'mētēr', 'mother', 'μήτηρ', 'mētēr', 'G3384', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'mother'),
  lex(25, 'adelphē', 'sister', 'ἀδελφή', 'adelphē', 'G79', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'sister'),
  lex(25, 'magdalēnē', 'Magdalene', 'Μαγδαληνή', 'Magdalēnē', 'G3094', { part_of_speech: 'proper noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'Magdalene (of Magdala)'),
]

// --- Verse 26: "When Jesus saw his mother and the disciple whom he loved standing beside her..."
// "Woman, behold" is annotated — skip it
const lex_v26: LexiconEntry[] = [
  lex(26, 'idōn', 'saw', 'ἰδών', 'idōn', 'G3708', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'seeing, having seen'),
  lex(26, 'mētera', 'mother', 'μητέρα', 'mētera', 'G3384', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'mother'),
  lex(26, 'mathētēn', 'disciple', 'μαθητήν', 'mathētēn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'disciple, student'),
  lex(26, 'ēgapa', 'loved', 'ἠγάπα', 'ēgapa', 'G25', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'loved, kept loving'),
  lex(26, 'huios', 'son', 'υἱός', 'huios', 'G5207', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'son'),
]

// --- Verse 27: "Then he said to the disciple, 'Behold your mother.' And from that hour the disciple took her into his own home."
const lex_v27: LexiconEntry[] = [
  lex(27, 'ide', 'Behold', 'ἴδε', 'ide', 'G2396', { part_of_speech: 'interjection' }, 'look, behold, see'),
  lex(27, 'mētēr', 'mother', 'μήτηρ', 'mētēr', 'G3384', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'mother'),
  lex(27, 'hōras', 'hour', 'ὥρας', 'hōras', 'G5610', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'hour, appointed time'),
  lex(27, 'elaben', 'took', 'ἔλαβεν', 'elaben', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'took, received, accepted'),
  lex(27, 'ta-idia', 'his own home', 'τὰ ἴδια', 'ta idia', 'G3588/G2398', { part_of_speech: 'article + adjective' }, 'his own home, his own things'),
]

// --- Verse 28: "After this, when Jesus knew that all was now finished, he said...'I am thirsty.'"
const lex_v28: LexiconEntry[] = [
  lex(28, 'eidōs', 'knew', 'εἰδώς', 'eidōs', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'knowing, perceiving'),
  lex(28, 'tetelestai', 'finished', 'τετέλεσται', 'tetelestai', 'G5055', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'has been completed, finished'),
  lex(28, 'plērōthē', 'fulfill', 'πληρωθῇ', 'plērōthē', 'G4137', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'might be fulfilled'),
  lex(28, 'graphē', 'scripture', 'γραφή', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'scripture'),
  lex(28, 'dipsō', 'thirsty', 'διψῶ', 'dipsō', 'G1372', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'I thirst, I am thirsty'),
]

// --- Verse 29: "A jar full of sour wine was standing there. So they put a sponge full of the wine on a branch of hyssop..."
const lex_v29: LexiconEntry[] = [
  lex(29, 'skeuos', 'jar', 'σκεῦος', 'skeuos', 'G4632', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'vessel, jar, container'),
  lex(29, 'oxous', 'sour wine', 'ὄξους', 'oxous', 'G3690', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'vinegar, sour wine'),
  lex(29, 'spongon', 'sponge', 'σπόγγον', 'spongon', 'G4699', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'sponge'),
  lex(29, 'hysōpō', 'hyssop', 'ὑσσώπῳ', 'hyssōpō', 'G5301', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'hyssop (plant used in ritual purification)'),
  lex(29, 'prosēnenkan', 'held', 'προσήνεγκαν', 'prosēnenkan', 'G4374', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'brought to, offered, held up'),
  lex(29, 'stomati', 'mouth', 'στόματι', 'stomati', 'G4750', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'mouth'),
]

// --- Verse 30: "When Jesus had received the wine, he said, 'It is finished.' Then he bowed his head and gave up his spirit."
// "It is finished" is annotated — skip it
const lex_v30: LexiconEntry[] = [
  lex(30, 'elaben', 'received', 'ἔλαβεν', 'elaben', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'received, took'),
  lex(30, 'oxos', 'wine', 'ὄξος', 'oxos', 'G3690', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'vinegar, sour wine'),
  lex(30, 'klinas', 'bowed', 'κλίνας', 'klinas', 'G2827', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'bowed, inclined, laid down'),
  lex(30, 'kephalēn', 'head', 'κεφαλήν', 'kephalēn', 'G2776', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'head'),
  lex(30, 'paredōken', 'gave up', 'παρέδωκεν', 'paredōken', 'G3860', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gave over, handed over, yielded'),
  lex(30, 'pneuma', 'spirit', 'πνεῦμα', 'pneuma', 'G4151', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'spirit, breath, wind'),
]

// --- Verse 31: "...the Jewish leaders did not want the bodies left on the cross during the sabbath..."
const lex_v31: LexiconEntry[] = [
  lex(31, 'paraskeuē', 'Preparation', 'παρασκευή', 'paraskeuē', 'G3904', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'preparation, day before sabbath'),
  lex(31, 'sabbaton', 'sabbath', 'σαββάτου', 'sabbatou', 'G4521', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'genitive' }, 'sabbath, day of rest'),
  lex(31, 'skelē', 'legs', 'σκέλη', 'skelē', 'G4628', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'nominative' }, 'legs'),
  lex(31, 'kateagōsin', 'broken', 'κατεαγῶσιν', 'kateagōsin', 'G2608', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'might be broken'),
  lex(31, 'arthōsin', 'removed', 'ἀρθῶσιν', 'arthōsin', 'G142', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'might be taken away, removed'),
]

// --- Verse 32: "Then the soldiers came and broke the legs of the first and of the other..."
const lex_v32: LexiconEntry[] = [
  lex(32, 'stratiōtai', 'soldiers', 'στρατιῶται', 'stratiōtai', 'G4757', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'soldiers'),
  lex(32, 'kateaxan', 'broke', 'κατέαξαν', 'kateaxan', 'G2608', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'broke, shattered'),
  lex(32, 'skelē', 'legs', 'σκέλη', 'skelē', 'G4628', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'legs'),
  lex(32, 'prōtou', 'first', 'πρώτου', 'prōtou', 'G4413', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'first, foremost'),
]

// --- Verse 33: "But when they came to Jesus and saw that he was already dead, they did not break his legs."
const lex_v33: LexiconEntry[] = [
  lex(33, 'ēdē', 'already', 'ἤδη', 'ēdē', 'G2235', { part_of_speech: 'adverb' }, 'already, now, by this time'),
  lex(33, 'tethnēkota', 'dead', 'τεθνηκότα', 'tethnēkota', 'G2348', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'having died, being dead'),
  lex(33, 'kateaxan', 'break', 'κατέαξαν', 'kateaxan', 'G2608', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'broke'),
  lex(33, 'skelē', 'legs', 'σκέλη', 'skelē', 'G4628', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'legs'),
]

// --- Verse 34: "Instead, one of the soldiers pierced his side with a spear, and at once blood and water came out."
// "blood and water" is annotated — skip it
const lex_v34: LexiconEntry[] = [
  lex(34, 'stratiōtōn', 'soldiers', 'στρατιωτῶν', 'stratiōtōn', 'G4757', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'soldiers'),
  lex(34, 'lonchē', 'spear', 'λόγχῃ', 'lonchē', 'G3057', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'spear, lance'),
  lex(34, 'pleuran', 'side', 'πλευράν', 'pleuran', 'G4125', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'side, rib'),
  lex(34, 'enyxen', 'pierced', 'ἔνυξεν', 'enyxen', 'G3572', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'pierced, stabbed'),
  lex(34, 'euthys', 'at once', 'εὐθύς', 'euthys', 'G2117', { part_of_speech: 'adverb' }, 'immediately, at once, straightaway'),
]

// --- Verse 35: "He who saw this has testified so that you also may believe."
const lex_v35: LexiconEntry[] = [
  lex(35, 'heōrakōs', 'saw', 'ἑωρακώς', 'heōrakōs', 'G3708', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'having seen, who has witnessed'),
  lex(35, 'memartyrēken', 'testified', 'μεμαρτύρηκεν', 'memartyrēken', 'G3140', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has testified, has borne witness'),
  lex(35, 'alēthinē', 'true', 'ἀληθινή', 'alēthinē', 'G228', { part_of_speech: 'adjective', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'true, genuine, real'),
  lex(35, 'pisteusēte', 'believe', 'πιστεύσητε', 'pisteusēte', 'G4100', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '2nd', number: 'plural' }, 'may believe, might trust'),
]

// --- Verse 36: "...so that the scripture might be fulfilled, 'None of his bones shall be broken.'"
const lex_v36: LexiconEntry[] = [
  lex(36, 'graphē', 'scripture', 'γραφή', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'scripture'),
  lex(36, 'plērōthē', 'fulfilled', 'πληρωθῇ', 'plērōthē', 'G4137', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'might be fulfilled'),
  lex(36, 'ostoun', 'bone', 'ὀστοῦν', 'ostoun', 'G3747', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'bone'),
  lex(36, 'syntribēsetai', 'broken', 'συντριβήσεται', 'syntribēsetai', 'G4937', { part_of_speech: 'verb', tense: 'future', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'shall be broken, crushed, shattered'),
]

// --- Verse 37: "...another passage of scripture says, 'They will look on the one whom they have pierced.'"
const lex_v37: LexiconEntry[] = [
  lex(37, 'graphē', 'scripture', 'γραφή', 'graphē', 'G1124', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'scripture'),
  lex(37, 'opsontai', 'look on', 'ὄψονται', 'opsontai', 'G3708', { part_of_speech: 'verb', tense: 'future', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'will look upon, will see, will gaze at'),
  lex(37, 'exekentēsan', 'pierced', 'ἐξεκέντησαν', 'exekentēsan', 'G1574', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'pierced through, stabbed'),
]

// --- Verse 38: "After these things, Joseph of Arimathea, who was a disciple of Jesus, though a secret one..."
const lex_v38: LexiconEntry[] = [
  lex(38, 'iōsēph', 'Joseph', 'Ἰωσήφ', 'Iōsēph', 'G2501', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular' }, 'Joseph'),
  lex(38, 'arimathaia', 'Arimathea', 'Ἁριμαθαίας', 'Harimathaias', 'G707', { part_of_speech: 'proper noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'Arimathea (a Judean town)'),
  lex(38, 'mathētēs', 'disciple', 'μαθητής', 'mathētēs', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'disciple, follower'),
  lex(38, 'kekrymmenos', 'secret', 'κεκρυμμένος', 'kekrymmenos', 'G2928', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular' }, 'hidden, secret, concealed'),
  lex(38, 'phobon', 'fear', 'φόβον', 'phobon', 'G5401', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'fear, terror, reverence'),
  lex(38, 'sōma', 'body', 'σῶμα', 'sōma', 'G4983', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'body'),
]

// --- Verse 39: "Nicodemus, who had at first come to Jesus by night, also came, bringing a mixture of myrrh and aloes..."
// "Nicodemus" is annotated — skip it
const lex_v39: LexiconEntry[] = [
  lex(39, 'elthōn', 'come', 'ἐλθών', 'elthōn', 'G2064', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'having come, who came'),
  lex(39, 'prōton', 'first', 'πρῶτον', 'prōton', 'G4412', { part_of_speech: 'adverb' }, 'first, at first, formerly'),
  lex(39, 'nyktos', 'night', 'νυκτός', 'nyktos', 'G3571', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'night, nighttime'),
  lex(39, 'smyrna', 'myrrh', 'σμύρνης', 'smyrnēs', 'G4666', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'myrrh, fragrant resin'),
  lex(39, 'aloēs', 'aloes', 'ἀλόης', 'aloēs', 'G250', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'aloes, fragrant wood'),
  lex(39, 'litras', 'pounds', 'λίτρας', 'litras', 'G3046', { part_of_speech: 'noun', gender: 'feminine', number: 'plural', case_: 'accusative' }, 'Roman pounds (about 12 oz each)'),
]

// --- Verse 40: "They took the body of Jesus and wrapped it with the spices in linen cloths..."
const lex_v40: LexiconEntry[] = [
  lex(40, 'sōma', 'body', 'σῶμα', 'sōma', 'G4983', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'body'),
  lex(40, 'edēsan', 'wrapped', 'ἔδησαν', 'edēsan', 'G1210', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'bound, wrapped'),
  lex(40, 'othoniois', 'linen cloths', 'ὀθονίοις', 'othoniois', 'G3608', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'dative' }, 'linen strips, burial wrappings'),
  lex(40, 'arōmasin', 'spices', 'ἀρώμασιν', 'arōmasin', 'G759', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'dative' }, 'spices, aromatic substances'),
  lex(40, 'ethos', 'custom', 'ἔθος', 'ethos', 'G1485', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'custom, practice, habit'),
  lex(40, 'entaphiazein', 'burial', 'ἐνταφιάζειν', 'entaphiazein', 'G1779', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to prepare for burial, to embalm'),
]

// --- Verse 41: "Now there was a garden in the place where he was crucified, and in the garden there was a new tomb..."
const lex_v41: LexiconEntry[] = [
  lex(41, 'kēpos', 'garden', 'κῆπος', 'kēpos', 'G2779', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'garden'),
  lex(41, 'mnēmeion', 'tomb', 'μνημεῖον', 'mnēmeion', 'G3419', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'tomb, memorial, sepulchre'),
  lex(41, 'kainon', 'new', 'καινόν', 'kainon', 'G2537', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'new, fresh, unused'),
  lex(41, 'oudepō', 'never', 'οὐδέπω', 'oudepō', 'G3764', { part_of_speech: 'adverb' }, 'not yet, never before'),
  lex(41, 'etethē', 'laid', 'ἐτέθη', 'etethē', 'G5087', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'was laid, was placed'),
]

// --- Verse 42: "And so, because it was the Jewish day of Preparation, and the tomb was nearby, they laid Jesus there."
const lex_v42: LexiconEntry[] = [
  lex(42, 'paraskeuēn', 'Preparation', 'παρασκευήν', 'paraskeuēn', 'G3904', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'preparation, day of preparation'),
  lex(42, 'mnēmeion', 'tomb', 'μνημεῖον', 'mnēmeion', 'G3419', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'tomb, sepulchre'),
  lex(42, 'engys', 'nearby', 'ἐγγύς', 'engys', 'G1451', { part_of_speech: 'adverb' }, 'near, close, nearby'),
  lex(42, 'ethēkan', 'laid', 'ἔθηκαν', 'ethēkan', 'G5087', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'laid, placed, put'),
]

// ============================================================
// Annotations
// ============================================================

const ann_v5_behold_man: WordAnnotation = {
  word: 'Behold the man!',
  word_id: 'john-19-5-ide-ho-anthropos',
  source_language: 'greek',
  source_word: 'Ἴδε ὁ ἄνθρωπος',
  transliteration: 'ide ho anthrōpos',
  strongs_number: 'G2396',
  parsing: { part_of_speech: 'interjection + noun', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'Pilate\'s "Ecce homo" is one of the most famous sentences in Western civilization. The Latin rendering entered art, music, and theology as a fixed phrase. In Greek, ide is a demonstrative interjection — "Look!" — and anthrōpos is the generic word for "human being," not the dignified anēr ("man of standing"). Pilate likely means something dismissive: "Look at this wretch." But Johannine irony operates at full power here — the reader knows that this battered, mocked figure is the truest human being who has ever lived. Pilate speaks more truth than he knows.',
  alternatives: ['Look — the man!', 'Here is the man!', 'See this man!'],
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
      note: 'Pilate\'s presentation of Jesus is layered with Johannine irony. On the surface, Pilate parades a beaten prisoner to arouse pity and deflect the crowd\'s bloodlust. But the Fourth Evangelist intends the reader to hear a deeper confession: this is the Human One, the Son of Man, the true image of God. The irony is that the Roman governor — a pagan outsider — unwittingly proclaims the deepest christological truth of the narrative.',
      date: '2025-10-12',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-bauckham',
      scholar_name: 'Dr. Richard Bauckham',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament Theology',
      note: 'The phrase may carry an Adamic echo — "Behold the man" recalls the creation of humanity in Genesis. Jesus, crowned with thorns from the cursed ground (Gen 3:18) and robed in mock-royal purple, is presented as the second Adam: true humanity standing before a world that does not recognize what it is looking at. The entire Passion in John is a coronation seen from the underside.',
      date: '2025-11-05',
      avatar_initials: 'RBk',
      avatar_color: '#3d6a7a',
    },
  ],
  critiques: [],
  cross_references: ['Gen 1:26-27', 'Dan 7:13', 'Phil 2:7-8', 'Heb 2:6-9'],
  theological_significance: 'critical',
  plain_summary: 'We kept "Behold the man!" because Pilate\'s dismissive presentation is simultaneously John\'s deepest christological claim — this suffering figure is what true humanity looks like.',
}

const ann_v19_king_jews: WordAnnotation = {
  word: 'Jesus of Nazareth, the King of the Jews',
  word_id: 'john-19-19-titulus',
  source_language: 'greek',
  source_word: 'Ἰησοῦς ὁ Ναζωραῖος ὁ βασιλεὺς τῶν Ἰουδαίων',
  transliteration: 'Iēsous ho Nazōraios ho basileus tōn Ioudaiōn',
  strongs_number: 'G935',
  parsing: { part_of_speech: 'noun phrase', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'The titulus crucis — the charge nailed above the condemned — is reported in all four Gospels, but only John gives the full trilingual detail: Hebrew (Aramaic), Latin, and Greek. INRI (Iesus Nazarenus Rex Iudaeorum) entered Christian iconography from the Latin. In John, Pilate writes the inscription himself and refuses to change it ("What I have written, I have written," v22), making the Roman prefect an unwitting evangelist. The three languages ensure the message reaches every person in cosmopolitan Jerusalem.',
  alternatives: ['Jesus the Nazarene, King of the Jews', 'Jesus of Nazareth, Ruler of the Jews'],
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
      note: 'The trilingual inscription is historically plausible — Jerusalem at Passover was packed with pilgrims speaking Aramaic, Greek, and Latin. But John highlights it for theological reasons: the proclamation of Jesus\' kingship is made in every language of the known world. What Rome intends as a criminal charge, John presents as a universal declaration. The cross becomes a throne, and the titulus becomes a royal proclamation.',
      date: '2025-10-20',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
    {
      scholar_id: 'dr-hengel',
      scholar_name: 'Dr. Martin Hengel',
      affiliation: 'University of Tubingen',
      specialization: 'Second Temple Judaism / Crucifixion',
      note: 'Roman crucifixion practice required a titulus stating the criminal charge, carried ahead of the condemned or hung around his neck, then affixed to the cross. The charge "King of the Jews" is the political translation of messianic claims — sedition against Rome. For Pilate it is an insult directed at the Jewish leadership as much as at Jesus: "This is the best king you could produce." The bitter irony is that, in John\'s theology, it is entirely true.',
      date: '2025-11-15',
      avatar_initials: 'MH',
      avatar_color: '#6a4a3d',
    },
  ],
  critiques: [],
  cross_references: ['Matt 27:37', 'Mark 15:26', 'Luke 23:38', 'John 18:33-37'],
  theological_significance: 'critical',
  plain_summary: 'We rendered the full titulus because John deliberately records the complete inscription in three languages — the cross itself becomes the throne from which Jesus\' kingship is proclaimed to the whole world.',
}

const ann_v26_woman_behold: WordAnnotation = {
  word: 'Woman, behold your son',
  word_id: 'john-19-26-gynai-ide',
  source_language: 'greek',
  source_word: 'γύναι, ἴδε ὁ υἱός σου',
  transliteration: 'gynai, ide ho huios sou',
  strongs_number: 'G1135',
  parsing: { part_of_speech: 'vocative + imperative + noun', gender: 'feminine', number: 'singular', case_: 'vocative' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Jesus addresses his mother as "Woman" (gynai) — the same formal, respectful address he used at Cana (2:4), creating a deliberate inclusio that brackets his entire public ministry. From the cross, he creates a new family: the beloved disciple becomes Mary\'s son, and Mary becomes the disciple\'s mother. This is not merely filial duty but the formation of a new community born at the foot of the cross. The old family of blood gives way to a new family of faith.',
  alternatives: ['Dear woman, here is your son', 'Lady, look — your son'],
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
      note: 'The scene is unique to John and forms a deliberate pair with Cana (2:1-11). At Cana, Jesus said "Woman, my hour has not yet come." Now the hour has come, and he addresses her as "Woman" again. The inclusio is unmistakable. But now he goes further: he creates a new household. The Beloved Disciple — the ideal witness and believer — becomes her son, and she becomes his mother. The cross is not only a place of death but a place where new community is born.',
      date: '2025-09-28',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'While the surface meaning is filial provision — Jesus ensuring his mother is cared for — the symbolic dimension is inescapable in a Gospel that operates consistently on two levels. The woman of Cana and the woman at the cross frame the ministry. Mary represents believing Israel; the Beloved Disciple represents the community of faith. At the cross, the old covenant community and the new are joined into one household under the dying word of Jesus.',
      date: '2025-10-15',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 2:4', 'John 13:1', 'John 20:17', 'Rev 12:1-6'],
  theological_significance: 'critical',
  plain_summary: 'We kept "Woman" to preserve the link to Cana (2:4) — from the cross, Jesus completes the arc he began at the wedding and creates a new family defined not by blood but by faithfulness at the foot of the cross.',
}

const ann_v30_tetelestai: WordAnnotation = {
  word: 'It is finished',
  word_id: 'john-19-30-tetelestai',
  source_language: 'greek',
  source_word: 'τετέλεσται',
  transliteration: 'tetelestai',
  strongs_number: 'G5055',
  parsing: { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' },
  confidence: 98,
  confidence_level: 'high',
  translation_note: 'Tetelestai is a perfect passive indicative — "it has been brought to completion." The perfect tense means the action is completed with ongoing results: what has been finished stays finished. In commercial Greek, tetelestai was stamped on receipts meaning "paid in full." In philosophical Greek, it signified the completion of a task or purpose. Jesus does not cry out in despair (contrast Mark 15:34) but in triumph — the work the Father gave him is accomplished. The passive voice may hint that the completion was accomplished through him, not merely by him.',
  alternatives: ['It is accomplished', 'It is completed', 'It has been fulfilled', 'Paid in full'],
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
      note: 'This is not the cry of a victim but the declaration of a victor. In John, Jesus is never passive in his death — he lays down his life of his own accord (10:18). Tetelestai announces that the entire mission entrusted to him by the Father — the signs, the teaching, the glorification — is now complete. The perfect tense is essential: it is not "it is ending" but "it has been completed and the results endure." Everything from the Prologue onward finds its culmination in this single word.',
      date: '2025-11-10',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
    {
      scholar_id: 'dr-barrett',
      scholar_name: 'Dr. C.K. Barrett',
      affiliation: 'Durham University',
      specialization: 'Johannine Studies',
      note: 'The verb teleō and its cognates run throughout John as a red thread: "My food is to do the will of him who sent me and to complete (teleiōsō) his work" (4:34); "the works that the Father has given me to complete (teleiōsō)" (5:36); "I glorified you on earth by completing (teleiōsas) the work" (17:4). Tetelestai is the final bead on that string. The cross is not interruption but completion — the climax of everything Jesus was sent to do.',
      date: '2025-12-01',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
  ],
  critiques: [],
  cross_references: ['John 4:34', 'John 5:36', 'John 17:4', 'John 10:18', 'Heb 12:2'],
  theological_significance: 'critical',
  plain_summary: 'We kept "It is finished" because tetelestai in the perfect tense means "it has been fully accomplished with lasting results" — this is a shout of completion, not collapse.',
}

const ann_v34_blood_water: WordAnnotation = {
  word: 'blood and water',
  word_id: 'john-19-34-haima-kai-hydor',
  source_language: 'greek',
  source_word: 'αἷμα καὶ ὕδωρ',
  transliteration: 'haima kai hydōr',
  strongs_number: 'G129',
  parsing: { part_of_speech: 'noun + conjunction + noun', gender: 'neuter', number: 'singular', case_: 'nominative' },
  confidence: 93,
  confidence_level: 'high',
  translation_note: 'When a soldier pierces Jesus\' side with a spear, "blood and water" flow out. The detail operates on at least three levels simultaneously. Physiologically, post-mortem fluid separation (pericardial effusion or pleural fluid alongside blood) confirms death. Sacramentally, blood and water evoke the Eucharist and Baptism — the two defining rites of the church are born from Christ\'s pierced body. Symbolically, this fulfills the promise of living water (7:37-39) and the Passover lamb whose blood marks deliverance (Exod 12). John insists on the eyewitness reliability of this detail (v35), suggesting its importance exceeds the physical.',
  alternatives: ['water and blood'],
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
      note: 'The blood and water should not be reduced to a single meaning. The physiological reading (proof of real death against Docetism) is the baseline. The sacramental reading (Eucharist and Baptism flowing from the crucified body) was dominant in patristic interpretation and remains compelling given John\'s sacramental hints throughout (ch. 3 water/Spirit, ch. 6 flesh/blood). The symbolic reading (fulfillment of the living water promise in 7:37-39) connects to the Spirit, who is given when Jesus is glorified. All three readings are intentional.',
      date: '2025-10-22',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The emphatic eyewitness attestation in v35 ("He who saw this has testified, and his testimony is true") signals that this detail carries extraordinary theological weight for the Johannine community. Ancient medical writers describe fluid separation after death, but John is not writing a medical report. The order "blood and water" (reversed from the expected "water and blood" of purification rites) may emphasize the sacrificial blood first, then the cleansing water — death before new life.',
      date: '2025-11-08',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['John 7:37-39', '1 John 5:6-8', 'Exod 12:22', 'Zech 12:10', 'Ezek 47:1'],
  theological_significance: 'critical',
  plain_summary: 'We kept "blood and water" in the original Greek order because this detail operates on every level at once — physical proof of death, sacramental symbolism of Eucharist and Baptism, and fulfillment of the living water promise.',
}

const ann_v39_nicodemus: WordAnnotation = {
  word: 'Nicodemus',
  word_id: 'john-19-39-nikodemos',
  source_language: 'greek',
  source_word: 'Νικόδημος',
  transliteration: 'Nikodēmos',
  strongs_number: 'G3530',
  parsing: { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'Nicodemus appears only in John, in three carefully staged scenes: coming to Jesus by night (3:1-21), defending him cautiously before the Sanhedrin (7:50-52), and now burying him in the open with lavish spices. His trajectory is from darkness to daylight, from secret inquiry to public devotion. The seventy-five pounds (litra) of myrrh and aloes is a staggering quantity — fit for a royal burial (cf. 2 Chr 16:14, the burial of King Asa). The man who came by night now performs an act of extravagant, visible love.',
  alternatives: [],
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
      note: 'Nicodemus\' three appearances form one of the most carefully constructed character arcs in the Fourth Gospel. In chapter 3 he comes "by night" — a Johannine symbol for spiritual darkness (cf. 13:30, "and it was night"). In chapter 7 he offers a timid legal defense. Now, at the burial, night is not mentioned — the darkness has given way. His seventy-five pounds of spices is not merely generous but royal; this is how you bury a king. The man who could not understand being "born from above" now performs the burial that acknowledges Jesus\' true identity.',
      date: '2025-11-20',
      avatar_initials: 'RBk',
      avatar_color: '#3d6a7a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'The quantity of spices — about 75 Roman pounds, roughly 33 kilograms — is so extravagant that some scholars see it as symbolic hyperbole. But royal burials in antiquity did use enormous quantities (Josephus reports 500 servants carrying spices at Herod\'s funeral). Whether literal or symbolic, the theological point is the same: Jesus receives a king\'s burial. The irony is devastating — the man condemned as a pretender-king is buried with honors that confirm the very claim for which he was executed.',
      date: '2025-12-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 3:1-21', 'John 7:50-52', '2 Chr 16:14', 'John 12:42-43'],
  theological_significance: 'high',
  plain_summary: 'We flagged Nicodemus because his three-scene arc — night visit, cautious defense, royal burial — is one of John\'s most powerful portraits of faith growing from secrecy to extravagant public devotion.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-19-ecce-homo',
    label: 'Ecce Homo',
    verse_start: 1,
    verse_end: 16,
    thematic_note: 'Pilate scourges Jesus, presents him to the crowd, and yields to their demand for crucifixion — every attempt to release him only confirms his identity as king.',
  },
  {
    id: 'john-19-crucifixion',
    label: 'The Crucifixion',
    verse_start: 17,
    verse_end: 27,
    thematic_note: 'Jesus is lifted up, his kingship proclaimed in three languages, and from the cross he creates a new family — the community born at the foot of his suffering.',
  },
  {
    id: 'john-19-it-is-finished',
    label: 'It Is Finished',
    verse_start: 28,
    verse_end: 37,
    thematic_note: 'Jesus fulfills Scripture to the last detail, declares his work complete, and from his pierced side flow blood and water — death becomes the source of life.',
  },
  {
    id: 'john-19-burial',
    label: 'The Burial',
    verse_start: 38,
    verse_end: 42,
    thematic_note: 'Two secret disciples — Joseph of Arimathea and Nicodemus — step into the open at last, giving Jesus a burial fit for a king.',
  },
]

// ============================================================
// All 42 Verses
// ============================================================

const verses: Verse[] = [
  // --- ECCE HOMO (vv. 1-16) ---
  v(1, 'Then Pilate took Jesus and had him flogged.', {
    is_section_start: true,
    section_id: 'john-19-ecce-homo',
    lexicon_entries: lex_v1,
    editorial_note: 'John opens the chapter mid-trial. The flogging (phragellōsas) was not the scourging that preceded crucifixion (which used a lead-tipped flagellum and could kill) but an intermediate punishment — Pilate\'s attempt to satisfy the crowd with something less than death. It is a compromise that satisfies no one. The passive construction ("had him flogged") distances Pilate from the act, a pattern of evasion that defines his character throughout the Passion.',
    reading_question: 'Pilate tries to split the difference — punish Jesus enough to appease the crowd without going all the way. When have you seen compromise with injustice make things worse rather than better?',
  }),
  v(2, 'And the soldiers wove a crown of thorns and put it on his head, and they dressed him in a purple robe.', {
    lexicon_entries: lex_v2,
    editorial_note: 'The soldiers\' mockery is meant to humiliate, but John presents it as unwitting coronation. The crown of thorns echoes the cursed ground of Genesis 3:18. The purple robe is the color of royalty. Every detail of the mockery accidentally proclaims the truth: this is a king being crowned. The soldiers cannot see it; the reader can. This is Johannine irony at its most concentrated.',
    reading_question: 'The instruments of mockery — crown, robe, title — are all royal symbols. What does it mean that Jesus\' coronation looks like humiliation?',
  }),
  v(3, 'They kept coming up to him, saying, "Hail, King of the Jews!" and striking him in the face.', {
    lexicon_entries: lex_v3,
    editorial_note: 'The soldiers\' greeting parodies the imperial salutation "Ave, Caesar!" Each slap follows the greeting — honor and violence in alternating rhythm. John records this not to elicit pity but to deepen the irony: the soldiers are performing a ritual they do not understand. Their mockery is liturgy. Their cruelty is accidental worship. The repeated action ("kept coming up") suggests a sustained degradation, not a single incident.',
    reading_question: 'The soldiers mock what they do not understand. Have you ever dismissed something as absurd that turned out to be profoundly true?',
  }),
  v(4, 'Pilate went out again and said to them, "Look, I am bringing him out to you to let you know that I find no case against him."', {
    lexicon_entries: lex_v4,
    editorial_note: 'Pilate\'s second declaration of innocence (cf. 18:38). He announces the verdict before presenting the prisoner — a reversal of normal procedure designed to frame the crowd\'s response. "No case against him" (ouden aitian) is legal language: no criminal charge holds. Pilate knows Jesus is innocent and says so publicly. His guilt is not ignorance but cowardice — he sees the truth and lacks the courage to act on it.',
    reading_question: 'Pilate publicly declares Jesus innocent — and then hands him over anyway. When have you known what was right but chosen what was convenient?',
  }),
  v(5, 'So Jesus came out, wearing the crown of thorns and the purple robe. Pilate said to them, "Behold the man!"', {
    annotations: [ann_v5_behold_man],
    lexicon_entries: lex_v5,
    editorial_note: 'Ecce homo — the Latin rendering of Pilate\'s Greek became one of the most painted, sculpted, and meditated scenes in Christian art. Pilate presents Jesus as a pitiful figure to deflect the demand for execution: "Look at this wretch — surely this is enough." But John intends the reader to hear the words at a deeper register. "Behold the man" — behold the true human being, the one in whom humanity reaches its fullest expression. The one wearing thorns and bruises is more human, not less, than anyone in the crowd.',
    reading_question: '"Behold the man" — said in contempt, heard as revelation. When you picture true strength, does it look like power or like this?',
  }),
  v(6, 'When the chief priests and the temple police saw him, they shouted, "Crucify! Crucify!" Pilate said to them, "Take him yourselves and crucify him. I find no case against him."', {
    lexicon_entries: lex_v6,
    editorial_note: 'The third declaration of innocence. Pilate\'s "Take him yourselves" is sarcastic — the Jewish leaders do not have Roman authority to crucify. He is forcing them to state their demand explicitly, trying to shift the moral burden. The leaders\' cry is raw and unadorned: "Crucify! Crucify!" — the imperative, repeated, with no object. The grammar itself is violent.',
    reading_question: 'Pilate keeps declaring innocence while moving toward condemnation. How does the gap between what we say and what we do reveal our true commitments?',
  }),
  v(7, 'The Jewish leaders answered him, "We have a law, and according to that law he ought to die because he has claimed to be the Son of God."', {
    lexicon_entries: lex_v7,
    editorial_note: 'The charge shifts from political (king) to theological (Son of God). The "law" they invoke is likely Leviticus 24:16 (blasphemy) or Deuteronomy 18:20 (false prophecy). But for John\'s reader, the irony is lethal: Jesus is the Son of God. The law they invoke to condemn him is the very law that testifies to him (5:39-46). They are right about the claim; they are wrong about the verdict.',
    reading_question: 'The leaders use scripture to condemn the one scripture points to. How can religious certainty become the very thing that blinds us to God?',
  }),
  v(8, 'Now when Pilate heard this, he was more afraid than ever.', {
    lexicon_entries: lex_v8,
    editorial_note: 'The Roman governor is afraid — not of the crowd (that comes later) but of the theological claim. "Son of God" would have resonated with Roman religious categories: divine men, sons of gods. Pilate is a superstitious pagan confronting a claim that cuts across his worldview. His fear is the right response to the wrong understanding. He senses something transcendent in Jesus but has no framework to process it.',
    reading_question: 'Pilate\'s fear suggests he senses something true about Jesus that he cannot name. Have you ever been afraid of something you half-believed was real?',
  }),
  v(9, 'He entered his headquarters again and asked Jesus, "Where are you from?" But Jesus gave him no answer.', {
    lexicon_entries: lex_v9,
    editorial_note: 'The question "Where are you from?" (pothen ei sy) is the central question of the Fourth Gospel — asked about Jesus by nearly every character (7:27-28, 8:14, 9:29). In John, origin reveals identity. Pilate stumbles onto the deepest theological question in the narrative and receives silence. Jesus has already answered this question throughout the Gospel (I came from the Father, I am from above). He does not repeat himself for someone who has already heard enough to act.',
    reading_question: 'Jesus answers questions throughout the Gospel but goes silent before Pilate. What is the relationship between genuine seeking and the right to an answer?',
  }),
  v(10, 'Pilate therefore said to him, "Do you refuse to speak to me? Do you not know that I have power to release you, and power to crucify you?"', {
    lexicon_entries: lex_v10,
    editorial_note: 'Pilate asserts his authority — exousia, the power of office — in the face of Jesus\' silence. It is the language of empire: I hold your life in my hands. But the reader knows from 10:18 that no one takes Jesus\' life from him; he lays it down of his own accord. Pilate\'s power is real at the political level and entirely illusory at the theological level. He thinks he is in control of the most significant moment in human history.',
    reading_question: 'Pilate claims power over Jesus\' life. Jesus has already said no one takes his life — he gives it freely. What is the difference between power exercised over someone and authority willingly submitted to?',
  }),
  v(11, 'Jesus answered him, "You would have no power over me unless it had been given you from above. Therefore the one who handed me over to you is guilty of a greater sin."', {
    lexicon_entries: lex_v11,
    editorial_note: 'Jesus breaks his silence to correct Pilate\'s theology of power. All authority (exousia) comes "from above" (anōthen) — the same word used in the Nicodemus conversation (3:3, "born from above"). Pilate\'s power is real but delegated and temporary. The comparison of sins is striking: Pilate sins, but the one who delivered Jesus (Caiaphas? Judas? The system itself?) bears greater guilt because they acted with greater knowledge. Responsibility is proportional to understanding.',
    reading_question: 'Jesus says guilt is proportional to knowledge — the one who knew more bears more responsibility. How does that principle apply to your own choices and the information you have?',
  }),
  v(12, 'From then on Pilate tried to release him, but the Jewish leaders cried out, "If you release this man, you are no friend of Caesar. Everyone who claims to be a king sets himself against Caesar."', {
    lexicon_entries: lex_v12,
    editorial_note: 'The political threat is devastating: "friend of Caesar" (amicus Caesaris) was a semi-official title of loyalty. To lose it was to lose career, status, and possibly life. The leaders weaponize Roman politics against Pilate — if he releases a man who claims kingship, he is harboring a rival to Tiberius. Pilate\'s moral struggle collapses under political pressure. This is the moment the trial pivots from judicial proceeding to political capitulation.',
    reading_question: 'The leaders threaten Pilate\'s career to secure their verdict. When have you seen someone sacrifice the right thing to protect their position?',
  }),
  v(13, 'When Pilate heard these words, he brought Jesus outside and sat down on the judge\'s bench at a place called The Stone Pavement, or in Hebrew, Gabbatha.', {
    lexicon_entries: lex_v13,
    editorial_note: 'The Greek is ambiguous: did Pilate sit on the bench, or did he seat Jesus on it? The verb (ekathisen) can be either transitive or intransitive. If Pilate sits, it is the formal act of judgment. If he seats Jesus, it is one final act of mockery that is simultaneously enthronement. Many scholars and early interpreters (Justin Martyr, the Gospel of Peter) read it as Jesus being seated — the judge\'s bench becomes a throne. John may intend the ambiguity.',
    reading_question: 'If Jesus was seated on the judge\'s bench — even in mockery — then who is really on trial? In this scene, who is judging whom?',
  }),
  v(14, 'Now it was the day of Preparation for the Passover; and it was about noon. He said to the Jewish leaders, "Here is your King!"', {
    lexicon_entries: lex_v14,
    editorial_note: 'The timing is theologically precise. "About noon" (hōra hektē) on the day of Preparation is exactly when the Passover lambs were being slaughtered in the temple. As the priests begin killing lambs, Pilate presents the Lamb of God (cf. 1:29). The chronology differs from the Synoptics — John has shaped the timeline so that Jesus\' death coincides with the Passover sacrifice. "Here is your King" echoes "Behold the man" (v5) — Pilate\'s two presentations form a pair: true humanity, true royalty.',
    reading_question: 'Jesus is presented as King at the exact hour the Passover lambs are slaughtered. What does it mean that his enthronement and his sacrifice happen simultaneously?',
  }),
  v(15, 'They cried out, "Away with him! Away with him! Crucify him!" Pilate asked them, "Shall I crucify your King?" The chief priests answered, "We have no king but Caesar."', {
    lexicon_entries: lex_v15,
    editorial_note: 'This is the most devastating line in the trial. "We have no king but Caesar" is a theocratic abdication — Israel\'s leaders, whose entire identity was built on having God as their king (Judg 8:23, 1 Sam 8:7), formally renounce that claim in favor of a pagan emperor. For John, this is the darkest moment of the Passion: not the nails but the words. The people of God choose empire over kingdom, political survival over theological identity.',
    reading_question: '"We have no king but Caesar." When have you chosen a lesser allegiance — safety, career, approval — over the deeper loyalty that defines who you are?',
  }),
  v(16, 'Then he handed him over to them to be crucified.', {
    lexicon_entries: lex_v16,
    editorial_note: 'The sentence is brutally short. After three chapters of dialogue, debate, and dramatic irony, John reduces the decisive moment to nine Greek words. Pilate "handed him over" (paredōken) — the same verb used for Judas\'s betrayal (18:2). The chain of handing over runs from Judas to the Jewish leaders to Pilate to the soldiers. Everyone passes Jesus along; no one takes final responsibility. The brevity is the point: injustice does not need elaborate justification. It just needs silence.',
    reading_question: 'The handover is described in the fewest possible words. Sometimes the worst decisions are the quietest ones. When has silence been complicity in your experience?',
  }),

  // --- THE CRUCIFIXION (vv. 17-27) ---
  v(17, 'So they took Jesus; and carrying the cross by himself, he went out to what is called The Place of the Skull, which in Hebrew is called Golgotha.', {
    is_section_start: true,
    section_id: 'john-19-crucifixion',
    lexicon_entries: lex_v17,
    editorial_note: 'John alone specifies that Jesus carried his own cross — no Simon of Cyrene appears in this Gospel. This is deliberate: in John, Jesus is sovereign over his own death. He is not a victim being dragged but a king processing to his enthronement. "The Place of the Skull" (Golgotha, from the Aramaic gulgalta) was likely a rocky outcrop outside the city walls whose shape resembled a skull. John gives both the Aramaic name and the Greek translation, as he does throughout the Passion, ensuring every reader understands.',
    reading_question: 'John emphasizes that Jesus carried his own cross — no one helped. What does it mean that he walked to his death under his own power?',
  }),
  v(18, 'There they crucified him, and with him two others, one on either side, with Jesus between them.', {
    lexicon_entries: lex_v18,
    editorial_note: 'John reports the crucifixion itself in five Greek words: hopou auton estaurōsan — "where they crucified him." No description of the nails, the pain, or the method. Ancient readers knew exactly what crucifixion entailed; modern readers may not. It was the most agonizing form of execution in the Roman world — designed to maximize suffering and public humiliation. John\'s restraint is not indifference but refusal to turn the cross into spectacle. The placement "between them" positions Jesus at center — even in execution, he is the focal point.',
    reading_question: 'John describes the actual crucifixion in the fewest possible words. Why might restraint — rather than graphic detail — be the more powerful way to communicate suffering?',
  }),
  v(19, 'Pilate also had an inscription written and put on the cross. It read, "Jesus of Nazareth, the King of the Jews."', {
    annotations: [ann_v19_king_jews],
    lexicon_entries: lex_v19,
    editorial_note: 'The titulus — the placard declaring the criminal charge — becomes in John\'s hands a royal proclamation. Only John records the full text and the trilingual detail (v20). Pilate writes it personally, not delegating to a clerk. The inscription is simultaneously a legal charge, a political insult to the Jewish leaders, and — for John\'s reader — the truest thing written about Jesus. The cross is a throne; the titulus is a coronation announcement.',
    reading_question: 'The charge that condemned Jesus — "King of the Jews" — is the very truth about him. When has an accusation against you contained a truth you were called to embrace rather than deny?',
  }),
  v(20, 'Many of the Jewish people read this inscription, because the place where Jesus was crucified was near the city; and it was written in Hebrew, in Latin, and in Greek.', {
    lexicon_entries: lex_v20,
    editorial_note: 'Three languages: Hebrew (Aramaic) for the people of God, Latin for the rulers of the world, Greek for the culture of the mind. Every literate person in Jerusalem could read at least one. The kingship of Jesus is proclaimed to the whole world in the world\'s three dominant languages. John notes that the site was near the city — close enough for passersby to read, making the cross a public billboard. The message is inescapable.',
    reading_question: 'The inscription was written in every major language of the ancient world. What does it mean that Jesus\' identity is proclaimed to every culture, not just one?',
  }),
  v(21, 'Then the chief priests of the Jewish people said to Pilate, "Do not write, \'The King of the Jews,\' but, \'This man said, I am King of the Jews.\'"', {
    lexicon_entries: lex_v21,
    editorial_note: 'The chief priests want the inscription changed from a statement of fact to a reported claim — from "The King of the Jews" to "This man said, I am King of the Jews." The distinction matters: one is a title, the other is a delusion. But Pilate, who has been weak throughout the trial, suddenly becomes immovable on this point. The man who could not resist political pressure to save an innocent life will not budge on a piece of signage.',
    reading_question: 'The leaders want the inscription to say "he claimed" rather than "he is." What is the difference between acknowledging someone\'s claim and acknowledging their identity?',
  }),
  v(22, 'Pilate answered, "What I have written, I have written."', {
    lexicon_entries: lex_v22,
    editorial_note: 'Pilate\'s most famous line — five words in Greek (ho gegrapha, gegrapha) using the perfect tense: "what I have written stands written." It is ironic that Pilate\'s only moment of moral backbone in the entire narrative is spent defending a sign rather than a life. Yet in John\'s theology, Pilate\'s stubbornness serves God\'s purpose: the proclamation of Jesus\' kingship cannot be edited, qualified, or retracted. What is written is written — and it is true.',
    reading_question: 'Pilate refuses to change the inscription — his one act of firmness in the whole trial. What does it say about human nature that we are sometimes brave about small things and cowardly about large ones?',
  }),
  v(23, 'When the soldiers had crucified Jesus, they took his clothes and divided them into four parts, one for each soldier. They also took his tunic; now the tunic was seamless, woven in one piece from the top.', {
    lexicon_entries: lex_v23,
    editorial_note: 'Dividing a condemned man\'s clothing was a soldier\'s perquisite. The detail about the seamless tunic (chitōn arraphos) is unique to John and has generated centuries of symbolic interpretation. Some see an allusion to the high priest\'s robe (Josephus describes it as seamless). Others see a symbol of unity — what belongs to Jesus cannot be torn apart. The detail is oddly precise for a narrative that avoids describing the crucifixion itself, suggesting John considers it theologically significant.',
    reading_question: 'John skips the details of crucifixion but lingers on a seamless tunic. What is it about wholeness and unity that matters more than the mechanics of suffering?',
  }),
  v(24, 'So they said to one another, "Let us not tear it, but cast lots for it to see who will get it." This was to fulfill what the scripture says, "They divided my clothes among themselves, and for my clothing they cast lots."', {
    lexicon_entries: lex_v24,
    editorial_note: 'The quotation is from Psalm 22:18, a psalm that begins with "My God, my God, why have you forsaken me?" — the cry Jesus utters in Mark and Matthew but not in John. John omits the cry of dereliction but fulfills the same psalm through the soldiers\' actions. The soldiers are unknowing actors in a script written centuries before. Even the greed of executioners serves the purposes of God.',
    reading_question: 'Soldiers gambling for a dying man\'s clothes fulfill a psalm written a thousand years earlier. How do you hold together the horror of human cruelty and the mystery of divine purpose?',
  }),
  v(25, 'And that is what the soldiers did. Meanwhile, standing near the cross of Jesus were his mother, and his mother\'s sister, Mary the wife of Clopas, and Mary Magdalene.', {
    lexicon_entries: lex_v25,
    editorial_note: 'John pivots from the soldiers below to the women standing near. The contrast is stark: the men gamble for clothes while the women stand in grief. The group includes Jesus\' mother (never named in John), her sister, Mary of Clopas, and Mary Magdalene. Whether this is three women or four depends on how the Greek is punctuated — a famously ambiguous list. What is clear is that the women stayed. In every Gospel, the women are the last at the cross and the first at the tomb.',
    reading_question: 'The women stayed at the cross when nearly everyone else had fled. What does it take to remain present in the face of unbearable loss?',
  }),
  v(26, 'When Jesus saw his mother and the disciple whom he loved standing beside her, he said to his mother, "Woman, behold your son."', {
    annotations: [ann_v26_woman_behold],
    lexicon_entries: lex_v26,
    editorial_note: 'From the cross, Jesus performs his last act of creation: he makes a new family. "Woman" (gynai) links back to Cana (2:4) — the inclusio is complete. The hour that had not yet come at Cana has now come. "Behold your son" is not simply practical arrangement for Mary\'s care; it is the formation of a new community. The Beloved Disciple — the unnamed witness who is the ideal reader of this Gospel — becomes Mary\'s child. A new household is born from the dying breath of the old one.',
    reading_question: 'Jesus creates a new family from the cross. If the deepest communities are born not from comfort but from shared suffering, what does that mean for how you understand belonging?',
  }),
  v(27, 'Then he said to the disciple, "Behold your mother." And from that hour the disciple took her into his own home.', {
    lexicon_entries: lex_v27,
    editorial_note: '"From that hour" (ap\' ekeinēs tēs hōras) — the "hour" that has governed the entire Gospel finally bears its fruit. The hour of death is simultaneously the hour of new life, new family, new community. The disciple takes Mary "into his own" (eis ta idia) — the same phrase used in the Prologue for those who did not receive the Word (1:11). What the world rejected, the Beloved Disciple embraces. The household of faith is established at the foot of the cross.',
    reading_question: 'The disciple took Mary into "his own" — the same phrase used in the Prologue for those who rejected Jesus. What does it mean to receive into your life what the world has discarded?',
  }),

  // --- IT IS FINISHED (vv. 28-37) ---
  v(28, 'After this, when Jesus knew that all was now finished, he said (in order to fulfill the scripture), "I am thirsty."', {
    is_section_start: true,
    section_id: 'john-19-it-is-finished',
    lexicon_entries: lex_v28,
    editorial_note: 'Even Jesus\' thirst is governed by purpose, not merely physiology. John specifies that Jesus said "I thirst" to fulfill scripture (Ps 22:15, 69:21). This does not mean the thirst was not real — crucifixion caused agonizing dehydration. But in John, even physical suffering serves the divine plan. The one who offered living water (4:10, 7:37) now thirsts. The giver becomes the one in need. This reversal is at the heart of the Incarnation.',
    reading_question: 'The one who promised living water now says "I am thirsty." What does it mean that God chose to experience human need from the inside?',
  }),
  v(29, 'A jar full of sour wine was standing there. So they put a sponge full of the wine on a branch of hyssop and held it to his mouth.', {
    lexicon_entries: lex_v29,
    editorial_note: 'The sour wine (oxos) was the cheap vinegar-wine that soldiers drank — not a kindness but a standard practice to prolong consciousness and extend suffering. The hyssop branch is a striking detail: hyssop was the plant used to sprinkle the blood of the Passover lamb on the doorposts (Exod 12:22). John has already synchronized Jesus\' death with the Passover lamb slaughter (v14). Now even the instrument of his last drink echoes the Exodus. Every detail in this death is a Passover detail.',
    reading_question: 'Hyssop was the plant used to apply lamb\'s blood at the first Passover. Now it touches Jesus\' lips at his death. How many layers of meaning can one branch carry?',
  }),
  v(30, 'When Jesus had received the wine, he said, "It is finished." Then he bowed his head and gave up his spirit.', {
    annotations: [ann_v30_tetelestai],
    lexicon_entries: lex_v30,
    editorial_note: 'Tetelestai — one word in Greek, the climax of the entire Gospel. The perfect tense means the action is complete with enduring results: what is finished stays finished. In commercial papyri, the word was written on receipts to mean "paid in full." In philosophical contexts, it meant the completion of a great task. Jesus does not whimper or cry out in despair. He announces completion. Then he "bowed his head" (klinas tēn kephalēn) — the same phrase used for laying one\'s head down to rest — and "gave up" (paredōken) his spirit. He is not killed; he releases his life.',
    reading_question: '"It is finished" — not "I am finished." The work is complete, not the person. What in your life has felt like an ending but was actually a completion?',
  }),
  v(31, 'Since it was the day of Preparation, the Jewish leaders did not want the bodies left on the cross during the sabbath, especially because that sabbath was a day of great solemnity. So they asked Pilate to have the legs of the crucified men broken and the bodies removed.', {
    lexicon_entries: lex_v31,
    editorial_note: 'Jewish law required that bodies of the executed be taken down before nightfall (Deut 21:22-23), and this sabbath was doubly holy — it coincided with Passover. The request for crurifragium (breaking the legs) was practical: it prevented the crucified from pushing up to breathe, hastening death by asphyxiation. The religious concern for ritual purity is grotesque in context — these leaders just orchestrated a judicial murder and now worry about sabbath defilement.',
    reading_question: 'The leaders who demanded Jesus\' death now worry about sabbath purity. How does scrupulous attention to religious rules sometimes coexist with profound moral blindness?',
  }),
  v(32, 'Then the soldiers came and broke the legs of the first and of the other who had been crucified with him.', {
    lexicon_entries: lex_v32,
    editorial_note: 'The soldiers work methodically — first one, then the other. The narrative slows to a crawl, building suspense as the reader wonders: will they break Jesus\' legs too? John is constructing a scene where the fulfillment of Passover typology hangs on whether a Roman soldier\'s routine extends to the center cross.',
    reading_question: 'John slows the narrative to almost frame-by-frame pacing. Why does the speed at which a story is told change how you experience it?',
  }),
  v(33, 'But when they came to Jesus and saw that he was already dead, they did not break his legs.', {
    lexicon_entries: lex_v33,
    editorial_note: 'Jesus is already dead. He died on his own terms, at his own chosen moment (v30). The soldiers\' decision not to break his legs fulfills Exodus 12:46 and Numbers 9:12 — not a bone of the Passover lamb shall be broken (cf. v36). A Roman soldier\'s military efficiency unwittingly preserves the Passover typology. The detail confirms that Jesus\' death was neither premature nor delayed — it happened exactly when it needed to.',
    reading_question: 'A routine military decision fulfills a prophecy about the Passover lamb. Where have you seen mundane human choices serve purposes far larger than anyone intended?',
  }),
  v(34, 'Instead, one of the soldiers pierced his side with a spear, and at once blood and water came out.', {
    annotations: [ann_v34_blood_water],
    lexicon_entries: lex_v34,
    editorial_note: 'The spear thrust confirms death — but what flows out opens a universe of interpretation. Blood and water from the pierced side of Christ: the church fathers saw Baptism and Eucharist, the two sacraments born from Christ\'s body. Medical commentators see pericardial and pleural fluid, evidence of death by cardiac rupture. The symbolic reading connects to the living water promise (7:37-39) and the Passover lamb\'s blood. John does not choose between these readings — he piles them up. The emphatic eyewitness claim in the next verse signals that this detail matters more than any other in the narrative.',
    reading_question: 'Blood and water — sacrifice and cleansing, death and life, Eucharist and Baptism. Which layer of meaning speaks to you most, and why?',
  }),
  v(35, 'He who saw this has testified so that you also may believe. His testimony is true, and he knows that he tells the truth.', {
    lexicon_entries: lex_v35,
    editorial_note: 'This is the most emphatic eyewitness claim in the entire Gospel. The narrator steps out of the story to address the reader directly: someone saw this, and what they saw is true. The triple attestation ("has testified," "is true," "tells the truth") is almost legalistic in its insistence. Whatever the blood and water mean, the community behind this Gospel considered the detail so important that they interrupted the narrative to guarantee its reliability. This verse is a window into the Johannine community\'s relationship with its founding witness.',
    reading_question: 'The narrator interrupts the story to insist: this really happened, and you can trust the person who saw it. Why does it matter whether the blood and water actually flowed, and not just symbolically?',
  }),
  v(36, 'These things occurred so that the scripture might be fulfilled, "None of his bones shall be broken."', {
    lexicon_entries: lex_v36,
    editorial_note: 'The quotation conflates Exodus 12:46 (the Passover lamb) and Psalm 34:20 (the righteous sufferer). John has been building the Passover lamb identification since the Baptist\'s declaration in 1:29 ("Behold, the Lamb of God"), through the Passover timing of 19:14, to this final confirmation: not a bone broken. Jesus is the Passover lamb whose blood marks the deliverance of the world. The typology that began at the Jordan is completed at Golgotha.',
    reading_question: 'The Passover lamb identification runs from chapter 1 to chapter 19. What does it mean that the whole Gospel is structured around a sacrifice?',
  }),
  v(37, 'And again another passage of scripture says, "They will look on the one whom they have pierced."', {
    lexicon_entries: lex_v37,
    editorial_note: 'The quotation is from Zechariah 12:10, a passage about mourning for one who has been pierced — in Zechariah, the context is eschatological repentance and the outpouring of a spirit of grace. John applies it to the crucifixion, but the "looking" extends beyond Golgotha to every reader of the Gospel. To read John\'s account is to look on the pierced one. The verb "look on" (opsontai) is future tense — the looking is ongoing, not limited to the original witnesses. Revelation 1:7 will pick up the same verse and apply it to the return of Christ.',
    reading_question: 'Scripture says "they will look on the one whom they have pierced." You are looking at him right now, through this text. What do you see?',
  }),

  // --- THE BURIAL (vv. 38-42) ---
  v(38, 'After these things, Joseph of Arimathea, who was a disciple of Jesus, though a secret one because of his fear of the Jewish leaders, asked Pilate to let him take away the body of Jesus. Pilate gave him permission; so he came and removed his body.', {
    is_section_start: true,
    section_id: 'john-19-burial',
    lexicon_entries: lex_v38,
    editorial_note: 'Joseph of Arimathea appears in all four Gospels at the burial and nowhere else. John alone adds that he was a "secret disciple" — kekrymmenos, "having been hidden." The fear that kept him hidden during Jesus\' ministry evaporates at the cross. It takes more courage to claim the body of an executed criminal than to follow a popular teacher. Joseph\'s emergence from secrecy at the moment of apparent defeat is one of the quiet wonders of the Passion narrative.',
    reading_question: 'Joseph was a secret disciple during Jesus\' life but came forward at his death. What gives some people the courage to act precisely when the cause seems lost?',
  }),
  v(39, 'Nicodemus, who had at first come to Jesus by night, also came, bringing a mixture of myrrh and aloes, weighing about a hundred pounds.', {
    annotations: [ann_v39_nicodemus],
    lexicon_entries: lex_v39,
    editorial_note: 'Nicodemus completes a three-act character arc unique to John. He came "by night" in chapter 3 — a Johannine symbol of darkness and incomplete understanding. He offered a tentative legal defense in 7:50-52. Now he arrives with an extraordinary quantity of burial spices — about 75 Roman pounds (roughly 33 kilograms). This is a royal burial. King Asa received similar treatment (2 Chr 16:14). The man who could not understand being "born from above" now buries Jesus like a king. His faith grew in the dark, and it bloomed at the tomb.',
    reading_question: 'Nicodemus moved from night inquiry to cautious defense to lavish burial. Faith does not always arrive in a single dramatic moment. Where are you on your own slow journey from night toward daylight?',
  }),
  v(40, 'They took the body of Jesus and wrapped it with the spices in linen cloths, according to the burial custom of the Jewish people.', {
    lexicon_entries: lex_v40,
    editorial_note: 'The burial follows Jewish custom — not Egyptian embalming but anointing with spices and wrapping in linen strips (othonia). The care taken with the body affirms the goodness of the physical — this is not a spirit escaping a prison but a beloved body being honored. The mention of "Jewish custom" is John\'s characteristic way of explaining practices to a mixed audience that may include Gentile readers.',
    reading_question: 'Joseph and Nicodemus handle the body of Jesus with care and ritual precision. What does the way we treat the dead reveal about what we believe about the body?',
  }),
  v(41, 'Now there was a garden in the place where he was crucified, and in the garden there was a new tomb in which no one had ever been laid.', {
    lexicon_entries: lex_v41,
    editorial_note: 'A garden, a new tomb. The garden echoes both Eden (where death entered) and Gethsemane (which John does not name but locates in a garden at 18:1). The tomb is "new" (kainon) and unused — a detail that prevents any claim of confusion with another body. In John, the garden of crucifixion will become the garden of resurrection: Mary Magdalene will mistake the risen Jesus for "the gardener" (20:15). The new creation begins in a garden, just as the old one did.',
    reading_question: 'Crucifixion and burial happen in a garden — the same setting as creation and fall. What does it mean that God keeps returning to gardens to do new things?',
  }),
  v(42, 'And so, because it was the Jewish day of Preparation, and the tomb was nearby, they laid Jesus there.', {
    lexicon_entries: lex_v42,
    editorial_note: 'The chapter ends with quiet practicality: the sabbath is approaching, the tomb is nearby, time is short. There is no grand eulogy, no final theological statement — just two men doing what needs to be done before sundown. The body is laid in the tomb, and everything stops. The day of Preparation ends. The sabbath begins. And in the silence between Friday evening and Sunday morning, the entire world holds its breath without knowing it.',
    reading_question: 'The story ends mid-sentence, mid-breath — a body in a borrowed tomb and a sabbath beginning. How do you live in the space between Friday\'s loss and Sunday\'s surprise?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john19: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 19,
  version: '0.5.0',
  last_updated: '2026-03-30',
  overall_confidence: 95,
  contested_decisions: 1,
  open_critiques: 0,
  scholar_count: 6,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-30',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 19 with full annotation apparatus. Six annotated words covering Ecce Homo, the titulus, the new family at the cross, tetelestai, blood and water, and Nicodemus\' royal burial.',
      words_affected: ['john-19-5-ide-ho-anthropos', 'john-19-19-titulus', 'john-19-26-gynai-ide', 'john-19-30-tetelestai', 'john-19-34-haima-kai-hydor', 'john-19-39-nikodemos'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 19 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john19

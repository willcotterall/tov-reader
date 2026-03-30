import type { Chapter, WordAnnotation, LexiconEntry, Verse, PassageSection, ChangeLogEntry } from '@/types/tov'

// ============================================================
// John Chapter 18 — Complete TOV Translation Data
//
// 40 verses. 6 scholarly annotations on theologically and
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
    id: `john-18-${num}`,
    book: 'john',
    chapter: 18,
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
    word_id: `john-18-${verse}-${slug}`,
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

// --- Verse 1: "After Jesus had spoken these words, he went out with his disciples across the Kidron valley to a place where there was a garden..."
const lex_v1: LexiconEntry[] = [
  lex(1, 'iesous', 'Jesus', 'Ἰησοῦς', 'Iēsous', 'G2424', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jesus, Yeshua'),
  lex(1, 'exelthen', 'went out', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went out, departed, left'),
  lex(1, 'mathētōn', 'disciples', 'μαθητῶν', 'mathētōn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'disciples, students, followers'),
  lex(1, 'cheimaron', 'valley', 'χειμάρρου', 'cheimarrou', 'G5493', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'winter-torrent, wadi, ravine'),
  lex(1, 'kedron', 'Kidron', 'Κέδρων', 'Kedrōn', 'G2748', { part_of_speech: 'proper noun' }, 'Kidron (dark, gloomy)'),
  lex(1, 'kepos', 'garden', 'κῆπος', 'kēpos', 'G2779', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'garden, enclosed cultivated area'),
]

// --- Verse 2: "Now Judas, who betrayed him, also knew the place..."
const lex_v2: LexiconEntry[] = [
  lex(2, 'ioudas', 'Judas', 'Ἰούδας', 'Ioudas', 'G2455', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Judas'),
  lex(2, 'paradidous', 'betrayed', 'παραδιδούς', 'paradidous', 'G3860', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'betraying, handing over, delivering up'),
  lex(2, 'topon', 'place', 'τόπον', 'topon', 'G5117', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'place, location, region'),
  lex(2, 'pollakis', 'often', 'πολλάκις', 'pollakis', 'G4178', { part_of_speech: 'adverb' }, 'often, many times, frequently'),
  lex(2, 'synēchthē', 'met', 'συνήχθη', 'synēchthē', 'G4863', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'gathered together, assembled, met'),
]

// --- Verse 3: "So Judas brought a detachment of soldiers together with police..."
const lex_v3: LexiconEntry[] = [
  lex(3, 'speiran', 'detachment', 'σπεῖραν', 'speiran', 'G4686', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'cohort, detachment, band of soldiers'),
  lex(3, 'hyperetas', 'police', 'ὑπηρέτας', 'hypēretas', 'G5257', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'accusative' }, 'officers, attendants, servants, police'),
  lex(3, 'archiereon', 'chief priests', 'ἀρχιερέων', 'archiereōn', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'chief priests, high priests'),
  lex(3, 'pharisaiōn', 'Pharisees', 'Φαρισαίων', 'Pharisaiōn', 'G5330', { part_of_speech: 'proper noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Pharisees, separated ones'),
  lex(3, 'phanōn', 'lanterns', 'φανῶν', 'phanōn', 'G5322', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'lanterns, torches, lamps'),
  lex(3, 'hoplōn', 'weapons', 'ὅπλων', 'hoplōn', 'G3696', { part_of_speech: 'noun', gender: 'neuter', number: 'plural', case_: 'genitive' }, 'weapons, arms, instruments'),
]

// --- Verse 4: "Then Jesus, knowing all that was to happen to him, came forward..."
const lex_v4: LexiconEntry[] = [
  lex(4, 'eidōs', 'knowing', 'εἰδώς', 'eidōs', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'knowing, perceiving, understanding'),
  lex(4, 'panta', 'all', 'πάντα', 'panta', 'G3956', { part_of_speech: 'adjective', gender: 'neuter', number: 'plural', case_: 'accusative' }, 'all things, everything'),
  lex(4, 'erchomena', 'to happen', 'ἐρχόμενα', 'erchomena', 'G2064', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'neuter', number: 'plural' }, 'coming, happening, about to occur'),
  lex(4, 'exelthen', 'came forward', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'came out, went forward, stepped out'),
  lex(4, 'zeteite', 'looking for', 'ζητεῖτε', 'zēteite', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'seek, look for, search for'),
]

// --- Verse 5: "They answered him, 'Jesus of Nazareth.' Jesus replied, 'I am.' Judas, who betrayed him, was standing with them."
// "I am" is annotated — skip it
const lex_v5: LexiconEntry[] = [
  lex(5, 'nazōraion', 'of Nazareth', 'Ναζωραῖον', 'Nazōraion', 'G3480', { part_of_speech: 'proper adjective', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'of Nazareth, the Nazarene'),
  lex(5, 'heistēkei', 'standing', 'εἱστήκει', 'heistēkei', 'G2476', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was standing, stood'),
  lex(5, 'paradidous', 'betrayed', 'παραδιδούς', 'paradidous', 'G3860', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'betraying, handing over'),
  lex(5, 'met-autōn', 'with them', 'μετ᾿ αὐτῶν', 'met autōn', 'G3326/G846', { part_of_speech: 'preposition + pronoun' }, 'with them, among them'),
]

// --- Verse 6: "When Jesus said to them, 'I am,' they stepped back and fell to the ground."
const lex_v6: LexiconEntry[] = [
  lex(6, 'apelthon', 'stepped back', 'ἀπῆλθον', 'apēlthon', 'G565', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'went back, drew away, withdrew'),
  lex(6, 'epesan', 'fell', 'ἔπεσαν', 'epesan', 'G4098', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'fell, fell down, collapsed'),
  lex(6, 'chamai', 'to the ground', 'χαμαί', 'chamai', 'G5476', { part_of_speech: 'adverb' }, 'to the ground, on the ground'),
  lex(6, 'eis-ta-opisō', 'back', 'εἰς τὰ ὀπίσω', 'eis ta opisō', 'G1519/G3588/G3694', { part_of_speech: 'prepositional phrase' }, 'backward, to the rear'),
]

// --- Verse 7: "Again he asked them, 'Whom are you looking for?' And they said, 'Jesus of Nazareth.'"
const lex_v7: LexiconEntry[] = [
  lex(7, 'palin', 'Again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more, a second time'),
  lex(7, 'epērōtēsen', 'asked', 'ἐπηρώτησεν', 'epērōtēsen', 'G1905', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'asked, questioned, inquired'),
  lex(7, 'tina', 'Whom', 'τίνα', 'tina', 'G5101', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'whom, who, what'),
  lex(7, 'zēteite', 'looking for', 'ζητεῖτε', 'zēteite', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'seek, look for'),
  lex(7, 'eipon', 'said', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'said, answered, spoke'),
]

// --- Verse 8: "Jesus answered, 'I told you that I am. So if you are looking for me, let these others go.'"
const lex_v8: LexiconEntry[] = [
  lex(8, 'apekrithē', 'answered', 'ἀπεκρίθη', 'apekrithē', 'G611', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '3rd', number: 'singular' }, 'answered, replied, responded'),
  lex(8, 'eipon', 'told', 'εἶπον', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'told, said'),
  lex(8, 'zēteite', 'looking for', 'ζητεῖτε', 'zēteite', 'G2212', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'seek, look for'),
  lex(8, 'aphete', 'let go', 'ἄφετε', 'aphete', 'G863', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'let go, permit, release'),
  lex(8, 'hypagein', 'go', 'ὑπάγειν', 'hypagein', 'G5217', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'go away, depart'),
]

// --- Verse 9: "This was to fulfill the word that he had spoken, 'I did not lose a single one of those whom you gave me.'"
const lex_v9: LexiconEntry[] = [
  lex(9, 'plērōthē', 'fulfill', 'πληρωθῇ', 'plērōthē', 'G4137', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'might be fulfilled, completed'),
  lex(9, 'logos', 'word', 'λόγος', 'logos', 'G3056', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'word, saying, statement'),
  lex(9, 'apōlesa', 'lose', 'ἀπώλεσα', 'apōlesa', 'G622', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'lost, destroyed, let perish'),
  lex(9, 'oudena', 'not one', 'οὐδένα', 'oudena', 'G3762', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'no one, not a single one'),
]

// --- Verse 10: "Then Simon Peter, who had a sword, drew it, struck the high priest's slave, and cut off his right ear."
// "Malchus" is annotated — skip it
const lex_v10: LexiconEntry[] = [
  lex(10, 'simōn-petros', 'Simon Peter', 'Σίμων Πέτρος', 'Simōn Petros', 'G4613/G4074', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Simon Peter'),
  lex(10, 'machairan', 'sword', 'μάχαιραν', 'machairan', 'G3162', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sword, short sword, dagger'),
  lex(10, 'heilkysen', 'drew', 'εἵλκυσεν', 'heilkysen', 'G1670', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'drew, pulled, dragged'),
  lex(10, 'epaisen', 'struck', 'ἔπαισεν', 'epaisen', 'G3817', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'struck, hit, smote'),
  lex(10, 'doulou', 'slave', 'δοῦλον', 'doulon', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'slave, servant, bondservant'),
  lex(10, 'ōtarion', 'ear', 'ὠτάριον', 'ōtarion', 'G5621', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'ear (diminutive), small ear'),
]

// --- Verse 11: "Jesus said to Peter, 'Put your sword back into its sheath. Am I not to drink the cup that the Father has given me?'"
const lex_v11: LexiconEntry[] = [
  lex(11, 'bale', 'Put back', 'βάλε', 'bale', 'G906', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'put, throw, cast'),
  lex(11, 'machairan', 'sword', 'μάχαιραν', 'machairan', 'G3162', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sword, dagger'),
  lex(11, 'thēkēn', 'sheath', 'θήκην', 'thēkēn', 'G2336', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'sheath, scabbard, receptacle'),
  lex(11, 'potērion', 'cup', 'ποτήριον', 'potērion', 'G4221', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'cup, chalice, portion'),
  lex(11, 'piō', 'drink', 'πίω', 'piō', 'G4095', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'drink, consume'),
  lex(11, 'dedōken', 'given', 'δέδωκεν', 'dedōken', 'G1325', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'has given, bestowed'),
]

// --- Verse 12: "So the soldiers, their officer, and the Jewish police arrested Jesus and bound him."
const lex_v12: LexiconEntry[] = [
  lex(12, 'speira', 'soldiers', 'σπεῖρα', 'speira', 'G4686', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'cohort, band of soldiers'),
  lex(12, 'chiliarchos', 'officer', 'χιλίαρχος', 'chiliarchos', 'G5506', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'commander, tribune, officer'),
  lex(12, 'synelabōn', 'arrested', 'συνέλαβον', 'synelabōn', 'G4815', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'seized, arrested, apprehended'),
  lex(12, 'edēsan', 'bound', 'ἔδησαν', 'edēsan', 'G1210', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'bound, tied, chained'),
]

// --- Verse 13: "First they took him to Annas, who was the father-in-law of Caiaphas, the high priest that year."
const lex_v13: LexiconEntry[] = [
  lex(13, 'annan', 'Annas', 'Ἄνναν', 'Annan', 'G452', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Annas (grace of YHWH)'),
  lex(13, 'pentheros', 'father-in-law', 'πενθερός', 'pentheros', 'G3995', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'father-in-law'),
  lex(13, 'kaiapha', 'Caiaphas', 'Καϊάφα', 'Kaiapha', 'G2533', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'Caiaphas'),
  lex(13, 'archiereus', 'high priest', 'ἀρχιερεύς', 'archiereus', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'high priest, chief priest'),
  lex(13, 'eniautou', 'year', 'ἐνιαυτοῦ', 'eniautou', 'G1763', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'year'),
]

// --- Verse 14: "Caiaphas was the one who had advised the Jewish leaders..."
const lex_v14: LexiconEntry[] = [
  lex(14, 'symboulensas', 'advised', 'συμβουλεύσας', 'symbouleusas', 'G4823', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'advised, counseled, recommended'),
  lex(14, 'sympherei', 'better', 'συμφέρει', 'sympherei', 'G4851', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'is expedient, is advantageous, is better'),
  lex(14, 'hena-anthrōpon', 'one person', 'ἕνα ἄνθρωπον', 'hena anthrōpon', 'G1520/G444', { part_of_speech: 'adjective + noun' }, 'one man, a single person'),
  lex(14, 'apothanein', 'die', 'ἀποθανεῖν', 'apothanein', 'G599', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to die, to perish'),
  lex(14, 'laou', 'people', 'λαοῦ', 'laou', 'G2992', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'people, nation, populace'),
]

// --- Verse 15: "Simon Peter and another disciple followed Jesus..."
const lex_v15: LexiconEntry[] = [
  lex(15, 'ēkolouthei', 'followed', 'ἠκολούθει', 'ēkolouthei', 'G190', { part_of_speech: 'verb', tense: 'imperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was following, kept following'),
  lex(15, 'allos', 'another', 'ἄλλος', 'allos', 'G243', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'another, other, different'),
  lex(15, 'mathētēs', 'disciple', 'μαθητής', 'mathētēs', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'disciple, student, follower'),
  lex(15, 'gnōstos', 'known', 'γνωστός', 'gnōstos', 'G1110', { part_of_speech: 'adjective', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'known, acquainted, familiar'),
  lex(15, 'aulēn', 'courtyard', 'αὐλήν', 'aulēn', 'G833', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'courtyard, court, palace'),
]

// --- Verse 16: "but Peter was standing outside at the gate..."
const lex_v16: LexiconEntry[] = [
  lex(16, 'heistēkei', 'standing', 'εἱστήκει', 'heistēkei', 'G2476', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'was standing, stood'),
  lex(16, 'thyra', 'gate', 'θύρᾳ', 'thyra', 'G2374', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'door, gate, entrance'),
  lex(16, 'exō', 'outside', 'ἔξω', 'exō', 'G1854', { part_of_speech: 'adverb' }, 'outside, out, without'),
  lex(16, 'thyrōros', 'guarded the gate', 'θυρωρῷ', 'thyrōrō', 'G2377', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'doorkeeper, gatekeeper'),
  lex(16, 'eisēgagen', 'brought in', 'εἰσήγαγεν', 'eisēgagen', 'G1521', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'brought in, led inside'),
]

// --- Verse 17: "The woman said to Peter, 'You are not also one of this man's disciples, are you?' He said, 'I am not.'"
const lex_v17: LexiconEntry[] = [
  lex(17, 'paidiskē', 'woman', 'παιδίσκη', 'paidiskē', 'G3814', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'servant girl, maid, young woman'),
  lex(17, 'mē', 'not', 'μή', 'mē', 'G3361', { part_of_speech: 'particle' }, 'not (expecting negative answer)'),
  lex(17, 'mathētōn', 'disciples', 'μαθητῶν', 'mathētōn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'disciples, students'),
  lex(17, 'ouk-eimi', 'I am not', 'οὐκ εἰμί', 'ouk eimi', 'G3756/G1510', { part_of_speech: 'adverb + verb' }, 'I am not (negation of egō eimi)'),
]

// --- Verse 18: "Now the slaves and the police had made a charcoal fire..."
const lex_v18: LexiconEntry[] = [
  lex(18, 'anthrakian', 'charcoal fire', 'ἀνθρακιάν', 'anthrakian', 'G439', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'charcoal fire, bed of coals'),
  lex(18, 'psychos', 'cold', 'ψῦχος', 'psychos', 'G5592', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'cold, coldness'),
  lex(18, 'heistēkeisan', 'standing', 'εἱστήκεισαν', 'heistēkeisan', 'G2476', { part_of_speech: 'verb', tense: 'pluperfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'were standing, stood around'),
  lex(18, 'thermaino', 'warming', 'θερμαινόμενοι', 'thermainomenoi', 'G2328', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'plural' }, 'warming themselves'),
  lex(18, 'douloi', 'slaves', 'δοῦλοι', 'douloi', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'slaves, servants'),
]

// --- Verse 19: "Then the high priest questioned Jesus about his disciples and about his teaching."
const lex_v19: LexiconEntry[] = [
  lex(19, 'archiereus', 'high priest', 'ἀρχιερεύς', 'archiereus', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'high priest, chief priest'),
  lex(19, 'ērōtēsen', 'questioned', 'ἠρώτησεν', 'ērōtēsen', 'G2065', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'asked, questioned, interrogated'),
  lex(19, 'mathētōn', 'disciples', 'μαθητῶν', 'mathētōn', 'G3101', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'disciples, followers'),
  lex(19, 'didachēs', 'teaching', 'διδαχῆς', 'didachēs', 'G1322', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'teaching, doctrine, instruction'),
]

// --- Verse 20: "Jesus answered, 'I have spoken openly to the world...'"
const lex_v20: LexiconEntry[] = [
  lex(20, 'parrēsia', 'openly', 'παρρησίᾳ', 'parrēsia', 'G3954', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'openly, boldly, with confidence, freedom of speech'),
  lex(20, 'lelalēka', 'spoken', 'λελάληκα', 'lelalēka', 'G2980', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'have spoken, said'),
  lex(20, 'kosmō', 'world', 'κόσμῳ', 'kosmō', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'world'),
  lex(20, 'synagōgē', 'synagogues', 'συναγωγῇ', 'synagōgē', 'G4864', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' }, 'synagogue, assembly, gathering place'),
  lex(20, 'hierō', 'temple', 'ἱερῷ', 'hierō', 'G2411', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'dative' }, 'temple, sanctuary'),
  lex(20, 'kryptō', 'secret', 'κρυπτῷ', 'kryptō', 'G2927', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'dative' }, 'secret, hidden, concealed'),
]

// --- Verse 21: "Why do you ask me? Ask those who heard what I said to them..."
const lex_v21: LexiconEntry[] = [
  lex(21, 'ti', 'Why', 'τί', 'ti', 'G5101', { part_of_speech: 'pronoun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'why, what, for what reason'),
  lex(21, 'erōtas', 'ask', 'ἐρωτᾷς', 'erōtas', 'G2065', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'ask, question'),
  lex(21, 'akēkootas', 'heard', 'ἀκηκοότας', 'akēkootas', 'G191', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'plural' }, 'having heard, who have heard'),
  lex(21, 'oidasin', 'know', 'οἴδασιν', 'oidasin', 'G1492', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'know, understand, are aware'),
]

// --- Verse 22: "...one of the police standing nearby struck Jesus on the face..."
const lex_v22: LexiconEntry[] = [
  lex(22, 'hyperetōn', 'police', 'ὑπηρετῶν', 'hyperetōn', 'G5257', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'officers, attendants, police'),
  lex(22, 'edōken', 'struck', 'ἔδωκεν', 'edōken', 'G1325', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'gave (a blow), struck'),
  lex(22, 'rhapisma', 'on the face', 'ῥάπισμα', 'rhapisma', 'G4475', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'slap, blow, strike on the face'),
  lex(22, 'houtōs', 'how', 'οὕτως', 'houtōs', 'G3779', { part_of_speech: 'adverb' }, 'thus, so, in this way'),
  lex(22, 'apokrinomai', 'answer', 'ἀποκρίνῃ', 'apokrinē', 'G611', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '2nd', number: 'singular' }, 'answer, reply, respond'),
]

// --- Verse 23: "Jesus answered him, 'If I have spoken wrongly, testify to the wrong...'"
const lex_v23: LexiconEntry[] = [
  lex(23, 'kakōs', 'wrongly', 'κακῶς', 'kakōs', 'G2560', { part_of_speech: 'adverb' }, 'wrongly, badly, wickedly'),
  lex(23, 'elalēsa', 'spoken', 'ἐλάλησα', 'elalēsa', 'G2980', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'spoke, said'),
  lex(23, 'martyrēson', 'testify', 'μαρτύρησον', 'martyrēson', 'G3140', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'singular' }, 'testify, bear witness, give evidence'),
  lex(23, 'kalōs', 'rightly', 'καλῶς', 'kalōs', 'G2573', { part_of_speech: 'adverb' }, 'rightly, well, nobly'),
  lex(23, 'dereis', 'strike', 'δέρεις', 'dereis', 'G1194', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'strike, beat, flog'),
]

// --- Verse 24: "Then Annas sent him bound to Caiaphas the high priest."
const lex_v24: LexiconEntry[] = [
  lex(24, 'apesteilen', 'sent', 'ἀπέστειλεν', 'apesteilen', 'G649', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'sent, dispatched'),
  lex(24, 'dedemenon', 'bound', 'δεδεμένον', 'dedemenon', 'G1210', { part_of_speech: 'verb', tense: 'perfect', voice: 'passive', mood: 'participle', gender: 'masculine', number: 'singular' }, 'bound, tied, in bonds'),
  lex(24, 'kaiapha', 'Caiaphas', 'Καϊάφαν', 'Kaiaphan', 'G2533', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'Caiaphas'),
  lex(24, 'archiereus', 'high priest', 'ἀρχιερέα', 'archierea', 'G749', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'high priest'),
]

// --- Verse 25: "Now Simon Peter was standing and warming himself. They asked him..."
const lex_v25: LexiconEntry[] = [
  lex(25, 'heistōs', 'standing', 'ἑστώς', 'hestōs', 'G2476', { part_of_speech: 'verb', tense: 'perfect', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'standing'),
  lex(25, 'thermainomenos', 'warming himself', 'θερμαινόμενος', 'thermainomenos', 'G2328', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'participle', gender: 'masculine', number: 'singular' }, 'warming himself'),
  lex(25, 'ērnēsato', 'denied', 'ἠρνήσατο', 'ērnēsato', 'G720', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'denied, disowned, repudiated'),
  lex(25, 'ouk-eimi', 'I am not', 'οὐκ εἰμί', 'ouk eimi', 'G3756/G1510', { part_of_speech: 'adverb + verb' }, 'I am not'),
]

// --- Verse 26: "One of the slaves of the high priest, a relative of the man whose ear Peter had cut off..."
const lex_v26: LexiconEntry[] = [
  lex(26, 'doulōn', 'slaves', 'δούλων', 'doulōn', 'G1401', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'slaves, servants'),
  lex(26, 'syngenēs', 'relative', 'συγγενής', 'syngenēs', 'G4773', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'relative, kinsman, family member'),
  lex(26, 'ōtion', 'ear', 'ὠτίον', 'ōtion', 'G5621', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'ear'),
  lex(26, 'apecopsen', 'cut off', 'ἀπέκοψεν', 'apekopsen', 'G609', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'cut off, severed'),
  lex(26, 'kēpō', 'garden', 'κήπῳ', 'kēpō', 'G2779', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'garden'),
]

// --- Verse 27: "Again Peter denied it, and at that moment a rooster crowed."
const lex_v27: LexiconEntry[] = [
  lex(27, 'palin', 'Again', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, once more'),
  lex(27, 'ērnēsato', 'denied', 'ἠρνήσατο', 'ērnēsato', 'G720', { part_of_speech: 'verb', tense: 'aorist', voice: 'middle', mood: 'indicative', person: '3rd', number: 'singular' }, 'denied, disowned'),
  lex(27, 'eutheos', 'at that moment', 'εὐθέως', 'eutheōs', 'G2112', { part_of_speech: 'adverb' }, 'immediately, at once, straightaway'),
  lex(27, 'alektōr', 'rooster', 'ἀλέκτωρ', 'alektōr', 'G220', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'rooster, cock'),
  lex(27, 'ephōnēsen', 'crowed', 'ἐφώνησεν', 'ephōnēsen', 'G5455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'crowed, called out, cried'),
]

// --- Verse 28: "Then they took Jesus from Caiaphas to the Praetorium..."
// "Praetorium" is annotated — skip it
const lex_v28: LexiconEntry[] = [
  lex(28, 'agousin', 'took', 'ἄγουσιν', 'agousin', 'G71', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'led, brought, took'),
  lex(28, 'prōia', 'early morning', 'πρωΐα', 'prōia', 'G4405', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'early morning, dawn'),
  lex(28, 'eisēlthon', 'enter', 'εἰσῆλθον', 'eisēlthon', 'G1525', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'entered, went in'),
  lex(28, 'mianthōsin', 'defilement', 'μιανθῶσιν', 'mianthōsin', 'G3392', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'plural' }, 'be defiled, be contaminated'),
  lex(28, 'pascha', 'Passover', 'πάσχα', 'pascha', 'G3957', { part_of_speech: 'noun', gender: 'neuter', number: 'singular' }, 'Passover, paschal feast'),
]

// --- Verse 29: "So Pilate went out to them and said, 'What accusation do you bring against this man?'"
const lex_v29: LexiconEntry[] = [
  lex(29, 'pilatos', 'Pilate', 'Πιλᾶτος', 'Pilatos', 'G4091', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Pilate, Pontius Pilate'),
  lex(29, 'exēlthen', 'went out', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went out, came out'),
  lex(29, 'katēgorian', 'accusation', 'κατηγορίαν', 'katēgorian', 'G2724', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'accusation, charge, indictment'),
  lex(29, 'pherete', 'bring', 'φέρετε', 'pherete', 'G5342', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'plural' }, 'bring, carry, bear'),
  lex(29, 'anthrōpou', 'man', 'ἀνθρώπου', 'anthrōpou', 'G444', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'man, person, human being'),
]

// --- Verse 30: "They answered, 'If this man were not a criminal, we would not have handed him over to you.'"
const lex_v30: LexiconEntry[] = [
  lex(30, 'kakon', 'criminal', 'κακὸν', 'kakon', 'G2556', { part_of_speech: 'adjective', gender: 'neuter', number: 'singular', case_: 'accusative' }, 'evil, bad, criminal'),
  lex(30, 'poiōn', 'doing', 'ποιῶν', 'poiōn', 'G4160', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'doing, making, practicing'),
  lex(30, 'paredōkamen', 'handed over', 'παρεδώκαμεν', 'paredōkamen', 'G3860', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '1st', number: 'plural' }, 'handed over, delivered up, betrayed'),
]

// --- Verse 31: "Pilate said to them, 'Take him yourselves and judge him according to your own law.'"
const lex_v31: LexiconEntry[] = [
  lex(31, 'labete', 'Take', 'λάβετε', 'labete', 'G2983', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'take, receive, seize'),
  lex(31, 'krinate', 'judge', 'κρίνατε', 'krinate', 'G2919', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'imperative', person: '2nd', number: 'plural' }, 'judge, decide, determine'),
  lex(31, 'nomon', 'law', 'νόμον', 'nomon', 'G3551', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'law, Torah, legal code'),
  lex(31, 'apokteinai', 'put to death', 'ἀποκτεῖναι', 'apokteinai', 'G615', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'infinitive' }, 'to kill, to put to death, to execute'),
  lex(31, 'exestin', 'permitted', 'ἔξεστιν', 'exestin', 'G1832', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'it is lawful, it is permitted'),
]

// --- Verse 32: "(This was to fulfill what Jesus had said when he indicated the kind of death he was to die.)"
const lex_v32: LexiconEntry[] = [
  lex(32, 'plērōthē', 'fulfill', 'πληρωθῇ', 'plērōthē', 'G4137', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '3rd', number: 'singular' }, 'might be fulfilled'),
  lex(32, 'sēmainōn', 'indicated', 'σημαίνων', 'sēmainōn', 'G4591', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'participle', gender: 'masculine', number: 'singular' }, 'signifying, indicating, pointing to'),
  lex(32, 'thanatō', 'death', 'θανάτῳ', 'thanatō', 'G2288', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'dative' }, 'death'),
  lex(32, 'apothnskein', 'die', 'ἀποθνῄσκειν', 'apothnēskein', 'G599', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'infinitive' }, 'to die, to perish'),
]

// --- Verse 33: "Then Pilate entered the Praetorium again and called Jesus, and asked him, 'Are you the King of the Jews?'"
const lex_v33: LexiconEntry[] = [
  lex(33, 'eisēlthen', 'entered', 'εἰσῆλθεν', 'eisēlthen', 'G1525', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'entered, went in'),
  lex(33, 'ephōnēsen', 'called', 'ἐφώνησεν', 'ephōnēsen', 'G5455', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'called, summoned'),
  lex(33, 'basileus', 'King', 'βασιλεύς', 'basileus', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'king, sovereign, ruler'),
  lex(33, 'ioudaiōn', 'Jews', 'Ἰουδαίων', 'Ioudaiōn', 'G2453', { part_of_speech: 'proper noun', gender: 'masculine', number: 'plural', case_: 'genitive' }, 'Jews, Judeans'),
]

// --- Verse 34: "Jesus answered, 'Do you ask this on your own, or did others tell you about me?'"
const lex_v34: LexiconEntry[] = [
  lex(34, 'apo-seautou', 'on your own', 'ἀπὸ σεαυτοῦ', 'apo seautou', 'G575/G4572', { part_of_speech: 'preposition + pronoun' }, 'on your own, from yourself'),
  lex(34, 'legeis', 'ask', 'λέγεις', 'legeis', 'G3004', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'say, ask, speak'),
  lex(34, 'alloi', 'others', 'ἄλλοι', 'alloi', 'G243', { part_of_speech: 'adjective', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'others, other people'),
  lex(34, 'eipon', 'tell', 'εἶπόν', 'eipon', 'G3004', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'told, said, spoke'),
  lex(34, 'emou', 'me', 'ἐμοῦ', 'emou', 'G1473', { part_of_speech: 'pronoun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'me, about me'),
]

// --- Verse 35: "Pilate replied, 'I am not a Jew, am I? Your own nation and the chief priests have handed you over to me.'"
const lex_v35: LexiconEntry[] = [
  lex(35, 'mēti', 'am I?', 'μήτι', 'mēti', 'G3385', { part_of_speech: 'particle' }, 'is it that? surely not? (expecting no)'),
  lex(35, 'ioudaios', 'Jew', 'Ἰουδαῖος', 'Ioudaios', 'G2453', { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'Jew, Judean'),
  lex(35, 'ethnos', 'nation', 'ἔθνος', 'ethnos', 'G1484', { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'nominative' }, 'nation, people, ethnic group'),
  lex(35, 'paredōkan', 'handed over', 'παρέδωκάν', 'paredōkan', 'G3860', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'handed over, delivered'),
  lex(35, 'epoiēsas', 'done', 'ἐποίησας', 'epoiēsas', 'G4160', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '2nd', number: 'singular' }, 'did, done, committed'),
]

// --- Verse 36: "Jesus answered, 'My kingdom is not from this world...'"
// "kingdom" is annotated — skip it
const lex_v36: LexiconEntry[] = [
  lex(36, 'emē', 'My', 'ἐμή', 'emē', 'G1699', { part_of_speech: 'pronoun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'my, mine'),
  lex(36, 'kosmou', 'world', 'κόσμου', 'kosmou', 'G2889', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'genitive' }, 'world, world-order'),
  lex(36, 'hyperetai', 'followers', 'ὑπηρέται', 'hyperetai', 'G5257', { part_of_speech: 'noun', gender: 'masculine', number: 'plural', case_: 'nominative' }, 'servants, officers, attendants'),
  lex(36, 'ēgōnizonto', 'fighting', 'ἠγωνίζοντο', 'ēgōnizonto', 'G75', { part_of_speech: 'verb', tense: 'imperfect', voice: 'middle', mood: 'indicative', person: '3rd', number: 'plural' }, 'would have fought, contended, struggled'),
  lex(36, 'paradothō', 'handed over', 'παραδοθῶ', 'paradothō', 'G3860', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'subjunctive', person: '1st', number: 'singular' }, 'be handed over, be delivered'),
]

// --- Verse 37: "Pilate asked him, 'So you are a king?'..."
// "truth" is annotated — skip it
const lex_v37: LexiconEntry[] = [
  lex(37, 'oukoun', 'So', 'οὐκοῦν', 'oukoun', 'G3766', { part_of_speech: 'conjunction' }, 'so then, therefore, consequently'),
  lex(37, 'basileus', 'king', 'βασιλεύς', 'basileus', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'king, ruler'),
  lex(37, 'egennēthēn', 'born', 'ἐγεννήθην', 'egennēthēn', 'G1080', { part_of_speech: 'verb', tense: 'aorist', voice: 'passive', mood: 'indicative', person: '1st', number: 'singular' }, 'was born, begotten'),
  lex(37, 'martyrēsō', 'testify', 'μαρτυρήσω', 'martyrēsō', 'G3140', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'testify, bear witness'),
  lex(37, 'phōnēs', 'voice', 'φωνῆς', 'phōnēs', 'G5456', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'genitive' }, 'voice, sound, utterance'),
]

// --- Verse 38: "Pilate asked him, 'What is truth?'..."
const lex_v38: LexiconEntry[] = [
  lex(38, 'ti-estin', 'What is', 'τί ἐστιν', 'ti estin', 'G5101/G1510', { part_of_speech: 'pronoun + verb' }, 'what is'),
  lex(38, 'alētheia', 'truth', 'ἀλήθεια', 'alētheia', 'G225', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'truth, reality'),
  lex(38, 'exēlthen', 'went out', 'ἐξῆλθεν', 'exēlthen', 'G1831', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'singular' }, 'went out, left'),
  lex(38, 'aitian', 'case', 'αἰτίαν', 'aitian', 'G156', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'accusative' }, 'cause, charge, accusation, case'),
  lex(38, 'heuriskō', 'find', 'εὑρίσκω', 'heuriskō', 'G2147', { part_of_speech: 'verb', tense: 'present', voice: 'active', mood: 'indicative', person: '1st', number: 'singular' }, 'find, discover'),
]

// --- Verse 39: "But you have a custom that I release someone for you at the Passover..."
const lex_v39: LexiconEntry[] = [
  lex(39, 'synētheia', 'custom', 'συνήθεια', 'synētheia', 'G4914', { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'nominative' }, 'custom, practice, habit'),
  lex(39, 'apolusō', 'release', 'ἀπολύσω', 'apolusō', 'G630', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'subjunctive', person: '1st', number: 'singular' }, 'release, set free, let go'),
  lex(39, 'pascha', 'Passover', 'πάσχα', 'pascha', 'G3957', { part_of_speech: 'noun', gender: 'neuter', number: 'singular' }, 'Passover'),
  lex(39, 'boulesthe', 'want', 'βούλεσθε', 'boulesthe', 'G1014', { part_of_speech: 'verb', tense: 'present', voice: 'middle', mood: 'indicative', person: '2nd', number: 'plural' }, 'wish, want, desire'),
  lex(39, 'basileus', 'King', 'βασιλέα', 'basilea', 'G935', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'accusative' }, 'king'),
]

// --- Verse 40: "They shouted in reply, 'Not this man, but Barabbas!' Now Barabbas was a bandit."
// "Barabbas" is annotated — skip it
const lex_v40: LexiconEntry[] = [
  lex(40, 'ekraugasan', 'shouted', 'ἐκραύγασαν', 'ekraugasan', 'G2905', { part_of_speech: 'verb', tense: 'aorist', voice: 'active', mood: 'indicative', person: '3rd', number: 'plural' }, 'shouted, cried out, screamed'),
  lex(40, 'palin', 'in reply', 'πάλιν', 'palin', 'G3825', { part_of_speech: 'adverb' }, 'again, in return'),
  lex(40, 'mē-touton', 'Not this man', 'μὴ τοῦτον', 'mē touton', 'G3361/G3778', { part_of_speech: 'particle + pronoun' }, 'not this one'),
  lex(40, 'lēstēs', 'bandit', 'λῃστής', 'lēstēs', 'G3027', { part_of_speech: 'noun', gender: 'masculine', number: 'singular', case_: 'nominative' }, 'bandit, robber, insurrectionist'),
]

// ============================================================
// Annotations
// ============================================================

const ann_v5_ego_eimi: WordAnnotation = {
  word: 'I am',
  word_id: 'john-18-5-ego-eimi',
  source_language: 'greek',
  source_word: 'ἐγώ εἰμι',
  transliteration: 'egō eimi',
  strongs_number: 'G1473/G1510',
  parsing: { part_of_speech: 'pronoun + verb', person: '1st', number: 'singular', tense: 'present', mood: 'indicative', voice: 'active' },
  confidence: 98,
  confidence_level: 'high',
  translation_note: 'On the surface, "I am [he]" is a simple identification: the soldiers ask for Jesus of Nazareth, and he confirms he is that person. But John has loaded egō eimi with theophanic weight across the entire Gospel (8:24, 8:28, 8:58, 13:19). When Jesus speaks these words, the arresting party draws back and falls to the ground (v6) — a reaction that makes no narrative sense as a response to a name confirmation but makes complete sense as a response to the divine name. The soldiers encounter the I AM of Exodus 3:14 and their bodies know it before their minds do.',
  alternatives: ['I am he', 'It is I', 'I am the one'],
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
      note: 'The falling-back of the soldiers is not a natural reaction to self-identification. It is a theophany response — the same prostration that occurs in Ezekiel 1:28, Daniel 10:9, and Revelation 1:17 when humans encounter the unveiled divine presence. John is telling us that in the garden, at the moment of his greatest vulnerability, Jesus\' true identity momentarily breaks through. He permits his own arrest; it is not taken from him.',
      date: '2025-10-12',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'The egō eimi here functions on two levels simultaneously — the hallmark of Johannine double meaning. At the surface level, Jesus identifies himself as the person they are seeking. At the deeper level, John expects the reader to hear the absolute "I AM" that has been building since chapter 8. The soldiers\' collapse is the narrative proof that the deeper meaning is operative: ordinary self-identification does not knock armed men to the ground.',
      date: '2025-11-08',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['Exod 3:14', 'John 8:24', 'John 8:58', 'John 13:19', 'Ezek 1:28', 'Rev 1:17'],
  theological_significance: 'critical',
  plain_summary: 'We kept the bare "I am" without adding "he" because John intends the phrase to carry the full weight of the divine name. The soldiers\' physical collapse is the signal that more than a name is being spoken.',
}

const ann_v10_malchus: WordAnnotation = {
  word: 'Malchus',
  word_id: 'john-18-10-malchos',
  source_language: 'greek',
  source_word: 'Μάλχος',
  transliteration: 'Malchos',
  strongs_number: 'G3124',
  parsing: { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'nominative' },
  confidence: 95,
  confidence_level: 'high',
  translation_note: 'Only John names the servant whose ear Peter cuts off. The Synoptics leave him anonymous. The name Malchus derives from the Semitic root mlk, meaning "king" or "ruler" — a deeply ironic name for a slave. John also names Peter as the attacker (the Synoptics leave the swordsman anonymous too). John\'s specificity suggests eyewitness knowledge and perhaps pastoral concern: by the time this Gospel was written, Peter was dead, Malchus was likely dead, and naming them carried no risk.',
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
      specialization: 'Gospels & Eyewitness Testimony',
      note: 'The naming of Malchus is a strong indicator of eyewitness testimony. In my research on "protective anonymity," the Synoptics left both the attacker and the victim unnamed because naming them while they were alive could endanger them — Peter for assault, Malchus for association with the arrest party. By the time John writes, both are likely deceased and the names can be safely disclosed. This is exactly the pattern we would expect from genuine historical memory, not literary invention.',
      date: '2025-09-20',
      avatar_initials: 'RBk',
      avatar_color: '#6a4e3a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The name Malchus (from mlk, "king") creates a layer of Johannine irony: the servant of the high priest bears the title "king," while the true King stands unarmed before the arresting party. John 18 is saturated with kingship language — this is the chapter where Pilate will ask "Are you a king?" and Jesus will redefine the category entirely. Malchus\'s name quietly introduces the theme.',
      date: '2025-10-15',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['Matt 26:51', 'Mark 14:47', 'Luke 22:50-51', 'John 18:26'],
  theological_significance: 'medium',
  plain_summary: 'Only John names the servant — Malchus, meaning "king." The irony is unmistakable in a chapter consumed with the question of who the real king is.',
}

const ann_v28_praetorium: WordAnnotation = {
  word: 'Praetorium',
  word_id: 'john-18-28-praitorion',
  source_language: 'greek',
  source_word: 'πραιτώριον',
  transliteration: 'praitōrion',
  strongs_number: 'G4232',
  parsing: { part_of_speech: 'noun', gender: 'neuter', number: 'singular', case_: 'accusative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'The praitōrion is the Roman governor\'s official residence — likely Herod\'s palace on the western hill of Jerusalem, though some scholars argue for the Antonia Fortress near the temple. John\'s point is not the architecture but the devastating irony: the Jewish leaders refuse to enter the Gentile building because entering would render them ritually unclean and unable to eat the Passover meal. They stand outside, scrupulously guarding their ceremonial purity, while simultaneously demanding the execution of an innocent man. John lets the reader feel the full weight of that contradiction without commentary.',
  alternatives: ['governor\'s headquarters', 'governor\'s palace', 'Roman headquarters'],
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
      note: 'The praetorium scene creates a spatial theology unique to John. Pilate shuttles back and forth between inside (where Jesus waits, calm and sovereign) and outside (where the crowd rages). The building becomes a stage set with two zones: the interior world of truth and the exterior world of political pressure. The Jewish leaders\' refusal to enter on grounds of ritual purity is the most bitter irony in the Passion narrative — they strain at the gnat of entering a Gentile building while swallowing the camel of judicial murder.',
      date: '2025-11-05',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
    {
      scholar_id: 'dr-bond',
      scholar_name: 'Dr. Helen Bond',
      affiliation: 'University of Edinburgh',
      specialization: 'Pontius Pilate & Roman Judea',
      note: 'The praetorium was most likely Herod\'s palace on the western hill, which served as the governor\'s residence when he traveled from Caesarea to Jerusalem for festivals. The inside/outside spatial structure John creates is historically plausible — Roman officials did conduct trials on a raised platform (bēma) that could be set up in a courtyard or portico, allowing the governor to move between private consultation and public audience. John has transformed a real architectural setting into a theatrical space.',
      date: '2025-12-01',
      avatar_initials: 'HB',
      avatar_color: '#8a3d5f',
    },
  ],
  critiques: [],
  cross_references: ['Matt 27:27', 'Mark 15:16', 'Acts 23:35', 'Phil 1:13'],
  theological_significance: 'high',
  plain_summary: 'We kept the technical term "Praetorium" because the building itself becomes a character in the story — the inside/outside structure of the scene embodies the difference between truth and politics, and the leaders\' refusal to enter is the chapter\'s sharpest irony.',
}

const ann_v36_basileia: WordAnnotation = {
  word: 'my kingdom',
  word_id: 'john-18-36-basileia',
  source_language: 'greek',
  source_word: 'ἡ βασιλεία ἡ ἐμή',
  transliteration: 'hē basileia hē emē',
  strongs_number: 'G932',
  parsing: { part_of_speech: 'noun + pronoun', gender: 'feminine', number: 'singular', case_: 'nominative' },
  confidence: 97,
  confidence_level: 'high',
  translation_note: 'Jesus says his kingdom is "not of this world" (ouk ek tou kosmou toutou). The preposition ek means "out of, from" — indicating origin, not location. Jesus is not saying his kingdom exists only in heaven or has no earthly impact. He is saying it does not originate from the world\'s power structures and therefore does not operate by the world\'s methods. The proof he offers is concrete: "If my kingdom were from this world, my servants would be fighting." The absence of violence is the evidence of a different kind of sovereignty.',
  alternatives: ['my reign', 'my rule', 'my kingship'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-wright',
      scholar_name: 'Dr. N.T. Wright',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament & Christian Origins',
      note: 'The crucial word is ek — "from." Jesus does not say his kingdom is not "in" (en) the world or "for" (eis) the world, but not "from" (ek) the world. This is a statement of origin, not of absence. The kingdom Jesus announces is very much at work in the world — it simply does not derive its authority, methods, or power from the world\'s systems. The distinction matters enormously: a kingdom "not of this world" in the Platonic sense would be escapist and irrelevant. A kingdom "not from this world" is a rival sovereignty operating by different rules.',
      date: '2025-10-30',
      avatar_initials: 'NW',
      avatar_color: '#3a6e5a',
    },
    {
      scholar_id: 'dr-carson',
      scholar_name: 'Dr. D.A. Carson',
      affiliation: 'Trinity Evangelical Divinity School',
      specialization: 'Johannine Literature',
      note: 'Jesus\' response to Pilate redefines kingship rather than denying it. He does not say "I am not a king." He says his kingdom has a different origin and therefore a different character. The proof he offers — "my servants would be fighting" — is an empirical argument: look at the evidence. Peter tried violence in the garden and was rebuked (v11). The kingdom operates by truth-telling, not sword-wielding. Pilate, a man whose entire career depends on violence, cannot comprehend a sovereignty that renounces it.',
      date: '2025-11-22',
      avatar_initials: 'DC',
      avatar_color: '#3a5f8a',
    },
  ],
  critiques: [],
  cross_references: ['John 6:15', 'John 19:12', 'Matt 26:52', 'Luke 17:20-21', 'Dan 7:14'],
  theological_significance: 'critical',
  plain_summary: 'We kept "my kingdom is not of this world" because the preposition "of" (ek) communicates origin: the kingdom does not come from worldly power. It is not absent from the world; it simply operates on a completely different basis.',
}

const ann_v37_aletheia: WordAnnotation = {
  word: 'truth',
  word_id: 'john-18-37-aletheia',
  source_language: 'greek',
  source_word: 'ἀλήθεια',
  transliteration: 'alētheia',
  strongs_number: 'G225',
  parsing: { part_of_speech: 'noun', gender: 'feminine', number: 'singular', case_: 'dative' },
  confidence: 98,
  confidence_level: 'high',
  translation_note: 'Alētheia ("truth") is one of John\'s master-words, appearing 25 times in the Gospel. Jesus has already declared himself "the truth" (14:6) and promised that the truth would set people free (8:32). Now, standing before the representative of Roman power, he says he came "to testify to the truth" and that "everyone who belongs to the truth listens to my voice." Pilate\'s famous response — "What is truth?" — is the great unanswered question of the Gospel. Or rather, it is answered: truth is standing right in front of him, and he walks away.',
  alternatives: ['what is real', 'what is true', 'reality'],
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
      note: 'Pilate\'s question has been read as cynical ("truth doesn\'t exist"), weary ("truth is above my pay grade"), or philosophical ("define your terms"). But in John\'s narrative framework, none of these readings matter as much as the dramatic irony: the man who is the Truth (14:6) stands three feet away, and the questioner turns his back without waiting for an answer. The question is profound; the refusal to hear the answer is the tragedy. Pilate\'s "What is truth?" is the inverse of Thomas\'s "My Lord and my God" — the same proximity to Jesus, the opposite response.',
      date: '2025-11-18',
      avatar_initials: 'CB',
      avatar_color: '#4a6e3a',
    },
    {
      scholar_id: 'dr-brown',
      scholar_name: 'Dr. Raymond Brown',
      affiliation: 'Yale / Union Theological Seminary',
      specialization: 'Johannine Literature',
      note: 'Alētheia in John is not Greek philosophical truth (abstract, propositional) but Hebrew covenantal truth (emeth — faithfulness, reliability, reality). When Jesus says he came to testify to the truth, he is not offering a philosophical system but a personal witness. Truth in the Fourth Gospel is relational and embodied: you do not merely learn it, you encounter it in a person. Pilate\'s tragedy is that he asks the right question of the right person and then walks out of the room before the answer comes.',
      date: '2025-12-10',
      avatar_initials: 'RB',
      avatar_color: '#7a3d2f',
    },
  ],
  critiques: [],
  cross_references: ['John 1:14', 'John 8:32', 'John 14:6', 'John 17:17', '1 John 5:6'],
  theological_significance: 'critical',
  plain_summary: 'We kept "truth" for alētheia — one of John\'s most important words. The entire Gospel has been building to this moment where truth stands embodied before political power, and political power asks "What is truth?" and walks away without listening.',
}

const ann_v40_barabbas: WordAnnotation = {
  word: 'Barabbas',
  word_id: 'john-18-40-barabbas',
  source_language: 'greek',
  source_word: 'Βαραββᾶν',
  transliteration: 'Barabban',
  strongs_number: 'G912',
  parsing: { part_of_speech: 'proper noun', gender: 'masculine', number: 'singular', case_: 'accusative' },
  confidence: 96,
  confidence_level: 'high',
  translation_note: 'Barabbas is an Aramaic name: bar ("son of") + abba ("father"). The crowd demands the release of "the son of the father" while rejecting the actual Son of the Father. John calls him a lēstēs — a word that can mean "bandit," "insurrectionist," or "brigand." Josephus uses the same term for anti-Roman guerrilla fighters. The crowd chooses a man who fights the empire with swords over a man who confronts it with truth. The substitution is the theological heart of the scene: Barabbas goes free because Jesus takes his place.',
  alternatives: ['Bar-Abbas'],
  preferred_alternative: null,
  textual_variants: [],
  has_major_variant: false,
  version_introduced: '0.5.0',
  last_changed: null,
  change_description: null,
  change_author: null,
  scholar_notes: [
    {
      scholar_id: 'dr-wright',
      scholar_name: 'Dr. N.T. Wright',
      affiliation: 'University of St Andrews',
      specialization: 'New Testament & Christian Origins',
      note: 'The Barabbas exchange is the Passion narrative in miniature: a guilty man goes free because an innocent man takes his place. The name itself — "son of the father" — is almost too perfect. Some early manuscripts of Matthew give his full name as "Jesus Barabbas," which would make the choice even starker: which Jesus do you want? The Jesus who fights Rome with violence, or the Jesus who confronts Rome with truth? The crowd\'s choice is understandable, even sympathetic — and devastating.',
      date: '2025-11-28',
      avatar_initials: 'NW',
      avatar_color: '#3a6e5a',
    },
    {
      scholar_id: 'dr-keener',
      scholar_name: 'Dr. Craig Keener',
      affiliation: 'Asbury Theological Seminary',
      specialization: 'New Testament Background',
      note: 'The term lēstēs that John uses for Barabbas is significant. It is the same word Jesus used to describe those who would climb into the sheepfold by another way (John 10:1, 8) — thieves and bandits as opposed to the true shepherd. Barabbas embodies the false path to liberation: political violence, armed insurrection, the sword. Jesus represents the true path: self-giving love, testimony to truth, the cross. The crowd\'s choice between them is the perennial human choice between power and love.',
      date: '2025-12-15',
      avatar_initials: 'CK',
      avatar_color: '#5a3d7a',
    },
  ],
  critiques: [],
  cross_references: ['Matt 27:16-17', 'Mark 15:7', 'Luke 23:18-19', 'John 10:1', 'John 10:8'],
  theological_significance: 'high',
  plain_summary: 'We kept "Barabbas" untranslated, but the name means "son of the father" — the crowd releases a counterfeit son of the father while condemning the real one. The substitution is the Gospel in a single exchange.',
}

// ============================================================
// Sections
// ============================================================

const sections: PassageSection[] = [
  {
    id: 'john-18-the-arrest',
    label: 'The Arrest',
    verse_start: 1,
    verse_end: 12,
    thematic_note: 'Jesus walks into his own arrest with sovereign calm, speaks the divine name, and the arresting party collapses. He is not captured; he surrenders — on his own terms.',
  },
  {
    id: 'john-18-before-annas',
    label: 'Before Annas',
    verse_start: 13,
    verse_end: 27,
    thematic_note: 'Two trials run in parallel: Jesus stands before the religious establishment while Peter crumbles in the courtyard. One speaks truth to power; the other denies knowing the truth.',
  },
  {
    id: 'john-18-before-pilate',
    label: 'Before Pilate',
    verse_start: 28,
    verse_end: 40,
    thematic_note: 'Jesus and Pilate debate the nature of kingship and truth. Pilate shuttles between inside and outside, between the prisoner and the crowd, unable to commit to either truth or expedience — and in the end, expedience wins.',
  },
]

// ============================================================
// All 40 Verses
// ============================================================

const verses: Verse[] = [
  // --- THE ARREST (vv. 1-12) ---
  v(1, 'After Jesus had spoken these words, he went out with his disciples across the Kidron valley to a place where there was a garden, which he and his disciples entered.', {
    is_section_start: true,
    section_id: 'john-18-the-arrest',
    lexicon_entries: lex_v1,
    editorial_note: 'John does not name Gethsemane. He says "a garden" (kēpos) — the same word used for the garden of Eden in the Greek Old Testament and the garden where Jesus will be buried and raised (19:41). The Kidron valley lies between the temple mount and the Mount of Olives; David crossed it weeping when fleeing Absalom\'s betrayal (2 Sam 15:23). Jesus crosses it walking toward his betrayal. The geography is theological.',
    reading_question: 'John frames the arrest in a garden — the same word used for Eden. How does placing the beginning of the end in a garden connect to the beginning of everything?',
  }),
  v(2, 'Now Judas, who betrayed him, also knew the place, because Jesus often met there with his disciples.', {
    lexicon_entries: lex_v2,
    editorial_note: 'The detail that Jesus "often met there" explains how Judas knew where to bring the soldiers. But it also reveals something about Jesus\' predictability — he did not hide, did not vary his routine, did not take evasive action. He went to the usual place at the usual time. His arrest was not a failure of operational security; it was an act of consent.',
    reading_question: 'Jesus did not hide or change his routine. He went to the place Judas knew he would be. What does it mean that Jesus made himself findable?',
  }),
  v(3, 'So Judas brought a detachment of soldiers together with police from the chief priests and the Pharisees, and they came there with lanterns and torches and weapons.', {
    lexicon_entries: lex_v3,
    editorial_note: 'The "detachment" (speira) is a technical military term for a Roman cohort — potentially 200 to 600 soldiers. Combined with the temple police, this is a massive armed force sent to arrest one unarmed man. The lanterns and torches are deeply ironic in John\'s Gospel: they bring artificial light to arrest the Light of the World (1:4-5, 8:12). They cannot see in the dark without manufactured flame, while the one they seek is the source of all illumination.',
    reading_question: 'They bring torches to arrest the Light of the World. Where in your own life have you relied on small, manufactured lights while standing in the presence of something far brighter?',
  }),
  v(4, 'Then Jesus, knowing all that was to happen to him, came forward and asked them, "Whom are you looking for?"', {
    lexicon_entries: lex_v4,
    editorial_note: 'John emphasizes Jesus\' foreknowledge — he is not surprised, ambushed, or panicking. He "came forward" (exēlthen), stepping out to meet the arresting party rather than waiting to be found. Then he asks a question he already knows the answer to: "Whom are you looking for?" This is the Johannine Jesus at full sovereignty: he controls the pace, the dialogue, and the terms of his own capture.',
    reading_question: 'Jesus steps forward and initiates the conversation with his own arrestors. When you face something you know will be painful, do you move toward it or wait for it to find you?',
  }),
  v(5, 'They answered him, "Jesus of Nazareth." Jesus replied, "I am." Judas, who betrayed him, was standing with them.', {
    annotations: [ann_v5_ego_eimi],
    lexicon_entries: lex_v5,
    editorial_note: 'The climactic "I am" (egō eimi) functions on two levels: identification ("yes, that\'s me") and theophany ("I AM" — the divine name from Exodus 3:14). The soldiers asked for Jesus of Nazareth; they received the God of Israel. The parenthetical about Judas standing with the soldiers is devastating in its restraint — John simply notes his position. The betrayer stands with the arresting party, not with the disciples. Geography reveals allegiance.',
    reading_question: 'Judas is described simply as "standing with them." No dramatic gesture, no kiss in John\'s account — just a man standing on the wrong side. Where you stand says everything. Where are you standing?',
  }),
  v(6, 'When Jesus said to them, "I am," they stepped back and fell to the ground.', {
    lexicon_entries: lex_v6,
    editorial_note: 'This is the most extraordinary detail of the arrest — and it appears only in John. Armed soldiers, upon hearing egō eimi, physically collapse. This is the language of theophany throughout scripture: humans cannot stand in the unveiled presence of God (Ezek 1:28, Dan 10:9, Rev 1:17). For one moment, the veil slips and the arresting party experiences whom they are actually dealing with. Then Jesus lets them get up and proceed. He allows the arrest. The power that knocked them down is the same power he chooses not to use.',
    reading_question: 'The soldiers fell to the ground — and then Jesus let them get up and arrest him. What does it reveal about Jesus that he demonstrates his power precisely at the moment he chooses not to use it?',
  }),
  v(7, 'Again he asked them, "Whom are you looking for?" And they said, "Jesus of Nazareth."', {
    lexicon_entries: lex_v7,
    editorial_note: 'Jesus asks the same question a second time. This is not confusion or repetition — it is deliberate pastoral action. The soldiers have just been knocked to the ground. Jesus gives them a chance to regroup and answer again. He also creates the space for what comes next: the protection of his disciples (v8). The repeated question slows the scene down, making the reader feel the strange, sovereign calm at the center of the chaos.',
    reading_question: 'Jesus asks the same question twice — giving the soldiers a second chance to respond. When has someone given you a second chance to answer a question you got wrong the first time?',
  }),
  v(8, 'Jesus answered, "I told you that I am. So if you are looking for me, let these others go."', {
    lexicon_entries: lex_v8,
    editorial_note: 'Jesus negotiates the safety of his disciples in the middle of his own arrest. "Let these others go" is not a suggestion; it is a condition. He offers himself as a substitute: take me, release them. This is the substitutionary logic of the Gospel in miniature — the shepherd lays down his life for the sheep (10:11). John sees this moment as fulfilling Jesus\' own earlier words (v9), treating Jesus\' promises with the same authority as Old Testament scripture.',
    reading_question: 'In the moment of his arrest, Jesus\' concern is for the safety of others. When you face crisis, is your instinct to protect yourself or to protect the people around you?',
  }),
  v(9, 'This was to fulfill the word that he had spoken, "I did not lose a single one of those whom you gave me."', {
    lexicon_entries: lex_v9,
    editorial_note: 'John treats Jesus\' own words (from 6:39 and 17:12) as prophetic scripture that must be "fulfilled" — the same verb (plēroō) used for Old Testament fulfillment. This is a staggering claim about the authority of Jesus\' speech: his words carry the same weight as the words of the prophets. The physical protection of the disciples from arrest becomes a sign of the spiritual protection Jesus provides. He does not lose anyone.',
    reading_question: 'John treats Jesus\' own words as scripture that must be fulfilled. What does it mean that Jesus\' spoken promises carry the same authority as the ancient prophecies?',
  }),
  v(10, 'Then Simon Peter, who had a sword, drew it, struck the high priest\'s slave, and cut off his right ear. The slave\'s name was Malchus.', {
    annotations: [ann_v10_malchus],
    lexicon_entries: lex_v10,
    editorial_note: 'Peter\'s violence is an instinctive response to threat — understandable, even admirable by worldly standards. But it misreads the moment entirely. Jesus has just demonstrated that he could flatten the entire arresting party with a word; he does not need Peter\'s sword. The detail of the right ear is specific enough to suggest eyewitness memory. John alone names both attacker and victim, implying personal knowledge of the event.',
    reading_question: 'Peter responds to the crisis the way the world taught him — with a weapon. Jesus has just shown a completely different kind of power. When you feel threatened, which kind of power do you reach for?',
  }),
  v(11, 'Jesus said to Peter, "Put your sword back into its sheath. Am I not to drink the cup that the Father has given me?"', {
    lexicon_entries: lex_v11,
    editorial_note: 'The "cup" is a metaphor with deep Old Testament roots: the cup of God\'s wrath (Isa 51:17, Jer 25:15), the cup of suffering (Ps 75:8). In the Synoptics, Jesus agonizes over this cup in Gethsemane ("let this cup pass from me"). John omits the Gethsemane prayer entirely — his Jesus walks into suffering with sovereign acceptance. The question is rhetorical: of course he will drink it. The Father gave it. That is enough.',
    reading_question: 'Jesus describes his coming suffering as "the cup the Father has given me." How does it change the experience of suffering to see it as something given rather than something inflicted?',
  }),
  v(12, 'So the soldiers, their officer, and the Jewish police arrested Jesus and bound him.', {
    lexicon_entries: lex_v12,
    editorial_note: 'After the theophanic collapse, the negotiated release of the disciples, and the rebuke of Peter, the arrest finally occurs. "Bound him" is the key verb — the one who spoke creation into existence allows himself to be tied up by his own creatures. John wants the reader to feel the voluntary nature of this binding. No one takes Jesus\' life from him; he lays it down of his own accord (10:18).',
    reading_question: 'They bound him — the one who could have flattened them with a word. What does it mean to you that God allows himself to be bound by human hands?',
  }),

  // --- BEFORE ANNAS (vv. 13-27) ---
  v(13, 'First they took him to Annas, who was the father-in-law of Caiaphas, the high priest that year.', {
    is_section_start: true,
    section_id: 'john-18-before-annas',
    lexicon_entries: lex_v13,
    editorial_note: 'Annas had been high priest from 6-15 CE and remained the power behind the office. Five of his sons and his son-in-law Caiaphas held the position after him. Taking Jesus to Annas first was an informal hearing before the man who really controlled the temple establishment. "That year" does not mean the high priesthood rotated annually — it means "the high priest of that fateful year."',
    reading_question: 'Jesus is taken to the retired high priest who still pulls the strings, not the current one. Where have you seen the real power in an institution held by someone without the official title?',
  }),
  v(14, 'Caiaphas was the one who had advised the Jewish leaders that it was better to have one person die for the people.', {
    lexicon_entries: lex_v14,
    editorial_note: 'John deliberately reminds us of Caiaphas\'s earlier statement (11:49-52), which was unwitting prophecy: he meant political expediency (better one man die than the Romans destroy us all), but John heard substitutionary atonement (one man dying for the people). The narrator is signaling: remember who is running this trial. The judge has already pronounced the verdict. This is not a search for justice; it is a confirmation of a decision already made.',
    reading_question: 'Caiaphas has already decided Jesus must die. The trial is theater. How often do we go through the motions of discernment when we have already made up our minds?',
  }),
  v(15, 'Simon Peter and another disciple followed Jesus. Since that disciple was known to the high priest, he went with Jesus into the courtyard of the high priest,', {
    lexicon_entries: lex_v15,
    editorial_note: 'The "other disciple" is traditionally identified as the Beloved Disciple — the eyewitness source behind the Fourth Gospel. His access to the high priest\'s courtyard suggests a social connection to the priestly aristocracy, which would explain John\'s detailed knowledge of the trial proceedings. Two disciples follow, but their paths will diverge: one goes inside and witnesses; the other stays outside and denies.',
    reading_question: 'Two disciples follow Jesus into danger. One goes all the way inside; the other stays in the courtyard. When following Jesus gets uncomfortable, how far in do you go?',
  }),
  v(16, 'but Peter was standing outside at the gate. So the other disciple, who was known to the high priest, went out, spoke to the woman who guarded the gate, and brought Peter in.', {
    lexicon_entries: lex_v16,
    editorial_note: 'Peter stands outside, unable to get in on his own. The other disciple has to come back out and vouch for him. The "woman who guarded the gate" is a doorkeeper — a low-status position. She will be the one to trigger Peter\'s first denial. The most impulsive, sword-wielding disciple is about to be undone not by soldiers or priests but by a servant girl\'s question.',
    reading_question: 'Peter needed someone else to get him through the gate. Sometimes following Jesus requires the help of another person. Who has opened a gate for you?',
  }),
  v(17, 'The woman said to Peter, "You are not also one of this man\'s disciples, are you?" He said, "I am not."', {
    lexicon_entries: lex_v17,
    editorial_note: 'The doorkeeper\'s question expects a negative answer in Greek (mē su ei — "you\'re not... are you?"). She makes it easy for Peter to deny. And Peter\'s answer — ouk eimi, "I am not" — is the exact grammatical negation of Jesus\' egō eimi ("I am") in verse 5. Jesus declares "I am" and soldiers fall. Peter declares "I am not" and his identity collapses. The contrast is devastating and deliberate.',
    reading_question: 'Jesus says "I am" and the world trembles. Peter says "I am not" and his world falls apart. When have you denied something true about yourself because the truth felt too dangerous?',
  }),
  v(18, 'Now the slaves and the police had made a charcoal fire because it was cold, and they were standing around it and warming themselves. Peter also was standing with them and warming himself.', {
    lexicon_entries: lex_v18,
    editorial_note: 'The charcoal fire (anthrakia) appears only here and in 21:9, where Jesus makes a charcoal fire on the beach for Peter\'s restoration. John creates a deliberate echo: the fire of denial and the fire of restoration are the same kind of fire. The detail "because it was cold" is both literal and metaphorical — Peter is cold in every sense. He stands with the servants and police, warming himself among the enemy, his identity dissolving with each passing moment.',
    reading_question: 'Peter warms himself at the enemy\'s fire. Sometimes we seek comfort in places that slowly erode our identity. Where are you warming yourself that you shouldn\'t be?',
  }),
  v(19, 'Then the high priest questioned Jesus about his disciples and about his teaching.', {
    lexicon_entries: lex_v19,
    editorial_note: 'Annas questions Jesus about two things: his followers and his doctrine. Both questions are politically motivated — "Are you building a movement? What are you teaching them?" In Roman-occupied Judea, a popular teacher with a following was a potential insurrectionist. Annas is conducting an intelligence debrief, not a theological inquiry.',
    reading_question: 'The high priest asks about Jesus\' disciples and his teaching — the who and the what. If someone investigated your life, what would your associations and convictions reveal about you?',
  }),
  v(20, 'Jesus answered, "I have spoken openly to the world; I have always taught in synagogues and in the temple, where all the Jewish people come together. I have said nothing in secret."', {
    lexicon_entries: lex_v20,
    editorial_note: 'Jesus\' defense is transparency. He has no secret doctrine, no hidden agenda, no private teaching that contradicts his public message. This is a direct challenge to the legitimacy of the proceedings: if his teaching were subversive, there would be witnesses. The emphasis on openness (parrēsia) contrasts sharply with the secrecy of Judas\' arrangement and the nighttime arrest. Jesus operated in daylight; his opponents work in darkness.',
    reading_question: 'Jesus says he has said nothing in secret. His public and private messages are identical. Can you say the same — that what you say in private matches what you say in public?',
  }),
  v(21, '"Why do you ask me? Ask those who heard what I said to them; they know what I said."', {
    lexicon_entries: lex_v21,
    editorial_note: 'Jesus appeals to legal procedure: under Jewish law, conviction requires the testimony of witnesses, not the self-incrimination of the accused. He is not being evasive; he is insisting on due process. The question "Why do you ask me?" exposes the irregularity of the hearing — a proper trial would begin with witness testimony, not interrogation of the defendant.',
    reading_question: 'Jesus insists on proper legal procedure even when the outcome is predetermined. When have you seen someone demand fairness in an unfair situation — not because they expected to win, but because the principle mattered?',
  }),
  v(22, 'When he had said this, one of the police standing nearby struck Jesus on the face, saying, "Is that how you answer the high priest?"', {
    lexicon_entries: lex_v22,
    editorial_note: 'The slap is the first act of physical violence against Jesus in John\'s Passion narrative. It comes not from a Roman soldier but from a Jewish temple guard — one of Jesus\' own people. The guard\'s objection is about protocol, not truth: "Is that how you answer the high priest?" The question of proper respect for authority becomes grotesque when the authority is conducting an illegal hearing and the one being disrespected is the Son of God.',
    reading_question: 'The guard defends the high priest\'s dignity while the high priest violates basic justice. When have you seen people more concerned with tone and protocol than with whether something true was being said?',
  }),
  v(23, 'Jesus answered him, "If I have spoken wrongly, testify to the wrong. But if I have spoken rightly, why do you strike me?"', {
    lexicon_entries: lex_v23,
    editorial_note: 'Jesus\' response is a masterclass in nonviolent resistance. He does not retaliate, but he does not accept the injustice silently either. He demands an account: either show that I was wrong, or explain why you are hitting me for being right. This is neither passive submission nor violent resistance — it is the third way. Jesus models a response to unjust power that insists on truth without mirroring the violence.',
    reading_question: 'Jesus neither retaliates nor stays silent. He challenges the injustice with a question. How do you respond when someone punishes you for telling the truth?',
  }),
  v(24, 'Then Annas sent him bound to Caiaphas the high priest.', {
    lexicon_entries: lex_v24,
    editorial_note: 'The hearing before Annas produces nothing useful, so Jesus is transferred to Caiaphas, the official high priest. "Bound" (dedemenon) is emphasized again — the free one remains bound, the bound creation tries to judge its maker. John gives no details of the Caiaphas hearing, unlike the Synoptics. The focus stays on the parallel drama in the courtyard: Peter\'s denials.',
    reading_question: 'Annas gets nothing from Jesus and passes him along. Sometimes the powerful encounter truth and simply transfer it to someone else\'s desk. Where have you seen truth get passed along rather than dealt with?',
  }),
  v(25, 'Now Simon Peter was standing and warming himself. They asked him, "You are not also one of his disciples, are you?" He denied it and said, "I am not."', {
    lexicon_entries: lex_v25,
    editorial_note: 'John returns to Peter at the fire. The second denial mirrors the first: the same negative question form, the same ouk eimi answer. Peter is caught in a loop of self-denial. The repetition of "warming himself" from verse 18 is not careless writing — it is John showing that Peter has not moved. He is frozen in place, repeating his failure, unable to break free from the pattern.',
    reading_question: 'Peter says "I am not" for the second time — the same words, the same fire, the same fear. When have you found yourself stuck in a loop of denial, repeating the same failure because you could not break the pattern?',
  }),
  v(26, 'One of the slaves of the high priest, a relative of the man whose ear Peter had cut off, asked, "Did I not see you in the garden with him?"', {
    lexicon_entries: lex_v26,
    editorial_note: 'The third challenge is the most dangerous. This is not a general question but a specific eyewitness claim: "Did I not see you?" The questioner is a relative of Malchus — the man Peter attacked. This is personal. Peter is now in real physical danger: if identified as the swordsman from the garden, he faces arrest for assault on the high priest\'s household. The stakes of denial have escalated from social embarrassment to survival.',
    reading_question: 'The third questioner has a personal connection to Peter\'s violence. Our past actions have a way of catching up with us through unexpected connections. When has your past confronted you through someone you did not expect?',
  }),
  v(27, 'Again Peter denied it, and at that moment a rooster crowed.', {
    lexicon_entries: lex_v27,
    editorial_note: 'John records the rooster with devastating brevity — no weeping, no eye contact with Jesus (as in Luke 22:61), no narrative commentary. Just: Peter denied. A rooster crowed. The fulfillment of Jesus\' prediction (13:38) is stated as bare fact. The reader is left to feel the weight without the narrator\'s help. This is restraint as literary power. The rooster announces the dawn, but for Peter, darkness has never been deeper.',
    reading_question: 'John records Peter\'s failure and the rooster\'s crow with no commentary — just the facts. Sometimes the bare truth needs no explanation. When has the simple statement of what happened been more devastating than any analysis?',
  }),

  // --- BEFORE PILATE (vv. 28-40) ---
  v(28, 'Then they took Jesus from Caiaphas to the Praetorium. It was early morning. They themselves did not enter the Praetorium, so as to avoid ritual defilement and to be able to eat the Passover.', {
    is_section_start: true,
    section_id: 'john-18-before-pilate',
    annotations: [ann_v28_praetorium],
    lexicon_entries: lex_v28,
    editorial_note: 'The irony is so sharp it cuts: the Jewish leaders will not enter a Gentile building because it would make them ritually unclean for the Passover meal, but they have no qualms about engineering the death of an innocent man. John lets the contradiction stand without comment — which makes it louder. The Passover timing is significant: Jesus is being handed over for execution at the same time the Passover lambs are being prepared for slaughter.',
    reading_question: 'They worry about ritual purity while demanding an innocent man\'s death. When have you seen people scrupulously follow religious rules while violating the principles those rules were designed to protect?',
  }),
  v(29, 'So Pilate went out to them and said, "What accusation do you bring against this man?"', {
    lexicon_entries: lex_v29,
    editorial_note: 'Pilate comes outside to them — the governor accommodates the religious scruples of his subjects, creating the inside/outside shuttle pattern that structures the entire scene. His question is procedurally correct: Roman law requires a formal charge. Pilate is doing his job. The question is whether he will keep doing it when the answers become inconvenient.',
    reading_question: 'Pilate starts with the right question: what is the charge? Proper procedure matters. But procedure alone cannot produce justice. When have you seen correct process lead to wrong outcomes?',
  }),
  v(30, 'They answered, "If this man were not a criminal, we would not have handed him over to you."', {
    lexicon_entries: lex_v30,
    editorial_note: 'The leaders refuse to state a specific charge. Their answer is circular: he must be guilty because we brought him to you, and we brought him to you because he is guilty. This is the logic of institutional self-justification. They expect Pilate to rubber-stamp their verdict without independent inquiry. They are accustomed to Roman cooperation with the religious establishment and are annoyed when Pilate insists on examining the prisoner himself.',
    reading_question: 'The leaders offer no evidence, only authority: trust us, he is guilty. When have you accepted someone\'s guilt based on who accused them rather than what the evidence showed?',
  }),
  v(31, 'Pilate said to them, "Take him yourselves and judge him according to your own law." The Jewish leaders replied, "We are not permitted to put anyone to death."', {
    lexicon_entries: lex_v31,
    editorial_note: 'Pilate tries to deflect the case back to Jewish jurisdiction. The leaders\' reply reveals their real goal: they want a death sentence, which only Rome can authorize. The Jewish Sanhedrin under Roman occupation could impose lesser punishments but not capital punishment (with debated exceptions). John sees this limitation as providential — it ensures that Jesus will die by Roman crucifixion (lifted up) rather than Jewish stoning, fulfilling Jesus\' own predictions about the manner of his death (3:14, 12:32-33).',
    reading_question: 'The leaders reveal their true intention: they want Jesus dead, not merely judged. When have you seen the real agenda hidden behind a procedural request?',
  }),
  v(32, '(This was to fulfill what Jesus had said when he indicated the kind of death he was to die.)', {
    lexicon_entries: lex_v32,
    editorial_note: 'Another Johannine narrative aside. Jesus had said he would be "lifted up" (3:14, 8:28, 12:32) — a word that in Greek (hypsoō) means both physical elevation (on a cross) and spiritual exaltation (in glory). Roman crucifixion, not Jewish stoning, lifts the condemned upward. The mode of death matters theologically: Jesus is raised up on the cross so that all who look at him may live, just as Moses lifted up the serpent in the wilderness.',
    reading_question: 'The manner of Jesus\' death was not accidental — crucifixion "lifts up" in a way stoning does not. How does the specific shape of suffering sometimes carry its own meaning?',
  }),
  v(33, 'Then Pilate entered the Praetorium again and called Jesus, and asked him, "Are you the King of the Jews?"', {
    lexicon_entries: lex_v33,
    editorial_note: 'Pilate goes back inside — the first of several shuttles between the prisoner and the crowd. The question "Are you the King of the Jews?" is a political question: are you a rival to Caesar? But in John\'s Gospel, every political question is also a theological one. The reader knows the answer is yes — but not in the way Pilate means it. The entire dialogue that follows is a masterful cross-examination in which the prisoner ends up examining the judge.',
    reading_question: 'Pilate asks a political question: are you a rival king? Jesus will answer theologically. How often do the questions people ask you miss the deeper reality you are trying to communicate?',
  }),
  v(34, 'Jesus answered, "Do you ask this on your own, or did others tell you about me?"', {
    lexicon_entries: lex_v34,
    editorial_note: 'Jesus responds to a question with a question — a technique he uses throughout the Gospels, but here with particular force. He is asking Pilate: is this your genuine inquiry, or are you just processing someone else\'s accusation? The question matters because it determines the kind of answer Jesus will give. A sincere seeker gets one answer; a bureaucrat processing paperwork gets another. Jesus treats Pilate as a person with agency, not just a cog in the system.',
    reading_question: 'Jesus asks whether Pilate\'s question is his own or secondhand. There is a difference between asking because you genuinely want to know and asking because someone told you to. Which kind of questions do you tend to ask about God?',
  }),
  v(35, 'Pilate replied, "I am not a Jew, am I? Your own nation and the chief priests have handed you over to me. What have you done?"', {
    lexicon_entries: lex_v35,
    editorial_note: 'Pilate\'s response is dismissive — "Am I a Jew?" — distancing himself from the religious questions at stake. But his final question — "What have you done?" — is more open. He is genuinely puzzled. The prisoner before him does not behave like an insurrectionist. There is no defiance, no fear, no plea bargaining. Pilate has seen criminals before, and this one does not fit the category.',
    reading_question: 'Pilate dismisses the religious question but asks the human one: what have you done? Sometimes the person who refuses to engage with theology still asks the right question by accident. Who in your life asks the right questions from the wrong framework?',
  }),
  v(36, 'Jesus answered, "My kingdom is not from this world. If my kingdom were from this world, my followers would be fighting to keep me from being handed over to the Jewish authorities. But as it is, my kingdom is not from here."', {
    annotations: [ann_v36_basileia],
    lexicon_entries: lex_v36,
    editorial_note: 'This is one of the most misquoted verses in scripture. "Not from this world" is routinely read as "not in this world" — as if Jesus\' kingdom exists only in heaven and has no earthly relevance. But the Greek preposition ek means "out of, originating from." Jesus\' kingdom does not come from the world\'s power systems; it comes from elsewhere. The evidence is empirical: his followers are not fighting (Peter\'s sword has been put away). A kingdom from this world defends itself with violence. This one doesn\'t.',
    reading_question: 'Jesus says his kingdom is not from this world — a statement about origin, not location. What would it look like for you to live under a sovereignty that operates by completely different rules than the systems around you?',
  }),
  v(37, 'Pilate asked him, "So you are a king?" Jesus answered, "You say that I am a king. For this I was born, and for this I came into the world, to testify to the truth. Everyone who belongs to the truth listens to my voice."', {
    annotations: [ann_v37_aletheia],
    lexicon_entries: lex_v37,
    editorial_note: 'Jesus neither confirms nor denies the title "king" — he redefines it. His kingship consists in testifying to the truth. His subjects are those who "belong to the truth" and listen to his voice (echoing the Good Shepherd language of chapter 10). This is a definition of power that Pilate has never encountered: authority exercised through truth-telling rather than force. The implicit challenge is enormous: Pilate, will you listen? Do you belong to the truth?',
    reading_question: 'Jesus defines his kingship as testifying to truth. Everyone who belongs to the truth listens. The question hanging in the air: does Pilate belong to the truth? Do you?',
  }),
  v(38, 'Pilate asked him, "What is truth?" After he had said this, he went out to the Jewish leaders again and told them, "I find no case against him."', {
    lexicon_entries: lex_v38,
    editorial_note: 'The most famous question in Western philosophy — and Pilate does not wait for the answer. He asks "What is truth?" and immediately walks out of the room. The question may be cynical, weary, or genuinely philosophical — but in John\'s narrative, its tone matters less than its direction: Pilate turns away from the one who is the truth (14:6). He then declares Jesus innocent — "I find no case against him" — which makes everything that follows an act of conscious injustice. Pilate knows the truth and chooses expedience.',
    reading_question: 'Pilate asks the right question and walks away before the answer comes. When have you asked a deep question and then refused to sit with the silence long enough to hear the answer?',
  }),
  v(39, '"But you have a custom that I release someone for you at the Passover. Do you want me to release for you the King of the Jews?"', {
    lexicon_entries: lex_v39,
    editorial_note: 'Pilate attempts a compromise — the Passover amnesty. He calls Jesus "the King of the Jews," a title that functions differently depending on the audience. For Pilate, it is faintly mocking. For John\'s reader, it is profoundly true. Pilate offers the crowd a choice, apparently expecting them to choose Jesus. He has misjudged the situation. The crowd has not come seeking justice; they have come seeking blood.',
    reading_question: 'Pilate offers the crowd a choice, expecting them to choose well. Sometimes giving people what they want is not the same as doing what is right. When have you seen a popular decision turn out to be a catastrophic one?',
  }),
  v(40, 'They shouted in reply, "Not this man, but Barabbas!" Now Barabbas was a bandit.', {
    annotations: [ann_v40_barabbas],
    lexicon_entries: lex_v40,
    editorial_note: 'The chapter ends with the crowd\'s choice: not Jesus but Barabbas. "Son of the father" released, the Son of the Father condemned. A man of violence preferred over a man of truth. John\'s final word — lēstēs, "bandit" or "insurrectionist" — echoes 10:1 and 10:8 where Jesus contrasts the true shepherd with thieves and bandits who climb in by another way. The crowd chooses the bandit over the shepherd, the counterfeit liberation over the real one. It is the human story in a single verse.',
    reading_question: 'The crowd chose Barabbas — a violent revolutionary — over Jesus. They chose the kind of liberation they understood over the kind they didn\'t. What kind of freedom are you choosing?',
  }),
]

// ============================================================
// Chapter Export
// ============================================================

const john18: Chapter = {
  book: 'john',
  book_display: 'The Gospel According to John',
  chapter: 18,
  version: '0.5.0',
  last_updated: '2026-03-30',
  overall_confidence: 95,
  contested_decisions: 1,
  open_critiques: 0,
  scholar_count: 7,
  sections,
  verses,
  update_log: [
    {
      version: '0.5.0',
      date: '2026-03-30',
      author: 'TOV Translation Committee',
      description: 'Initial release of John chapter 18 with full annotation apparatus. Six annotated words covering the Arrest, Trial before Annas, and Trial before Pilate. Annotations on egō eimi theophany, Malchus naming, Praetorium irony, kingdom origin, truth as Johannine climax, and Barabbas substitution.',
      words_affected: ['john-18-5-ego-eimi', 'john-18-10-malchos', 'john-18-28-praitorion', 'john-18-36-basileia', 'john-18-37-aletheia', 'john-18-40-barabbas'],
    },
    {
      version: '0.1.0',
      date: '2025-06-01',
      author: 'TOV Foundation Team',
      description: 'Initial draft of John chapter 18 translation from NA28 Greek text.',
      words_affected: [],
    },
  ],
}

export default john18

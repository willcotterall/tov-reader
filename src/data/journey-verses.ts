// ============================================================
// TOV Journey — John 1:1-5 Verse Data for VersionDemo
//
// Simplified verse texts with annotation stubs used by the
// VersionDemo component to render version-specific demos.
// ============================================================

export interface AnnotationStub {
  word: string
  sourceWord: string
  confidenceLevel: 'high' | 'mid' | 'low'
}

export interface DemoVerse {
  verse: number
  text: string
  annotations: AnnotationStub[]
}

export const journeyVerses: DemoVerse[] = [
  {
    verse: 1,
    text: 'In the beginning was the Word, and the Word was with God, and the Word was God.',
    annotations: [
      { word: 'beginning', sourceWord: 'arche', confidenceLevel: 'high' },
      { word: 'Word', sourceWord: 'logos', confidenceLevel: 'high' },
      { word: 'God', sourceWord: 'theos', confidenceLevel: 'high' },
    ],
  },
  {
    verse: 2,
    text: 'He was in the beginning with God.',
    annotations: [],
  },
  {
    verse: 3,
    text: 'All things came into being through him, and without him not one thing came into being.',
    annotations: [
      { word: 'came into being', sourceWord: 'egeneto', confidenceLevel: 'mid' },
    ],
  },
  {
    verse: 4,
    text: 'What has come into being in him was life, and the life was the light of all people.',
    annotations: [
      { word: 'life', sourceWord: 'zoe', confidenceLevel: 'high' },
      { word: 'light', sourceWord: 'phos', confidenceLevel: 'high' },
    ],
  },
  {
    verse: 5,
    text: 'The light shines in the darkness, and the darkness did not overcome it.',
    annotations: [
      { word: 'overcome', sourceWord: 'katelaben', confidenceLevel: 'mid' },
    ],
  },
]

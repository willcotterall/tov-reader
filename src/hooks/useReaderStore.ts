import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { WordAnnotation, LexiconEntry, ReadingMode } from '@/types/tov'

export type StudyTab = 'overview' | 'variants' | 'scholars' | 'changelog'
export type ThemeMode = 'vesper' | 'candlelight' | 'parchment'
export type ReadLayout = 'verse' | 'prose'

interface JourneyState {
  wordsExplored: string[]      // word_ids the user has opened
  chaptersRead: string[]       // chapter ids (e.g. "john-1") completed at 90% scroll
  currentStreak: number
  longestStreak: number
  lastReadDate: string | null  // ISO date
  lectioSessions: number
  lectioVerses: string[]       // verse ids meditated on (e.g. "john-1-1")
}

type ReactionType = 'agree' | 'disagree' | 'interesting'

interface ReaderStore {
  // Mode
  mode: ReadingMode
  setMode: (mode: ReadingMode) => void

  // Display
  fontSize: number
  setFontSize: (size: number) => void

  // Verse state
  selectedVerse: string | null
  selectVerse: (id: string | null) => void
  highlightedVerses: string[]
  toggleHighlight: (id: string) => void

  // Lectio mode
  lectioFocusIndex: number
  setLectioFocus: (index: number) => void
  enterLectioAtVerse: (verseIndex: number) => void

  // Evidence panel (unified)
  activeAnnotation: WordAnnotation | null
  setActiveAnnotation: (annotation: WordAnnotation | null) => void
  activeLexiconEntry: LexiconEntry | null
  setActiveLexiconEntry: (entry: LexiconEntry | null) => void
  activeVerseId: string | null
  setActiveVerseId: (id: string | null) => void
  panelOpen: boolean
  setPanelOpen: (open: boolean) => void
  studyTab: StudyTab
  setStudyTab: (tab: StudyTab) => void

  // Layout (verse-per-line vs prose)
  layout: ReadLayout
  toggleLayout: () => void

  // X-ray interlinear
  xrayEnabled: boolean
  toggleXray: () => void

  // Theme
  theme: ThemeMode
  cycleTheme: () => void

  // Command palette
  commandPaletteOpen: boolean
  setCommandPaletteOpen: (open: boolean) => void

  // Search
  searchOpen: boolean
  setSearchOpen: (open: boolean) => void
  searchQuery: string
  setSearchQuery: (query: string) => void

  // Reactions (critique voting, localStorage)
  reactions: Record<string, ReactionType | null>
  toggleReaction: (critiqueId: string, reaction: ReactionType) => void

  // Journey / Gamification
  journey: JourneyState
  recordWordExplored: (wordId: string) => void
  recordChapterRead: (chapterId: string) => void
  recordLectioSession: () => void
  recordLectioVerse: (verseId: string) => void
  updateStreak: () => void
}

const today = () => new Date().toISOString().split('T')[0]

export const useReaderStore = create<ReaderStore>()(
  persist(
    (set) => ({
      // Mode
      mode: 'read',
      setMode: (mode) => set({
        mode,
        activeAnnotation: null,
        panelOpen: false,
        selectedVerse: null,
        xrayEnabled: false,
      }),

      // Display
      fontSize: 20,
      setFontSize: (fontSize) => set({ fontSize: Math.max(14, Math.min(32, fontSize)) }),

      // Verse state
      selectedVerse: null,
      selectVerse: (id) => set((state) => ({
        selectedVerse: state.selectedVerse === id ? null : id,
      })),
      highlightedVerses: [],
      toggleHighlight: (id) =>
        set((state) => ({
          highlightedVerses: state.highlightedVerses.includes(id)
            ? state.highlightedVerses.filter((v) => v !== id)
            : [...state.highlightedVerses, id],
        })),

      // Lectio mode
      lectioFocusIndex: 0,
      setLectioFocus: (lectioFocusIndex) => set({ lectioFocusIndex }),
      enterLectioAtVerse: (verseIndex) => set({
        mode: 'lectio' as ReadingMode,
        lectioFocusIndex: verseIndex,
        activeAnnotation: null,
        panelOpen: false,
        selectedVerse: null,
      }),

      // Evidence panel
      activeAnnotation: null,
      setActiveAnnotation: (activeAnnotation) => set({
        activeAnnotation,
        activeLexiconEntry: null,
        panelOpen: !!activeAnnotation,
      }),
      activeLexiconEntry: null,
      setActiveLexiconEntry: (activeLexiconEntry) => set({
        activeLexiconEntry,
        activeAnnotation: null,
        activeVerseId: null,
        panelOpen: !!activeLexiconEntry,
      }),
      activeVerseId: null,
      setActiveVerseId: (activeVerseId) => set({ activeVerseId }),
      panelOpen: false,
      setPanelOpen: (panelOpen) => set({
        panelOpen,
        ...(!panelOpen ? { activeAnnotation: null, activeLexiconEntry: null, studyTab: 'overview' as StudyTab } : {}),
      }),
      studyTab: 'overview',
      setStudyTab: (studyTab) => set({ studyTab }),

      // Layout
      layout: 'verse' as ReadLayout,
      toggleLayout: () => set((s) => ({
        layout: s.layout === 'verse' ? 'prose' : 'verse',
      })),

      // X-ray
      xrayEnabled: false,
      toggleXray: () => set((s) => ({ xrayEnabled: !s.xrayEnabled })),

      // Theme
      theme: 'parchment' as ThemeMode,
      cycleTheme: () => set((s) => {
        const order: ThemeMode[] = ['vesper', 'candlelight', 'parchment']
        const idx = order.indexOf(s.theme)
        return { theme: order[(idx + 1) % order.length] }
      }),

      // Command palette
      commandPaletteOpen: false,
      setCommandPaletteOpen: (commandPaletteOpen) => set({ commandPaletteOpen }),

      // Search
      searchOpen: false,
      setSearchOpen: (searchOpen) => set({ searchOpen, searchQuery: '' }),
      searchQuery: '',
      setSearchQuery: (searchQuery) => set({ searchQuery }),

      // Reactions
      reactions: {},
      toggleReaction: (critiqueId, reaction) => set((s) => {
        const current = s.reactions[critiqueId]
        return {
          reactions: {
            ...s.reactions,
            [critiqueId]: current === reaction ? null : reaction,
          },
        }
      }),

      // Journey
      journey: {
        wordsExplored: [],
        chaptersRead: [],
        currentStreak: 0,
        longestStreak: 0,
        lastReadDate: null,
        lectioSessions: 0,
        lectioVerses: [],
      },
      recordWordExplored: (wordId) => set((s) => ({
        journey: {
          ...s.journey,
          wordsExplored: s.journey.wordsExplored.includes(wordId)
            ? s.journey.wordsExplored
            : [...s.journey.wordsExplored, wordId],
        },
      })),
      recordChapterRead: (chapterId) => set((s) => ({
        journey: {
          ...s.journey,
          chaptersRead: s.journey.chaptersRead.includes(chapterId)
            ? s.journey.chaptersRead
            : [...s.journey.chaptersRead, chapterId],
        },
      })),
      recordLectioSession: () => set((s) => ({
        journey: {
          ...s.journey,
          lectioSessions: s.journey.lectioSessions + 1,
        },
      })),
      recordLectioVerse: (verseId) => set((s) => ({
        journey: {
          ...s.journey,
          lectioVerses: s.journey.lectioVerses.includes(verseId)
            ? s.journey.lectioVerses
            : [...s.journey.lectioVerses, verseId],
        },
      })),
      updateStreak: () => set((s) => {
        const todayStr = today()
        const last = s.journey.lastReadDate
        if (last === todayStr) return s // already counted today

        const yesterday = new Date()
        yesterday.setDate(yesterday.getDate() - 1)
        const yesterdayStr = yesterday.toISOString().split('T')[0]

        const newStreak = last === yesterdayStr ? s.journey.currentStreak + 1 : 1
        return {
          journey: {
            ...s.journey,
            currentStreak: newStreak,
            longestStreak: Math.max(newStreak, s.journey.longestStreak),
            lastReadDate: todayStr,
          },
        }
      }),
    }),
    {
      name: 'tov-reader-store',
      partialize: (state) => ({
        highlightedVerses: state.highlightedVerses,
        fontSize: state.fontSize,
        theme: state.theme,
        layout: state.layout,
        reactions: state.reactions,
        journey: state.journey,
      }),
      merge: (persisted, current) => {
        const p = persisted as Partial<ReaderStore>
        const merged = { ...current, ...p }
        // Deep-merge journey to fill in new fields from defaults
        if (p.journey) {
          merged.journey = {
            wordsExplored: p.journey.wordsExplored ?? [],
            chaptersRead: p.journey.chaptersRead ?? [],
            currentStreak: p.journey.currentStreak ?? 0,
            longestStreak: p.journey.longestStreak ?? 0,
            lastReadDate: p.journey.lastReadDate ?? null,
            lectioSessions: p.journey.lectioSessions ?? 0,
            lectioVerses: p.journey.lectioVerses ?? [],
          }
        }
        return merged as ReaderStore
      },
    }
  )
)

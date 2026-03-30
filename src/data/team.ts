// ============================================================
// TOV Journey — Team Member Data
//
// All 18 team members, sourced from TEAM.md.
// Used by the journey page and potentially the about page.
// ============================================================

export interface TeamMember {
  id: string
  name: string
  role: string
  shortRole: string
  department: 'leadership' | 'design' | 'engineering' | 'content' | 'strategy'
  tagline: string
  avatarInitials: string
  avatarColor: string
  philosophyQuote: string
}

export const teamMembers: TeamMember[] = [
  // ——— LEADERSHIP ———
  {
    id: 'mara-chen',
    name: 'Mara Chen',
    role: 'Chief Product Officer',
    shortRole: 'CPO',
    department: 'leadership',
    tagline: 'The Taste',
    avatarInitials: 'MC',
    avatarColor: '#C75B3F',
    philosophyQuote:
      'The greatest interface is the one where you forget you\'re using a device and remember you\'re reading Scripture.',
  },
  {
    id: 'elias-grant',
    name: 'Elias Grant',
    role: 'Head of Engineering',
    shortRole: 'Eng Lead',
    department: 'leadership',
    tagline: 'The Engine',
    avatarInitials: 'EG',
    avatarColor: '#2d6a3f',
    philosophyQuote:
      'Performance is not a technical concern. Performance is a design concern.',
  },
  {
    id: 'miriam-adeyemi',
    name: 'Dr. Miriam Adeyemi',
    role: 'Head of Scripture & Scholarship',
    shortRole: 'Scholarship',
    department: 'leadership',
    tagline: 'The Soul',
    avatarInitials: 'MA',
    avatarColor: '#8a6a1a',
    philosophyQuote:
      'Transparency is not a feature. It\'s a theological commitment.',
  },

  // ——— DESIGN ———
  {
    id: 'junichi-morimoto',
    name: 'Junichi Morimoto',
    role: 'Principal Typographer',
    shortRole: 'Type',
    department: 'design',
    tagline: 'The Letterforms',
    avatarInitials: 'JM',
    avatarColor: '#6B4226',
    philosophyQuote:
      'A Bible reader is a typographic product that happens to have an interface. The type is 97% of the screen.',
  },
  {
    id: 'sofia-ravel',
    name: 'Sofia Ravel',
    role: 'Interaction & Motion Designer',
    shortRole: 'Motion',
    department: 'design',
    tagline: 'The Choreographer',
    avatarInitials: 'SR',
    avatarColor: '#7B5EA7',
    philosophyQuote:
      'Motion is not decoration. Motion is information.',
  },
  {
    id: 'kwame-asante',
    name: 'Kwame Asante',
    role: 'Visual & Brand Designer',
    shortRole: 'Brand',
    department: 'design',
    tagline: 'The Atmosphere',
    avatarInitials: 'KA',
    avatarColor: '#B8922A',
    philosophyQuote:
      'TOV should feel like a first-edition book you found in a library in Oxford — warm paper, gold leaf, the smell of age and care.',
  },
  {
    id: 'lena-sjoberg',
    name: 'Lena Sjoberg',
    role: 'Sound & Atmosphere Designer',
    shortRole: 'Sound',
    department: 'design',
    tagline: 'The Silence',
    avatarInitials: 'LS',
    avatarColor: '#5B8A8A',
    philosophyQuote:
      'The most important sound in a Bible reader is no sound at all. My job is to design the quality of the silence.',
  },
  {
    id: 'ruth-vargas',
    name: 'Ruth Vargas',
    role: 'Contemplative UX Designer',
    shortRole: 'Lectio UX',
    department: 'design',
    tagline: 'The Stillness',
    avatarInitials: 'RV',
    avatarColor: '#A45B8A',
    philosophyQuote:
      'Every screen has a rhythm. Most apps demand constant attention. TOV\'s Lectio mode asks nothing — it simply holds space for the reader.',
  },

  // ——— ENGINEERING ———
  {
    id: 'daniel-reyes',
    name: 'Daniel Reyes',
    role: 'Principal Frontend Engineer',
    shortRole: 'Reader Engine',
    department: 'engineering',
    tagline: 'The Renderer',
    avatarInitials: 'DR',
    avatarColor: '#3F6BC7',
    philosophyQuote:
      'The reader engine is the product. The React components are just the orchestration layer.',
  },
  {
    id: 'ines-kowalski',
    name: 'Ines Kowalski',
    role: 'Design Engineer',
    shortRole: 'Design Eng',
    department: 'engineering',
    tagline: 'The Bridge',
    avatarInitials: 'IK',
    avatarColor: '#C7843F',
    philosophyQuote:
      'The handoff is where design dies. A Figma mockup is a wish. A CSS file is the truth.',
  },
  {
    id: 'omar-hassan',
    name: 'Omar Hassan',
    role: 'Backend & Data Architect',
    shortRole: 'Data',
    department: 'engineering',
    tagline: 'The Foundation',
    avatarInitials: 'OH',
    avatarColor: '#4A7C59',
    philosophyQuote:
      'The data model IS the product. Get the schema right first. Everything else follows.',
  },
  {
    id: 'priya-chakrabarti',
    name: 'Priya Chakrabarti',
    role: 'AI/ML Engineer',
    shortRole: 'AI/ML',
    department: 'engineering',
    tagline: 'The Intelligence',
    avatarInitials: 'PC',
    avatarColor: '#8A3F5B',
    philosophyQuote:
      'The AI in a Bible reader should feel like a scholar sitting next to you — someone who notices things, offers context when you\'re curious, and stays quiet when you\'re reading.',
  },
  {
    id: 'james-whitfield',
    name: 'James Whitfield',
    role: 'Accessibility & i18n Engineer',
    shortRole: 'A11y',
    department: 'engineering',
    tagline: 'The Conscience',
    avatarInitials: 'JW',
    avatarColor: '#3F8AC7',
    philosophyQuote:
      'If the Bible isn\'t accessible to everyone, we\'ve failed at the most basic level.',
  },

  // ——— CONTENT ———
  {
    id: 'anna-theodorakis',
    name: 'Dr. Anna Theodorakis',
    role: 'Biblical Scholar & Textual Critic',
    shortRole: 'Textual Critic',
    department: 'content',
    tagline: 'The Manuscript',
    avatarInitials: 'AT',
    avatarColor: '#6A3F8A',
    philosophyQuote:
      'Every word in the New Testament has a story. Not a devotional story — a physical story.',
  },
  {
    id: 'tobias-engstrom',
    name: 'Tobias Engstrom',
    role: 'Editorial Director & Writer',
    shortRole: 'Editorial',
    department: 'content',
    tagline: 'The Voice',
    avatarInitials: 'TE',
    avatarColor: '#5B6B3F',
    philosophyQuote:
      'The voice of TOV should be the voice of a learned friend who has read more than you but never makes you feel small.',
  },
  {
    id: 'naomi-okafor',
    name: 'Naomi Okafor',
    role: 'Data Visualization & Info Designer',
    shortRole: 'DataViz',
    department: 'content',
    tagline: 'The Clarity',
    avatarInitials: 'NO',
    avatarColor: '#C7573F',
    philosophyQuote:
      'Not simplified — navigable. There\'s a difference. Simplified means you removed information. Navigable means you organized it.',
  },

  // ——— STRATEGY ———
  {
    id: 'alex-park',
    name: 'Alex Park',
    role: 'AI Product Strategist',
    shortRole: 'AI Strategy',
    department: 'strategy',
    tagline: 'The Translator',
    avatarInitials: 'AP',
    avatarColor: '#3FC7A5',
    philosophyQuote:
      'The best AI feature is the one the user doesn\'t know is AI.',
  },
  {
    id: 'sarah-chen-watanabe',
    name: 'Sarah Chen-Watanabe',
    role: 'Growth & Culture Lead',
    shortRole: 'Growth',
    department: 'strategy',
    tagline: 'The Witness',
    avatarInitials: 'SC',
    avatarColor: '#8A5B3F',
    philosophyQuote:
      'We are building for the 2 million people who want to read the Bible with the same rigor and beauty they expect from The New York Times.',
  },
]

/** Look up a team member by ID */
export function getTeamMember(id: string): TeamMember | undefined {
  return teamMembers.find((m) => m.id === id)
}

/** Look up multiple team members by IDs */
export function getTeamMembers(ids: string[]): TeamMember[] {
  return ids.map((id) => teamMembers.find((m) => m.id === id)).filter(Boolean) as TeamMember[]
}

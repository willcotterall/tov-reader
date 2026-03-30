import type { Metadata } from 'next'
import TovJourneyPage from '@/components/journey/TovJourneyPage'

export const metadata: Metadata = {
  title: 'The Making of TOV — 18 People, 18 Weeks, One Product',
  description:
    'How TOV evolved from a blank canvas to a shipped product through 9 versions, 18 expert-driven iterations, and an obsessive commitment to the text.',
}

export default function JourneyRoute() {
  return <TovJourneyPage />
}

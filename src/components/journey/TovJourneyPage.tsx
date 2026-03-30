'use client'

import { useRef, useState } from 'react'
import { journeyPhases } from '@/data/journey'
import { useJourneyAnimations } from '@/hooks/useJourneyAnimations'
import JourneyHero from './JourneyHero'
import JourneyPhase from './JourneyPhase'
import JourneyNav from './JourneyNav'
import JourneyEpilogue from './JourneyEpilogue'
import '@/styles/journey.css'

export default function TovJourneyPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activePhaseIndex, setActivePhaseIndex] = useState(-1)

  useJourneyAnimations(containerRef, setActivePhaseIndex)

  const handleNavigate = (index: number) => {
    const el = containerRef.current?.querySelectorAll('.journey-phase')[index]
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="journey-page" ref={containerRef}>
      <JourneyHero />
      <JourneyNav
        phases={journeyPhases}
        activeIndex={activePhaseIndex}
        onNavigate={handleNavigate}
      />
      <div className="journey-page__phases">
        {journeyPhases.map((phase, index) => (
          <JourneyPhase key={phase.id} phase={phase} index={index} />
        ))}
      </div>
      <JourneyEpilogue />
    </div>
  )
}

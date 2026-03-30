'use client'

import type { VersionPhase } from '@/data/journey'

interface JourneyNavProps {
  phases: VersionPhase[]
  activeIndex: number
  onNavigate: (index: number) => void
}

export default function JourneyNav({
  phases,
  activeIndex,
  onNavigate,
}: JourneyNavProps) {
  return (
    <nav className="journey-nav" aria-label="Journey progress">
      <div className="journey-nav__track">
        <div className="journey-nav__line" />
        {phases.map((phase, index) => (
          <button
            key={phase.id}
            className={`journey-nav__dot${
              index === activeIndex ? ' journey-nav__dot--active' : ''
            }${index < activeIndex ? ' journey-nav__dot--past' : ''}`}
            onClick={() => onNavigate(index)}
            aria-label={`${phase.version}: ${phase.title}`}
            aria-current={index === activeIndex ? 'step' : undefined}
          >
            <span className="journey-nav__dot-inner" />
            <span className="journey-nav__label">{phase.version}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}

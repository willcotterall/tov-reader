import type { VersionPhase } from '@/data/journey'
import { getTeamMembers } from '@/data/team'
import TeamMemberCard from './TeamMemberCard'
import VersionDemo from './VersionDemo'

interface JourneyPhaseProps {
  phase: VersionPhase
  index: number
}

export default function JourneyPhase({ phase, index }: JourneyPhaseProps) {
  const members = getTeamMembers(phase.teamMemberIds)

  return (
    <section
      className="journey-phase"
      data-phase-index={index}
      id={`phase-${phase.id}`}
    >
      {/* Phase header */}
      <div className="journey-phase__header">
        <span className="journey-phase__badge">{phase.version}</span>
        <span className="journey-phase__weeks">{phase.weekRange}</span>
      </div>
      <h2 className="journey-phase__title">{phase.title}</h2>
      <p className="journey-phase__subtitle">{phase.subtitle}</p>

      {/* Team row */}
      <div className="journey-phase__team">
        {members.map((member) => (
          <TeamMemberCard key={member.id} member={member} variant="compact" />
        ))}
      </div>

      {/* Editorial description */}
      <div className="journey-phase__description">
        {phase.description.split('\n\n').map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {/* Version demo */}
      <div className="journey-phase__demo-wrap">
        <VersionDemo version={phase.demoVersion} />
      </div>

      {/* Quotes */}
      <div className="journey-phase__quotes">
        {phase.quotes
          .filter((q) => phase.id !== 'v10')
          .map((quote, i) => {
            const member = members.find((m) => m.id === quote.memberId)
              || getTeamMembers([quote.memberId])[0]
            if (!member) return null
            return (
              <TeamMemberCard
                key={`${quote.memberId}-${i}`}
                member={member}
                variant="quote"
                quote={quote}
              />
            )
          })}
      </div>

      {/* Key decisions */}
      <div className="journey-phase__decisions">
        <h3 className="journey-phase__decisions-title">Key Decisions</h3>
        <ul className="journey-phase__decisions-list">
          {phase.keyDecisions.map((decision, i) => (
            <li key={i}>{decision}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}

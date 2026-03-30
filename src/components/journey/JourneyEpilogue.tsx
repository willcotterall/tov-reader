import { teamMembers } from '@/data/team'
import { journeyPhases } from '@/data/journey'
import TeamMemberCard from './TeamMemberCard'

export default function JourneyEpilogue() {
  const shipPhase = journeyPhases[journeyPhases.length - 1]

  return (
    <footer className="journey-epilogue">
      <div className="journey-epilogue__moment">
        <h2 className="journey-epilogue__title">Ship.</h2>
      </div>

      <div className="journey-epilogue__grid">
        {teamMembers.map((member) => {
          const memberQuote = shipPhase.quotes.find(
            (q) => q.memberId === member.id
          )
          return (
            <TeamMemberCard
              key={member.id}
              member={member}
              variant="quote"
              quote={memberQuote}
              showCheck
            />
          )
        })}
      </div>

      <div className="journey-epilogue__cta-wrap">
        <a href="/read/john/1" className="journey-epilogue__cta">
          Read what we built &rarr;
        </a>
        <a href="/" className="journey-epilogue__cta-secondary">
          See the full site
        </a>
      </div>
    </footer>
  )
}

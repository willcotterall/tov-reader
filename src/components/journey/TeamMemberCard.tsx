import type { TeamMember } from '@/data/team'
import type { TeamQuote } from '@/data/journey'

interface TeamMemberCardProps {
  member: TeamMember
  variant: 'compact' | 'quote'
  quote?: TeamQuote
  showCheck?: boolean
}

export default function TeamMemberCard({
  member,
  variant,
  quote,
  showCheck,
}: TeamMemberCardProps) {
  return (
    <div className={`team-card team-card--${variant}`}>
      <div
        className="team-card__avatar"
        style={{ backgroundColor: member.avatarColor }}
      >
        <span className="team-card__initials">{member.avatarInitials}</span>
        {showCheck && <span className="team-card__check" aria-hidden="true" />}
      </div>
      <div className="team-card__info">
        <span className="team-card__name">{member.name}</span>
        <span className="team-card__role">
          {variant === 'compact' ? member.shortRole : member.role}
        </span>
        {variant === 'quote' && quote && (
          <blockquote className="team-card__quote">
            &ldquo;{quote.quote}&rdquo;
          </blockquote>
        )}
      </div>
    </div>
  )
}

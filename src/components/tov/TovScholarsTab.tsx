'use client'

import { useCallback } from 'react'
import { useReaderStore } from '@/hooks/useReaderStore'
import type { WordAnnotation, Critique } from '@/types/tov'

interface Props {
  annotation: WordAnnotation
}

type ReactionType = 'agree' | 'disagree' | 'interesting'

const STATUS_LABELS: Record<Critique['status'], string> = {
  open: 'Open',
  resolved: 'Resolved',
  rejected: 'Rejected',
}

export default function TovScholarsTab({ annotation }: Props) {
  const notes = annotation.scholar_notes
  const critiques = annotation.critiques
  const reactions = useReaderStore((s) => s.reactions)
  const toggleReaction = useReaderStore((s) => s.toggleReaction)

  const hasContent = notes.length > 0 || critiques.length > 0

  if (!hasContent) {
    return (
      <div className="tov-scholars tov-scholars--empty">
        <p className="tov-scholars__empty-text">
          No scholar notes or critiques for this word yet.
        </p>
      </div>
    )
  }

  return (
    <div className="tov-scholars">
      {/* Scholar Notes */}
      {notes.length > 0 && (
        <div className="tov-scholars__notes">
          <div className="tov-scholars__section-label">Scholar Notes</div>
          {notes.map((note, i) => (
            <div key={note.scholar_id + '-' + i} className="tov-scholar-card">
              <div className="tov-scholar-card__header">
                <div
                  className="tov-scholar-card__avatar"
                  style={{ background: note.avatar_color }}
                >
                  {note.avatar_initials}
                </div>
                <div className="tov-scholar-card__info">
                  <div className="tov-scholar-card__name">{note.scholar_name}</div>
                  <div className="tov-scholar-card__affiliation">{note.affiliation}</div>
                  <span className="tov-scholar-card__badge">{note.specialization}</span>
                </div>
              </div>
              <p className="tov-scholar-card__note">{note.note}</p>
              <div className="tov-scholar-card__date">{formatDate(note.date)}</div>
            </div>
          ))}
        </div>
      )}

      {/* Critiques */}
      {critiques.length > 0 && (
        <div className="tov-scholars__critiques">
          {notes.length > 0 && <div className="tov-scholars__divider" />}

          <div className="tov-scholars__section-label">
            Open Critiques
            <span className="tov-scholars__section-count">
              {critiques.filter((c) => c.status === 'open').length} open
            </span>
          </div>

          {critiques.map((critique) => (
            <CritiqueCard
              key={critique.id}
              critique={critique}
              reactions={reactions}
              toggleReaction={toggleReaction}
            />
          ))}
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Critique card with reactions                                        */
/* ------------------------------------------------------------------ */

function CritiqueCard({
  critique,
  reactions,
  toggleReaction,
}: {
  critique: Critique
  reactions: Record<string, ReactionType | null>
  toggleReaction: (critiqueId: string, reaction: ReactionType) => void
}) {
  const userReaction = reactions[critique.id] ?? null

  const handleReaction = useCallback(
    (type: ReactionType) => {
      toggleReaction(critique.id, type)
    },
    [critique.id, toggleReaction]
  )

  const reactionButtons: { type: ReactionType; label: string; icon: string }[] = [
    { type: 'agree', label: 'Agree', icon: '↑' },
    { type: 'disagree', label: 'Disagree', icon: '↓' },
    { type: 'interesting', label: 'Interesting', icon: '★' },
  ]

  return (
    <div className="tov-critique-card">
      <div className="tov-critique-card__header">
        <div className="tov-critique-card__author-group">
          <span className="tov-critique-card__author">{critique.author}</span>
          <span className="tov-critique-card__role">{critique.author_role}</span>
        </div>
        <span className={`tov-critique-card__status tov-critique-card__status--${critique.status}`}>
          {STATUS_LABELS[critique.status]}
        </span>
      </div>

      <p className="tov-critique-card__content">{critique.content}</p>

      {critique.proposed_rendering && (
        <div className="tov-critique-card__proposed">
          <div className="tov-critique-card__proposed-label">Proposed Rendering</div>
          <div className="tov-critique-card__proposed-value">
            &ldquo;{critique.proposed_rendering}&rdquo;
          </div>
        </div>
      )}

      <div className="tov-critique-card__footer">
        <div className="tov-critique-card__reactions">
          {reactionButtons.map(({ type, label, icon }) => (
            <button
              key={type}
              className={`tov-critique-card__reaction-btn${userReaction === type ? ' tov-critique-card__reaction-btn--active' : ''}`}
              onClick={() => handleReaction(type)}
              aria-label={label}
              aria-pressed={userReaction === type}
            >
              {icon}
              <span>
                {critique.votes + (userReaction === type ? 1 : 0)}
              </span>
            </button>
          ))}
        </div>
        <span className="tov-critique-card__date">{formatDate(critique.date)}</span>
      </div>

      {critique.resolution_note && (
        <div className="tov-critique-card__resolution">
          <div className="tov-critique-card__resolution-label">Resolution</div>
          <p className="tov-critique-card__resolution-text">
            {critique.resolution_note}
          </p>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return iso
  }
}

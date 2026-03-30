'use client'

import type { ConfidenceLevel } from '@/types/tov'

interface Props {
  confidence: number
  level: ConfidenceLevel
}

export default function ConfidenceBar({ confidence, level }: Props) {
  return (
    <div className="confidence-bar flex-1" role="progressbar" aria-valuenow={confidence} aria-valuemin={0} aria-valuemax={100} aria-label={`${confidence}% translation confidence`}>
      <div
        className="confidence-bar-fill"
        data-level={level}
        style={{ width: `${confidence}%` }}
      />
    </div>
  )
}

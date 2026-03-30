'use client'

import { getConfidenceLevel } from '@/types/tov'

interface Props {
  confidence: number
  size?: number
}

export default function ConfidenceRing({ confidence, size = 120 }: Props) {
  const level = getConfidenceLevel(confidence)
  const strokeWidth = 8
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (confidence / 100) * circumference

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="confidence-ring -rotate-90">
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="var(--paper-3)"
          strokeWidth={strokeWidth}
        />
        {/* Foreground ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`var(--confidence-${level})`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          style={{
            fontFamily: 'var(--font-mono)',
            fontSize: size > 80 ? 'var(--text-2xl)' : 'var(--text-lg)',
            fontWeight: 500,
            color: `var(--confidence-${level})`,
          }}
        >
          {confidence}
        </span>
        <span
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 'var(--text-xs)',
            color: 'var(--ink-3)',
          }}
        >
          percent
        </span>
      </div>
    </div>
  )
}

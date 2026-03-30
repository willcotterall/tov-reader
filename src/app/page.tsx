'use client'

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()
  const [exiting, setExiting] = useState(false)

  const handleEnter = useCallback(() => {
    setExiting(true)
    setTimeout(() => {
      router.push('/read/john/1')
    }, 900)
  }, [router])

  return (
    <div className={`tov-gate${exiting ? ' tov-gate--exiting' : ''}`}>
      <div className="tov-gate__content">
        <p className="tov-gate__super">The Open Version</p>
        <h1 className="tov-gate__title">TOV</h1>
        <p className="tov-gate__sub">The last English Bible translation.</p>

        <button className="tov-gate__enter" onClick={handleEnter}>
          <span className="tov-gate__enter-text">Begin Reading</span>
          <span className="tov-gate__enter-arrow" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </button>
      </div>

      <p className="tov-gate__footer">
        Open source &middot; AI-powered &middot; Version-controlled
      </p>
    </div>
  )
}

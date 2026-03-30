'use client'

import { useCallback, useRef, useState } from 'react'

interface UseLongPressOptions {
  onLongPress: () => void
  threshold?: number // ms, default 500
  disabled?: boolean
}

export function useLongPress({ onLongPress, threshold = 500, disabled = false }: UseLongPressOptions) {
  const [holdProgress, setHoldProgress] = useState(0)
  const [isHolding, setIsHolding] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const rafRef = useRef<number | null>(null)
  const startTimeRef = useRef(0)
  const startPosRef = useRef({ x: 0, y: 0 })

  const clear = useCallback(() => {
    if (timerRef.current) { clearTimeout(timerRef.current); timerRef.current = null }
    if (rafRef.current) { cancelAnimationFrame(rafRef.current); rafRef.current = null }
    setIsHolding(false)
    setHoldProgress(0)
    startTimeRef.current = 0
  }, [])

  const updateProgress = useCallback(() => {
    if (!startTimeRef.current) return
    const elapsed = Date.now() - startTimeRef.current
    const progress = Math.min(elapsed / threshold, 1)
    setHoldProgress(progress)
    if (progress < 1) {
      rafRef.current = requestAnimationFrame(updateProgress)
    }
  }, [threshold])

  const start = useCallback((clientX: number, clientY: number) => {
    if (disabled) return
    startPosRef.current = { x: clientX, y: clientY }
    startTimeRef.current = Date.now()
    setIsHolding(true)
    setHoldProgress(0)

    // Start progress animation
    rafRef.current = requestAnimationFrame(updateProgress)

    // Fire long press after threshold
    timerRef.current = setTimeout(() => {
      onLongPress()
      clear()
    }, threshold)
  }, [disabled, threshold, onLongPress, updateProgress, clear])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button !== 0) return // left click only
    start(e.clientX, e.clientY)
  }, [start])

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0]
    start(touch.clientX, touch.clientY)
  }, [start])

  const handleMove = useCallback((clientX: number, clientY: number) => {
    if (!isHolding) return
    const dx = clientX - startPosRef.current.x
    const dy = clientY - startPosRef.current.y
    // Cancel if moved more than 10px
    if (Math.sqrt(dx * dx + dy * dy) > 10) {
      clear()
    }
  }, [isHolding, clear])

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    handleMove(e.clientX, e.clientY)
  }, [handleMove])

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    const touch = e.touches[0]
    handleMove(touch.clientX, touch.clientY)
  }, [handleMove])

  const handlers = {
    onMouseDown: handleMouseDown,
    onMouseUp: clear,
    onMouseLeave: clear,
    onTouchStart: handleTouchStart,
    onTouchEnd: clear,
    onTouchMove: handleTouchMove,
  }

  return { handlers, isHolding, holdProgress }
}

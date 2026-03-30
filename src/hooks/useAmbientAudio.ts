'use client'

import { useRef, useCallback, useEffect, useState } from 'react'

/**
 * useAmbientAudio — Generates a gentle, evolving ambient drone
 * using the Web Audio API. No external files needed.
 *
 * Creates layered sine/triangle waves with slow LFO modulation
 * for a meditative, contemplative atmosphere.
 */
export function useAmbientAudio(active: boolean) {
  const [muted, setMuted] = useState(true) // off by default
  const ctxRef = useRef<AudioContext | null>(null)
  const gainRef = useRef<GainNode | null>(null)
  const nodesRef = useRef<OscillatorNode[]>([])

  const createDrone = useCallback(() => {
    if (ctxRef.current) return

    const ctx = new AudioContext()
    ctxRef.current = ctx

    const master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    gainRef.current = master

    // Layered oscillators for rich ambient texture
    const freqs = [
      { freq: 110, type: 'sine' as OscillatorType, gain: 0.12 },       // A2 root
      { freq: 164.81, type: 'sine' as OscillatorType, gain: 0.08 },    // E3 fifth
      { freq: 220, type: 'triangle' as OscillatorType, gain: 0.05 },   // A3 octave
      { freq: 329.63, type: 'sine' as OscillatorType, gain: 0.03 },    // E4 high fifth
    ]

    freqs.forEach(({ freq, type, gain: vol }) => {
      const osc = ctx.createOscillator()
      const oscGain = ctx.createGain()

      osc.type = type
      osc.frequency.value = freq
      oscGain.gain.value = vol

      // Slow LFO for gentle frequency drift
      const lfo = ctx.createOscillator()
      const lfoGain = ctx.createGain()
      lfo.type = 'sine'
      lfo.frequency.value = 0.05 + Math.random() * 0.08 // very slow
      lfoGain.gain.value = freq * 0.003 // subtle pitch drift
      lfo.connect(lfoGain)
      lfoGain.connect(osc.frequency)
      lfo.start()

      osc.connect(oscGain)
      oscGain.connect(master)
      osc.start()

      nodesRef.current.push(osc, lfo)
    })
  }, [])

  const fadeIn = useCallback(() => {
    const gain = gainRef.current
    const ctx = ctxRef.current
    if (!gain || !ctx) return
    if (ctx.state === 'suspended') ctx.resume()
    gain.gain.cancelScheduledValues(ctx.currentTime)
    gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(1, ctx.currentTime + 3) // 3s fade in
  }, [])

  const fadeOut = useCallback(() => {
    const gain = gainRef.current
    const ctx = ctxRef.current
    if (!gain || !ctx) return
    gain.gain.cancelScheduledValues(ctx.currentTime)
    gain.gain.setValueAtTime(gain.gain.value, ctx.currentTime)
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 2) // 2s fade out
  }, [])

  const cleanup = useCallback(() => {
    nodesRef.current.forEach((n) => { try { n.stop() } catch {} })
    nodesRef.current = []
    if (ctxRef.current) {
      ctxRef.current.close()
      ctxRef.current = null
    }
    gainRef.current = null
  }, [])

  // Start/stop based on active + muted state
  useEffect(() => {
    if (active && !muted) {
      createDrone()
      fadeIn()
    } else {
      fadeOut()
    }
  }, [active, muted, createDrone, fadeIn, fadeOut])

  // Cleanup on unmount
  useEffect(() => {
    return cleanup
  }, [cleanup])

  // Full cleanup when leaving lectio
  useEffect(() => {
    if (!active) {
      // Give fade-out time to complete before destroying
      const t = setTimeout(cleanup, 2500)
      return () => clearTimeout(t)
    }
  }, [active, cleanup])

  const toggle = useCallback(() => setMuted((m) => !m), [])

  return { muted, toggle }
}

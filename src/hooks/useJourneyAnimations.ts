'use client'

import { useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * useJourneyAnimations — GSAP animations for the journey page.
 *
 * Follows the exact same pattern as useScrollAnimations.ts:
 *   1. Dynamic GSAP import inside useLayoutEffect
 *   2. useReducedMotion() gate
 *   3. gsap.context() scoped to container ref
 *   4. Revert on cleanup
 *
 * Animations:
 *   - Hero: stagger fade-in (y: 20 -> 0, 0.6s, 0.15s stagger)
 *   - Phase entrances: ScrollTrigger per .journey-phase, fade up y: 24, once
 *   - Team cards: ScrollTrigger.batch, stagger 0.06s
 *   - Quote cards: stagger 0.08s
 *   - VersionDemo: fade up with shadow deepening
 *   - Active phase tracking: ScrollTrigger per phase, start: top center
 */
export function useJourneyAnimations(
  containerRef: React.RefObject<HTMLDivElement | null>,
  setActivePhaseIndex: (index: number) => void
) {
  const reduced = useReducedMotion()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ctxRef = useRef<any>(null)

  useLayoutEffect(() => {
    if (reduced || typeof window === 'undefined') return

    const container = containerRef.current
    if (!container) return

    const init = async () => {
      try {
        const gsapModule = await import('gsap')
        const stModule = await import('gsap/ScrollTrigger')

        const gsap = gsapModule.default
        const ScrollTriggerPlugin = stModule.ScrollTrigger

        gsap.registerPlugin(ScrollTriggerPlugin)

        ctxRef.current = gsap.context(() => {
          // ——— Hero entrance: staggered fade-in ———
          const heroChildren = container.querySelectorAll(
            '.journey-hero__eyebrow, .journey-hero__headline, .journey-hero__subtitle, .journey-hero__scroll-cue'
          )
          gsap.from(heroChildren, {
            y: 20,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger: 0.15,
          })

          // ——— Phase entrances: scroll-triggered fade-up ———
          const phases = container.querySelectorAll('.journey-phase')
          phases.forEach((el) => {
            gsap.from(el, {
              y: 24,
              opacity: 0,
              duration: 0.6,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 88%',
                once: true,
              },
            })
          })

          // ——— Team cards: batch stagger ———
          gsap.set('.team-card--compact', { y: 16, opacity: 0 })
          ScrollTriggerPlugin.batch('.team-card--compact', {
            onEnter: (batch: Element[]) => {
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: 'power2.out',
                stagger: 0.06,
                overwrite: true,
              })
            },
            start: 'top 90%',
            once: true,
          })

          // ——— Quote cards: batch stagger ———
          gsap.set('.team-card--quote', { y: 16, opacity: 0 })
          ScrollTriggerPlugin.batch('.team-card--quote', {
            onEnter: (batch: Element[]) => {
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.5,
                ease: 'power2.out',
                stagger: 0.08,
                overwrite: true,
              })
            },
            start: 'top 90%',
            once: true,
          })

          // ——— VersionDemo: fade up with shadow ———
          const demos = container.querySelectorAll('.version-demo')
          demos.forEach((el) => {
            gsap.from(el, {
              y: 20,
              opacity: 0,
              boxShadow: '0 0 0 rgba(42, 36, 32, 0)',
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            })
          })

          // ——— Active phase tracking ———
          phases.forEach((el, index) => {
            ScrollTriggerPlugin.create({
              trigger: el,
              start: 'top center',
              end: 'bottom center',
              onEnter: () => setActivePhaseIndex(index),
              onEnterBack: () => setActivePhaseIndex(index),
            })
          })
        }, container)
      } catch {
        // GSAP or ScrollTrigger not available — degrade silently
      }
    }

    init()

    return () => {
      if (ctxRef.current) {
        ctxRef.current.revert()
        ctxRef.current = null
      }
    }
  }, [containerRef, reduced, setActivePhaseIndex])
}

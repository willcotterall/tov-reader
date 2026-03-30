'use client'

import { useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from './useReducedMotion'

/**
 * useScrollAnimations — GSAP animations for the reading experience.
 *
 * Only runs when:
 *   1. `enabled` is true (Read mode)
 *   2. The user has not requested reduced motion
 *   3. Running in the browser (SSR guard)
 *
 * Animations:
 *   - `.tov-hero` children: sequenced entrance timeline on page load
 *   - `.tov-verse` elements: staggered fade-up entrance on scroll
 *   - `.tov-verse__number`: slides in from left after verse text appears
 */
export function useScrollAnimations(
  containerRef: React.RefObject<HTMLElement | null>,
  enabled: boolean,
  theme?: string
) {
  const reduced = useReducedMotion()
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ctxRef = useRef<any>(null)

  useLayoutEffect(() => {
    if (!enabled || reduced || typeof window === 'undefined') return

    const container = containerRef.current
    if (!container) return

    const init = async () => {
      try {
        const gsapModule = await import('gsap')
        const stModule = await import('gsap/ScrollTrigger')

        const gsap = gsapModule.default
        const ScrollTriggerPlugin = stModule.ScrollTrigger

        gsap.registerPlugin(ScrollTriggerPlugin)

        // Create a GSAP context scoped to the container
        ctxRef.current = gsap.context(() => {
          // Hero entrance is handled by CSS @keyframes (no GSAP)
          // to avoid async race conditions with dynamic import.

          // ——— Verse entrance animations (scroll-triggered) ———
          const verses = container.querySelectorAll('.tov-verse')
          verses.forEach((el) => {
            gsap.from(el, {
              y: 16,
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

          // Apply stagger to verses that share the same scroll threshold.
          // ScrollTrigger fires each verse individually, but GSAP's
          // built-in batch handles the stagger for elements entering
          // the viewport in the same frame.
          ScrollTriggerPlugin.batch('.tov-verse', {
            onEnter: (batch: Element[]) => {
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                stagger: 0.08,
                overwrite: true,
              })
            },
            start: 'top 88%',
            once: true,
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
      // Clear all GSAP inline styles so theme switches don't carry stale values
      if (container) {
        const staleEls = container.querySelectorAll(
          '.tov-verse, .tov-hero img, .tov-hero p, .tov-hero h1, .tov-hero div'
        )
        staleEls.forEach((el) => {
          const h = el as HTMLElement
          h.style.removeProperty('opacity')
          h.style.removeProperty('transform')
          h.style.removeProperty('visibility')
        })
      }
    }
  }, [containerRef, enabled, reduced, theme])
}

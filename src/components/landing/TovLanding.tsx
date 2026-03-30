'use client'

import { useLayoutEffect, useRef } from 'react'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import LandingHero from './LandingHero'
import LandingProblem from './LandingProblem'
import LandingSolution from './LandingSolution'
import LandingReader from './LandingReader'
import LandingTransparency from './LandingTransparency'
import LandingEcosystem from './LandingEcosystem'
import LandingPreview from './LandingPreview'
import LandingFooter from './LandingFooter'
import '@/styles/landing.css'

export default function TovLanding() {
  const reduced = useReducedMotion()
  const rootRef = useRef<HTMLDivElement>(null)
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const ctxRef = useRef<any>(null)

  useLayoutEffect(() => {
    if (reduced || typeof window === 'undefined') return

    const container = rootRef.current
    if (!container) return

    const init = async () => {
      try {
        const gsap = (await import('gsap')).default
        const { ScrollTrigger } = await import('gsap/ScrollTrigger')
        gsap.registerPlugin(ScrollTrigger)

        ctxRef.current = gsap.context(() => {

          // ——— Hero: staggered fade-in ———
          const heroChildren = container.querySelectorAll(
            '.landing-hero__eyebrow, .landing-hero__headline, .landing-hero__subtitle, .landing-hero__ctas'
          )
          gsap.set(heroChildren, { y: 30, opacity: 0 })
          gsap.to(heroChildren, {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power2.out',
            stagger: 0.18,
            delay: 0.2,
          })

          // ——— Greek text parallax drift ———
          const greekText = container.querySelector('.landing-hero__greek-text')
          if (greekText) {
            gsap.to(greekText, {
              y: -80,
              ease: 'none',
              scrollTrigger: {
                trigger: '.landing-hero',
                start: 'top top',
                end: 'bottom top',
                scrub: 0.8,
              },
            })
          }

          // ——— Scroll indicator pulse ———
          gsap.to('.landing-hero__scroll-line', {
            scaleY: 1,
            opacity: 1,
            duration: 1.2,
            ease: 'power2.out',
            delay: 1.6,
          })

          // Fade out scroll indicator on scroll
          gsap.to('.landing-hero__scroll-indicator', {
            opacity: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.landing-hero',
              start: '80px top',
              end: '200px top',
              scrub: true,
            },
          })

          // ——— Section entrances: ScrollTrigger batch fade-up ———
          const sectionElements = container.querySelectorAll(
            '.landing-problem__card, .landing-solution__column, .landing-reader__mode, .landing-ecosystem__pillar'
          )
          gsap.set(sectionElements, { y: 40, opacity: 0 })
          ScrollTrigger.batch(sectionElements, {
            onEnter: (batch: Element[]) => {
              gsap.to(batch, {
                y: 0,
                opacity: 1,
                duration: 0.7,
                ease: 'power2.out',
                stagger: 0.12,
                overwrite: true,
              })
            },
            start: 'top 88%',
            once: true,
          })

          // ——— Section headlines: fade up individually ———
          const headlines = container.querySelectorAll(
            '.landing-problem__headline, .landing-solution__headline, .landing-reader__headline, .landing-transparency__headline, .landing-ecosystem__headline, .landing-preview__headline'
          )
          headlines.forEach((el) => {
            gsap.from(el, {
              y: 20,
              opacity: 0,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 90%',
                once: true,
              },
            })
          })

          // ——— Section eyebrows: fade up ———
          const eyebrows = container.querySelectorAll(
            '.landing-solution__eyebrow, .landing-reader__eyebrow, .landing-transparency__eyebrow, .landing-ecosystem__eyebrow, .landing-preview__eyebrow'
          )
          eyebrows.forEach((el) => {
            gsap.from(el, {
              y: 12,
              opacity: 0,
              duration: 0.5,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 92%',
                once: true,
              },
            })
          })

          // ——— Stats: animated entrance ———
          const statValues = container.querySelectorAll('.landing-transparency__stat-value')
          gsap.set(statValues, { opacity: 0, y: 20 })
          ScrollTrigger.batch(statValues, {
            onEnter: (batch: Element[]) => {
              gsap.to(batch, {
                opacity: 1,
                y: 0,
                duration: 0.6,
                ease: 'power2.out',
                stagger: 0.1,
                overwrite: true,
              })
            },
            start: 'top 90%',
            once: true,
          })

          // ——— Transparency example: fade up ———
          const example = container.querySelector('.landing-transparency__example')
          if (example) {
            gsap.from(example, {
              y: 30,
              opacity: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: example,
                start: 'top 85%',
                once: true,
              },
            })
          }

          // ——— Preview section: the "opening the book" moment ———
          const previewFrame = container.querySelector('.landing-preview__frame')
          if (previewFrame) {
            gsap.from(previewFrame, {
              y: 40,
              opacity: 0,
              duration: 0.9,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: previewFrame,
                start: 'top 85%',
                once: true,
              },
            })
          }

          // ——— Footer statement: fade up ———
          const footerStatement = container.querySelector('.landing-footer__statement')
          if (footerStatement) {
            gsap.from(footerStatement, {
              y: 20,
              opacity: 0,
              duration: 0.7,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: footerStatement,
                start: 'top 92%',
                once: true,
              },
            })
          }

        }, container)
      } catch {
        // GSAP not available — degrade silently
      }
    }

    init()

    return () => {
      if (ctxRef.current) {
        ctxRef.current.revert()
        ctxRef.current = null
      }
    }
  }, [reduced])

  return (
    <div className="tov-landing" ref={rootRef}>
      <LandingHero />
      <LandingProblem />
      <LandingSolution />
      <LandingReader />
      <LandingTransparency />
      <LandingEcosystem />
      <LandingPreview />
      <LandingFooter />
    </div>
  )
}

'use client'

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP, MQ } from '@/lib/gsap'

/**
 * Image frame with a transform-only "wipe" reveal on first entry (equivalent to
 * clip-path inset(100% 0 0 0) → inset(0), but on the compositor) and an inner
 * parallax shift of ±12% while scrolling.
 */
export function RevealFrame({
  children,
  className = '',
  parallax = 12,
  direction = 'up',
}: {
  children: ReactNode
  className?: string
  parallax?: number
  direction?: 'up' | 'left'
}) {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const el = root.current!
      const outer = el.querySelector<HTMLElement>('[data-wipe-a]')!
      const inner = el.querySelector<HTMLElement>('[data-wipe-b]')!
      const media = el.querySelector<HTMLElement>('[data-parallax]')!
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const axis = direction === 'up' ? 'yPercent' : 'xPercent'
        gsap
          .timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
          .fromTo(outer, { [axis]: 100 }, { [axis]: 0, duration: 1.3, ease: 'expo.inOut' }, 0)
          .fromTo(inner, { [axis]: -100 }, { [axis]: 0, duration: 1.3, ease: 'expo.inOut' }, 0)
          .fromTo(media, { scale: 1.25 }, { scale: 1.12, duration: 1.6, ease: 'expo.out' }, 0.1)
        if (parallax) {
          gsap.fromTo(
            media,
            { yPercent: -parallax / 2 },
            { yPercent: parallax / 2, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
          )
        }
      })
      return () => mm.revert()
    },
    { scope: root },
  )
  return (
    <div ref={root} className={`relative overflow-hidden ${className}`}>
      <div data-wipe-a className="absolute inset-0 overflow-hidden will-change-transform">
        <div data-wipe-b className="absolute inset-0 will-change-transform">
          <div data-parallax className="absolute inset-0 will-change-transform">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

'use client'

import { useRef, type ElementType, type ReactNode } from 'react'
import { gsap, SplitText, useGSAP, MQ } from '@/lib/gsap'

type Tag = ElementType

/**
 * Heading/paragraph that reveals line by line with a masked slide-up when it enters the
 * viewport. Reduced motion: a simple fade.
 */
export function RevealText({
  as: Tag = 'h2',
  children,
  className = '',
  delay = 0,
  start = 'top 88%',
  id,
}: {
  as?: Tag
  children: ReactNode
  className?: string
  delay?: number
  start?: string
  id?: string
}) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const split = SplitText.create(el, {
          type: 'lines',
          mask: 'lines',
          linesClass: 'rl',
          // Headings can carry the full text as aria-label; other elements can't, so their
          // line wrappers stay readable instead (each line still holds whole words).
          aria: /^h[1-6]$/.test(String(Tag)) ? 'auto' : 'none',
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 112,
              duration: 1.1,
              ease: 'expo.out',
              stagger: 0.08,
              delay,
              scrollTrigger: { trigger: el, start, once: true },
            }),
        })
        return () => split.revert()
      })
      mm.add(MQ.reduce, () => {
        gsap.from(el, { opacity: 0, duration: 0.6, ease: 'none', scrollTrigger: { trigger: el, start, once: true } })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={className} id={id}>
      {children}
    </Tag>
  )
}

/** Fades and lifts direct children (or itself) into view, staggered. */
export function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  stagger = 0.08,
  y = 28,
  start = 'top 90%',
  self = false,
  ...rest
}: {
  as?: Tag
  children: ReactNode
  className?: string
  stagger?: number
  y?: number
  start?: string
  self?: boolean
} & Record<string, unknown>) {
  const ref = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const el = ref.current
      if (!el) return
      const targets = self ? [el] : Array.from(el.children)
      if (!targets.length) return
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        gsap.from(targets, {
          opacity: 0,
          y,
          duration: 1,
          ease: 'expo.out',
          stagger,
          scrollTrigger: { trigger: el, start, once: true },
        })
      })
      mm.add(MQ.reduce, () => {
        gsap.from(targets, { opacity: 0, duration: 0.5, ease: 'none', scrollTrigger: { trigger: el, start, once: true } })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  )
}

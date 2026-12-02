'use client'

import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '@/lib/gsap'

const digits = '0123456789'.split('')

/**
 * Number that rolls up digit by digit (odometer style) the first time it scrolls into view.
 * Server-renders the final value, so it reads correctly without JavaScript.
 */
export function Odometer({ value, className = '' }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const chars = String(value).split('')
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const strips = gsap.utils.toArray<HTMLElement>('[data-strip]', ref.current)
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })
        strips.forEach((s, i) => {
          const d = Number(s.dataset.strip)
          // Each column spins through a full turn plus its digit; later columns spin more.
          const turns = strips.length - i
          tl.fromTo(
            s,
            { y: 0, yPercent: 0 },
            { y: 0, yPercent: -((turns * 10 + d) / (turns * 10 + 10)) * 100, duration: 1.6 + i * 0.15, ease: 'expo.out' },
            i * 0.06,
          )
        })
      })
      return () => mm.revert()
    },
    { scope: ref },
  )
  return (
    <span ref={ref} className={`inline-flex [font-variant-numeric:proportional-nums] ${className}`} aria-label={String(value)} role="img">
      {chars.map((c, i) => {
        const d = Number(c)
        const turns = chars.length - i
        // Strip = `turns` full 0–9 cycles followed by 0–9 again; resting position shows digit d.
        const seq = Array.from({ length: turns + 1 }, () => digits).flat()
        const rest = ((turns * 10 + d) / seq.length) * 100
        return (
          // The column is exactly as wide as its resting digit (proportional figures, so "100"
          // has no gap after the 1). The strip spins in a clip box a little wider than the
          // column, so wider digits passing through are never cut off at the sides.
          <span key={i} aria-hidden="true" className="relative inline-block h-[1em] leading-none">
            <span className="invisible block leading-none">{c}</span>
            <span className="absolute inset-x-[-0.3em] top-0 h-[1em] overflow-hidden">
              <span data-strip={d} className="flex flex-col items-center will-change-transform" style={{ transform: `translateY(-${rest}%)` }}>
                {seq.map((n, k) => (
                  <span key={k} className="block h-[1em] leading-none">
                    {n}
                  </span>
                ))}
              </span>
            </span>
          </span>
        )
      })}
    </span>
  )
}

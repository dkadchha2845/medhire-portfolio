'use client'

import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, MQ } from '@/lib/gsap'
import { Icon } from '@/components/ui/Icon'
import { trustPoints } from '@/data/site'

/**
 * Hims-style trust strip. Loops continuously; scroll velocity speeds it up and scroll
 * direction flips it. Pauses on hover. Reduced motion: a static, wrapping list.
 */
export function TrustMarquee() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const track = root.current!.querySelector<HTMLElement>('[data-track]')!
        const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: 'none', repeat: -1 })
        loop.totalTime(loop.duration() * 500) // headroom so it can also run backwards
        let dir = 1
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate(self) {
            const v = self.getVelocity()
            if (self.direction !== dir) dir = self.direction
            const boost = gsap.utils.clamp(1, 6, 1 + Math.abs(v) / 350)
            gsap.to(loop, { timeScale: dir * boost, duration: 0.25, overwrite: true })
            gsap.to(loop, { timeScale: dir, duration: 1.4, delay: 0.25, ease: 'power2.out' })
          },
        })
        const el = root.current!
        const pause = () => gsap.to(loop, { timeScale: 0, duration: 0.5, overwrite: true })
        const resume = () => gsap.to(loop, { timeScale: dir, duration: 0.8, overwrite: true })
        el.addEventListener('pointerenter', pause)
        el.addEventListener('pointerleave', resume)
        return () => {
          st.kill()
          el.removeEventListener('pointerenter', pause)
          el.removeEventListener('pointerleave', resume)
        }
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  const items = [...trustPoints, ...trustPoints]
  return (
    <section ref={root} data-theme="paper" aria-label="Why hospitals trust MedHire" className="border-y hairline py-5 sm:py-7">
      <div className="overflow-hidden motion-reduce:hidden">
        <ul data-track className="marquee-track" aria-hidden="true">
          {[...items, ...items].map((t, i) => (
            <li key={i} className="flex shrink-0 items-center gap-3 pr-10 pl-2 text-[1.05rem] whitespace-nowrap sm:pr-14 sm:text-[1.2rem]">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-mint-100 text-green-700">
                <Icon name={t.icon} size={19} />
              </span>
              <span className="tracking-[-0.01em]">{t.label}</span>
              <span aria-hidden className="ml-8 h-1 w-1 rounded-full bg-ink/25 sm:ml-12" />
            </li>
          ))}
        </ul>
      </div>
      {/* Accessible / reduced-motion version */}
      <ul className="container-x hidden flex-wrap gap-x-8 gap-y-3 motion-reduce:flex">
        {trustPoints.map((t) => (
          <li key={t.label} className="flex items-center gap-2">
            <Icon name={t.icon} size={18} className="text-green-700" />
            {t.label}
          </li>
        ))}
      </ul>
      <ul className="sr-only">
        {trustPoints.map((t) => (
          <li key={t.label}>{t.label}</li>
        ))}
      </ul>
    </section>
  )
}

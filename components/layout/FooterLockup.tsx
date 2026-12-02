'use client'

import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, MQ } from '@/lib/gsap'
import { RevealMark, RevealWord } from '@/components/ui/LogoReveal'
import { site } from '@/data/site'

/**
 * Closing brand lockup: the MedHire cross and wordmark set across the full container in white,
 * sized with container-query units so it never overflows or gets cut off.
 *
 * When it scrolls into view it plays the same logo reveal as the load intro (CSS, see
 * `.mark-reveal` in globals.css): the cross opens and turns upright, its lines draw in, the
 * nodes pop and the letters rise. It resets only once it is fully below the viewport again,
 * so it replays unseen. Under reduced motion it is simply shown.
 */
export function FooterLockup() {
  const root = useRef<HTMLDivElement>(null)
  useGSAP(
    () => {
      const el = root.current!
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        const html = document.documentElement
        // if the page loads already scrolled down here, wait for the load intro to finish
        let ready = html.dataset.preloader !== 'on'
        let pending = false
        const play = () => {
          if (ready) el.dataset.play = ''
          else pending = true
        }
        const onIntro = () => {
          ready = true
          if (pending) play()
        }
        window.addEventListener('mh:intro-done', onIntro, { once: true })
        el.dataset.armed = ''
        const enter = ScrollTrigger.create({ trigger: el, start: 'top 88%', onEnter: play })
        const reset = ScrollTrigger.create({
          trigger: el,
          start: 'top bottom',
          onLeaveBack: () => {
            pending = false
            delete el.dataset.play
          },
        })
        return () => {
          window.removeEventListener('mh:intro-done', onIntro)
          enter.kill()
          reset.kill()
          delete el.dataset.armed
          delete el.dataset.play
        }
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <div ref={root} aria-hidden="true" className="mark-reveal container-x pointer-events-none select-none pt-14 sm:pt-20">
      <div className="@container">
        <div className="flex items-center gap-[0.13em] text-[22cqi] leading-none font-[620] tracking-[-0.05em] text-white">
          <RevealMark className="w-[0.82em] shrink-0 [--logo-fill:#fff] [--logo-line:var(--color-green-900)]" />
          <RevealWord />
        </div>
      </div>
      {/* bottom band: tall enough, and padded on the right, so the fixed WhatsApp button
          (56px, 16px from the edge) never sits on the letters or the note */}
      <p
        data-fade
        className="label flex min-h-[6rem] flex-col justify-center gap-1 pr-20 text-white/65 sm:min-h-[6.5rem] sm:flex-row sm:items-center sm:justify-start sm:gap-[1ch]"
      >
        <span>Hospital furniture</span>
        <span className="hidden sm:inline">·</span>
        <span>Made in Bengaluru since {site.founded}</span>
      </p>
    </div>
  )
}

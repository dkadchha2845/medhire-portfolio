'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, MQ } from '@/lib/gsap'
import { RevealMark, RevealWord } from '@/components/ui/LogoReveal'

/**
 * Closing brand lockup: the MedHire cross and wordmark set across the full container in a soft
 * grey-white, sized with container-query units so it never overflows or gets cut off. The gap
 * below it matches the side gutter, measured to the ink rather than the text box.
 *
 * When it scrolls into view it plays the same logo reveal as the load intro (CSS, see
 * `.mark-reveal` in globals.css): the cross opens and turns upright, its lines draw in, the
 * nodes pop and the letters rise. It resets only once it is fully below the viewport again,
 * so it replays unseen. Under reduced motion it is simply shown.
 */
export function FooterLockup() {
  const root = useRef<HTMLDivElement>(null)
  const row = useRef<HTMLDivElement>(null)

  // The fixed WhatsApp button would sit on the letters at the very bottom of the page, so it
  // steps aside while the lockup is on screen (the footer above has its own WhatsApp link).
  useEffect(() => {
    const html = document.documentElement
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) html.dataset.fabAway = ''
      else delete html.dataset.fabAway
    })
    io.observe(row.current!)
    return () => {
      io.disconnect()
      delete html.dataset.fabAway
    }
  }, [])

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
    <div
      ref={root}
      aria-hidden="true"
      className="mark-reveal container-x pointer-events-none select-none pt-14 sm:pt-20 [--lockup:color-mix(in_oklab,#fff_76%,var(--color-green-900))]"
    >
      <div className="@container">
        {/* The ink of the cross and the letters ends 0.105em above this row's box, and the
            cross starts 0.016em inside its own box, so this margin leaves the same visible gap
            below the lockup as beside it. */}
        <div
          ref={row}
          className="mb-[calc(var(--gutter)-0.09em)] flex items-center gap-[0.13em] text-[22cqi] leading-none font-[620] tracking-[-0.05em] text-[color:var(--lockup)]"
        >
          <RevealMark className="w-[0.82em] shrink-0 [--logo-fill:var(--lockup)] [--logo-line:var(--color-green-900)]" />
          <RevealWord />
        </div>
      </div>
    </div>
  )
}

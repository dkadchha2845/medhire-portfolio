'use client'

import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '@/lib/gsap'

export type Phrase = { pre: string; accent: string; post?: string }

/**
 * Second hero line that cycles every 2.5 s with a masked slide-up (oevra pattern).
 * All phrases share one grid cell, so swapping never shifts the layout. The first phrase is
 * server-rendered; the rest wait below the mask. Reduced motion: gentle cross-fade.
 */
export function CyclingLine({ phrases, interval = 2.5 }: { phrases: readonly Phrase[]; interval?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  useGSAP(
    () => {
      const items = gsap.utils.toArray<HTMLElement>('[data-phrase]', ref.current)
      if (items.length < 2) return
      let i = 0
      let timer: ReturnType<typeof setTimeout> | undefined
      const reduce = window.matchMedia(MQ.reduce).matches

      if (reduce) gsap.set(items, { y: 0, yPercent: 0, autoAlpha: (k: number) => (k === 0 ? 1 : 0) })
      else gsap.set(items.slice(1), { y: 0, yPercent: 130 })

      const next = () => {
        const cur = items[i]
        i = (i + 1) % items.length
        const nxt = items[i]
        if (reduce) {
          gsap.to(cur, { autoAlpha: 0, duration: 0.6, ease: 'none' })
          gsap.to(nxt, { autoAlpha: 1, duration: 0.6, ease: 'none' })
        } else {
          gsap.to(cur, { yPercent: -130, duration: 0.9, ease: 'expo.inOut' })
          gsap.fromTo(nxt, { yPercent: 130 }, { yPercent: 0, duration: 0.9, ease: 'expo.inOut' })
        }
        timer = setTimeout(next, interval * 1000)
      }

      // Start after the intro has played (preloader or plain hero reveal).
      const html = document.documentElement
      const startDelay = html.dataset.preloader === 'on' ? 3800 : 2600
      timer = setTimeout(next, startDelay)

      // Pause while the tab is hidden.
      const onVis = () => {
        if (document.hidden) clearTimeout(timer)
        else {
          clearTimeout(timer)
          timer = setTimeout(next, interval * 1000)
        }
      }
      document.addEventListener('visibilitychange', onVis)
      return () => {
        clearTimeout(timer)
        document.removeEventListener('visibilitychange', onVis)
      }
    },
    { scope: ref },
  )

  return (
    <span ref={ref} className="grid">
      {phrases.map((p, k) => (
        <span
          key={k}
          data-phrase
          className="col-start-1 row-start-1 block will-change-transform"
          style={k === 0 ? undefined : { transform: 'translateY(130%)' }}
        >
          {p.pre}
          <span className="accent">{p.accent}</span>
          {p.post}
        </span>
      ))}
    </span>
  )
}

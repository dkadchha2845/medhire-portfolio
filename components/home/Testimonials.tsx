'use client'

import { useEffect, useRef } from 'react'
import { testimonials } from '@/data/content'
import { Icon } from '@/components/ui/Icon'
import { Label } from '@/components/ui/Label'
import { RevealText } from '@/components/motion/Reveal'

/**
 * "(03) words of trust": a draggable, snap-scrolling row of quotes. Mouse users can drag
 * (the cursor shows "Drag"); touch uses native swipe; keyboard uses the arrow buttons.
 */
export function Testimonials() {
  const track = useRef<HTMLUListElement>(null)

  useEffect(() => {
    const el = track.current
    if (!el) return
    let down = false
    let startX = 0
    let startLeft = 0
    let moved = false
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return
      down = true
      moved = false
      startX = e.clientX
      startLeft = el.scrollLeft
      el.style.scrollSnapType = 'none'
      el.style.cursor = 'grabbing'
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      const dx = e.clientX - startX
      if (Math.abs(dx) > 4) moved = true
      el.scrollLeft = startLeft - dx
    }
    const onUp = () => {
      if (!down) return
      down = false
      el.style.cursor = ''
      // Let the browser settle on the nearest card again.
      el.style.scrollSnapType = ''
    }
    const onClick = (e: MouseEvent) => {
      if (moved) {
        e.preventDefault()
        e.stopPropagation()
      }
    }
    el.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)
    el.addEventListener('click', onClick, true)
    return () => {
      el.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      el.removeEventListener('click', onClick, true)
    }
  }, [])

  const by = (dir: number) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 400) + 16), behavior: 'smooth' })
  }

  return (
    <section data-theme="paper" aria-labelledby="words-title" className="overflow-hidden py-24 sm:py-32">
      <div className="container-x flex flex-wrap items-end justify-between gap-6">
        <div>
          <Label n={String(testimonials.length).padStart(2, '0')} className="text-green-700">
            Words of trust
          </Label>
          <RevealText as="h2" id="words-title" className="headline mt-5 text-display">
            Said by the people <span className="accent">who use them.</span>
          </RevealText>
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => by(-1)} aria-label="Previous testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 hover:border-green-700 hover:text-green-700">
            <Icon name="arrow" size={18} className="rotate-180" />
          </button>
          <button type="button" onClick={() => by(1)} aria-label="Next testimonial" className="grid h-12 w-12 place-items-center rounded-full border border-ink/15 hover:border-green-700 hover:text-green-700">
            <Icon name="arrow" size={18} />
          </button>
        </div>
      </div>

      {/* [CONFIRM] permission to publish names and organisations */}
      <ul
        ref={track}
        data-cursor="drag"
        data-lenis-prevent-horizontal
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] select-none"
        aria-label="Testimonials"
      >
        {testimonials.map((t, i) => (
          <li key={t.name} className="w-[86vw] max-w-[620px] shrink-0 snap-start">
            <figure className="flex h-full flex-col justify-between gap-10 rounded-card bg-mist p-7 sm:p-10">
              <div>
                <p className="label text-green-700">
                  ({String(i + 1).padStart(2, '0')}/{String(testimonials.length).padStart(2, '0')})
                </p>
                <blockquote className="mt-5 text-[clamp(1.2rem,1rem+0.7vw,1.65rem)] leading-[1.35] tracking-[-0.02em]">
                  <p>&ldquo;{t.quote}&rdquo;</p>
                </blockquote>
              </div>
              <figcaption className="flex items-center gap-4 border-t hairline pt-6">
                <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-green-700 font-medium text-white">
                  {t.name
                    .replace('Dr. ', '')
                    .split(' ')
                    .map((w) => w[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-sm text-ink-60">
                    {t.role}, {t.org}
                  </span>
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
        <li aria-hidden className="w-px shrink-0" />
      </ul>
    </section>
  )
}

'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { gsap, useGSAP, prefersReducedMotion } from '@/lib/gsap'
import { Flip } from 'gsap/Flip'
import type { GalleryItem } from '@/data/content'

if (typeof window !== 'undefined') gsap.registerPlugin(Flip)

const tags = ['All', 'Products', 'Installations', 'Factory'] as const

/** Filterable masonry; filtering animates with GSAP Flip (items glide to their new spots). */
export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [tag, setTag] = useState<(typeof tags)[number]>('All')
  const root = useRef<HTMLDivElement>(null)
  const state = useRef<Flip.FlipState | null>(null)

  const choose = (t: (typeof tags)[number]) => {
    if (!prefersReducedMotion()) state.current = Flip.getState(root.current!.querySelectorAll('[data-flip]'))
    setTag(t)
  }

  useGSAP(
    () => {
      if (!state.current) return
      Flip.from(state.current, {
        duration: 0.8,
        ease: 'expo.out',
        absolute: true,
        nested: true,
        onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.6, ease: 'expo.out' }),
        onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.3 }),
      })
      state.current = null
    },
    { dependencies: [tag], scope: root },
  )

  return (
    <div ref={root}>
      <div role="group" aria-label="Filter gallery" className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] sm:mx-0 sm:px-0">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tag === t}
            onClick={() => choose(t)}
            className={`h-11 shrink-0 rounded-full border px-5 transition-colors ${
              tag === t ? 'border-green-700 bg-green-700 text-white' : 'border-ink/12 bg-white/50 hover:border-ink/35'
            }`}
          >
            {t}
            <span className="label ml-2 opacity-80">{t === 'All' ? items.length : items.filter((i) => i.tag === t).length}</span>
          </button>
        ))}
      </div>
      <ul className="mt-10 columns-1 gap-3 sm:columns-2 lg:columns-3 [&>li]:mb-3">
        {items.map((it, k) => {
          const show = tag === 'All' || it.tag === tag
          return (
            <li key={k} data-flip className="break-inside-avoid" style={show ? undefined : { display: 'none' }} aria-hidden={!show}>
              <figure className="relative overflow-hidden rounded-card bg-mist" style={{ aspectRatio: `${it.w} / ${it.h}` }}>
                {it.src ? (
                  <Image
                    src={it.src}
                    alt={it.alt}
                    fill
                    sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 95vw"
                    loading={k < 3 ? 'eager' : undefined}
                    fetchPriority={k === 0 ? 'high' : undefined}
                    className="melt object-contain p-[8%]"
                  />
                ) : (
                  <div className="absolute inset-0 grid place-items-center p-8 text-center">
                    <div>
                      <p className="label text-ink-60">Photo to come</p>
                      <p className="mt-2 text-ink/70">{it.alt}</p>
                    </div>
                  </div>
                )}
                <figcaption className="label absolute bottom-3 left-3 rounded-full bg-white/85 px-3 py-1 text-ink-60">{it.tag}</figcaption>
              </figure>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

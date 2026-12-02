'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, SplitText, useGSAP, MQ } from '@/lib/gsap'
import { useLenis } from '@/components/motion/SmoothScroll'
import { Icon } from '@/components/ui/Icon'
import { Label } from '@/components/ui/Label'
import { RevealText } from '@/components/motion/Reveal'
import { categoryHref, coverImage, getCategories, getProductsByCategory } from '@/data/products'

const pad = (n: number) => String(n).padStart(2, '0')

/**
 * oevra-style pinned category gallery (desktop): numbered uppercase titles whose letters
 * re-assemble with a SplitText stagger while the large image swaps with a wipe. Previous and
 * next categories show as thumbnails at the edges. Below 1024px it is a swipeable card row.
 */
export function CategoriesGallery() {
  const cats = getCategories()
  const root = useRef<HTMLElement>(null)
  const pin = useRef<HTMLDivElement>(null)
  const [idx, setIdx] = useState(0)
  const stRef = useRef<ScrollTrigger | null>(null)
  const lenis = useLenis()

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.desktop, () => {
        const titles = gsap.utils.toArray<HTMLElement>('[data-title]', pin.current)
        const frames = gsap.utils.toArray<HTMLElement>('[data-frame]', pin.current)
        const splits = titles.map((t) => SplitText.create(t, { type: 'words,chars', mask: 'words' }))
        gsap.set(titles.slice(1), { autoAlpha: 0 })
        gsap.set(frames.slice(1), { yPercent: 100 })
        gsap.set(frames.slice(1).map((f) => f.firstElementChild), { yPercent: -100 })
        let current = 0

        const go = (to: number) => {
          if (to === current) return
          const from = current
          const down = to > from
          current = to
          setIdx(to)
          // Title letters out / in
          gsap.to(splits[from].chars, { yPercent: down ? -110 : 110, duration: 0.45, ease: 'power3.in', stagger: 0.012, overwrite: true })
          gsap.set(titles[from], { autoAlpha: 0, delay: 0.45 })
          gsap.set(titles[to], { autoAlpha: 1 })
          gsap.fromTo(
            splits[to].chars,
            { yPercent: down ? 110 : -110 },
            { yPercent: 0, duration: 0.9, ease: 'expo.out', stagger: 0.018, delay: 0.2, overwrite: true },
          )
          // Image wipe (transform-only: outer slides in, inner counter-slides)
          const f = frames[to]
          gsap.set(f, { zIndex: 2 })
          gsap.set(frames[from], { zIndex: 1 })
          frames.forEach((el, i) => i !== to && i !== from && gsap.set(el, { zIndex: 0, yPercent: 100 }))
          gsap.fromTo(f, { yPercent: down ? 100 : -100 }, { yPercent: 0, duration: 1.1, ease: 'expo.inOut', overwrite: true })
          gsap.fromTo(f.firstElementChild, { yPercent: down ? -100 : 100, scale: 1.15 }, { yPercent: 0, scale: 1, duration: 1.1, ease: 'expo.inOut', overwrite: true })
        }

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: () => `+=${(cats.length - 1) * window.innerHeight * 0.75}`,
          pin: pin.current,
          anticipatePin: 1,
          onUpdate: (self) => go(Math.round(self.progress * (cats.length - 1))),
        })
        stRef.current = st
        return () => {
          stRef.current = null
          st.kill()
          splits.forEach((s) => s.revert())
        }
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  const jump = (i: number) => {
    const st = stRef.current
    if (!st) return
    const y = st.start + ((st.end - st.start) * i) / (cats.length - 1)
    if (lenis) lenis.scrollTo(y, { duration: 1.2 })
    else window.scrollTo({ top: y, behavior: 'smooth' })
  }

  const prev = cats[(idx - 1 + cats.length) % cats.length]
  const next = cats[(idx + 1) % cats.length]

  return (
    <section ref={root} data-theme="paper" aria-labelledby="cat-title" className="relative">
      {/* Desktop: pinned gallery */}
      <div ref={pin} className="cat-pinned h-[100svh] min-h-[640px]">
        <div className="container-x grid h-full grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] items-center gap-12 pt-[var(--header-h)] pb-10">
          <div className="flex h-full flex-col justify-between py-8">
            <div>
              <Label n="03" className="text-green-700">
                Product categories
              </Label>
              <h2 id="cat-title" className="sr-only">
                Product categories
              </h2>
            </div>

            <div className="relative">
              <p className="label mb-5 text-ink-60 tabular-nums" aria-hidden="true">
                {pad(idx + 1)} / {pad(cats.length)}
              </p>
              <div className="relative h-[2.1em] text-[clamp(2.5rem,1rem+3.6vw,5.25rem)] leading-[1.02]">
                {cats.map((c, i) => (
                  <p
                    key={c.slug}
                    data-title
                    aria-hidden={i !== idx}
                    className="headline absolute inset-x-0 top-0 uppercase"
                    style={i === 0 ? undefined : { visibility: 'hidden' }}
                  >
                    <span className="label align-top text-[0.28em] tracking-[0.04em] text-green-700">({pad(c.index)}) </span>
                    {c.name}
                  </p>
                ))}
              </div>
              <p className="mt-6 max-w-md text-lead text-ink/70" aria-live="polite">
                {cats[idx].tagline}
              </p>
              <div className="mt-8 flex items-center gap-3">
                <Link
                  href={categoryHref(cats[idx].slug)}
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink pr-1.5 pl-5 text-white transition-colors hover:bg-green-800"
                >
                  Explore {cats[idx].shortName}
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
                    <Icon name="arrow" size={17} className="transition-transform duration-500 group-hover:translate-x-0.5" />
                  </span>
                </Link>
                <span className="label text-ink-60">{getProductsByCategory(cats[idx].slug).length} products</span>
              </div>
            </div>

            {/* Category index: jump buttons */}
            <ol className="flex flex-wrap gap-1.5" aria-label="Jump to category">
              {cats.map((c, i) => (
                <li key={c.slug}>
                  <button
                    type="button"
                    onClick={() => jump(i)}
                    aria-label={`Show ${c.name}`}
                    aria-current={i === idx}
                    className={`label h-11 min-w-11 rounded-full border px-3 transition-colors ${
                      i === idx ? 'border-green-700 bg-green-700 text-white' : 'border-ink/12 text-ink-60 hover:border-ink/40'
                    }`}
                  >
                    {pad(c.index)}
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative h-full max-h-[760px]">
            <Link
              href={categoryHref(cats[idx].slug)}
              data-cursor="view"
              aria-label={`Explore ${cats[idx].name}`}
              className="absolute inset-0 block overflow-hidden rounded-card bg-mist"
            >
              {cats.map((c, i) => {
                const img = coverImage(c)
                return (
                  <div key={c.slug} data-frame className="absolute inset-0 overflow-hidden" style={{ zIndex: i === 0 ? 2 : 0 }}>
                    <div className="absolute inset-0 will-change-transform">
                      {img ? (
                        <Image src={img.src} alt="" fill sizes="(min-width: 1024px) 50vw, 1px" className="melt object-contain p-[10%]" />
                      ) : null}
                    </div>
                  </div>
                )
              })}
            </Link>
            {/* Prev / next thumbnails at the edges */}
            {[
              { c: prev, side: 'left-4', dir: 'Previous', i: (idx - 1 + cats.length) % cats.length },
              { c: next, side: 'right-4', dir: 'Next', i: (idx + 1) % cats.length },
            ].map(({ c, side, dir, i }) => {
              const img = coverImage(c)
              return (
                <button
                  key={dir}
                  type="button"
                  onClick={() => jump(i)}
                  className={`group absolute bottom-4 z-10 ${side} flex items-center gap-3 rounded-[18px] bg-white/85 p-2 pr-4 text-left backdrop-blur transition-colors hover:bg-white`}
                >
                  <span className="relative block h-14 w-14 overflow-hidden rounded-[12px] bg-mist">
                    {img ? <Image src={img.src} alt="" fill sizes="56px" className="melt object-contain p-1.5" /> : null}
                  </span>
                  <span>
                    <span className="label block text-ink-60">{dir}</span>
                    <span className="block text-sm font-medium">{c.shortName}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Mobile / tablet: swipeable cards */}
      <div className="cat-cards py-20 sm:py-24">
        <div className="container-x">
          <Label n="03" className="text-green-700">
            Product categories
          </Label>
          <RevealText as="h2" className="headline mt-4 text-display">
            Everything a <span className="accent">ward needs</span>.
          </RevealText>
        </div>
        <ul className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-[var(--gutter)] px-[var(--gutter)] pb-2" data-cursor="drag">
          {cats.map((c) => {
            const img = coverImage(c)
            return (
              <li key={c.slug} className="w-[78vw] max-w-[360px] shrink-0 snap-start">
                <Link href={categoryHref(c.slug)} className="group block rounded-card bg-mist p-2.5">
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-[18px] bg-white/55">
                    {img ? <Image src={img.src} alt="" fill sizes="(min-width: 640px) 360px, 78vw" className="melt object-contain p-[10%]" /> : null}
                  </span>
                  <span className="flex items-center justify-between gap-3 px-2 pt-4 pb-2">
                    <span>
                      <span className="label block text-green-700">({pad(c.index)})</span>
                      <span className="mt-1 block text-[1.15rem] leading-tight font-[480] tracking-[-0.02em] uppercase">{c.name}</span>
                    </span>
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white">
                      <Icon name="arrow" size={18} />
                    </span>
                  </span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>

      {/* All categories for assistive tech and no-JS */}
      <nav aria-label="All product categories" className="sr-only">
        <ul>
          {cats.map((c) => (
            <li key={c.slug}>
              <Link href={categoryHref(c.slug)} tabIndex={-1}>
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  )
}

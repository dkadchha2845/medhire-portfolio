'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { Icon } from '@/components/ui/Icon'
import { useLenis } from '@/components/motion/SmoothScroll'
import { ScrollTrigger } from '@/lib/gsap'
import { getCategories, getPopular, productHref, categoryHref } from '@/data/products'
import { site, whatsappHref } from '@/data/site'
import { useUI } from './UIContext'

// EXPLORE rows from the brief (category slugs map to their pages).
const exploreSlugs = [
  ['icu-beds', 'ICU Beds'],
  ['hospital-beds', 'Hospital Beds'],
  ['wheelchairs-mobility', 'Wheelchairs & Mobility'],
  ['ward-ot-furniture', 'Ward & OT Furniture'],
  ['trolleys', 'Trolleys'],
  ['medical-equipment', 'Medical Equipment'],
] as const
const meet = [
  { label: 'About', href: '/about' },
  { label: 'Quality', href: '/quality' },
  { label: 'Clients', href: '/clients' },
  { label: 'Contact', href: '/contact' },
]

/**
 * Right-side drawer modelled on the Hims navigation: rounded left edge, EXPLORE rows,
 * MOST POPULAR product cards and a MEET MEDHIRE block. The page behind scales and dims.
 */
export function MenuDrawer() {
  const { menuOpen: open, setMenuOpen } = useUI()
  const lenis = useLenis()
  const pathname = usePathname()
  const panel = useRef<HTMLDivElement>(null)
  const close = () => setMenuOpen(false)

  // Close on route change.
  useEffect(() => {
    setMenuOpen(false)
  }, [pathname, setMenuOpen])

  useEffect(() => {
    const html = document.documentElement
    const page = document.getElementById('page')
    if (!open) {
      delete html.dataset.menu
      lenis?.start()
      return
    }
    const opener = document.activeElement as HTMLElement | null
    // Scale the page only when nothing is pinned (a transform would break position: fixed pins).
    const pinned = ScrollTrigger.getAll().some((t) => t.pin && t.isActive)
    if (page) page.style.transformOrigin = `50% ${window.scrollY + window.innerHeight / 2}px`
    html.dataset.menu = pinned ? 'flat' : 'scaled'
    lenis?.stop()
    const first = panel.current?.querySelector<HTMLElement>('[data-autofocus]')
    requestAnimationFrame(() => first?.focus({ preventScroll: true }))

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        setMenuOpen(false)
        return
      }
      if (e.key !== 'Tab' || !panel.current) return
      const items = Array.from(
        panel.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      ).filter((el) => el.offsetParent !== null)
      if (!items.length) return
      const firstEl = items[0]
      const lastEl = items[items.length - 1]
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault()
        lastEl.focus()
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault()
        firstEl.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      opener?.focus?.({ preventScroll: true })
    }
  }, [open, lenis, setMenuOpen])

  const categories = getCategories()
  const popular = getPopular()
  let i = 0
  const stagger = () => ({ '--i': i++ }) as React.CSSProperties

  return (
    <>
      <div className="menu-scrim no-print" data-open={open} onClick={close} aria-hidden="true" />
      <div
        id="site-menu"
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className="menu-drawer no-print"
        data-open={open}
        data-lenis-prevent
      >
        <div className="flex items-center justify-between gap-3 px-6 pt-5 pb-3 sm:px-8">
          <p className="text-[1.5rem] font-[520] tracking-[-0.03em]">Menu</p>
          <div className="flex items-center gap-1">
            <a
              href={site.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shop online (opens in a new tab)"
              className="tap grid place-items-center rounded-full text-ink/80 hover:bg-ink/5 hover:text-ink"
            >
              <Icon name="bag" size={20} />
            </a>
            <a href={site.phoneHref} aria-label={`Call ${site.phone}`} className="tap grid place-items-center rounded-full text-ink/80 hover:bg-ink/5 hover:text-ink">
              <Icon name="phone" size={20} />
            </a>
            <button
              type="button"
              data-autofocus
              onClick={close}
              aria-label="Close menu"
              className="tap grid place-items-center rounded-full bg-ink/5 text-ink transition-colors hover:bg-ink hover:text-white"
            >
              <Icon name="close" size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto overscroll-contain px-6 pb-8 sm:px-8">
          {/* EXPLORE */}
          <p className="label mt-4 mb-2 text-ink-60 menu-item" style={stagger()}>
            Explore
          </p>
          <ul className="border-t hairline">
            {exploreSlugs.map(([slug, label]) => (
              <li key={slug} className="menu-item border-b hairline" style={stagger()}>
                <Link
                  href={categoryHref(slug)}
                  onClick={close}
                  className="group flex min-h-14 items-center justify-between gap-4 py-2 text-[1.5rem] leading-tight font-[420] tracking-[-0.03em] sm:text-[1.75rem]"
                >
                  <span className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">{label}</span>
                  <Icon name="chevron" size={20} className="shrink-0 text-ink/40 transition-colors group-hover:text-green-700" />
                </Link>
              </li>
            ))}
            <li className="menu-item border-b hairline" style={stagger()}>
              <Link
                href="/products"
                onClick={close}
                className="group flex min-h-14 items-center justify-between gap-4 py-2 text-[1.5rem] leading-tight font-[420] tracking-[-0.03em] text-green-700 sm:text-[1.75rem]"
              >
                <span className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">All products</span>
                <span className="label text-ink-60">{categories.length} categories</span>
              </Link>
            </li>
          </ul>

          {/* MOST POPULAR */}
          <p className="label mt-9 mb-3 text-ink-60 menu-item" style={stagger()}>
            Most popular
          </p>
          {/* Swipe row that bleeds to the panel edges. scroll-padding matches the side padding, so
              the cards snap in line with the headings instead of to the panel's edge. */}
          <ul
            className="menu-item no-scrollbar -mx-6 flex snap-x snap-mandatory scroll-px-6 gap-3 overflow-x-auto px-6 pb-1 sm:-mx-8 sm:scroll-px-8 sm:px-8"
            style={stagger()}
          >
            {popular.map((p) => (
              <li key={p.slug} className="w-[156px] shrink-0 snap-start">
                <Link href={productHref(p)} onClick={close} className="group block">
                  <span className="relative block aspect-square overflow-hidden rounded-[18px] bg-mist">
                    {p.images[0] ? (
                      <Image
                        src={p.images[0].src}
                        alt=""
                        fill
                        sizes="156px"
                        className="melt object-contain p-3 transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105"
                      />
                    ) : null}
                  </span>
                  <span className="mt-2.5 line-clamp-2 block text-[0.9rem] leading-snug font-medium text-ink/90 group-hover:text-green-700">{p.name}</span>
                  <span className="mt-1 line-clamp-1 block text-[0.8rem] leading-snug text-ink-60">{p.keySpecs[0]}</span>
                </Link>
              </li>
            ))}
          </ul>

          {/* MEET MEDHIRE */}
          <p className="label mt-9 mb-2 text-ink-60 menu-item" style={stagger()}>
            Meet MedHire
          </p>
          <ul className="menu-item grid grid-cols-2 gap-x-4" style={stagger()}>
            {meet.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={close} className="flex min-h-11 items-center text-[1.05rem] text-ink/80 hover:text-green-700">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="menu-item mt-5 rounded-[20px] bg-mist p-5" style={stagger()}>
            <p className="text-[0.95rem] leading-relaxed text-ink/75">
              {site.address.line2}, {site.address.city}
              <br />
              {site.hours}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <a href={site.phoneHref} className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-[0.95rem] hover:text-green-700">
                <Icon name="phone" size={16} /> {site.phone}
              </a>
              <a
                href={whatsappHref()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-[0.95rem] hover:text-green-700"
              >
                <Icon name="whatsapp" size={16} /> WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 border-t hairline px-6 py-4 sm:px-8">
          <Link
            href="/quote"
            onClick={close}
            className="inline-flex h-12 items-center justify-center rounded-full bg-green-700 px-4 font-medium text-white hover:bg-green-800"
          >
            Get a quote
          </Link>
          <a
            href={site.shopUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-ink/15 px-4 hover:border-green-700 hover:text-green-700"
          >
            <Icon name="bag" size={17} /> Shop online
          </a>
        </div>
      </div>
    </>
  )
}

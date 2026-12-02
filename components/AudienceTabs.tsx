'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { audiences } from '@/data/content'
import { products, productHref } from '@/data/products'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'

const bySlug = (slug: string) => products.find((p) => p.slug === slug)

/**
 * oevra-style feature tabs (01–06), each with an "includes" list of recommended products.
 * WAI-ARIA tabs pattern: arrow keys / Home / End move between tabs, roving tabindex.
 */
export function AudienceTabs({ compact = false }: { compact?: boolean }) {
  const [active, setActive] = useState(0)
  const base = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent) => {
    const last = audiences.length - 1
    let to = -1
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') to = active === last ? 0 : active + 1
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') to = active === 0 ? last : active - 1
    else if (e.key === 'Home') to = 0
    else if (e.key === 'End') to = last
    if (to < 0) return
    e.preventDefault()
    setActive(to)
    tabs.current[to]?.focus()
  }

  const a = audiences[active]
  const lead = bySlug(a.includes[0])
  const img = lead?.images[0]

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-14">
      <div
        role="tablist"
        aria-label="Who we serve"
        aria-orientation="vertical"
        onKeyDown={onKey}
        className="no-scrollbar -mx-[var(--gutter)] flex gap-2 overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:px-0 lg:hairline"
      >
        {audiences.map((t, i) => {
          const selected = i === active
          return (
            <button
              key={t.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              role="tab"
              id={`${base}-tab-${t.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(i)}
              className={`group flex shrink-0 items-center gap-3 rounded-full border px-4 py-2.5 text-left whitespace-nowrap transition-colors lg:min-h-[4.25rem] lg:rounded-none lg:border-0 lg:border-b lg:px-0 lg:whitespace-normal lg:hairline ${
                selected ? 'border-green-700 bg-green-700 text-white lg:bg-transparent lg:text-ink' : 'border-ink/12 text-ink/70 hover:text-ink'
              }`}
            >
              <span className={`label ${selected ? 'lg:text-green-700' : ''}`}>({String(i + 1).padStart(2, '0')})</span>
              <span className={`text-[1rem] tracking-[-0.02em] lg:text-[1.5rem] ${compact ? 'lg:text-[1.35rem]' : ''}`}>{t.title}</span>
              <Icon
                name="arrow"
                size={20}
                className={`ml-auto hidden transition-all duration-500 ease-[var(--ease-expo)] lg:block ${
                  selected ? 'translate-x-0 text-green-700 opacity-100' : '-translate-x-3 opacity-0'
                }`}
              />
            </button>
          )
        })}
      </div>

      {audiences.map((t, i) =>
        i === active ? (
          <div
            key={t.id}
            role="tabpanel"
            id={`${base}-panel-${t.id}`}
            aria-labelledby={`${base}-tab-${t.id}`}
            tabIndex={0}
            className="grid gap-6 rounded-card bg-mist p-3 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] sm:p-4"
          >
            <div className="page-fade relative aspect-[4/5] overflow-hidden rounded-[18px] bg-white/55 sm:aspect-auto sm:min-h-[420px]">
              {img ? <Image src={img.src} alt={lead!.name} fill sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 90vw" className="melt object-contain p-[10%]" /> : null}
              <span className="label absolute top-3 left-3 rounded-full bg-white/85 px-3 py-1 text-ink-60">({String(i + 1).padStart(2, '0')}) {t.title}</span>
            </div>
            <div className="flex flex-col p-2 sm:p-3 sm:pr-5">
              <p className="mask page-reveal text-h3 font-[440] tracking-[-0.03em]">
                <span>{t.line}</span>
              </p>
              <p className="page-fade mt-4 text-ink/70" style={{ ['--i' as string]: 1 }}>
                {t.body}
              </p>
              <p className="label page-fade mt-7 text-ink-60" style={{ ['--i' as string]: 2 }}>
                Includes
              </p>
              <ul className="mt-2 border-t hairline">
                {t.includes.map((slug, k) => {
                  const p = bySlug(slug)
                  if (!p) return null
                  return (
                    <li key={slug} className="page-fade border-b hairline" style={{ ['--i' as string]: 2 + k * 0.6 }}>
                      <Link href={productHref(p)} className="group flex min-h-12 items-center justify-between gap-4 py-2 hover:text-green-700">
                        <span>{p.name}</span>
                        <Icon name="arrow-up-right" size={16} className="shrink-0 text-ink/40 transition-colors group-hover:text-green-700" />
                      </Link>
                    </li>
                  )
                })}
              </ul>
              <div className="mt-auto pt-7">
                <Button href={`/quote?for=${t.id}`} size="sm">
                  Request a quote
                </Button>
              </div>
            </div>
          </div>
        ) : null,
      )}
    </div>
  )
}

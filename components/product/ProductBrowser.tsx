'use client'

import { useMemo, useState } from 'react'
import { ProductCard } from './ProductCard'
import { Icon } from '@/components/ui/Icon'
import type { Category, Product } from '@/data/products'

/** Search + category filter over the full catalogue (client-side; the catalogue is small). */
export function ProductBrowser({ products, categories }: { products: Product[]; categories: Category[] }) {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState<string>('all')

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean)
    return products.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false
      if (!terms.length) return true
      const hay = `${p.name} ${p.model ?? ''} ${p.short} ${p.keySpecs.join(' ')} ${p.category}`.toLowerCase()
      return terms.every((t) => hay.includes(t))
    })
  }, [products, q, cat])

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <label className="relative block w-full lg:max-w-md">
          <span className="sr-only">Search products</span>
          <Icon name="search" size={18} className="pointer-events-none absolute top-1/2 left-5 -translate-y-1/2 text-ink-60" />
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search beds, wheelchairs, trolleys…"
            className="h-14 w-full rounded-full border border-ink/12 bg-white/70 pr-5 pl-12 text-[1rem] outline-none placeholder:text-ink-60 focus:border-green-700"
          />
        </label>
        <p className="label text-ink-60" aria-live="polite">
          {results.length} {results.length === 1 ? 'product' : 'products'}
        </p>
      </div>

      <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-[var(--gutter)] mt-5 flex gap-2 overflow-x-auto px-[var(--gutter)] pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
        {[{ slug: 'all', shortName: 'All' } as Pick<Category, 'slug' | 'shortName'>, ...categories].map((c) => {
          const on = cat === c.slug
          return (
            <button
              key={c.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setCat(c.slug)}
              className={`h-11 shrink-0 rounded-full border px-4 text-[0.95rem] whitespace-nowrap transition-colors ${
                on ? 'border-green-700 bg-green-700 text-white' : 'border-ink/12 bg-white/50 text-ink/75 hover:border-ink/35'
              }`}
            >
              {c.shortName}
            </button>
          )
        })}
      </div>

      {results.length ? (
        <ul className="mt-10 grid grid-cols-1 gap-3 xs:grid-cols-2 lg:grid-cols-3 lg:gap-4 xl:grid-cols-4">
          {results.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 rounded-card bg-mist p-10 text-center">
          <p className="text-h3 font-[440] tracking-[-0.03em]">Nothing matches “{q}”.</p>
          <p className="mt-3 text-ink-60">Try a simpler term, or tell us what you need and we will source it.</p>
          <button type="button" onClick={() => (setQ(''), setCat('all'))} className="mt-6 inline-flex h-11 items-center rounded-full border border-ink/15 px-5 hover:border-green-700">
            Clear search
          </button>
        </div>
      )}
    </div>
  )
}

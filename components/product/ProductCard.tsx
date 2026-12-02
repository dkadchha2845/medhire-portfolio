'use client'

import Link from 'next/link'
import Image from 'next/image'
import type { PointerEvent } from 'react'
import { Icon } from '@/components/ui/Icon'
import { productHref, getCategory, type Product } from '@/data/products'

function onMove(e: PointerEvent<HTMLAnchorElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

/**
 * Hims-style product card: soft grey tile, image on top, name and arrow below.
 * Hover: image scales to 1.05, a soft green glow follows the cursor, the arrow slides right.
 */
export function ProductCard({ product, sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 90vw', priority = false }: { product: Product; sizes?: string; priority?: boolean }) {
  const img = product.images[0]
  const cat = getCategory(product.category)
  return (
    <Link href={productHref(product)} onPointerMove={onMove} data-cursor="view" className="product-card group block h-full rounded-card bg-mist p-2.5">
      <span className="relative block aspect-[4/5] overflow-hidden rounded-[18px] bg-white/55">
        <span aria-hidden className="card-glow" />
        {img ? (
          <Image
            src={img.src}
            alt={product.name}
            fill
            sizes={sizes}
            preload={priority}
            className="melt object-contain p-[9%] transition-transform duration-[900ms] ease-[var(--ease-expo)] group-hover:scale-105"
          />
        ) : (
          <span className="absolute inset-0 grid place-items-center p-6 text-center">
            <span className="label text-ink-60">Photo coming soon</span>
          </span>
        )}
        {product.model ? (
          <span className="label absolute top-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-[0.65rem] text-ink-60">{product.model}</span>
        ) : null}
      </span>
      <span className="flex items-start justify-between gap-3 px-2 pt-4 pb-2">
        <span className="min-w-0">
          <span className="label block text-ink-60">{cat?.shortName}</span>
          <span className="mt-1.5 block text-[1.06rem] leading-snug font-[480] tracking-[-0.015em] text-ink">{product.name}</span>
          <span className="mt-1 block text-sm text-ink-60">{product.keySpecs.slice(0, 2).join(' · ')}</span>
        </span>
        <span className="mt-1 grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-full bg-white text-ink transition-colors duration-300 group-hover:bg-green-700 group-hover:text-white">
          <Icon name="arrow" size={18} className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0.5" />
        </span>
      </span>
    </Link>
  )
}

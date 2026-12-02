'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { Icon } from '@/components/ui/Icon'
import type { ProductImage } from '@/data/products'

/**
 * Product gallery: large image with a hover magnifier (desktop), thumbnails, and a
 * full-screen zoom dialog (click / Enter). Works with touch and keyboard.
 */
export function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const [i, setI] = useState(0)
  const [zoom, setZoom] = useState(false)
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const img = images[i]

  useEffect(() => {
    const d = dialog.current
    if (!d) return
    if (zoom && !d.open) d.showModal()
    if (!zoom && d.open) d.close()
  }, [zoom])

  const move = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    setLens({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 })
  }

  if (!img) {
    return (
      <div className="grid aspect-square place-items-center rounded-card bg-mist p-10 text-center">
        <div>
          <p className="label text-ink-60">Photo coming soon</p>
          <p className="mt-2 text-ink-60">Ask us for pictures of this product on WhatsApp.</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => setZoom(true)}
        onPointerMove={move}
        onPointerLeave={() => setLens(null)}
        aria-label={`Zoom image ${i + 1} of ${images.length}`}
        data-cursor="Zoom"
        className="group relative block aspect-square w-full overflow-hidden rounded-card bg-mist"
      >
        <Image
          key={img.src}
          src={img.src}
          alt={`${name}${images.length > 1 ? `, view ${i + 1}` : ''}`}
          fill
          preload={i === 0}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="melt page-fade object-contain p-[7%] transition-transform duration-300 ease-out"
          style={lens ? { transform: 'scale(1.9)', transformOrigin: `${lens.x}% ${lens.y}%` } : undefined}
        />
        <span className="absolute right-4 bottom-4 grid h-11 w-11 place-items-center rounded-full bg-white/85 text-ink transition-colors group-hover:bg-green-700 group-hover:text-white">
          <Icon name="zoom" size={19} />
        </span>
      </button>

      {images.length > 1 ? (
        <ul className="mt-3 grid grid-cols-5 gap-2 sm:grid-cols-6" aria-label="Product images">
          {images.map((im, k) => (
            <li key={im.src}>
              <button
                type="button"
                onClick={() => setI(k)}
                aria-label={`Show image ${k + 1}`}
                aria-current={k === i}
                className={`relative block aspect-square w-full overflow-hidden rounded-[14px] bg-mist outline-offset-2 transition-shadow ${
                  k === i ? 'ring-2 ring-green-700' : 'opacity-75 hover:opacity-100'
                }`}
              >
                <Image src={im.src} alt="" fill sizes="96px" className="melt object-contain p-1.5" />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <dialog
        ref={dialog}
        onClose={() => setZoom(false)}
        onClick={(e) => e.target === e.currentTarget && setZoom(false)}
        aria-label={`${name} — enlarged image`}
        className="m-0 h-full max-h-none w-full max-w-none bg-paper p-0 backdrop:bg-green-950/60"
      >
        <div className="relative h-full w-full overflow-auto" data-lenis-prevent>
          <div className="relative mx-auto h-[200vh] w-[200vw] max-w-[2400px] sm:h-full sm:w-full">
            <Image src={img.src} alt={name} fill sizes="100vw" className="object-contain p-6" />
          </div>
          <div className="fixed top-4 right-4 flex gap-2">
            {images.length > 1 ? (
              <>
                <button type="button" onClick={() => setI((i - 1 + images.length) % images.length)} aria-label="Previous image" className="grid h-12 w-12 place-items-center rounded-full bg-white shadow">
                  <Icon name="arrow" size={18} className="rotate-180" />
                </button>
                <button type="button" onClick={() => setI((i + 1) % images.length)} aria-label="Next image" className="grid h-12 w-12 place-items-center rounded-full bg-white shadow">
                  <Icon name="arrow" size={18} />
                </button>
              </>
            ) : null}
            <button type="button" autoFocus onClick={() => setZoom(false)} aria-label="Close zoom" className="grid h-12 w-12 place-items-center rounded-full bg-ink text-white">
              <Icon name="close" size={18} />
            </button>
          </div>
        </div>
      </dialog>
    </div>
  )
}

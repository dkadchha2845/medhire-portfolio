'use client'

import { useEffect, useRef, useState } from 'react'
import { site } from '@/data/site'
import { Icon } from '@/components/ui/Icon'

/** Google Map that only loads its iframe when scrolled near (keeps the page light). */
export function LazyMap() {
  const ref = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setShow(true), io.disconnect()), { rootMargin: '300px' })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className="relative aspect-[4/3] overflow-hidden rounded-card bg-sage-200 sm:aspect-[16/10]">
      {show ? (
        <iframe
          src={site.mapsEmbed}
          title="Map showing MedHire, Nandini Layout, Bengaluru"
          className="absolute inset-0 h-full w-full border-0 grayscale-[0.3]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center">
          <Icon name="pin" size={28} className="text-green-700" />
        </div>
      )}
      <a
        href={site.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 left-4 inline-flex h-11 items-center gap-2 rounded-full bg-white px-4 text-sm shadow hover:text-green-700"
      >
        Open in Google Maps <Icon name="arrow-up-right" size={14} />
      </a>
    </div>
  )
}

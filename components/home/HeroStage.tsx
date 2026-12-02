'use client'

import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useRef, useState } from 'react'
import { BedSchematic } from '@/components/three/BedSchematic'
import { HERO_POSE } from '@/components/three/poses'
import { useInView, useThreeGate } from '@/components/three/useThreeGate'
import { Icon } from '@/components/ui/Icon'

const BedCanvas = dynamic(() => import('@/components/three/BedCanvas'), { ssr: false })

/**
 * Sage "studio" card holding the 3D bed. A line-drawing poster shows first; three.js loads
 * lazily (see useThreeGate) and cross-fades in once it has rendered.
 */
export function HeroStage() {
  const ref = useRef<HTMLDivElement>(null)
  const gate = useThreeGate()
  const inView = useInView(ref)
  const [ready, setReady] = useState(false)

  return (
    <div ref={ref} className="hero-fade relative h-full min-h-[320px] overflow-hidden rounded-card border border-white/60 bg-white/30" style={{ ['--i' as string]: 3 }}>
      {/* soft studio floor */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-sage-300/35 to-transparent" />
      <BedSchematic
        pose={HERO_POSE}
        title="Line drawing of the MedHire motorized ICU bed"
        className={`absolute inset-x-[8%] top-1/2 w-[84%] -translate-y-[44%] transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}
      />
      {gate.allowed ? (
        <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
          <BedCanvas mode="hero" active={inView} mobile={gate.mobile} onReady={() => setReady(true)} />
        </div>
      ) : null}

      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5">
        <p className="label min-w-0 text-ink/70">
          (3D) MEDHIRE 102
          <br />
          <span className="text-ink-60">Motorized ICU bed · 5 function</span>
        </p>
        <p className="label shrink-0 text-right whitespace-nowrap text-ink-60 tabular-nums">
          2150 × 965 mm
          <br />
          485–710 mm
        </p>
      </div>
      <Link
        href="/products/icu-beds/motorized-icu-bed-5-function"
        className="group absolute bottom-4 left-4 inline-flex h-11 items-center gap-2 rounded-full bg-white/80 pr-2 pl-4 text-sm backdrop-blur transition-colors hover:bg-white"
        data-cursor="view"
      >
        View the bed
        <span className="grid h-8 w-8 place-items-center rounded-full bg-green-700 text-white">
          <Icon name="arrow-up-right" size={15} />
        </span>
      </Link>
    </div>
  )
}

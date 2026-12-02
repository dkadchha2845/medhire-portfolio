'use client'

import dynamic from 'next/dynamic'
import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, MQ } from '@/lib/gsap'
import { fiveFunctions } from '@/data/products'
import { BedSchematic } from '@/components/three/BedSchematic'
import { NEUTRAL, STEP_POSES } from '@/components/three/poses'
import { useInView, useThreeGate } from '@/components/three/useThreeGate'
import { Button } from '@/components/ui/Button'
import { Label } from '@/components/ui/Label'
import { RevealText } from '@/components/motion/Reveal'

const BedCanvas = dynamic(() => import('@/components/three/BedCanvas'), { ssr: false })

const PRODUCT = '/products/icu-beds/motorized-icu-bed-5-function'
const INTRO = 0.06 // first 6% of the pin shows the bed at rest

/**
 * The showpiece. Pins for ~500% of the viewport while the bed moves through its five
 * functions; each step slides in a numbered label and one-line explanation, fills its
 * progress segment and eases the camera to the best angle. Without WebGL the SVG schematic
 * performs the same moves; with reduced motion it becomes a static five-step list.
 */
export function FiveFunctions() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const step = useRef(-1)
  const [active, setActive] = useState(-1)
  const [pinned, setPinned] = useState(true)
  const gate = useThreeGate()
  const near = useInView(stage, '50% 0px')
  const [ready, setReady] = useState(false)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MQ.motion, () => {
        setPinned(true)
        const segs = gsap.utils.toArray<HTMLElement>('[data-seg]', root.current)
        const st = ScrollTrigger.create({
          trigger: root.current,
          start: 'top top',
          end: '+=400%',
          pin: true,
          anticipatePin: 1,
          onUpdate(self) {
            const p = (self.progress - INTRO) / (1 - INTRO)
            const s = p <= 0 ? -1 : Math.min(4, Math.floor(p * 5))
            segs.forEach((el, i) => gsap.set(el, { scaleX: gsap.utils.clamp(0, 1, p * 5 - i) }))
            if (s !== step.current) {
              step.current = s
              setActive(s)
            }
          },
        })
        return () => st.kill()
      })
      mm.add(MQ.reduce, () => setPinned(false))
      return () => mm.revert()
    },
    { scope: root },
  )

  if (!pinned) return <FunctionsStepper />

  const cur = active >= 0 ? fiveFunctions[active] : null
  const pose = active >= 0 ? STEP_POSES[active] : NEUTRAL

  return (
    <section ref={root} data-theme="sage" aria-labelledby="ff-title" className="relative h-[100svh] min-h-[600px] overflow-hidden">
      <div className="container-x grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-4 pt-[calc(var(--header-h)-4px)] pb-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:grid-rows-1 lg:items-center lg:gap-10 lg:py-0">
        {/* Copy */}
        <div className="lg:py-16">
          <Label n="02" className="text-green-700">
            The showpiece · MEDHIRE 102
          </Label>
          <RevealText as="h2" id="ff-title" className="headline mt-3 text-[clamp(2.25rem,1.2rem+4.2vw,5.5rem)] leading-[0.95] lg:mt-5">
            Five functions. <span className="accent">One bed.</span>
          </RevealText>
          <p className="mt-5 hidden max-w-md text-lead text-ink/70 lg:block">
            Our motorized ICU bed moves the way intensive care needs it to. Scroll to run it through each function.
          </p>

          {/* Active step detail (desktop) */}
          <div className="mt-10 hidden min-h-[9.5rem] lg:block" aria-live="polite">
            {cur ? (
              <div key={cur.id}>
                <p className="mask page-reveal label text-green-700">
                  <span>({String(active + 1).padStart(2, '0')}) Function</span>
                </p>
                <p className="mask page-reveal mt-2 text-h3 font-[460] tracking-[-0.03em]">
                  <span style={{ ['--i' as string]: 1 }}>{cur.label}</span>
                </p>
                <p className="page-fade mt-3 max-w-md text-body text-ink/70" style={{ ['--i' as string]: 1 }}>
                  {cur.line}
                </p>
              </div>
            ) : (
              <p className="label pt-2 text-ink-60">↓ Scroll to start</p>
            )}
          </div>

          <ol className="mt-8 hidden space-y-1 lg:block">
            {fiveFunctions.map((f, i) => (
              <li
                key={f.id}
                className={`label flex items-center gap-3 transition-colors duration-500 ${i === active ? 'text-ink' : 'text-ink/35'}`}
              >
                <span>({String(i + 1).padStart(2, '0')})</span>
                {f.label}
              </li>
            ))}
          </ol>
        </div>

        {/* Stage */}
        <div ref={stage} className="relative min-h-0 lg:h-[72svh]">
          <div className="absolute inset-0 overflow-hidden rounded-card bg-sage-100/70">
            <BedSchematic
              pose={pose}
              title="Diagram of the ICU bed moving through its functions"
              className={`absolute inset-x-[6%] top-1/2 w-[88%] -translate-y-1/2 transition-opacity duration-700 ${ready ? 'opacity-0' : 'opacity-100'}`}
            />
            {gate.allowed ? (
              <div className={`absolute inset-0 transition-opacity duration-1000 ${ready ? 'opacity-100' : 'opacity-0'}`}>
                <BedCanvas mode="functions" step={step} active={near} mobile={gate.mobile} onReady={() => setReady(true)} />
              </div>
            ) : null}
            <p className="label absolute top-4 left-4 text-ink-60 tabular-nums" aria-hidden="true">
              {active >= 0 ? `0${active + 1} / 05` : '00 / 05'}
            </p>
          </div>
        </div>

        {/* Progress + mobile detail + CTA */}
        <div className="lg:absolute lg:right-[var(--gutter)] lg:bottom-8 lg:left-[calc(var(--gutter)+40%)]">
          <div className="min-h-[5.5rem] lg:hidden" aria-live="polite">
            {cur ? (
              <div key={cur.id}>
                <p className="mask page-reveal text-[1.35rem] leading-tight font-[480] tracking-[-0.02em]">
                  <span>
                    <span className="label mr-2 align-middle text-green-700">({String(active + 1).padStart(2, '0')})</span>
                    {cur.label}
                  </span>
                </p>
                <p className="page-fade mt-1.5 text-[0.95rem] leading-snug text-ink/70">{cur.line}</p>
              </div>
            ) : (
              <p className="label pt-2 text-ink-60">↓ Scroll to run the bed</p>
            )}
          </div>
          <div className="mt-3 flex items-center gap-4 lg:mt-0">
            <div className="grid flex-1 grid-cols-5 gap-1.5" aria-hidden="true">
              {fiveFunctions.map((f) => (
                <span key={f.id} className="h-[3px] overflow-hidden rounded-full bg-ink/12">
                  <span data-seg className="block h-full w-full origin-left scale-x-0 bg-green-700" />
                </span>
              ))}
            </div>
            <Button href={PRODUCT} size="sm" variant={active === 4 ? 'primary' : 'dark'} className="shrink-0">
              <span className="hidden sm:inline">See the Motorized ICU Bed 5 Function</span>
              <span className="sm:hidden">See the bed</span>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Reduced-motion / fallback: five stills in a vertical stepper. */
function FunctionsStepper() {
  return (
    <section data-theme="sage" aria-labelledby="ff-title-static" className="py-24 sm:py-32">
      <div className="container-x">
        <Label n="02" className="text-green-700">
          The showpiece · MEDHIRE 102
        </Label>
        <h2 id="ff-title-static" className="headline mt-5 text-display">
          Five functions. <span className="accent">One bed.</span>
        </h2>
        <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {fiveFunctions.map((f, i) => (
            <li key={f.id} className="rounded-card bg-sage-100/70 p-5">
              <BedSchematic pose={STEP_POSES[i]} title={`${f.label} position`} className="w-full" />
              <p className="label mt-4 text-green-700">({String(i + 1).padStart(2, '0')})</p>
              <h3 className="mt-1 text-[1.2rem] font-[480] tracking-[-0.02em]">{f.label}</h3>
              <p className="mt-2 text-[0.95rem] text-ink/70">{f.line}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <Button href={PRODUCT}>See the Motorized ICU Bed 5 Function</Button>
        </div>
      </div>
    </section>
  )
}

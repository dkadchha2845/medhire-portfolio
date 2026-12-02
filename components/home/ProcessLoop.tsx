'use client'

import { useRef } from 'react'
import { gsap, useGSAP, MQ } from '@/lib/gsap'
import { process } from '@/data/content'
import { Label } from '@/components/ui/Label'
import { RevealText } from '@/components/motion/Reveal'
import { Icon } from '@/components/ui/Icon'
import { LiquidBg } from '@/components/fx/LiquidBg'

// Circle geometry (viewBox 760 × 600, centre 380/300, r 200). Nodes clockwise from the top.
const C = { x: 380, y: 300, r: 200 }
const nodes = [
  { x: 380, y: 100 },
  { x: 580, y: 300 },
  { x: 380, y: 500 },
  { x: 180, y: 300 },
]
const arc = (a: { x: number; y: number }, b: { x: number; y: number }) => `M${a.x} ${a.y}A${C.r} ${C.r} 0 0 1 ${b.x} ${b.y}`
const arcs = [arc(nodes[0], nodes[1]), arc(nodes[1], nodes[2]), arc(nodes[2], nodes[3])]
const loopArc = arc(nodes[3], nodes[0])

// Label boxes placed around the circle (percent of the 760 × 600 box).
const labelPos = [
  'left-1/2 top-0 w-[36%] -translate-x-1/2 text-center',
  'left-[79.5%] top-1/2 w-[20.5%] -translate-y-1/2',
  'left-1/2 top-[86%] w-[36%] -translate-x-1/2 text-center',
  'right-[79.5%] top-1/2 w-[20.5%] -translate-y-1/2 text-right',
]

/**
 * The MedHire process as a loop (Integrated Bio–style): four steps on a circle whose
 * connectors draw themselves on scroll, then an after-sales arrow closes the loop.
 */
export function ProcessLoop() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: '[data-loop]', start: 'top 72%', end: 'bottom 62%', scrub: 0.8 },
        })
        tl.from('[data-node="0"]', { scale: 0, transformOrigin: '50% 50%', duration: 0.3 })
          .from('[data-label="0"]', { autoAlpha: 0, y: 16, duration: 0.3 }, '<')
        for (let i = 0; i < 3; i++) {
          tl.fromTo(`[data-arc="${i}"]`, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 })
            .from(`[data-node="${i + 1}"]`, { scale: 0, transformOrigin: '50% 50%', duration: 0.3 })
            .from(`[data-label="${i + 1}"]`, { autoAlpha: 0, y: 16, duration: 0.3 }, '<')
        }
        tl.fromTo('[data-arc="loop"]', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1 })
          .from('[data-loop-caption]', { autoAlpha: 0, y: 16, duration: 0.5 }, '<0.4')
        // A pulse keeps travelling round the loop once it is drawn.
        gsap.to('[data-orbit]', { rotation: 360, svgOrigin: `${C.x} ${C.y}`, duration: 9, ease: 'none', repeat: -1 })
      })
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo(
          '[data-vline]',
          { scaleY: 0 },
          { scaleY: 1, ease: 'none', transformOrigin: 'top', scrollTrigger: { trigger: '[data-vlist]', start: 'top 70%', end: 'bottom 70%', scrub: 0.6 } },
        )
        gsap.utils.toArray<HTMLElement>('[data-vstep]').forEach((el) =>
          gsap.from(el, { autoAlpha: 0, x: 24, duration: 0.9, scrollTrigger: { trigger: el, start: 'top 82%', once: true } }),
        )
      })
      return () => mm.revert()
    },
    { scope: root },
  )

  return (
    <section ref={root} data-theme="green" aria-labelledby="process-title" className="on-dark relative isolate overflow-x-clip py-24 text-white sm:py-32">
      <LiquidBg tone="dark" seed={2} className="-z-10" />
      <div className="container-x grid gap-14 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center">
        <div>
          <Label n="05" className="text-mint-200">
            How we work
          </Label>
          <RevealText as="h2" id="process-title" className="headline mt-5 text-display">
            From requirement to ward, <span className="accent text-mint-200">in a loop.</span>
          </RevealText>
          <p className="mt-6 max-w-md text-lead text-white/70">
            One team takes your order from the first message to installation, and stays with you after it.
          </p>
        </div>

        {/* Desktop loop diagram */}
        <div data-loop className="relative mx-auto hidden aspect-[760/600] w-full max-w-[760px] lg:block">
          <svg viewBox="0 0 760 600" className="absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
            <defs>
              <marker id="loop-head" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                <path d="M0 0 10 5 0 10z" fill="var(--color-signal)" />
              </marker>
            </defs>
            <circle cx={C.x} cy={C.y} r={C.r} stroke="rgba(255,255,255,0.12)" strokeWidth={1} fill="none" />
            {arcs.map((d, i) => (
              <path key={i} data-arc={i} d={d} pathLength={1} strokeDasharray="1" stroke="var(--color-mint-200)" strokeWidth={2} fill="none" />
            ))}
            <path
              data-arc="loop"
              d={loopArc}
              pathLength={1}
              strokeDasharray="1"
              stroke="var(--color-signal)"
              strokeWidth={2}
              fill="none"
              markerEnd="url(#loop-head)"
            />
            <g data-orbit>
              <circle cx={C.x} cy={C.y - C.r} r={4} fill="var(--color-signal)" />
            </g>
            {nodes.map((n, i) => (
              <g key={i} data-node={i}>
                <circle cx={n.x} cy={n.y} r={22} fill="var(--color-green-900)" stroke="var(--color-mint-200)" strokeWidth={1.5} />
                <text x={n.x} y={n.y + 4.5} textAnchor="middle" fill="#fff" fontSize="13" fontFamily="var(--font-mono)">
                  {process[i].n}
                </text>
              </g>
            ))}
          </svg>
          <ol>
            {process.map((s, i) => (
              <li key={s.n} data-label={i} className={`absolute ${labelPos[i]}`}>
                <h3 className="text-[1.15rem] leading-tight font-[480] tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-1 text-[0.92rem] leading-snug text-white/65">{s.body}</p>
              </li>
            ))}
          </ol>
          <div data-loop-caption className="absolute top-1/2 left-1/2 w-[34%] -translate-x-1/2 -translate-y-1/2 text-center">
            <p className="label inline-flex items-center gap-2 text-signal">
              <Icon name="loop" size={16} /> After-sales support
            </p>
            <p className="mt-3 text-[1.05rem] leading-snug text-white/85">
              Feedback from every installation goes back into how we build the next one.
            </p>
          </div>
        </div>

        {/* Mobile / tablet: vertical loop */}
        <div data-vlist className="relative lg:hidden">
          <span aria-hidden className="absolute top-2 bottom-24 left-[21px] w-px bg-white/12" />
          <span data-vline aria-hidden className="absolute top-2 bottom-24 left-[21px] w-px bg-mint-200" />
          <ol className="space-y-9">
            {process.map((s) => (
              <li key={s.n} data-vstep className="relative flex gap-5">
                <span className="label relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-mint-200 bg-green-900">
                  {s.n}
                </span>
                <div className="pt-1.5">
                  <h3 className="text-[1.2rem] leading-tight font-[480] tracking-[-0.02em]">{s.title}</h3>
                  <p className="mt-1 text-white/65">{s.body}</p>
                </div>
              </li>
            ))}
            <li data-vstep className="relative flex gap-5">
              <span className="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-signal text-green-900">
                <Icon name="loop" size={18} />
              </span>
              <div className="pt-1.5">
                <h3 className="text-[1.2rem] leading-tight font-[480] tracking-[-0.02em]">After-sales support</h3>
                <p className="mt-1 text-white/65">Feedback from every installation goes back into how we build the next one.</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}

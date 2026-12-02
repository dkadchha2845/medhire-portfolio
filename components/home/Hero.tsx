import { Button } from '@/components/ui/Button'
import { CyclingLine, type Phrase } from './CyclingLine'
import { HeroStage } from './HeroStage'
import { LiquidBg } from '@/components/fx/LiquidBg'

const phrases: Phrase[] = [
  { pre: 'built for ', accent: 'real care', post: '.' },
  { pre: 'engineered for ', accent: 'every ward', post: '.' },
  { pre: 'trusted across ', accent: 'South India', post: '.' },
]

/**
 * Home hero: oevra-style living headline (first line fixed, second cycles), subtext,
 * CTAs and the 3D bed on a sage backdrop. Text renders first; 3D is lazy.
 */
export function Hero() {
  return (
    <section data-theme="paper" className="relative isolate overflow-hidden pt-[calc(var(--header-h)+1.5rem)]" aria-labelledby="hero-title">
      {/* Light liquid panel, inset with rounded corners behind the whole hero */}
      <div aria-hidden className="absolute inset-x-2 top-2 bottom-0 -z-10 overflow-hidden rounded-[24px] bg-sage-100 sm:inset-x-3 sm:rounded-[28px]">
        <LiquidBg tone="light" seed={1} />
      </div>
      <h1 id="hero-title" className="sr-only">
        Hospital furniture built for real care, engineered for every ward, trusted across South India. MedHire, Bengaluru.
      </h1>

      <div className="container-x">
        <div className="hero-fade flex items-center justify-between gap-4 pt-4" style={{ ['--i' as string]: 0 }}>
          <p className="label inline-flex items-center gap-2 text-green-700">
            <span aria-hidden className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-current text-green-500" />
            (01) Bengaluru · since 2018
          </p>
          <p className="label hidden text-ink-60 sm:block">ICU beds · Hospital furniture · Medical equipment</p>
        </div>

        <p aria-hidden="true" className="hero-title headline mt-6 sm:mt-8">
          <span className="mask hero-reveal">
            <span style={{ ['--i' as string]: 0 }}>hospital furniture</span>
          </span>
          <span className="mask hero-reveal">
            <span style={{ ['--i' as string]: 1 }}>
              <CyclingLine phrases={phrases} />
            </span>
          </span>
        </p>

        <div className="mt-8 grid gap-8 pb-10 lg:mt-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 lg:pb-14">
          <div className="flex flex-col justify-between gap-10">
            <div>
              <p className="hero-fade max-w-md text-lead text-ink/75" style={{ ['--i' as string]: 1 }}>
                ICU beds, Fowler beds, wheelchairs and medical equipment, made and quality-checked in Bengaluru since 2018.
              </p>
              <div className="hero-fade mt-8 flex flex-wrap gap-3" style={{ ['--i' as string]: 2 }}>
                <Button href="/products" size="lg">
                  Explore products
                </Button>
                <Button href="/quote" variant="outline" size="lg">
                  Get a quote
                </Button>
              </div>
            </div>
            <div className="hero-fade hidden items-end gap-4 lg:flex" style={{ ['--i' as string]: 4 }}>
              <span aria-hidden className="scroll-line block h-14 w-px bg-ink/15 text-green-700" />
              <span className="label text-ink-60">Scroll</span>
            </div>
          </div>
          <div className="h-[min(62vh,560px)] min-h-[300px] sm:h-[min(56vh,560px)] lg:h-[min(58vh,620px)]">
            <HeroStage />
          </div>
        </div>
      </div>
    </section>
  )
}

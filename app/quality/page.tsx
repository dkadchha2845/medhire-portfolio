import { PageHero } from '@/components/ui/PageHero'
import { SectionHead } from '@/components/ui/SectionHead'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { certifications } from '@/data/content'
import { pageMeta } from '@/lib/seo'
import { LiquidBg } from '@/components/fx/LiquidBg'

export const metadata = pageMeta({
  title: 'Quality, Materials & Warranty',
  description:
    'How MedHire checks every ICU bed and hospital furniture item before dispatch: incoming material checks, weld and finish inspection, function testing, plus materials and warranty.',
  path: '/quality',
})

const stages = [
  { t: 'Incoming material check', b: 'Tubes, sheets, castors, motors and panels are checked against specification before they enter production.' },
  { t: 'In-process inspection', b: 'Welds, joints and powder-coat or chrome finishes are inspected as each frame is built.' },
  { t: 'Function test', b: 'Every motor, crank, side-rail latch, castor lock and height setting is operated and checked before packing.' },
  { t: 'Dispatch & installation check', b: 'Units are packed to travel safely, then re-checked by our team after installation on site.' },
]

// [CONFIRM] materials per product line
const materials = [
  { t: 'Aluminium frames', b: 'Light, strong and corrosion-resistant, used on our motorized ICU beds.' },
  { t: 'Powder-coated mild steel', b: 'A durable, chip-resistant finish for ward beds, trolleys and furniture.' },
  { t: 'Stainless steel (SS)', b: 'For trolleys, screens, stands and tables that are cleaned many times a day.' },
  { t: 'ABS engineering plastic', b: 'Seamless head and foot panels and lockers that wipe clean and do not rust.' },
]

export default function QualityPage() {
  // Only verified credentials are shown publicly. ISO 13485 / CE stay in CONTENT-TODO.md until certificates are supplied.
  const verified = certifications.filter((c) => c.verified)
  return (
    <>
      <PageHero
        label="(Quality) Checked before dispatch"
        title={
          <>
            Nothing leaves us <span className="accent">untested.</span>
          </>
        }
        intro="Quality is not a final inspection. It is four checks built into how every bed, trolley and accessory is made, packed and installed."
        crumbs={[{ name: 'Quality', path: '/quality' }]}
        theme="sage"
      />

      <section data-theme="paper" aria-labelledby="qc-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHead n="01" label="Quality process" id="qc-title" title={<>Four checks, <span className="accent">every unit.</span></>} />
          <Reveal as="ol" className="mt-12 grid gap-3 md:grid-cols-2 xl:grid-cols-4" stagger={0.08}>
            {stages.map((s, i) => (
              <li key={s.t} className="relative overflow-hidden rounded-card bg-mist p-7">
                <p className="headline text-[4.5rem] leading-none text-green-700/15">{String(i + 1).padStart(2, '0')}</p>
                <p className="mt-6 text-[1.25rem] font-[480] tracking-[-0.02em]">{s.t}</p>
                <p className="mt-2 text-ink/70">{s.b}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section data-theme="green" aria-labelledby="certs-title" className="on-dark relative isolate py-20 text-white sm:py-28">
        <LiquidBg tone="dark" seed={5} className="-z-10" />
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <SectionHead
            n="02"
            tone="light"
            label="Registrations"
            id="certs-title"
            title={
              <>
                Credentials, <span className="accent text-mint-200">on the record.</span>
              </>
            }
            intro="Product test reports and certificates are shared with quotations and tenders on request."
          />
          <ul className="grid content-start gap-3">
            {verified.map((c) => (
              <li key={c.title} className="flex items-center justify-between gap-6 rounded-card border border-white/12 p-6">
                <span>
                  <span className="block text-[1.2rem] font-[480]">{c.title}</span>
                  <span className="label mt-1 block text-white/60">{c.detail}</span>
                </span>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-signal text-green-900">
                  <Icon name="check" size={18} />
                </span>
              </li>
            ))}
            <li className="rounded-card border border-dashed border-white/20 p-6 text-white/70">
              Need certificates for a tender? <a href="/contact" className="text-mint-200 underline underline-offset-4">Ask our team</a>.
            </li>
          </ul>
        </div>
      </section>

      <section data-theme="paper" aria-labelledby="materials-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <SectionHead n="03" label="Materials" id="materials-title" title={<>Chosen to be <span className="accent">cleaned daily.</span></>} />
          <ul className="border-t hairline">
            {materials.map((m) => (
              <li key={m.t} className="grid gap-2 border-b hairline py-6 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <p className="text-[1.15rem] font-[480] tracking-[-0.015em]">{m.t}</p>
                <p className="text-ink/70">{m.b}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-theme="mist" aria-labelledby="warranty-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:items-end">
          <SectionHead
            n="04"
            label="Warranty & service"
            id="warranty-title"
            title={
              <>
                Covered, <span className="accent">and looked after.</span>
              </>
            }
            // [CONFIRM] warranty period and coverage
            intro="Most furniture carries a one-year warranty against manufacturing defects, with motors and electricals covered as stated on the product. Exact terms are written into every quotation, and AMC plans keep equipment in service for years."
          />
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Button href="/services">After-sales & AMC</Button>
            <Button href="/faq" variant="outline">
              Warranty FAQ
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

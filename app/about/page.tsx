import Image from 'next/image'
import { PageHero } from '@/components/ui/PageHero'
import { SectionHead } from '@/components/ui/SectionHead'
import { Reveal, RevealText } from '@/components/motion/Reveal'
import { RevealFrame } from '@/components/motion/Parallax'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { site, yearsInWords } from '@/data/site'
import { timeline, whyUs, drafts } from '@/data/content'
import { DraftNote } from '@/components/ui/DraftNote'
import { getProducts } from '@/data/products'
import { pageMeta } from '@/lib/seo'
import { LiquidBg } from '@/components/fx/LiquidBg'

export const metadata = pageMeta({
  title: 'About MedHire — Hospital Furniture Makers in Bengaluru since 2018',
  description:
    'MedHire Hospital Accessories has made and supplied ICU beds, hospital furniture and patient-care equipment from Bengaluru since 2018. Meet the team, our story and how we work.',
  path: '/about',
})

const facts = [
  { k: 'Established', v: `${site.founded}, Bengaluru` },
  { k: 'Legal status', v: site.legalStatus },
  { k: 'GST registered', v: `${site.gstRegistered} · ${site.gst}` },
  { k: 'Import Export Code', v: site.iec },
  { k: 'Team', v: site.teamSize },
  { k: 'Nature of business', v: site.businessNature },
]

export default function AboutPage() {
  const flagship = getProducts().find((p) => p.slug === 'motorized-icu-bed-5-function')!
  const ward = getProducts().find((p) => p.slug === 'semi-fowler-hospital-bed')!
  return (
    <>
      <PageHero
        label="(About) Since 2018"
        title={
          <>
            Made in Bengaluru, <span className="accent">built for real care.</span>
          </>
        }
        intro={site.about}
        crumbs={[{ name: 'About', path: '/about' }]}
        aside={
          <dl className="rounded-card bg-mist p-6">
            {facts.slice(0, 4).map((f) => (
              <div key={f.k} className="flex justify-between gap-4 border-b border-ink/10 py-3 last:border-0">
                <dt className="label text-ink-60">{f.k}</dt>
                <dd className="text-right text-[0.95rem]">{f.v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* Story + founder */}
      <section data-theme="paper" aria-labelledby="story-title" className="py-20 sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:gap-20">
          <RevealFrame className="aspect-[4/5] rounded-card bg-mist">
            {flagship.images[0] ? (
              <Image src={flagship.images[0].src} alt={flagship.name} fill sizes="(min-width: 1024px) 45vw, 100vw" className="melt object-contain p-[10%]" />
            ) : null}
          </RevealFrame>
          <div className="lg:pt-10">
            <SectionHead
              n="01"
              label="Our story"
              id="story-title"
              title={
                <>
                  A small team with a <span className="accent">simple standard.</span>
                </>
              }
            />
            <div className="mt-8 space-y-5 text-lead text-ink/75">
              <p>
                MedHire began in {site.founded} in Nandini Layout, Bengaluru, with a simple idea: hospitals and families deserve furniture that works every
                day, from people who answer the phone after delivery.
              </p>
              <p>
                Today we make and supply ICU beds, Fowler and semi-Fowler beds, mattresses, wheelchairs, ward furniture and everyday medical equipment for
                hospitals, clinics, diagnostic centres and homes across South India.
              </p>
            </div>
            {/* [CONFIRM] Founder message drafted from public information; client to approve or supply. */}
            <figure className="mt-12 rounded-card bg-green-900 p-8 text-white on-dark">
              <Icon name="heart" size={22} className="text-mint-200" />
              <blockquote className="mt-5 text-[1.25rem] leading-[1.45] tracking-[-0.015em]">
                <p>
                  &ldquo;Hospital equipment has to be more than functional. It has to be reliable when a nurse needs it at three in the morning. That is
                  the standard we build to.&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-6">
                <span className="block font-medium">{site.founder}</span>
                <span className="label text-white/60">{site.founderTitle}</span>
              </figcaption>
              <DraftNote show={drafts.founderQuote} tone="dark" className="mt-6">
                Draft message, awaiting founder approval
              </DraftNote>
            </figure>
          </div>
        </div>
      </section>

      {/* Mission & vision */}
      <section data-theme="sage" aria-labelledby="mv-title" className="py-20 sm:py-28">
        <div className="container-x">
          <h2 id="mv-title" className="sr-only">
            Mission and vision
          </h2>
          <Reveal className="grid gap-4 md:grid-cols-2">
            {[
              {
                k: '(02) Mission',
                t: 'Dependable care equipment, honestly priced.',
                b: 'To make hospital furniture and patient-care equipment that is durable, safe and affordable, and to support every unit we supply for its whole life.',
              },
              {
                k: '(03) Vision',
                t: 'The supplier South India’s hospitals call first.',
                b: 'To be the trusted partner for hospitals, clinics and families across South India, known for quality we check ourselves and service that shows up.',
              },
            ].map((m) => (
              <div key={m.k} className="flex min-h-72 flex-col justify-between rounded-card bg-sage-100/80 p-8 sm:p-10">
                <p className="label text-green-700">{m.k}</p>
                <div>
                  <p className="headline text-h3">{m.t}</p>
                  <p className="mt-4 max-w-lg text-ink/70">{m.b}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Timeline */}
      <section data-theme="paper" aria-labelledby="timeline-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHead n="04" label="Milestones" id="timeline-title" title={<>{yearsInWords} years, <span className="accent">one standard.</span></>} />
          {/* [CONFIRM] milestone years and wording */}
          <DraftNote show={drafts.timeline} className="mt-8">Draft milestones, dates to be confirmed</DraftNote>
          <ol className="mt-14 border-t hairline">
            {timeline.map((t) => (
              <li key={t.year} className="grid gap-3 border-b hairline py-8 sm:grid-cols-[10rem_1fr_1.4fr] sm:gap-8">
                <RevealText as="p" className="headline text-[clamp(2.5rem,1.6rem+2.6vw,4rem)] leading-none text-green-700">
                  {t.year}
                </RevealText>
                <h3 className="text-[1.3rem] font-[480] tracking-[-0.02em]">{t.title}</h3>
                <p className="text-ink/70">{t.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Manufacturing & quality */}
      <section data-theme="green" aria-labelledby="make-title" className="on-dark relative isolate py-20 text-white sm:py-28">
        <LiquidBg tone="dark" seed={8} className="-z-10" />
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
          <div>
            <SectionHead
              n="05"
              tone="light"
              label="Manufacturing & quality"
              id="make-title"
              title={
                <>
                  Checked by us, <span className="accent text-mint-200">before it reaches you.</span>
                </>
              }
              intro="Every bed and accessory is inspected and function-tested before it is packed. Our team then delivers, installs and shows your staff how to use it."
            />
            <Reveal as="ul" className="mt-10 grid gap-3 sm:grid-cols-2" stagger={0.06}>
              {whyUs.map((w) => (
                <li key={w.title} className="rounded-[20px] border border-white/12 p-5">
                  <p className="font-medium">{w.title}</p>
                  <p className="mt-1 text-sm text-white/65">{w.body}</p>
                </li>
              ))}
            </Reveal>
          </div>
          <RevealFrame className="aspect-[4/5] rounded-card bg-mist">
            {ward.images[0] ? <Image src={ward.images[0].src} alt={ward.name} fill sizes="(min-width: 1024px) 45vw, 100vw" className="melt object-contain p-[10%]" /> : null}
          </RevealFrame>
        </div>
      </section>

      {/* Company facts */}
      <section data-theme="paper" aria-labelledby="facts-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHead n="06" label="Company facts" id="facts-title" title={<>The details, <span className="accent">on record.</span></>} />
          <Reveal as="dl" className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.05}>
            {facts.map((f) => (
              <div key={f.k} className="rounded-card bg-mist p-6">
                <dt className="label text-ink-60">{f.k}</dt>
                <dd className="mt-3 text-[1.15rem] tracking-[-0.01em]">{f.v}</dd>
              </div>
            ))}
          </Reveal>
          <div className="mt-12 flex flex-wrap gap-3">
            <Button href="/quote">Request a quote</Button>
            <Button href="/contact" variant="outline">
              Visit or call us
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}

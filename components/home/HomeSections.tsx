import Link from 'next/link'
import { AudienceTabs } from '@/components/AudienceTabs'
import { SectionHead } from '@/components/ui/SectionHead'
import { Odometer } from '@/components/ui/Odometer'
import { Button } from '@/components/ui/Button'
import { Accordion } from '@/components/ui/Accordion'
import { YouTubeFacade } from '@/components/ui/YouTubeFacade'
import { Icon } from '@/components/ui/Icon'
import { Reveal } from '@/components/motion/Reveal'
import { stats, site, whatsappHref, fullAddress, yearsInWords } from '@/data/site'
import { faqPreview, videos } from '@/data/content'
import { LiquidBg } from '@/components/fx/LiquidBg'

export function WhoWeServe() {
  return (
    <section data-theme="paper" aria-labelledby="serve-title" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          n="06"
          label="Who we serve"
          id="serve-title"
          title={
            <>
              One supplier for the ICU, the clinic <span className="accent">and the home.</span>
            </>
          }
          action={
            <Button href="/who-we-serve" variant="outline">
              See all sectors
            </Button>
          }
        />
        <div className="mt-14">
          <AudienceTabs compact />
        </div>
      </div>
    </section>
  )
}

export function Numbers() {
  return (
    <section data-theme="sage" aria-labelledby="numbers-title" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          n="07"
          label="In numbers"
          id="numbers-title"
          title={
            <>
              {yearsInWords} years of beds, <span className="accent">delivered and standing.</span>
            </>
          }
        />
        {/* [CONFIRM] all four figures with the client before launch */}
        <dl className="mt-16 grid grid-cols-2 border-t border-ink/15 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex flex-col-reverse gap-3 border-b border-ink/15 py-8 pr-4 lg:border-b-0 lg:py-10 ${i % 2 === 1 ? 'pl-4 lg:pl-8' : ''} ${
                i > 0 ? 'lg:border-l lg:pl-8' : ''
              } ${i % 2 === 1 ? 'border-l lg:border-l' : ''}`}
            >
              <dt className="label text-ink/65">{s.label}</dt>
              <dd className="headline flex items-start text-[clamp(3.5rem,1.6rem+5.4vw,7.5rem)] leading-none">
                <Odometer value={s.value} />
                <span className="ml-[0.06em] translate-y-[0.06em] text-[0.42em] leading-none font-[350] tracking-normal text-green-700">{s.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function Videos() {
  const [first, ...rest] = videos
  return (
    <section data-theme="green" aria-labelledby="videos-title" className="on-dark relative isolate py-24 text-white sm:py-32">
      <LiquidBg tone="dark" seed={4} className="-z-10" />
      <div className="container-x">
        <SectionHead
          n="09"
          tone="light"
          label="See them move"
          id="videos-title"
          title={
            <>
              Product films, <span className="accent text-mint-200">no showroom needed.</span>
            </>
          }
          intro="Short demonstrations of our beds and equipment in action. Videos load only when you press play."
        />
        <div className="mt-14 grid gap-3 lg:grid-cols-3 lg:gap-4">
          <YouTubeFacade id={first.id} title={first.title} className="lg:col-span-2 lg:row-span-2 lg:aspect-auto lg:h-full" />
          {rest.map((v) => (
            <YouTubeFacade key={v.id} id={v.id} title={v.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

export function FaqPreview() {
  return (
    <section data-theme="paper" aria-labelledby="faq-title" className="py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <SectionHead
            n="10"
            label="FAQ"
            id="faq-title"
            title={
              <>
                Questions, <span className="accent">answered.</span>
              </>
            }
          />
          <p className="mt-6 max-w-sm text-ink-60">
            Can&rsquo;t find what you need? Call us on{' '}
            <a href={site.phoneHref} className="text-green-700 underline underline-offset-4">
              {site.phone}
            </a>
            .
          </p>
          <div className="mt-8">
            <Button href="/faq" variant="outline">
              All questions
            </Button>
          </div>
        </div>
        <Accordion items={faqPreview} defaultOpen={0} />
      </div>
    </section>
  )
}

export function FinalCta() {
  const tiles = [
    { icon: 'phone', label: 'Call', value: site.phone, href: site.phoneHref },
    { icon: 'whatsapp', label: 'WhatsApp', value: 'Chat with our team', href: whatsappHref(), external: true },
    { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: 'pin', label: 'Visit', value: fullAddress, href: site.mapsUrl, external: true },
  ]
  return (
    <section data-theme="mist" aria-labelledby="cta-title" className="py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <SectionHead
            n="11"
            label="Talk to us"
            id="cta-title"
            title={
              <>
                Talk to a person, <span className="accent">not a form.</span>
              </>
            }
            intro={`Tell us what you are equipping and we will come back with options and a detailed quotation, usually within ${site.quoteSla}.`}
          />
          <Button href="/quote" size="lg">
            Request a quote
          </Button>
        </div>
        <Reveal as="ul" className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" stagger={0.07}>
          {tiles.map((t) => (
            <li key={t.label}>
              <a
                href={t.href}
                {...(t.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex h-full min-h-44 flex-col justify-between rounded-card bg-white/70 p-6 transition-colors duration-500 hover:bg-green-900 hover:text-white"
              >
                <span className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-mint-100 text-green-700 transition-colors group-hover:bg-white/10 group-hover:text-mint-200">
                    <Icon name={t.icon} size={20} />
                  </span>
                  <Icon name="arrow-up-right" size={18} className="opacity-40 transition-opacity group-hover:opacity-100" />
                </span>
                <span>
                  <span className="label block text-ink-60 group-hover:text-white/60">{t.label}</span>
                  <span className="mt-1.5 block text-[1.05rem] leading-snug">{t.value}</span>
                </span>
              </a>
            </li>
          ))}
        </Reveal>
        <p className="label mt-6 text-ink-60">
          {site.hours} · <Link href="/contact" className="underline underline-offset-4 hover:text-green-700">All contact details</Link>
        </p>
      </div>
    </section>
  )
}

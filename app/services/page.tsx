import { PageHero } from '@/components/ui/PageHero'
import { SectionHead } from '@/components/ui/SectionHead'
import { Reveal, RevealText } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { services, process } from '@/data/content'
import { pageMeta } from '@/lib/seo'
import { LiquidBg } from '@/components/fx/LiquidBg'

export const metadata = pageMeta({
  title: 'Services — Bulk Supply, Installation, AMC & Customisation',
  description:
    'Bulk and institutional supply, on-site installation, after-sales service and AMC, customisation, a dealer programme and equipment rental from MedHire, Bengaluru.',
  path: '/services',
})

const icons: Record<string, string> = { bulk: 'stack', installation: 'tool', amc: 'heart', custom: 'doc', dealers: 'truck', rental: 'loop' }

export default function ServicesPage() {
  return (
    <>
      <PageHero
        label="(Services) Beyond the bed"
        title={
          <>
            Supply, install, <span className="accent">and stay.</span>
          </>
        }
        intro="Equipment is only half the job. We plan the order with you, deliver on schedule, install on site and keep everything working afterwards."
        crumbs={[{ name: 'Services', path: '/services' }]}
        actions={<Button href="/quote">Discuss your requirement</Button>}
      />

      <section data-theme="paper" aria-label="Our services" className="pb-24">
        <div className="container-x">
          <ol className="border-t hairline">
            {services.map((s, i) => (
              // [CONFIRM] items flagged `confirm` in data/content.ts (AMC, customisation, rental)
              <li key={s.id} className="group grid gap-4 border-b hairline py-10 md:grid-cols-[6rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-10">
                <p className="label pt-2 text-green-700">({String(i + 1).padStart(2, '0')})</p>
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-mint-100 text-green-700 transition-colors duration-500 group-hover:bg-green-700 group-hover:text-white">
                    <Icon name={icons[s.id] ?? 'check'} size={21} />
                  </span>
                  <RevealText as="h2" className="headline text-[clamp(1.75rem,1.2rem+1.8vw,3rem)] leading-[1.02]">
                    {s.title}
                  </RevealText>
                </div>
                <p className="text-lead text-ink/70 md:pt-1">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section data-theme="green" aria-labelledby="steps-title" className="on-dark relative isolate py-20 text-white sm:py-28">
        <LiquidBg tone="dark" seed={9} className="-z-10" />
        <div className="container-x">
          <SectionHead n="05" tone="light" label="How an order runs" id="steps-title" title={<>Four steps, <span className="accent text-mint-200">one team.</span></>} />
          <Reveal as="ol" className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" stagger={0.08}>
            {process.map((p) => (
              <li key={p.n} className="rounded-card border border-white/12 p-7">
                <p className="label text-mint-200">({p.n})</p>
                <p className="mt-10 text-[1.3rem] font-[480] tracking-[-0.02em]">{p.title}</p>
                <p className="mt-2 text-white/65">{p.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}

import { PageHero } from '@/components/ui/PageHero'
import { Accordion } from '@/components/ui/Accordion'
import { JsonLd } from '@/components/ui/JsonLd'
import { Button } from '@/components/ui/Button'
import { faqGroups } from '@/data/content'
import { site, whatsappHref } from '@/data/site'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'FAQ — Ordering, Delivery, Warranty & Quality',
  description: 'Answers about MedHire products, quality checks, quotations, payment, delivery, installation, warranty and AMC.',
  path: '/faq',
})

export default function FaqPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqGroups.flatMap((g) => g.items).map((i) => ({ '@type': 'Question', name: i.q, acceptedAnswer: { '@type': 'Answer', text: i.a } })),
  }
  return (
    <>
      <JsonLd data={schema} />
      <PageHero
        label="(FAQ) Questions, answered"
        title={
          <>
            Before you <span className="accent">order.</span>
          </>
        }
        intro="The questions hospitals, clinics and families ask us most. If yours is not here, call or WhatsApp us."
        crumbs={[{ name: 'FAQ', path: '/faq' }]}
        actions={
          <>
            <Button href={site.phoneHref} icon="phone">
              {site.phone}
            </Button>
            <Button href={whatsappHref()} variant="outline" icon="whatsapp" external>
              WhatsApp
            </Button>
          </>
        }
      />
      <section data-theme="paper" aria-label="Frequently asked questions" className="pb-28">
        <div className="container-x space-y-16">
          {faqGroups.map((g, i) => (
            // [CONFIRM] answers flagged `confirm` in data/content.ts
            <div key={g.topic} className="grid gap-6 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-14">
              <h2 className="flex items-baseline gap-3 text-[1.6rem] font-[440] tracking-[-0.03em]">
                <span className="label text-green-700">({String(i + 1).padStart(2, '0')})</span>
                {g.topic}
              </h2>
              <Accordion items={g.items} />
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

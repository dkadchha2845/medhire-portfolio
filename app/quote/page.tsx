import { PageHero } from '@/components/ui/PageHero'
import { QuoteForm } from '@/components/forms/QuoteForm'
import { Icon } from '@/components/ui/Icon'
import { site, whatsappHref } from '@/data/site'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Request a Quote — ICU Beds & Hospital Furniture',
  description: `Send your requirement or tender list and get a detailed MedHire quotation, usually within ${site.quoteSla}. Bulk, institutional and home-care orders welcome.`,
  path: '/quote',
})

export default function QuotePage() {
  return (
    <>
      <PageHero
        label="(Quote) Usually within 24 hours"
        title={
          <>
            Tell us what <span className="accent">you need.</span>
          </>
        }
        intro="Three short steps. Add products and quantities, tell us who it is for, and attach a tender document if you have one."
        crumbs={[{ name: 'Request a quote', path: '/quote' }]}
      />
      <section data-theme="paper" aria-label="Quote request form" className="pb-28">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
          <QuoteForm />
          <aside className="space-y-3 lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-card bg-green-900 p-7 text-white on-dark">
              <p className="label text-mint-200">Prefer to talk?</p>
              <p className="mt-4 text-[1.3rem] leading-snug tracking-[-0.02em]">Call or WhatsApp {site.contactPerson.split(' ')[0]} and the team.</p>
              <div className="mt-6 flex flex-col gap-2">
                <a href={site.phoneHref} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-green-900">
                  <Icon name="phone" size={17} /> {site.phone}
                </a>
                <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 px-5 hover:border-white">
                  <Icon name="whatsapp" size={17} /> WhatsApp
                </a>
              </div>
            </div>
            <ul className="rounded-card bg-mist p-7 text-[0.95rem]">
              {['Itemised, specification-matched quotations', 'GST invoices · NEFT, UPI, cards accepted', 'Delivery and installation across South India'].map((t) => (
                <li key={t} className="flex gap-3 py-2">
                  <Icon name="check" size={18} className="mt-0.5 shrink-0 text-green-700" /> {t}
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>
    </>
  )
}

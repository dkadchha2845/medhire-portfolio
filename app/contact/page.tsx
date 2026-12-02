import { PageHero } from '@/components/ui/PageHero'
import { ContactForm } from '@/components/forms/ContactForm'
import { LazyMap } from '@/components/LazyMap'
import { Icon } from '@/components/ui/Icon'
import { site, whatsappHref, fullAddress } from '@/data/site'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Contact MedHire — Nandini Layout, Bengaluru',
  description: `Call ${site.phone}, WhatsApp or email ${site.email}. Visit MedHire at ${fullAddress}. ${site.hours}.`,
  path: '/contact',
})

export default function ContactPage() {
  const rows = [
    { icon: 'phone', label: 'Call', value: site.phone, href: site.phoneHref },
    { icon: 'whatsapp', label: 'WhatsApp', value: 'Message us', href: whatsappHref(), external: true },
    { icon: 'mail', label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: 'pin', label: 'Visit', value: fullAddress, href: site.mapsUrl, external: true },
    { icon: 'clock', label: 'Hours', value: site.hours },
  ]
  return (
    <>
      <PageHero
        label="(Contact) We pick up"
        title={
          <>
            Talk to a person, <span className="accent">not a form.</span>
          </>
        }
        intro={`Call, WhatsApp or write to us. Your contact is ${site.contactPerson}, ${site.founderTitle.toLowerCase()}.`}
        crumbs={[{ name: 'Contact', path: '/contact' }]}
      />
      <section data-theme="paper" aria-label="Contact details and form" className="pb-24">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <ul className="border-t hairline">
            {rows.map((r) => {
              const inner = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-mint-100 text-green-700">
                    <Icon name={r.icon} size={19} />
                  </span>
                  <span>
                    <span className="label block text-ink-60">{r.label}</span>
                    <span className="mt-1 block text-[1.1rem] leading-snug">{r.value}</span>
                  </span>
                </>
              )
              return (
                <li key={r.label} className="border-b hairline">
                  {r.href ? (
                    <a href={r.href} {...(r.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="flex items-center gap-4 py-5 hover:text-green-700">
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 py-5">{inner}</div>
                  )}
                </li>
              )
            })}
          </ul>
          <ContactForm />
        </div>
      </section>
      <section data-theme="paper" aria-label="Map" className="pb-28">
        <div className="container-x">
          <LazyMap />
        </div>
      </section>
    </>
  )
}

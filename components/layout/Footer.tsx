import Link from 'next/link'
import { Logo } from '@/components/ui/Logo'
import { Icon } from '@/components/ui/Icon'
import { getCategories, categoryHref } from '@/data/products'
import { site, legalLinks, whatsappHref } from '@/data/site'
import { FooterLockup } from './FooterLockup'
import { BackToTop } from './BackToTop'
import { LiquidBg } from '@/components/fx/LiquidBg'

const company = [
  { label: 'About', href: '/about' },
  { label: 'Who we serve', href: '/who-we-serve' },
  { label: 'Services', href: '/services' },
  { label: 'Quality', href: '/quality' },
  { label: 'Clients', href: '/clients' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
]

export function Footer() {
  const categories = getCategories()
  const year = new Date().getFullYear()
  return (
    <footer className="on-dark relative isolate overflow-hidden bg-green-900 text-white" aria-labelledby="footer-title">
      <LiquidBg tone="dark" seed={3} className="-z-10" />
      <h2 id="footer-title" className="sr-only">
        MedHire footer
      </h2>

      {/* CTA band */}
      <div className="container-x border-b border-line-light pt-20 pb-14 sm:pt-28">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <p className="headline text-[clamp(2.25rem,1.2rem+4vw,4.75rem)] leading-[0.98]">
            Equipping a ward, a clinic or a home? <span className="accent text-mint-200">Let&rsquo;s talk.</span>
          </p>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <Link
              href="/quote"
              className="inline-flex h-14 items-center gap-3 rounded-full bg-white pr-2 pl-6 font-medium text-green-900 transition-colors hover:bg-mint-100"
            >
              Request a quote
              <span className="grid h-10 w-10 place-items-center rounded-full bg-green-700 text-white">
                <Icon name="arrow" size={18} />
              </span>
            </Link>
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center gap-2 rounded-full border border-white/30 px-6 transition-colors hover:border-white hover:bg-white/10"
            >
              <Icon name="whatsapp" size={18} /> WhatsApp us
            </a>
          </div>
        </div>
      </div>

      {/* Link columns */}
      <div className="container-x grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
        <div>
          <Link href="/" aria-label="MedHire home" className="inline-flex" style={{ ['--logo-fill' as string]: '#fff', ['--logo-line' as string]: '#0c2b1d' }}>
            <Logo tone="light" />
          </Link>
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-white/65">{site.about}</p>
          <ul className="mt-6 flex gap-2" aria-label="Social media">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center rounded-full border border-white/20 px-4 text-sm text-white/80 transition-colors hover:border-white hover:text-white"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Product categories">
          <p className="label mb-4 text-white/65">Products</p>
          <ul className="space-y-0.5">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={categoryHref(c.slug)} className="inline-flex min-h-10 items-center text-white/80 transition-colors hover:text-mint-200">
                  {c.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Company">
          <p className="label mb-4 text-white/65">Company</p>
          <ul className="space-y-0.5">
            {company.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-10 items-center text-white/80 transition-colors hover:text-mint-200">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={site.shopUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-10 items-center gap-1.5 text-white/80 hover:text-mint-200">
                Online shop <Icon name="arrow-up-right" size={14} />
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <p className="label mb-4 text-white/65">Visit &amp; contact</p>
          <address className="not-italic">
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="group flex gap-3 text-white/80 hover:text-white">
              <Icon name="pin" size={18} className="mt-1 shrink-0 text-mint-200" />
              <span>
                {site.address.line1},
                <br />
                {site.address.line2}, {site.address.city} – {site.address.postalCode}
                <span className="mt-1 block text-sm text-mint-200 underline-offset-4 group-hover:underline">Get directions</span>
              </span>
            </a>
            <a href={site.phoneHref} className="mt-4 flex min-h-11 items-center gap-3 text-white/80 hover:text-white">
              <Icon name="phone" size={18} className="shrink-0 text-mint-200" /> {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="flex min-h-11 items-center gap-3 text-white/80 hover:text-white">
              <Icon name="mail" size={18} className="shrink-0 text-mint-200" /> {site.email}
            </a>
            <p className="flex min-h-11 items-center gap-3 text-white/80">
              <Icon name="clock" size={18} className="shrink-0 text-mint-200" /> {site.hours}
            </p>
          </address>
        </div>
      </div>

      {/* Legal strip */}
      <div className="container-x flex flex-col gap-4 border-t border-line-light py-6 text-sm text-white/65 lg:flex-row lg:items-center lg:justify-between">
        <p>
          © {year} {site.legalName}. GSTIN {site.gst}
        </p>
        <p>We accept {site.payments.join(' · ')}</p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {legalLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <BackToTop />
      </div>

      <FooterLockup />
    </footer>
  )
}

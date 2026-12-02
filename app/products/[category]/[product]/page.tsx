import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/ui/PageHero'
import { JsonLd } from '@/components/ui/JsonLd'
import { ProductGallery } from '@/components/product/ProductGallery'
import { ProductCard } from '@/components/product/ProductCard'
import { PrintButton } from '@/components/product/PrintButton'
import { YouTubeFacade } from '@/components/ui/YouTubeFacade'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { Logo } from '@/components/ui/Logo'
import { RevealText } from '@/components/motion/Reveal'
import { categoryHref, getCategory, getProduct, getProducts, getRelated, productHref } from '@/data/products'
import { site, whatsappForProduct, fullAddress } from '@/data/site'
import { pageMeta, productSchema } from '@/lib/seo'
import { LiquidBg } from '@/components/fx/LiquidBg'

type Props = { params: Promise<{ category: string; product: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return getProducts().map((p) => ({ category: p.category, product: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { category, product } = await params
  const p = getProduct(category, product)
  if (!p) return {}
  const c = getCategory(p.category)
  return pageMeta({
    title: `${p.name}${p.model ? ` (${p.model.split(' · ')[0]})` : ''}`,
    description: `${p.short} ${p.keySpecs.join(', ')}. ${c?.shortName} from MedHire, Bengaluru. Request a quote or buy online.`.slice(0, 160),
    path: productHref(p),
    image: p.images[0]?.src,
  })
}

/** Specs still awaiting the client's figures ([CONFIRM] in data) render as "On request". */
const clean = (v: string) => v || 'On request'

export default async function ProductPage({ params }: Props) {
  const { category, product } = await params
  const p = getProduct(category, product)
  if (!p) notFound()
  const c = getCategory(p.category)!
  const related = getRelated(p)

  return (
    <>
      <JsonLd data={productSchema(p)} />
      <section data-theme="paper" className="pt-[calc(var(--header-h)+2.5rem)] pb-20">
        <div className="container-x">
          {/* Print-only header for the spec sheet */}
          <div className="print-only mb-6 border-b pb-4">
            <Logo />
            <p className="mt-2 text-sm">
              {fullAddress} · {site.phone} · {site.email} · {site.url}
            </p>
          </div>

          <div className="page-fade no-print">
            <Breadcrumbs
              items={[
                { name: 'Products', path: '/products' },
                { name: c.shortName, path: categoryHref(c.slug) },
                { name: p.name, path: productHref(p) },
              ]}
            />
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16">
            <div className="lg:sticky lg:top-24 lg:self-start">
              <ProductGallery images={p.images} name={p.name} />
            </div>

            <div>
              <p className="label page-fade text-green-700">
                ({String(c.index).padStart(2, '0')}) {c.name}
              </p>
              <h1 className="mask page-reveal headline mt-4 text-[clamp(2.4rem,1.4rem+3.4vw,4.75rem)] leading-[0.98]">
                <span style={{ ['--i' as string]: 1 }}>{p.name}</span>
              </h1>
              {p.model ? <p className="label page-fade mt-4 text-ink-60">Model: {p.model}</p> : null}
              <p className="page-fade mt-6 text-lead text-ink/75" style={{ ['--i' as string]: 2 }}>
                {p.description}
              </p>

              <ul className="page-fade mt-7 flex flex-wrap gap-2" style={{ ['--i' as string]: 2 }}>
                {p.keySpecs.map((k) => (
                  <li key={k} className="rounded-full bg-mint-100 px-4 py-2 text-sm text-green-800">
                    {k}
                  </li>
                ))}
              </ul>

              {p.variants?.length ? (
                <div className="page-fade mt-9" style={{ ['--i' as string]: 3 }}>
                  <p className="label text-ink-60">Available variants</p>
                  <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {p.variants.map((v) => (
                      <li key={v.name}>
                        <Link
                          href={`/quote?product=${p.slug}&variant=${encodeURIComponent(v.name)}`}
                          className="flex h-full min-h-16 flex-col justify-center rounded-[16px] border border-ink/12 px-4 py-2.5 transition-colors hover:border-green-700"
                        >
                          <span className="font-medium">{v.name}</span>
                          {v.note ? <span className="label mt-0.5 text-[0.65rem] text-ink-60">{v.note}</span> : null}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="page-fade no-print mt-9 flex flex-wrap gap-3" style={{ ['--i' as string]: 3 }}>
                <Button href={`/quote?product=${p.slug}`}>
                  Request a quote
                </Button>
                <Button href={site.shopUrl} variant="outline" icon="bag" external>
                  Buy online
                </Button>
                <a
                  href={whatsappForProduct(p.name)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center gap-2 rounded-full bg-[#e7f5ec] px-5 text-green-800 transition-colors hover:bg-mint-200"
                >
                  <Icon name="whatsapp" size={18} /> WhatsApp
                </a>
              </div>
              <div className="no-print mt-3 flex flex-wrap items-center gap-3">
                {p.brochure ? (
                  <a href={p.brochure} download className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 px-5 hover:border-green-700">
                    <Icon name="download" size={18} /> Download brochure (PDF)
                  </a>
                ) : (
                  <PrintButton />
                )}
                <a href={site.phoneHref} className="inline-flex h-12 items-center gap-2 px-2 text-ink-60 hover:text-green-700">
                  <Icon name="phone" size={17} /> {site.phone}
                </a>
              </div>

              {/* Specifications */}
              <div className="mt-14">
                <h2 className="headline text-h3">Specifications</h2>
                <table className="mt-5 w-full border-t hairline text-left">
                  <tbody>
                    {p.specs.map((s) => (
                      <tr key={s.label} className="border-b hairline align-top">
                        <th scope="row" className="w-[42%] py-3.5 pr-4 font-normal text-ink-60">
                          {s.label}
                        </th>
                        <td className="py-3.5">{clean(s.value)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {p.specsConfirm ? (
                  <p className="mt-3 text-sm text-ink-60">Specifications may vary by variant; we confirm exact figures on your quotation.</p>
                ) : null}
              </div>

              {/* Features */}
              <div className="mt-12">
                <h2 className="headline text-h3">Features</h2>
                <ul className="mt-5 space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-green-700 text-white">
                        <Icon name="check" size={14} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {p.video ? (
        <section data-theme="green" aria-labelledby="video-title" className="on-dark relative isolate no-print py-20 text-white sm:py-28">
          <LiquidBg tone="dark" seed={6} className="-z-10" />
          <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:items-end">
            <div>
              <p className="label text-mint-200">(Video) See it move</p>
              <RevealText as="h2" id="video-title" className="headline mt-5 text-display">
                {p.name}, <span className="accent text-mint-200">in action.</span>
              </RevealText>
            </div>
            <YouTubeFacade id={p.video} title={`${p.name} demonstration video`} />
          </div>
        </section>
      ) : null}

      {related.length ? (
        <section data-theme="paper" aria-labelledby="related-title" className="no-print py-20 sm:py-28">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 id="related-title" className="headline text-display">
                Related <span className="accent">products</span>
              </h2>
              <Button href={categoryHref(c.slug)} variant="outline">
                All {c.shortName}
              </Button>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-3 xs:grid-cols-2 lg:grid-cols-4 lg:gap-4">
              {related.map((r) => (
                <li key={r.slug}>
                  <ProductCard product={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  )
}

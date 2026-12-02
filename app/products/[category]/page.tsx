import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PageHero } from '@/components/ui/PageHero'
import { ProductCard } from '@/components/product/ProductCard'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { categoryHref, getCategories, getCategory, getProductsByCategory, coverImage } from '@/data/products'
import { pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ category: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return getCategories().map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { category } = await params
  const c = getCategory(category)
  if (!c) return {}
  return pageMeta({
    title: `${c.name} in Bengaluru`,
    description: c.intro.slice(0, 158),
    path: categoryHref(c.slug),
    image: coverImage(c)?.src,
  })
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params
  const c = getCategory(category)
  if (!c) notFound()
  const items = getProductsByCategory(c.slug)
  const others = getCategories().filter((x) => x.slug !== c.slug)
  return (
    <>
      <PageHero
        label={`(${String(c.index).padStart(2, '0')}) ${c.name} · ${items.length} products`}
        title={c.name}
        intro={c.intro}
        crumbs={[
          { name: 'Products', path: '/products' },
          { name: c.shortName, path: categoryHref(c.slug) },
        ]}
        actions={
          <>
            <Button href={`/quote?category=${c.slug}`}>Request a quote</Button>
            <Button href="/contact" variant="outline">
              Talk to us
            </Button>
          </>
        }
      />
      <section data-theme="paper" aria-label={`${c.name} products`} className="pb-24">
        <div className="container-x">
          <Reveal as="ul" className="grid grid-cols-1 gap-3 xs:grid-cols-2 lg:grid-cols-3 lg:gap-4 xl:grid-cols-4" stagger={0.05}>
            {items.map((p, i) => (
              <li key={p.slug}>
                <ProductCard product={p} priority={i < 2} />
              </li>
            ))}
          </Reveal>
        </div>
      </section>
      <section data-theme="mist" aria-labelledby="other-cats" className="py-20">
        <div className="container-x">
          <h2 id="other-cats" className="label text-ink-60">
            Other categories
          </h2>
          <ul className="mt-6 border-t border-ink/12">
            {others.map((o) => (
              <li key={o.slug} className="border-b border-ink/12">
                <Link href={categoryHref(o.slug)} className="group flex min-h-16 items-center justify-between gap-4 py-3">
                  <span className="flex items-baseline gap-4">
                    <span className="label text-green-700">({String(o.index).padStart(2, '0')})</span>
                    <span className="text-[clamp(1.25rem,1rem+1vw,2rem)] tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">
                      {o.name}
                    </span>
                  </span>
                  <Icon name="arrow" size={20} className="shrink-0 text-ink/40 group-hover:text-green-700" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

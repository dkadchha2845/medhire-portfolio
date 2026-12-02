import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/ui/PageHero'
import { ProductBrowser } from '@/components/product/ProductBrowser'
import { Reveal } from '@/components/motion/Reveal'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import { categoryHref, coverImage, getCategories, getProducts, getProductsByCategory } from '@/data/products'
import { pageMeta } from '@/lib/seo'
import { site } from '@/data/site'

export const metadata = pageMeta({
  title: 'Hospital Furniture & Medical Equipment Catalogue',
  description:
    'Browse MedHire ICU beds, Fowler and semi-Fowler beds, mattresses, wheelchairs, ward furniture, examination couches, trolleys and medical equipment. Request a quote for bulk orders.',
  path: '/products',
})

export default function ProductsPage() {
  const categories = getCategories()
  const products = getProducts()
  return (
    <>
      <PageHero
        label={`(${String(products.length).padStart(2, '0')}) Products`}
        title={
          <>
            Everything a ward needs, <span className="accent">made to last.</span>
          </>
        }
        intro="ICU beds, hospital beds, mattresses, mobility aids, ward furniture and everyday medical equipment. Prices are shared on quotation; selected products can also be bought online."
        crumbs={[{ name: 'Products', path: '/products' }]}
        actions={
          <>
            <Button href="/quote">Request a quote</Button>
            <Button href={site.shopUrl} variant="outline" icon="arrow-up-right" external>
              Shop online
            </Button>
          </>
        }
      />

      <section data-theme="paper" aria-labelledby="cats-title" className="pb-20">
        <div className="container-x">
          <h2 id="cats-title" className="label text-ink-60">
            Browse by category
          </h2>
          <Reveal as="ul" className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5" stagger={0.04}>
            {categories.map((c, i) => {
              const img = coverImage(c)
              return (
                <li key={c.slug}>
                  <Link href={categoryHref(c.slug)} data-cursor="view" className="group block h-full rounded-card bg-mist p-2">
                    <span className="relative block aspect-square overflow-hidden rounded-[16px] bg-white/55">
                      {img ? (
                        <Image src={img.src} alt="" fill sizes="(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 45vw" loading={i < 5 ? 'eager' : undefined} fetchPriority={i < 2 ? 'high' : undefined} className="melt object-contain p-[10%] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105" />
                      ) : null}
                    </span>
                    <span className="flex items-end justify-between gap-2 px-2 pt-3 pb-1.5">
                      <span>
                        <span className="label block text-green-700">({String(c.index).padStart(2, '0')})</span>
                        <span className="mt-1 block leading-tight font-[480] tracking-[-0.015em]">{c.shortName}</span>
                        <span className="mt-0.5 block text-sm text-ink-60">{getProductsByCategory(c.slug).length} products</span>
                      </span>
                      <Icon name="arrow" size={18} className="mb-1 shrink-0 transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              )
            })}
          </Reveal>
        </div>
      </section>

      <section data-theme="paper" aria-labelledby="all-title" className="border-t hairline pt-16 pb-28">
        <div className="container-x">
          <h2 id="all-title" className="headline mb-8 text-h3">
            All products
          </h2>
          <ProductBrowser products={products} categories={categories} />
        </div>
      </section>
    </>
  )
}

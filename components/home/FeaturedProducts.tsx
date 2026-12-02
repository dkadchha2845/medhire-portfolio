import { getFeatured } from '@/data/products'
import { ProductCard } from '@/components/product/ProductCard'
import { SectionHead } from '@/components/ui/SectionHead'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/motion/Reveal'

export function FeaturedProducts() {
  const items = getFeatured()
  return (
    <section data-theme="paper" aria-labelledby="featured-title" className="py-24 sm:py-32">
      <div className="container-x">
        <SectionHead
          n="04"
          label="Featured products"
          id="featured-title"
          title={
            <>
              Built for the ward, <span className="accent">tested before dispatch.</span>
            </>
          }
          action={
            <Button href="/products" variant="outline">
              View all products
            </Button>
          }
        />
        <Reveal as="ul" className="mt-14 grid grid-cols-1 gap-3 xs:grid-cols-2 lg:grid-cols-4 lg:gap-4" stagger={0.06}>
          {items.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}

import { PageHero } from '@/components/ui/PageHero'
import { GalleryGrid } from '@/components/GalleryGrid'
import { SectionHead } from '@/components/ui/SectionHead'
import { YouTubeFacade } from '@/components/ui/YouTubeFacade'
import { videos, type GalleryItem } from '@/data/content'
import { getProducts } from '@/data/products'
import { pageMeta } from '@/lib/seo'
import { LiquidBg } from '@/components/fx/LiquidBg'

export const metadata = pageMeta({
  title: 'Gallery — Products, Installations & Factory',
  description: 'Photos and videos of MedHire ICU beds, hospital furniture and medical equipment, installations and our Bengaluru workshop.',
  path: '/gallery',
})

// [CONFIRM] Installation and factory photos to be supplied by the client; placeholders until then.
const placeholders: GalleryItem[] = [
  { alt: 'ICU wing installation, Bengaluru', tag: 'Installations', w: 4, h: 3, confirm: true },
  { alt: 'Ward beds installed at a nursing home', tag: 'Installations', w: 3, h: 4, confirm: true },
  { alt: 'Home-care bed setup', tag: 'Installations', w: 4, h: 3, confirm: true },
  { alt: 'Frame welding and finishing', tag: 'Factory', w: 3, h: 4, confirm: true },
  { alt: 'Final function test before dispatch', tag: 'Factory', w: 4, h: 3, confirm: true },
]

export default function GalleryPage() {
  const productShots: GalleryItem[] = getProducts()
    .filter((p) => p.images.length)
    .slice(0, 18)
    .map((p) => ({ src: p.images[0].src, alt: p.name, tag: 'Products', w: p.images[0].w, h: p.images[0].h }))
  // Interleave placeholders so every filter has something to show.
  const items = [...productShots]
  placeholders.forEach((ph, i) => items.splice(2 + i * 4, 0, ph))

  return (
    <>
      <PageHero
        label="(Gallery) In the real world"
        title={
          <>
            Made, installed, <span className="accent">in use.</span>
          </>
        }
        intro="Our products, installations and workshop. Filter by what you want to see."
        crumbs={[{ name: 'Gallery', path: '/gallery' }]}
      />
      <section data-theme="paper" aria-label="Photo gallery" className="pb-24">
        <div className="container-x">
          <GalleryGrid items={items} />
        </div>
      </section>
      <section data-theme="green" aria-labelledby="g-videos" className="on-dark relative isolate py-20 text-white sm:py-28">
        <LiquidBg tone="dark" seed={7} className="-z-10" />
        <div className="container-x">
          <SectionHead n="09" tone="light" label="Videos" id="g-videos" title={<>Watch them <span className="accent text-mint-200">work.</span></>} />
          <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {videos.map((v) => (
              <li key={v.id}>
                <YouTubeFacade id={v.id} title={v.title} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

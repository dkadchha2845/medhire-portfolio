import { Hero } from '@/components/home/Hero'
import { TrustMarquee } from '@/components/home/TrustMarquee'
import { FiveFunctions } from '@/components/home/FiveFunctions'
import { CategoriesGallery } from '@/components/home/CategoriesGallery'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { ProcessLoop } from '@/components/home/ProcessLoop'
import { Testimonials } from '@/components/home/Testimonials'
import { WhoWeServe, Numbers, Videos, FaqPreview, FinalCta } from '@/components/home/HomeSections'

export default function Home() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <FiveFunctions />
      <CategoriesGallery />
      <FeaturedProducts />
      <ProcessLoop />
      <WhoWeServe />
      <Numbers />
      <Testimonials />
      <Videos />
      <FaqPreview />
      <FinalCta />
    </>
  )
}

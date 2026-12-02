import { PageHero } from '@/components/ui/PageHero'
import { AudienceTabs } from '@/components/AudienceTabs'
import { SectionHead } from '@/components/ui/SectionHead'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { whyUs } from '@/data/content'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Who We Serve — Hospitals, Clinics, Home Care & Tenders',
  description:
    'MedHire equips hospitals and ICUs, clinics and nursing homes, diagnostic centres, home-care buyers, distributors and government tenders with beds, furniture and medical equipment.',
  path: '/who-we-serve',
})

export default function WhoWeServePage() {
  return (
    <>
      <PageHero
        label="(06) Sectors"
        title={
          <>
            Different rooms, <span className="accent">the same standard.</span>
          </>
        }
        intro="From a 40-bed critical care wing to a single bed at home, we recommend what fits, supply it as one order and install it on site."
        crumbs={[{ name: 'Who we serve', path: '/who-we-serve' }]}
      />
      <section data-theme="paper" aria-label="Sectors" className="pb-24 sm:pb-32">
        <div className="container-x">
          <AudienceTabs />
        </div>
      </section>
      <section data-theme="sage" aria-labelledby="why-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHead
            n="07"
            label="Why MedHire"
            id="why-title"
            title={
              <>
                What every sector <span className="accent">gets from us.</span>
              </>
            }
            action={<Button href="/quote">Request a quote</Button>}
          />
          <Reveal as="ul" className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" stagger={0.06}>
            {whyUs.map((w, i) => (
              <li key={w.title} className="rounded-card bg-sage-100/80 p-7">
                <p className="label text-green-700">({String(i + 1).padStart(2, '0')})</p>
                <p className="mt-6 text-[1.3rem] font-[480] tracking-[-0.02em]">{w.title}</p>
                <p className="mt-2 text-ink/70">{w.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}

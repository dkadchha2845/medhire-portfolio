import { PageHero } from '@/components/ui/PageHero'
import { SectionHead } from '@/components/ui/SectionHead'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/Button'
import { clientLogos, testimonials, caseStudies, drafts } from '@/data/content'
import { DraftNote } from '@/components/ui/DraftNote'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Clients & Case Studies',
  description: 'Hospitals, clinics, nursing homes and distributors across South India who rely on MedHire beds, furniture and medical equipment.',
  path: '/clients',
})

export default function ClientsPage() {
  return (
    <>
      <PageHero
        label="(Clients) Trusted across South India"
        title={
          <>
            The wards we <span className="accent">equip.</span>
          </>
        }
        intro="Hospitals, clinic networks, nursing homes, diagnostic centres and distributors in Karnataka, Tamil Nadu, Kerala, Andhra Pradesh and Telangana."
        crumbs={[{ name: 'Clients', path: '/clients' }]}
      />

      {/* [CONFIRM] Client names/logos need written permission; typographic placeholders until then. */}
      <section data-theme="paper" aria-labelledby="logos-title" className="pb-20">
        <div className="container-x">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="logos-title" className="label text-ink-60">
              A few of our clients
            </h2>
            <DraftNote show={drafts.clientList}>Sample list, awaiting client approval</DraftNote>
          </div>
          <Reveal as="ul" className="mt-6 grid grid-cols-2 border-t border-l hairline md:grid-cols-4" stagger={0.04}>
            {clientLogos.map((c) => (
              <li key={c} className="grid min-h-36 place-items-center border-r border-b hairline p-6 text-center">
                <span className="text-[1.05rem] tracking-[-0.015em] text-ink/70">{c}</span>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section data-theme="sage" aria-labelledby="cases-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHead n="01" label="Case studies" id="cases-title" title={<>Projects, <span className="accent">delivered.</span></>} />
          {/* [CONFIRM] Illustrative case studies — replace with real projects and figures. */}
          <DraftNote show={drafts.caseStudies} className="mt-8">Illustrative examples, to be replaced with real projects</DraftNote>
          <Reveal as="ul" className="mt-12 grid gap-3 lg:grid-cols-3" stagger={0.08}>
            {caseStudies.map((c) => (
              <li key={c.title} className="flex flex-col justify-between gap-10 rounded-card bg-sage-100/80 p-8">
                <p className="headline text-[clamp(3.5rem,2.5rem+3vw,5.5rem)] leading-none">
                  {c.stat}
                  <span className="accent ml-2 text-[0.35em]">{c.unit}</span>
                </p>
                <div>
                  <p className="text-[1.3rem] font-[480] tracking-[-0.02em]">{c.title}</p>
                  <p className="label mt-1 text-ink-60">{c.place}</p>
                  <p className="mt-4 text-ink/70">{c.body}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section data-theme="paper" aria-labelledby="quotes-title" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHead
            n={String(testimonials.length).padStart(2, '0')}
            label="Words of trust"
            id="quotes-title"
            title={<>In their <span className="accent">own words.</span></>}
            action={<Button href="/quote">Become a client</Button>}
          />
          <ul className="mt-12 grid gap-3 lg:grid-cols-3">
            {testimonials.map((t) => (
              <li key={t.name}>
                <figure className="flex h-full flex-col justify-between gap-8 rounded-card bg-mist p-8">
                  <blockquote className="text-[1.15rem] leading-[1.45] tracking-[-0.01em]">
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption>
                    <span className="block font-medium">{t.name}</span>
                    <span className="text-sm text-ink-60">
                      {t.role}, {t.org}
                    </span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

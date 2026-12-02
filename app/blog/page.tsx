import Image from 'next/image'
import Link from 'next/link'
import { PageHero } from '@/components/ui/PageHero'
import { Reveal } from '@/components/motion/Reveal'
import { Icon } from '@/components/ui/Icon'
import { posts } from '@/data/blog'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({
  title: 'Guides & Blog — Buying Hospital Furniture',
  description: 'Practical guides from MedHire on choosing ICU beds, Fowler and semi-Fowler beds, and equipping a home-care room.',
  path: '/blog',
})

const fmt = (d: string) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })

export default function BlogPage() {
  return (
    <>
      <PageHero
        label="(Guides) Resources"
        title={
          <>
            Buying guides, <span className="accent">in plain English.</span>
          </>
        }
        intro="Short, practical articles to help hospitals, clinics and families choose the right equipment."
        crumbs={[{ name: 'Blog', path: '/blog' }]}
      />
      <section data-theme="paper" aria-label="Articles" className="pb-28">
        <div className="container-x">
          <Reveal as="ul" className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {posts.map((p) => (
              <li key={p.slug}>
                <Link href={`/blog/${p.slug}`} data-cursor="Read" className="group block h-full rounded-card bg-mist p-2.5">
                  <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px] bg-white/55">
                    {p.cover ? (
                      <Image src={p.cover} alt="" fill sizes="(min-width: 1024px) 32vw, (min-width: 768px) 48vw, 95vw" className="melt object-contain p-[10%] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-105" />
                    ) : null}
                  </span>
                  <span className="block px-3 pt-5 pb-3">
                    <span className="label text-green-700">
                      {p.tag} · {p.readMins} min read
                    </span>
                    <span className="mt-3 block text-[1.4rem] leading-tight font-[460] tracking-[-0.025em]">{p.title}</span>
                    <span className="mt-2 block text-ink-60">{p.excerpt}</span>
                    <span className="mt-5 flex items-center justify-between text-sm text-ink-60">
                      <time dateTime={p.date}>{fmt(p.date)}</time>
                      <Icon name="arrow" size={18} className="text-ink transition-transform duration-500 group-hover:translate-x-1" />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  )
}

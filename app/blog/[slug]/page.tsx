import Image from 'next/image'
import { notFound } from 'next/navigation'
import { Breadcrumbs } from '@/components/ui/PageHero'
import { JsonLd } from '@/components/ui/JsonLd'
import { Button } from '@/components/ui/Button'
import { getPost, posts } from '@/data/blog'
import { site } from '@/data/site'
import { pageMeta } from '@/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const p = getPost(slug)
  if (!p) return {}
  return pageMeta({ title: p.title, description: p.excerpt, path: `/blog/${p.slug}`, image: p.cover })
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const p = getPost(slug)
  if (!p) notFound()
  const date = new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })
  return (
    <article>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: p.title,
          description: p.excerpt,
          datePublished: p.date,
          author: { '@type': 'Organization', name: site.name },
          publisher: { '@id': `${site.url}/#business` },
          ...(p.cover ? { image: `${site.url}${p.cover}` } : {}),
        }}
      />
      <header data-theme="paper" className="pt-[calc(var(--header-h)+2.5rem)] pb-12">
        <div className="container-x max-w-[60rem]">
          <div className="page-fade">
            <Breadcrumbs items={[{ name: 'Blog', path: '/blog' }, { name: p.title, path: `/blog/${p.slug}` }]} />
          </div>
          <p className="label page-fade mt-12 text-green-700">
            {p.tag} · {p.readMins} min read · <time dateTime={p.date}>{date}</time>
          </p>
          <h1 className="mask page-reveal headline mt-5 text-[clamp(2.4rem,1.4rem+3.6vw,5rem)] leading-[0.98]">
            <span style={{ ['--i' as string]: 1 }}>{p.title}</span>
          </h1>
          <p className="page-fade mt-6 text-lead text-ink/70" style={{ ['--i' as string]: 2 }}>
            {p.excerpt}
          </p>
        </div>
      </header>
      {p.cover ? (
        <div data-theme="paper" className="container-x max-w-[60rem]">
          <div className="relative aspect-[16/9] overflow-hidden rounded-card bg-mist">
            <Image src={p.cover} alt="" fill preload sizes="(min-width: 1024px) 60rem, 100vw" className="melt object-contain p-[8%]" />
          </div>
        </div>
      ) : null}
      <div data-theme="paper" className="pt-14 pb-28">
        <div className="container-x prose-mh max-w-[44rem]">
          {p.body.map((b, i) =>
            b.type === 'h2' ? (
              <h2 key={i}>{b.text}</h2>
            ) : b.type === 'ul' ? (
              <ul key={i}>
                {b.items?.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            ) : (
              <p key={i}>{b.text}</p>
            ),
          )}
          <div className="not-prose mt-14 rounded-card bg-mist p-8">
            <p className="text-[1.3rem] font-[460] tracking-[-0.02em]">Need help choosing?</p>
            <p className="mt-2 text-ink/70">Tell us about your ward or room and we will recommend options with a detailed quotation.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button href="/quote">Request a quote</Button>
              <Button href="/products" variant="outline">
                Browse products
              </Button>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

import Link from 'next/link'
import type { ReactNode } from 'react'
import { JsonLd } from './JsonLd'
import { breadcrumbSchema } from '@/lib/seo'

export type Crumb = { name: string; path: string }

/** Breadcrumb trail + BreadcrumbList schema. */
export function Breadcrumbs({ items, tone = 'dark' }: { items: Crumb[]; tone?: 'dark' | 'light' }) {
  const all = [{ name: 'Home', path: '/' }, ...items]
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className={`label flex flex-wrap items-center gap-x-2 gap-y-1 ${tone === 'light' ? 'text-white/60' : 'text-ink-60'}`}>
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-2">
              {i > 0 ? <span aria-hidden>/</span> : null}
              {i === all.length - 1 ? (
                <span aria-current="page" className={tone === 'light' ? 'text-white' : 'text-ink'}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} className="inline-flex min-h-8 items-center hover:text-green-700">
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  )
}

/**
 * Inner-page hero: breadcrumbs, numbered label, large title with a masked reveal on load,
 * intro and optional actions / aside.
 */
export function PageHero({
  label,
  title,
  intro,
  crumbs,
  actions,
  aside,
  theme = 'paper',
  children,
}: {
  label: string
  title: ReactNode
  intro?: ReactNode
  crumbs: Crumb[]
  actions?: ReactNode
  aside?: ReactNode
  theme?: 'paper' | 'sage' | 'mist' | 'green'
  children?: ReactNode
}) {
  const light = theme === 'green'
  return (
    <section data-theme={theme} className={`pt-[calc(var(--header-h)+2.5rem)] pb-16 sm:pb-20 ${light ? 'on-dark text-white' : ''}`}>
      <div className="container-x">
        <div className="page-fade">
          <Breadcrumbs items={crumbs} tone={light ? 'light' : 'dark'} />
        </div>
        <div className={`mt-10 grid gap-10 sm:mt-14 ${aside ? 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-end' : ''}`}>
          <div>
            <p className={`label page-fade ${light ? 'text-mint-200' : 'text-green-700'}`}>{label}</p>
            <h1 className="mask page-reveal headline mt-5 text-[clamp(2.75rem,1.3rem+5.4vw,7rem)] leading-[0.96]">
              <span style={{ ['--i' as string]: 1 }}>{title}</span>
            </h1>
            {intro ? (
              <p className={`page-fade mt-7 max-w-2xl text-lead ${light ? 'text-white/70' : 'text-ink/70'}`} style={{ ['--i' as string]: 2 }}>
                {intro}
              </p>
            ) : null}
            {actions ? (
              <div className="page-fade mt-9 flex flex-wrap gap-3" style={{ ['--i' as string]: 3 }}>
                {actions}
              </div>
            ) : null}
          </div>
          {aside ? (
            <div className="page-fade" style={{ ['--i' as string]: 3 }}>
              {aside}
            </div>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  )
}

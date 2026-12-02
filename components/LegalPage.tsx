import type { ReactNode } from 'react'
import { PageHero } from '@/components/ui/PageHero'
import { site } from '@/data/site'

/**
 * Shared layout for policy pages. [CONFIRM] All policy text is a plain-English draft based on
 * the client's current site and must be reviewed by the client (and their legal adviser).
 */
export function LegalPage({ title, path, updated, children }: { title: string; path: string; updated: string; children: ReactNode }) {
  return (
    <>
      <PageHero label={`(Policy) Last updated ${updated}`} title={title} crumbs={[{ name: title, path }]} />
      <section data-theme="paper" className="pb-28">
        <div className="container-x prose-mh max-w-[46rem]">
          {children}
          <h2>Contact</h2>
          <p>
            {site.legalName}, {site.address.line1}, {site.address.line2}, {site.address.city} – {site.address.postalCode}. Phone{' '}
            <a href={site.phoneHref}>{site.phone}</a>, email <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
        </div>
      </section>
    </>
  )
}

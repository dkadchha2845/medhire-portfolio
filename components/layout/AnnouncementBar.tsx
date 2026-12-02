'use client'

import Link from 'next/link'
import { Icon } from '@/components/ui/Icon'
import { site } from '@/data/site'

/** Thin green announcement bar (Hims-style). Dismissal is remembered on this device. */
export function AnnouncementBar() {
  const dismiss = () => {
    try {
      localStorage.setItem('mh_bar', '0')
    } catch {}
    document.documentElement.dataset.bar = 'off'
  }
  return (
    <div className="announce on-dark relative z-[60] bg-green-900 text-white" role="region" aria-label="Announcement">
      <div className="container-x flex min-h-12 items-center justify-center gap-3 py-1.5 pr-12 text-[0.8125rem] sm:text-sm">
        <span aria-hidden className="hidden h-1.5 w-1.5 rounded-full bg-signal sm:inline-block" />
        <p className="min-w-0 truncate">
          <span className="font-medium">Bulk &amp; hospital orders:</span>
          <span className="text-white/75"> get a custom quote within {site.quoteSla}</span>
        </p>
        <Link
          href="/quote"
          className="inline-flex h-9 shrink-0 items-center rounded-full bg-white/90 px-4 text-[0.8125rem] font-medium text-green-900 transition-colors hover:bg-white"
        >
          Get a quote
        </Link>
        <a
          href={site.phoneHref}
          className="hidden h-9 shrink-0 items-center rounded-full border border-white/35 px-4 text-[0.8125rem] transition-colors hover:border-white md:inline-flex"
        >
          Call us
        </a>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="tap absolute top-1/2 right-1 grid -translate-y-1/2 place-items-center rounded-full text-white/70 hover:text-white"
      >
        <Icon name="close" size={16} />
      </button>
    </div>
  )
}

import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export const metadata = { title: 'Page not found' }

/** 404: the ECG trace beats once, then flatlines. */
export default function NotFound() {
  return (
    <section data-theme="paper" className="flex min-h-[100svh] items-center pt-[var(--header-h)] pb-20">
      <div className="container-x">
        <svg viewBox="0 0 600 120" className="nf-ecg h-auto w-full max-w-[720px]" aria-hidden="true" fill="none">
          <path
            pathLength={1}
            d="M0 60H180L196 60Q204 48 212 60L222 60L228 72L236 8L244 104L252 60L270 60Q284 36 298 60H600"
            stroke="var(--color-green-700)"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <p className="label mt-10 text-green-700">(404) Page not found</p>
        <h1 className="mask page-reveal headline mt-5 text-[clamp(3rem,1.5rem+6vw,8rem)] leading-[0.95]">
          <span style={{ ['--i' as string]: 1 }}>
            This page <span className="accent">flatlined.</span>
          </span>
        </h1>
        <p className="page-fade mt-6 max-w-lg text-lead text-ink/70" style={{ ['--i' as string]: 2 }}>
          The link may be old or mistyped. Let&rsquo;s get you back to something with a pulse.
        </p>
        <div className="page-fade mt-9 flex flex-wrap gap-3" style={{ ['--i' as string]: 3 }}>
          <Button href="/">Back to home</Button>
          <Button href="/products" variant="outline">
            Browse products
          </Button>
          <Link href="/contact" className="inline-flex h-12 items-center px-3 text-ink-60 underline underline-offset-4 hover:text-green-700">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  )
}

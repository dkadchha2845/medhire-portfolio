'use client'

import { Icon } from '@/components/ui/Icon'
import { useLenis } from '@/components/motion/SmoothScroll'

export function BackToTop() {
  const lenis = useLenis()
  return (
    <button
      type="button"
      onClick={() => {
        if (lenis) lenis.scrollTo(0, { duration: 1.6 })
        else window.scrollTo({ top: 0, behavior: 'smooth' })
        document.getElementById('main')?.focus({ preventScroll: true })
      }}
      className="inline-flex min-h-11 items-center gap-2 self-start text-white/70 hover:text-white lg:self-auto"
    >
      Back to top
      <span className="grid h-9 w-9 -rotate-90 place-items-center rounded-full border border-white/25">
        <Icon name="arrow" size={16} />
      </span>
    </button>
  )
}

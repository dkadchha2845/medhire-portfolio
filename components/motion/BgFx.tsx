'use client'

import { useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { ScrollTrigger, MQ } from '@/lib/gsap'

/**
 * Smoothly shifts the page background between paper, sage and deep green as sections
 * with data-theme scroll into view. Fixed colour layers cross-fade (opacity only).
 */
export function BgFx() {
  const pathname = usePathname()

  useEffect(() => {
    const html = document.documentElement
    if (window.matchMedia(MQ.reduce).matches) return
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main [data-theme]'))
    if (!sections.length) return

    html.dataset.bgfx = ''
    const set = (theme: string) => {
      html.dataset.bg = theme
    }
    set(sections[0].dataset.theme || 'paper')

    const triggers = sections.map((el) =>
      ScrollTrigger.create({
        // A pinned section lives inside a pin-spacer that carries the full scroll distance.
        trigger: el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el,
        start: 'top 55%',
        end: 'bottom 55%',
        refreshPriority: -1, // after pins, so pin spacing is accounted for
        onToggle: (self) => self.isActive && set(el.dataset.theme || 'paper'),
      }),
    )
    return () => {
      triggers.forEach((t) => t.kill())
      delete html.dataset.bgfx
      delete html.dataset.bg
    }
  }, [pathname])

  return (
    <div className="bg-layers" aria-hidden="true">
      <div data-layer="sage" />
      <div data-layer="mist" />
      <div data-layer="green" />
    </div>
  )
}

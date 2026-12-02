'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from '@/components/ui/Logo'
import { Icon } from '@/components/ui/Icon'
import { nav, site } from '@/data/site'
import { useUI } from './UIContext'

/**
 * Floating rounded header (Hims-style). Transparent at the top of the page, hides while
 * scrolling down, and returns frosted when scrolling up.
 */
export function Header() {
  const { menuOpen, setMenuOpen } = useUI()
  const pathname = usePathname()
  const [state, setState] = useState<'top' | 'hidden' | 'shown'>('top')
  const last = useRef(0)

  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const y = window.scrollY
        const dy = y - last.current
        if (y < 40) setState('top')
        else if (dy > 6 && y > 240) setState('hidden')
        else if (dy < -6) setState('shown')
        last.current = y
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  // Always show the header again after navigating.
  useEffect(() => setState(window.scrollY < 40 ? 'top' : 'shown'), [pathname])

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <header className="site-header no-print" data-state={menuOpen ? 'shown' : state}>
      <div className="container-x">
        <div className="header-bar flex h-[60px] items-center justify-between gap-3 rounded-full pr-2 pl-4 sm:h-16 sm:pl-5">
          <Link href="/" aria-label="MedHire home" className="tap inline-flex shrink-0 items-center rounded-full">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? 'page' : undefined}
                    className="nav-link relative inline-flex h-11 items-center rounded-full px-4 whitespace-nowrap text-[0.95rem] tracking-[-0.01em] text-ink/80 transition-colors hover:text-ink aria-[current=page]:text-green-700"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <a
              href={site.shopUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-11 items-center gap-1.5 rounded-full px-4 text-[0.95rem] whitespace-nowrap text-ink/80 transition-colors hover:text-ink lg:inline-flex"
            >
              <Icon name="bag" size={18} />
              Shop online
            </a>
            <a
              href={site.phoneHref}
              aria-label={`Call MedHire on ${site.phone}`}
              className="tap grid place-items-center rounded-full text-ink/80 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              <Icon name="phone" size={19} />
            </a>
            <Link
              href="/quote"
              className="hidden h-11 items-center rounded-full bg-green-700 px-5 text-[0.95rem] font-medium whitespace-nowrap text-white transition-colors hover:bg-green-800 sm:inline-flex"
            >
              Get a quote
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="menu-btn group inline-flex h-11 items-center gap-2 rounded-full bg-ink pr-3 pl-4 text-[0.95rem] text-white transition-colors hover:bg-green-900"
            >
              <span className="hidden xs:inline">Menu</span>
              <span aria-hidden className="relative block h-3 w-5">
                <span className="absolute top-0 left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ease-[var(--ease-expo)] group-hover:scale-x-75" />
                <span className="absolute bottom-0 left-0 h-[1.5px] w-full bg-current" />
              </span>
              <span className="sr-only xs:hidden">Open menu</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

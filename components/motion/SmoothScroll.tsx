'use client'

import { createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { usePathname } from 'next/navigation'
import { gsap, ScrollTrigger, MQ } from '@/lib/gsap'

const LenisContext = createContext<{ lenis: Lenis | null }>({ lenis: null })
export const useLenis = () => useContext(LenisContext).lenis

/**
 * One Lenis instance at the app root, driven by the GSAP ticker so ScrollTrigger and
 * smooth scroll stay in lockstep. Disabled entirely for prefers-reduced-motion.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null)
  const pathname = usePathname()
  const first = useRef(true)

  useEffect(() => {
    const html = document.documentElement
    html.dataset.js = ''
    if (window.matchMedia(MQ.reduce).matches) return

    const instance = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true, autoRaf: false })
    instance.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => instance.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    setLenis(instance)
    if (process.env.NODE_ENV !== 'production') (window as unknown as { __lenis: Lenis }).__lenis = instance

    // Keep the preloader in charge of scrolling until it finishes.
    if (html.dataset.preloader === 'on') {
      instance.stop()
      const done = () => instance.start()
      window.addEventListener('mh:intro-done', done, { once: true })
    }

    // Refresh trigger positions once fonts and late images settle.
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
    const onLoad = () => ScrollTrigger.refresh()
    window.addEventListener('load', onLoad)

    return () => {
      window.removeEventListener('load', onLoad)
      gsap.ticker.remove(tick)
      instance.destroy()
      setLenis(null)
    }
  }, [])

  // Reset to top on client-side navigation (Lenis keeps its own target position).
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    lenis?.scrollTo(0, { immediate: true, force: true })
    requestAnimationFrame(() => ScrollTrigger.refresh())
  }, [pathname, lenis])

  return <LenisContext.Provider value={{ lenis }}>{children}</LenisContext.Provider>
}

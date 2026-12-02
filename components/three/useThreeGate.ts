'use client'

import { useEffect, useState } from 'react'

export function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(c.getContext('webgl2') || c.getContext('webgl'))
  } catch {
    return false
  }
}

/**
 * Decides when three.js may load, so it never competes with the hero text (LCP):
 * - reduced motion or no WebGL → never (callers show the SVG schematic instead)
 * - desktop → after the intro, when the main thread is idle
 * - mobile/touch → on the first interaction (touch, scroll, key)
 */
export function useThreeGate() {
  const [state, setState] = useState<{ allowed: boolean; mobile: boolean; supported: boolean | null }>({
    allowed: false,
    mobile: false,
    supported: null,
  })

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const mobile = window.matchMedia('(max-width: 1023px), (pointer: coarse)').matches
    const supported = !reduce && hasWebGL()
    setState((s) => ({ ...s, mobile, supported }))
    if (!supported) return

    let cancelled = false
    const allow = () => !cancelled && setState((s) => ({ ...s, allowed: true }))

    if (mobile) {
      const events = ['pointerdown', 'touchstart', 'scroll', 'keydown'] as const
      const once = () => {
        events.forEach((ev) => window.removeEventListener(ev, once))
        allow()
      }
      events.forEach((ev) => window.addEventListener(ev, once, { passive: true, once: true }))
      return () => {
        cancelled = true
        events.forEach((ev) => window.removeEventListener(ev, once))
      }
    }

    const idle = () => {
      const ric = (window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number }).requestIdleCallback
      if (ric) ric(allow, { timeout: 2000 })
      else setTimeout(allow, 400)
    }
    if (document.documentElement.dataset.preloader === 'on') {
      window.addEventListener('mh:intro-done', idle, { once: true })
    } else if (document.readyState === 'complete') idle()
    else window.addEventListener('load', idle, { once: true })
    return () => {
      cancelled = true
      window.removeEventListener('mh:intro-done', idle)
      window.removeEventListener('load', idle)
    }
  }, [])

  return state
}

/** Tracks whether an element is near/in the viewport (used to pause the render loop). */
export function useInView<T extends Element>(ref: React.RefObject<T | null>, rootMargin = '0px') {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin })
    io.observe(el)
    return () => io.disconnect()
  }, [ref, rootMargin])
  return inView
}

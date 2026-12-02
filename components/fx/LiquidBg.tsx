'use client'

import { useEffect, useRef } from 'react'
import { gsap, ScrollTrigger, MQ } from '@/lib/gsap'
import { createQuad, rgb, type Quad } from '@/lib/fx/gl'
import { LIQUID_FRAG } from '@/lib/fx/shaders'
import { pointer, trackPointer } from '@/lib/fx/pointer'

type Tone = 'dark' | 'light'

/**
 * Palettes stay inside a luminance band (lum = [min, max] linear) so overlaid text keeps
 * WCAG AA contrast everywhere: dark keeps white and mint text ≥ 4.5:1; light (floor 0.6) keeps green-700 labels ≥ 4.6:1 and ink-60 ≥ 5:1.
 */
const PALETTES: Record<Tone, { c: string[]; glow: [number, number, number]; lum: [number, number]; grain: number; scale: number }> = {
  dark: { c: ['#05150d', '#0e3a25', '#1b5b3b', '#7fbf9a'], glow: [0.05, 0.14, 0.08], lum: [0, 0.055], grain: 0.05, scale: 1.5 },
  light: { c: ['#c4c8b6', '#eceee3', '#f8f7f2', '#ffffff'], glow: [0.1, 0.13, 0.02], lum: [0.6, 1], grain: 0.04, scale: 1.25 },
}

/**
 * Self-animating liquid surface (GSAP ticker) for a section background. The parent must be
 * positioned; the canvas fills it and sits under the content. It renders only while in view,
 * at half resolution (a third on touch devices, every other frame), speeds up with scroll
 * velocity, bends around the cursor, and shows a single still frame under reduced motion.
 * Until WebGL is ready the section's own background colour shows, so nothing flashes.
 */
export function LiquidBg({ tone = 'dark', seed = 0, className = '' }: { tone?: Tone; seed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = ref.current
    if (!host) return
    // a fresh canvas per effect run: a disposed (lost) WebGL context can't be reused, and
    // StrictMode / Fast Refresh re-run effects on the same element
    const canvas = document.createElement('canvas')
    canvas.style.cssText = 'display:block;width:100%;height:100%'
    host.appendChild(canvas)
    const reduce = window.matchMedia(MQ.reduce).matches
    const touch = !window.matchMedia('(pointer: fine)').matches
    const res = touch ? 0.34 : 0.5
    const pal = PALETTES[tone]
    const state = { time: 40 + seed * 17.3, reveal: reduce ? 1 : 0, flow: 1, mouseOn: 0, mx: 0.5, my: 0.5 }
    let quad: Quad | null = null
    let visible = false
    let started = false
    let disposed = false
    let frame = 0
    let st: ScrollTrigger | null = null

    const draw = () => {
      if (!quad) return
      quad.resize(res)
      quad.set('uTime', state.time)
      quad.set('uReveal', state.reveal)
      quad.set('uMouse', state.mx, state.my)
      quad.set('uMouseOn', state.mouseOn)
      quad.draw()
    }

    const tick = (_t: number, dt: number) => {
      if (!visible || !quad) return
      if (touch && frame++ % 2) return
      const step = Math.min(dt, 50) / 1000
      // scroll velocity speeds the flow up, then it eases back to its idle drift
      const v = st ? Math.min(Math.abs(st.getVelocity()) / 1400, 2.5) : 0
      state.flow += (1 + v - state.flow) * 0.06
      state.time += step * state.flow * (touch ? 2 : 1)

      const r = canvas.getBoundingClientRect()
      const inside = pointer.sx > r.left && pointer.sx < r.right && pointer.sy > r.top && pointer.sy < r.bottom
      const target = inside ? pointer.active : 0
      state.mouseOn += (target - state.mouseOn) * 0.06
      if (inside) {
        state.mx = (pointer.sx - r.left) / r.width
        state.my = 1 - (pointer.sy - r.top) / r.height
      }
      draw()
    }

    const start = () => {
      if (started || disposed) return
      started = true
      quad = createQuad(canvas, LIQUID_FRAG)
      if (!quad) return
      const [c0, c1, c2, c3] = pal.c.map(rgb)
      quad.set('uC0', ...c0)
      quad.set('uC1', ...c1)
      quad.set('uC2', ...c2)
      quad.set('uC3', ...c3)
      quad.set('uGlow', ...pal.glow)
      quad.set('uLum', ...pal.lum)
      quad.set('uGrain', pal.grain)
      quad.set('uScale', pal.scale)
      quad.set('uSeed', seed * 3.7)
      draw()
      host.dataset.ready = ''
      if (reduce) return
      trackPointer()
      gsap.to(state, { reveal: 1, duration: 2.6, ease: 'power2.out' })
      st = ScrollTrigger.create({ trigger: host.parentElement ?? host })
      gsap.ticker.add(tick)
    }

    const idle = (cb: () => void) => {
      if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(cb, { timeout: 1200 })
      else setTimeout(cb, 300)
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting
        if (visible && !started) idle(start)
        if (visible && reduce) draw()
      },
      { rootMargin: '200px 0px' },
    )
    io.observe(canvas)

    const ro = new ResizeObserver(() => draw())
    ro.observe(canvas)

    return () => {
      disposed = true
      io.disconnect()
      ro.disconnect()
      gsap.ticker.remove(tick)
      gsap.killTweensOf(state)
      st?.kill()
      quad?.dispose()
      canvas.remove()
      delete host.dataset.ready
    }
  }, [tone, seed])

  return <div ref={ref} aria-hidden="true" className={`liquid-bg pointer-events-none absolute inset-0 ${className}`} />
}

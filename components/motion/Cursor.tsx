'use client'

import { useEffect, useRef, useState } from 'react'
import { gsap, MQ } from '@/lib/gsap'

const INTERACTIVE = '[data-cursor], a, button, [role="tab"], label, summary, input, textarea, select'
// Where the system cursor comes back: the caret for typing, native pickers and embedded pages.
// Keep in sync with the matching rule in globals.css.
const NATIVE =
  'textarea, select, iframe, input:not([type="checkbox"], [type="radio"], [type="range"], [type="submit"], [type="button"], [type="reset"], [type="file"], [type="color"], [type="image"])'
const DARK = '.on-dark, [data-theme="green"]'

const PX = 5 // one cursor pixel (CSS px); odd, so the centre pixel sits on the hotspot
const CELL = 12 // trail grid pitch (CSS px)
const RADIUS = 44 // how far from the path grid cells light up
const DECAY = 0.42 // trail fade time constant, seconds
const TRAIL = ['rgba(19, 98, 57, 0.82)', 'rgba(185, 226, 124, 0.9)'] // [light: green-700, dark: signal lime]
// 4×4 ordered-dither (Bayer) thresholds: the trail's soft edge breaks into a checker of pixels
// and dissolves in that same ordered pattern as it fades.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16)
const DIRS = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
] as const

/**
 * Pixel cursor (fine pointers, motion allowed). The pixel plus *is* the cursor: the system
 * arrow is hidden (globals.css) and the plus sits exactly on the pointer, its centre pixel on
 * the hotspot. The system cursor returns only for text fields, selects and embeds.
 *
 * - Plus: a centre pixel with four arms, the shape of the MedHire cross. Over links and
 *   buttons the arms step out one pixel further; a press steps them back in by one. Lime on
 *   dark surfaces, logo green elsewhere.
 * - Tag: "View" / "Drag" (data-cursor) in a square pixel label with a hard offset shadow.
 * - Trail: a viewport grid of tiny squares lights up along the pointer's path, its soft edge
 *   ordered-dithered, and dissolves in ~0.4 s. Faster strokes light up more; idle draws nothing.
 * Shape changes are GSAP tweens with stepped eases (1 px per step), so they move like pixels.
 */
export function Cursor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const posRef = useRef<HTMLDivElement>(null)
  const headRef = useRef<HTMLDivElement>(null)
  const tagRef = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')

  useEffect(() => {
    if (!window.matchMedia(MQ.fine).matches) return
    const html = document.documentElement
    const root = rootRef.current!
    const pos = posRef.current!
    const head = headRef.current!
    const tag = tagRef.current!
    const inner = Array.from(head.querySelectorAll<HTMLElement>('[data-inner]'))
    const outer = Array.from(head.querySelectorAll<HTMLElement>('[data-outer]'))

    // Trail canvas, created per effect run (StrictMode / Fast Refresh re-run effects).
    const canvas = document.createElement('canvas')
    canvas.className = 'cursor-trail'
    canvas.setAttribute('aria-hidden', 'true')
    document.body.appendChild(canvas)
    const ctx = canvas.getContext('2d')!
    let cols = 0
    let rows = 0
    let energy = new Float32Array(0)
    let dark = new Uint8Array(0)
    let live = false
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      cols = Math.ceil(window.innerWidth / CELL)
      rows = Math.ceil(window.innerHeight / CELL)
      canvas.width = Math.round(window.innerWidth * dpr)
      canvas.height = Math.round(window.innerHeight * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      energy = new Float32Array(cols * rows)
      dark = new Uint8Array(cols * rows)
      live = false
    }
    resize()

    const ptr = { x: -100, y: -100 }
    let shown = false
    let lastX = NaN
    let lastY = NaN
    gsap.set(root, { autoAlpha: 0 })
    gsap.set(tag, { scale: 0, transformOrigin: '0% 0%' })

    // Arm length in pixels: 0 = a single pixel, 1 = the resting plus, 2 = the plus over a link.
    let level = -1
    const shape = (next: number, duration: number) => {
      if (next === level) return
      level = next
      DIRS.forEach(([dx, dy], i) => {
        const a = Math.min(next, 1) * PX
        const b = next * PX
        gsap.to(inner[i], { x: dx * a, y: dy * a, duration, ease: `steps(${PX})`, overwrite: 'auto' })
        gsap.to(outer[i], { x: dx * b, y: dy * b, duration, ease: `steps(${PX})`, overwrite: 'auto' })
      })
    }
    shape(1, 0)

    // Light or dark under the pointer: a dark section, or the first solid background found
    // walking up from the element (so dark buttons and bars count too). Colours in any CSS
    // format (rgb, oklab from colour-mix…) are read back through a 1×1 canvas and cached.
    const swatch = document.createElement('canvas').getContext('2d', { willReadFrequently: true })!
    const lum = new Map<string, number>()
    const luminance = (color: string) => {
      let v = lum.get(color)
      if (v === undefined) {
        swatch.clearRect(0, 0, 1, 1)
        swatch.fillStyle = color
        swatch.fillRect(0, 0, 1, 1)
        const [r, g, b, a] = swatch.getImageData(0, 0, 1, 1).data
        v = a < 128 ? -1 : (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
        lum.set(color, v)
      }
      return v
    }
    const surfaceAt = (x: number, y: number): 'light' | 'dark' => {
      let el = document.elementFromPoint(x, y) as HTMLElement | null
      while (el && el !== document.body) {
        if (el.matches(DARK)) return 'dark'
        const v = luminance(getComputedStyle(el).backgroundColor)
        if (v >= 0) return v < 0.42 ? 'dark' : 'light'
        el = el.parentElement
      }
      return 'light'
    }
    let surface: 'light' | 'dark' = 'light'
    const probe = () => {
      const next = surfaceAt(ptr.x, ptr.y)
      if (next === surface) return
      surface = next
      root.dataset.surface = next
    }

    // Light up grid cells around the segment the pointer just travelled.
    const deposit = (x0: number, y0: number, x1: number, y1: number) => {
      const len = Math.hypot(x1 - x0, y1 - y0)
      if (len < 0.6) return
      const strength = Math.min(1, len / 9) // ~9 px/frame (an easy flick) lights it fully
      const steps = Math.max(1, Math.ceil(len / (CELL * 0.5)))
      const reach = Math.ceil(RADIUS / CELL)
      const d = surface === 'dark' ? 1 : 0
      for (let s = 1; s <= steps; s++) {
        const px = x0 + ((x1 - x0) * s) / steps
        const py = y0 + ((y1 - y0) * s) / steps
        const cx = Math.floor(px / CELL)
        const cy = Math.floor(py / CELL)
        for (let j = Math.max(0, cy - reach); j <= Math.min(rows - 1, cy + reach); j++) {
          for (let i = Math.max(0, cx - reach); i <= Math.min(cols - 1, cx + reach); i++) {
            const f = 1 - Math.hypot((i + 0.5) * CELL - px, (j + 0.5) * CELL - py) / RADIUS
            if (f <= 0) continue
            const e = Math.pow(f, 1.15) * strength * 1.6 // >1 so the chunky core holds before fading
            const k = j * cols + i
            if (e > energy[k]) {
              energy[k] = e
              dark[k] = d
            }
          }
        }
      }
      live = true
    }

    // Fade every lit cell and draw it as a 2–6 px square (chunky at the core, fine dither at the
    // edge); returns whether anything is still lit.
    const draw = (dt: number) => {
      const fall = Math.exp(-dt / DECAY)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      let any = false
      for (let pass = 0; pass < 2; pass++) {
        ctx.fillStyle = TRAIL[pass]
        for (let j = 0; j < rows; j++) {
          for (let i = 0; i < cols; i++) {
            const k = j * cols + i
            if (energy[k] === 0 || dark[k] !== pass) continue
            let e = energy[k] * fall
            if (e < 0.02) e = 0
            energy[k] = e
            if (e === 0) continue
            any = true
            if (e < BAYER[(j & 3) * 4 + (i & 3)]) continue
            const size = e > 0.75 ? 6 : e > 0.5 ? 4 : e > 0.28 ? 3 : 2
            const o = (CELL - size) / 2
            ctx.fillRect(i * CELL + o, j * CELL + o, size, size)
          }
        }
      }
      return any
    }

    let mode = ''
    let text = ''
    let pressed = false
    const apply = () => {
      const base = mode === 'link' || mode === 'label' ? 2 : 1
      shape(Math.max(0, base - (pressed ? 1 : 0)), pressed ? 0.1 : 0.18)
      gsap.to(head, { autoAlpha: mode === 'native' ? 0 : 1, duration: 0.12, ease: 'steps(2)', overwrite: 'auto' })
      gsap.to(tag, { scale: mode === 'label' ? 1 : 0, duration: 0.24, ease: 'steps(4)', overwrite: 'auto' })
    }
    const over = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') {
        ptr.x = e.clientX
        ptr.y = e.clientY
        probe() // recolour the moment the pointer enters a dark button, not on the next poll
      }
      const t = e.target as Element
      let next = ''
      let nextText = ''
      if (t.closest(NATIVE)) next = 'native'
      else {
        const hit = t.closest<HTMLElement>(INTERACTIVE)
        if (hit?.dataset.cursor) {
          next = 'label'
          nextText = hit.dataset.cursor === 'view' ? 'View' : hit.dataset.cursor === 'drag' ? 'Drag' : hit.dataset.cursor
        } else if (hit) next = 'link'
      }
      if (next === mode && nextText === text) return
      mode = next
      text = nextText
      if (nextText) setLabel(nextText)
      apply()
    }
    const down = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || mode === 'native') return
      pressed = true
      apply()
    }
    const up = () => {
      if (!pressed) return
      pressed = false
      apply()
    }
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      ptr.x = e.clientX
      ptr.y = e.clientY
      // written straight from the event, so the plus never lags the real pointer
      pos.style.transform = `translate3d(${Math.round(ptr.x)}px, ${Math.round(ptr.y)}px, 0)`
      if (!shown) {
        shown = true
        lastX = ptr.x
        lastY = ptr.y
        probe()
        gsap.to(root, { autoAlpha: 1, duration: 0.12, ease: 'steps(2)', overwrite: 'auto' })
      }
    }
    const hide = () => {
      shown = false
      lastX = NaN
      up()
      gsap.to(root, { autoAlpha: 0, duration: 0.12, ease: 'steps(2)', overwrite: 'auto' })
    }

    let lastProbe = 0
    const tick = (time: number, dtMs: number) => {
      if (shown) {
        if (!Number.isNaN(lastX)) deposit(lastX, lastY, ptr.x, ptr.y)
        lastX = ptr.x
        lastY = ptr.y
        // the surface under a still pointer changes when the page scrolls, so re-check ~10×/s
        if (time - lastProbe > 0.1) {
          lastProbe = time
          probe()
        }
      }
      if (live) live = draw(Math.min(dtMs, 50) / 1000)
    }

    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerover', over, { passive: true })
    window.addEventListener('pointerdown', down, { passive: true })
    window.addEventListener('pointerup', up, { passive: true })
    window.addEventListener('resize', resize)
    html.addEventListener('pointerleave', hide)
    window.addEventListener('blur', hide)
    gsap.ticker.add(tick)
    // last, once everything is wired: this flag is what hides the system cursor
    html.dataset.cursorFx = ''
    return () => {
      delete html.dataset.cursorFx
      gsap.ticker.remove(tick)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('resize', resize)
      html.removeEventListener('pointerleave', hide)
      window.removeEventListener('blur', hide)
      gsap.killTweensOf([root, head, tag, ...inner, ...outer])
      canvas.remove()
    }
  }, [])

  const px = { width: PX, height: PX, left: -(PX >> 1), top: -(PX >> 1) }
  return (
    <div ref={rootRef} className="cursor pointer-events-none fixed inset-0 z-[120]" aria-hidden="true">
      <div ref={posRef} className="absolute top-0 left-0 will-change-transform">
        <div ref={headRef} className="relative">
          {/* outer arms first, so at rest they hide under the inner ones */}
          {DIRS.map((_, i) => (
            <span key={`o${i}`} data-outer className="cursor-px" style={px} />
          ))}
          {DIRS.map((_, i) => (
            <span key={`i${i}`} data-inner className="cursor-px" style={px} />
          ))}
          <span className="cursor-px" style={px} />
        </div>
        <div
          ref={tagRef}
          className="cursor-tag label absolute top-[18px] left-[18px] flex items-center gap-1.5 px-2 py-1 text-[10px] leading-none whitespace-nowrap"
        >
          <span className="h-1.5 w-1.5 bg-current" />
          {label}
        </div>
      </div>
    </div>
  )
}

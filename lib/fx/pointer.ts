'use client'

import { gsap } from '@/lib/gsap'

/**
 * One shared mouse tracker for pointer-reactive effects (the liquid backgrounds).
 * Raw position comes from a single passive listener; `sx/sy` are smoothed by GSAP quickTo,
 * and `active` fades 0→1 while a mouse is over the page. Touch input is ignored.
 */
export const pointer = {
  x: -9999,
  y: -9999,
  sx: -9999,
  sy: -9999,
  active: 0,
  moved: 0, // timestamp of the last move (ms)
}

let started = false

export function trackPointer() {
  if (started || typeof window === 'undefined') return
  started = true
  const qx = gsap.quickTo(pointer, 'sx', { duration: 0.6, ease: 'power3' })
  const qy = gsap.quickTo(pointer, 'sy', { duration: 0.6, ease: 'power3' })
  let shown = false
  const show = () => {
    shown = true
    gsap.to(pointer, { active: 1, duration: 0.6, ease: 'power2.out', overwrite: 'auto' })
  }
  const hide = () => {
    shown = false
    gsap.to(pointer, { active: 0, duration: 0.8, ease: 'power2.out', overwrite: 'auto' })
  }

  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType !== 'mouse') return
      if (pointer.sx < -999) {
        // first move: jump instead of sweeping in from off-screen
        pointer.sx = e.clientX
        pointer.sy = e.clientY
      }
      pointer.x = e.clientX
      pointer.y = e.clientY
      pointer.moved = performance.now()
      qx(e.clientX)
      qy(e.clientY)
      if (!shown) show()
    },
    { passive: true },
  )
  document.documentElement.addEventListener('pointerleave', hide)
  window.addEventListener('blur', hide)
}

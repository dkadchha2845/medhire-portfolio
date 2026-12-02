'use client'

import { useEffect, useRef } from 'react'

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  reset: (id?: string) => void
  remove: (id: string) => void
}
declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

// Cloudflare's public always-pass test key is the default; set NEXT_PUBLIC_TURNSTILE_SITE_KEY in production.
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '1x00000000000000000000AA'
let loader: Promise<void> | null = null

function loadTurnstile() {
  if (window.turnstile) return Promise.resolve()
  loader ??= new Promise<void>((resolve, reject) => {
    const s = document.createElement('script')
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
    s.async = true
    s.defer = true
    s.onload = () => resolve()
    s.onerror = () => {
      loader = null
      reject(new Error('Turnstile failed to load'))
    }
    document.head.appendChild(s)
  })
  return loader
}

/**
 * Cloudflare Turnstile widget. Loads its script only when the form is near the viewport,
 * and reports the token (or '' when it expires). The hidden input it renders is named
 * `cf-turnstile-response`, so it is sent with the form automatically.
 */
export function Turnstile({ onToken, resetKey = 0 }: { onToken: (token: string) => void; resetKey?: number }) {
  const el = useRef<HTMLDivElement>(null)
  const id = useRef<string | null>(null)
  const cb = useRef(onToken)
  cb.current = onToken

  useEffect(() => {
    const node = el.current
    if (!node) return
    let cancelled = false
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        io.disconnect()
        loadTurnstile()
          .then(() => {
            if (cancelled || !window.turnstile || id.current) return
            id.current = window.turnstile.render(node, {
              sitekey: SITE_KEY,
              theme: 'light',
              callback: (t: string) => cb.current(t),
              'expired-callback': () => cb.current(''),
              'error-callback': () => cb.current(''),
            })
          })
          .catch(() => cb.current(''))
      },
      { rootMargin: '400px' },
    )
    io.observe(node)
    return () => {
      cancelled = true
      io.disconnect()
      if (id.current && window.turnstile) window.turnstile.remove(id.current)
      id.current = null
    }
  }, [])

  useEffect(() => {
    if (resetKey && id.current && window.turnstile) window.turnstile.reset(id.current)
  }, [resetKey])

  return <div ref={el} className="min-h-[65px]" />
}

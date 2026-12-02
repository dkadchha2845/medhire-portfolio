import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { Newsreader, Space_Mono } from 'next/font/google'
import './globals.css'
import { site } from '@/data/site'
import { localBusinessSchema } from '@/lib/seo'
import { JsonLd } from '@/components/ui/JsonLd'
import { SmoothScroll } from '@/components/motion/SmoothScroll'
import { BgFx } from '@/components/motion/BgFx'
import { Cursor } from '@/components/motion/Cursor'
import { UIProvider } from '@/components/layout/UIContext'
import { AnnouncementBar } from '@/components/layout/AnnouncementBar'
import { Header } from '@/components/layout/Header'
import { MenuDrawer } from '@/components/layout/MenuDrawer'
import { Footer } from '@/components/layout/Footer'
import { WhatsAppFab } from '@/components/layout/WhatsAppFab'
import { Preloader } from '@/components/layout/Preloader'

// Aspekta (OFL) — the open-source grotesk Integrated Bio uses. Self-hosted variable font.
const aspekta = localFont({
  src: './fonts/AspektaVF.woff2',
  variable: '--font-aspekta',
  weight: '100 1000',
  display: 'swap',
  preload: true,
  fallback: ['ui-sans-serif', 'system-ui', 'Segoe UI', 'Arial'],
  adjustFontFallback: 'Arial',
})
// Newsreader (Production Type, OFL) — upright accent words. Variable weight + optical size:
// `font-optical-sizing: auto` picks the display cut for headlines and the text cut when small.
const newsreader = Newsreader({
  subsets: ['latin'],
  style: ['normal'],
  axes: ['opsz'],
  variable: '--font-newsreader',
  display: 'swap',
  preload: false,
})
// Space Mono — oevra's bracketed uppercase labels.
const spaceMono = Space_Mono({
  weight: ['400', '700'],
  subsets: ['latin'],
  variable: '--font-space-mono',
  display: 'swap',
  preload: false,
})

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'MedHire | Hospital Furniture & ICU Beds Manufacturer in Bengaluru',
    template: '%s | MedHire',
  },
  description:
    'MedHire manufactures and supplies ICU beds, hospital furniture and patient-care equipment in Bengaluru. Quality-checked before dispatch, installed on site, supported after sale.',
  applicationName: 'MedHire',
  keywords: [
    'ICU beds Bengaluru',
    'hospital furniture manufacturer',
    'hospital beds supplier',
    'motorized ICU bed',
    'Fowler bed',
    'semi Fowler bed',
    'medical equipment Bengaluru',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'MedHire',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'MedHire — hospital furniture and medical equipment' }],
  },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false },
}

export const viewport: Viewport = {
  themeColor: '#f6f5f0',
  width: 'device-width',
  initialScale: 1,
}

/**
 * Runs before first paint: restores the announcement-bar dismissal, and switches on the load
 * intro (every full page load, motion allowed). The intro and the hero reveal are CSS
 * animations keyed off these attributes; 'mh:intro-done' fires as the overlay finishes lifting.
 */
const boot = `(function(){var d=document.documentElement;try{if(localStorage.getItem('mh_bar')==='0')d.dataset.bar='off'}catch(e){}
try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.preloader='on';
setTimeout(function(){d.dataset.preloader='done';window.dispatchEvent(new Event('mh:intro-done'))},2350);
setTimeout(function(){d.dataset.preloader='off';d.dataset.intro=''},3600);
}else{d.dataset.preloader='off';d.dataset.intro=''}}catch(e){d.dataset.preloader='off'}})()`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en-IN"
      className={`${aspekta.variable} ${newsreader.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
        <JsonLd data={localBusinessSchema()} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <UIProvider>
          <SmoothScroll>
            <BgFx />
            <AnnouncementBar />
            <Header />
            <div id="page">
              <main id="main" tabIndex={-1} className="outline-none">
                {children}
              </main>
              <Footer />
            </div>
            <MenuDrawer />
            <WhatsAppFab />
            <Cursor />
            <div className="grain" aria-hidden="true" />
          </SmoothScroll>
        </UIProvider>
      </body>
    </html>
  )
}

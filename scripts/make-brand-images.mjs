/**
 * Generates public/og.jpg (1200×630 social card) and app/apple-icon.png from the logo mark
 * and the flagship product photo. Run once after changing branding: `node scripts/make-brand-images.mjs`
 */
import sharp from 'sharp'
import { readFile } from 'node:fs/promises'

const mark = await readFile('public/brand/medhire-mark.svg')

// Apple touch icon: mark on paper, 180×180
await sharp({ create: { width: 180, height: 180, channels: 4, background: '#f6f5f0' } })
  .composite([{ input: await sharp(mark).resize(132, 132).png().toBuffer(), gravity: 'center' }])
  .png()
  .toFile('app/apple-icon.png')

// OG card
const bed = await sharp('public/products/motorized-icu-bed-5-function-1.jpg')
  .resize(560, 520, { fit: 'contain', background: '#ffffff' })
  .flatten({ background: '#ffffff' })
  .toBuffer()
const text = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#0c2b1d"/>
  <rect x="600" y="40" width="560" height="550" rx="28" fill="#ffffff"/>
  <text x="64" y="96" font-family="Helvetica Neue, Arial, sans-serif" font-size="40" font-weight="600" fill="#ffffff" letter-spacing="-1.5">medhire</text>
  <text x="64" y="300" font-family="Helvetica Neue, Arial, sans-serif" font-size="64" font-weight="300" fill="#ffffff" letter-spacing="-2.5">hospital furniture</text>
  <text x="64" y="372" font-family="Georgia, serif" font-style="italic" font-size="64" fill="#cfe6d8" letter-spacing="-1">built for real care.</text>
  <text x="64" y="520" font-family="Menlo, monospace" font-size="17" fill="#b9e27c" letter-spacing="1.2">ICU BEDS · HOSPITAL FURNITURE · BENGALURU</text>
  <text x="64" y="556" font-family="Menlo, monospace" font-size="17" fill="#ffffff" fill-opacity="0.6" letter-spacing="1.2">SINCE 2018 · 080 4778 2806</text>
</svg>`)
await sharp(text)
  .composite([
    { input: await sharp(mark).resize(52, 52).png().toBuffer(), top: 54, left: 1080 },
    { input: bed, top: 55, left: 620, blend: 'multiply' },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile('public/og.jpg')

console.log('brand images written')

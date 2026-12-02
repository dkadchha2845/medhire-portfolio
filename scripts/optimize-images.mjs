// Generates responsive WebP variants for every image in public/products and public/media.
// Output: public/_img/<same path>-<width>.webp  (skips files that are already up to date)
// Also writes data/product-images.json: every public/products/<product-slug>-<n>.jpg|png,
// grouped by slug and ordered by n, with its pixel size. Adding a product photo is just
// dropping a correctly named file into public/products.
// Run automatically by `npm run dev` and `npm run build` (predev / prebuild).
import sharp from 'sharp'
import { readdir, stat, mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..', 'public')
const SOURCES = ['products', 'media']
const WIDTHS = [256, 384, 640, 828, 1200, 1600] // keep in sync with lib/image-loader.ts
const OUT = path.join(ROOT, '_img')

async function* walk(dir) {
  let entries = []
  try { entries = await readdir(dir, { withFileTypes: true }) } catch { return }
  for (const e of entries) {
    const p = path.join(dir, e.name)
    if (e.isDirectory()) yield* walk(p)
    else if (/\.(jpe?g|png)$/i.test(e.name)) yield p
  }
}

let made = 0
let skipped = 0
for (const src of SOURCES) {
  for await (const file of walk(path.join(ROOT, src))) {
    const rel = path.relative(ROOT, file).replace(/\.(jpe?g|png)$/i, '')
    const srcTime = (await stat(file)).mtimeMs
    await mkdir(path.dirname(path.join(OUT, rel)), { recursive: true })
    for (const w of WIDTHS) {
      const out = path.join(OUT, `${rel}-${w}.webp`)
      try {
        if ((await stat(out)).mtimeMs >= srcTime) { skipped++; continue }
      } catch {}
      await sharp(file)
        .rotate()
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78, effort: 5 })
        .toFile(out)
      made++
    }
  }
}
console.log(`[images] ${made} variants written, ${skipped} up to date`)

// Product photo manifest
const manifest = {}
for (const name of (await readdir(path.join(ROOT, 'products'))).sort()) {
  const m = name.match(/^(.+)-(\d+)\.(jpe?g|png)$/i)
  if (!m) continue
  const { width, height, orientation } = await sharp(path.join(ROOT, 'products', name)).metadata()
  const rotated = orientation >= 5 // EXIF orientations 5–8 swap width and height
  ;(manifest[m[1]] ??= []).push({ n: Number(m[2]), src: `/products/${name}`, w: rotated ? height : width, h: rotated ? width : height })
}
const sorted = Object.fromEntries(
  Object.entries(manifest).map(([slug, list]) => [slug, list.sort((a, b) => a.n - b.n).map(({ n, ...rest }) => rest)]),
)
const manifestPath = path.resolve(import.meta.dirname, '..', 'data', 'product-images.json')
const next = JSON.stringify(sorted, null, 2) + '\n'
const prev = await readFile(manifestPath, 'utf8').catch(() => '')
if (next !== prev) {
  await writeFile(manifestPath, next)
  console.log(`[images] product-images.json updated (${Object.keys(sorted).length} products)`)
}

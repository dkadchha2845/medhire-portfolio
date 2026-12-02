import path from 'node:path'
import type { NextConfig } from 'next'

const isDev = process.env.NODE_ENV === 'development'

const config: NextConfig = {
  // Static HTML export for Cloudflare Pages. In `next dev` we keep a server so the
  // dev-only lead endpoint (app/api/lead/route.dev.ts) can run. In production the
  // same endpoint is served by the Cloudflare Pages Function in /functions/api/lead.ts.
  output: isDev ? undefined : 'export',
  pageExtensions: isDev ? ['tsx', 'ts', 'dev.ts'] : ['tsx', 'ts'],
  // Pin the workspace root: a stray lockfile in the home folder otherwise confuses Turbopack.
  turbopack: { root: path.join(__dirname) },
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Static export has no image server, so responsive WebP variants are generated
    // ahead of time by scripts/optimize-images.mjs and resolved by this loader.
    loader: 'custom',
    loaderFile: './lib/image-loader.ts',
    deviceSizes: [640, 828, 1200, 1600],
    imageSizes: [256, 384],
  },
}

export default config

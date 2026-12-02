import type { MetadataRoute } from 'next'
import { site } from '@/data/site'
import { getCategories, getProducts, categoryHref, productHref } from '@/data/products'
import { posts } from '@/data/blog'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const page = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'] = 'monthly') => ({
    url: `${site.url}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  })
  return [
    page('/', 1, 'weekly'),
    page('/products', 0.9, 'weekly'),
    ...getCategories().map((c) => page(categoryHref(c.slug), 0.8, 'weekly')),
    ...getProducts().map((p) => page(productHref(p), 0.7)),
    ...['/about', '/who-we-serve', '/services', '/quality', '/gallery', '/clients', '/quote', '/contact', '/faq', '/blog'].map((p) => page(p, 0.6)),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.date), changeFrequency: 'yearly' as const, priority: 0.5 })),
    ...['/privacy', '/terms', '/shipping', '/returns'].map((p) => page(p, 0.2, 'yearly')),
  ]
}

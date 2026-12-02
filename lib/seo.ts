import type { Metadata } from 'next'
import { site, fullAddress } from '@/data/site'
import type { Product } from '@/data/products'
import { getCategory, productHref } from '@/data/products'

export function pageMeta({
  title,
  description,
  path,
  image,
}: {
  title: string
  description: string
  path: string
  image?: string
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: site.name,
      locale: 'en_IN',
      type: 'website',
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: 'summary_large_image', title, description, ...(image ? { images: [image] } : {}) },
  }
}

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${site.url}/#business`,
    name: site.name,
    legalName: site.legalName,
    description: site.about,
    url: site.url,
    logo: `${site.url}/brand/medhire-mark.svg`,
    image: `${site.url}/og.jpg`,
    telephone: '+91-80-4778-2806',
    email: site.email,
    foundingDate: String(site.founded),
    founder: { '@type': 'Person', name: site.contactPerson },
    taxID: site.gst,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: site.geo.lat, longitude: site.geo.lng },
    hasMap: site.mapsUrl,
    openingHoursSpecification: site.hoursSchema.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: ['Karnataka', 'Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Telangana'],
    paymentAccepted: site.payments.join(', '),
    sameAs: site.googleBusinessUrl ? [site.googleBusinessUrl] : [],
  }
}

export function productSchema(p: Product) {
  const cat = getCategory(p.category)
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.name,
    description: p.description,
    sku: p.slug,
    ...(p.model ? { model: p.model } : {}),
    category: cat?.name,
    url: `${site.url}${productHref(p)}`,
    image: p.images.map((i) => `${site.url}${i.src}`),
    brand: { '@type': 'Brand', name: p.brand ?? site.name },
    manufacturer: p.brand ? undefined : { '@id': `${site.url}/#business` },
    additionalProperty: p.specs
      .filter((s) => !s.pending && s.value)
      .map((s) => ({ '@type': 'PropertyValue', name: s.label, value: s.value })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: `${site.url}${it.path}`,
    })),
  }
}

export { fullAddress }

/**
 * Company facts. Sources: medhire4u.com (IndiaMART profile) and medhire.co.in footer.
 * Anything marked [CONFIRM] is unverified and listed in CONTENT-TODO.md.
 */
export const site = {
  name: 'MedHire',
  legalName: 'Medhire Hospital Accessories',
  url: 'https://medhire.co.in', // [CONFIRM] final production domain
  shopUrl: 'https://medhire.co.in/shop/', // [CONFIRM] e-commerce site (Phase 5) URL
  founded: 2018,
  founder: 'Mr. Venkata Shiva Prasad',
  founderTitle: 'Founder & Mentor',
  contactPerson: 'Venkata Shiva Prasad',
  phone: '080 4778 2806',
  phoneHref: 'tel:+918047782806',
  // [CONFIRM] No WhatsApp number is published on either current site. This uses the
  // business line in international format; replace with the WhatsApp Business number.
  whatsapp: '918047782806',
  email: 'info@medhire.in',
  address: {
    line1: 'Ground Floor, 32, 7th Main, 4th Block',
    line2: 'Nandini Layout',
    city: 'Bengaluru',
    region: 'Karnataka',
    postalCode: '560096',
    country: 'IN',
  },
  geo: { lat: 13.0137, lng: 77.5371 }, // [CONFIRM] approximate, Nandini Layout
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Medhire%2C+32+7th+Main+4th+Block+Nandini+Layout+Bengaluru+560096',
  mapsEmbed:
    'https://www.google.com/maps?q=32,+7th+Main,+4th+Block,+Nandini+Layout,+Bengaluru+560096&output=embed',
  hours: 'Mon – Sat, 9:30 am – 6:30 pm', // [CONFIRM]
  hoursSchema: [{ days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:30', closes: '18:30' }],
  gst: '29AGKPP5326Q1ZI',
  gstRegistered: '01 Nov 2018',
  iec: 'AGKPP5326Q',
  legalStatus: 'Proprietorship',
  teamSize: '11–25 people',
  businessNature: 'Manufacturer, trader and distributor', // [CONFIRM] IndiaMART lists "Trader – Wholesaler/Distributor"
  payments: ['Visa', 'Mastercard', 'UPI', 'NEFT / RTGS', 'Cash on delivery'],
  // [CONFIRM] Social links on the current site are empty placeholders.
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
  ],
  googleBusinessUrl: '', // [CONFIRM] Google Business Profile link
  about:
    'We manufacture a high-quality range of hospital accessories, including ICU beds, mobility accessories and patient-care equipment. Our products are durable, high-performing and affordably priced, and every unit is quality-checked before dispatch.',
  quoteSla: '24 hours', // [CONFIRM]
} as const

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city} – ${site.address.postalCode}`

export function whatsappHref(message = 'Hi MedHire, I would like to know more about your products.') {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export function whatsappForProduct(productName: string) {
  return whatsappHref(`Hi MedHire, I'm interested in the ${productName}. Could you share details and a quote?`)
}

export const nav = [
  { label: 'Products', href: '/products' },
  { label: 'Who We Serve', href: '/who-we-serve' },
  { label: 'Services', href: '/services' },
  { label: 'Quality', href: '/quality' },
  { label: 'About', href: '/about' },
] as const

export const legalLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Use', href: '/terms' },
  { label: 'Shipping Policy', href: '/shipping' },
  { label: 'Return Policy', href: '/returns' },
] as const

/** Whole years since founding, worked out at build time so the figure never goes stale. */
export const yearsInBusiness = new Date().getFullYear() - site.founded

const WORDS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty']
/** "Eight" for headlines; falls back to digits past twenty. */
export const yearsInWords = WORDS[yearsInBusiness] ?? String(yearsInBusiness)

/** Figures from medhire.co.in — [CONFIRM] the last three with the client before launch (years come from `founded`). */
export const stats = [
  { value: yearsInBusiness, suffix: '+', label: 'Years in business' },
  { value: 500, suffix: '+', label: 'Products delivered' },
  { value: 200, suffix: '+', label: 'Hospital clients' },
  { value: 100, suffix: '%', label: 'Quality-checked' },
] as const

export const trustPoints = [
  { icon: 'check', label: 'Quality-checked before dispatch' },
  { icon: 'tool', label: 'Installation support' },
  { icon: 'stack', label: 'Bulk & institutional pricing' },
  { icon: 'truck', label: 'Delivery across South India' },
  { icon: 'doc', label: 'GST-registered since 2018' },
  { icon: 'heart', label: 'After-sales service' },
] as const

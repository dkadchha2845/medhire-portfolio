import { LegalPage } from '@/components/LegalPage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({ title: 'Shipping Policy', description: 'How MedHire delivers and installs hospital furniture and equipment across South India.', path: '/shipping' })

export default function Page() {
  return (
    <LegalPage title="Shipping Policy" path="/shipping" updated="December 2026">
      <h2>Where we deliver</h2>
      <p>We deliver across Bengaluru and South India. For other locations, ask us and we will arrange shipping through a trusted transport partner.</p>
      <h2>Delivery times</h2>
      <p>Stock items usually ship within a few working days of order confirmation. Bulk, customised and tender orders are scheduled with you at the time of quotation.</p>
      <h2>Delivery charges</h2>
      <p>Delivery and installation charges, if any, are shown on your quotation before you confirm the order.</p>
      <h2>Installation</h2>
      <p>Our team assembles and installs beds and larger equipment on site and shows your staff how to use them.</p>
      <h2>Damage in transit</h2>
      <p>Please inspect goods on delivery and note any visible damage on the delivery receipt. Report concerns within 48 hours with photos so we can resolve them quickly.</p>
    </LegalPage>
  )
}

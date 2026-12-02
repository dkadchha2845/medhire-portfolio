import { LegalPage } from '@/components/LegalPage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({ title: 'Terms of Use', description: 'Terms for using the MedHire website and requesting quotations.', path: '/terms' })

export default function Page() {
  return (
    <LegalPage title="Terms of Use" path="/terms" updated="December 2026">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the site.</p>
      <h2>Information on this site</h2>
      <p>Product descriptions, photos and specifications are provided for guidance. Final specifications, prices and delivery terms are those stated on your written quotation or invoice.</p>
      <h2>Quotations and orders</h2>
      <p>Submitting a form is a request for information, not an order. An order is confirmed only when we accept it in writing and receive any agreed advance payment.</p>
      <h2>Online purchases</h2>
      <p>Purchases made on our online shop are governed by the shop&rsquo;s own terms, together with our shipping and return policies.</p>
      <h2>Intellectual property</h2>
      <p>The MedHire name, logo, photos and content on this site belong to MedHire Hospital Accessories and may not be reused without permission.</p>
      <h2>Liability</h2>
      <p>We take care to keep this site accurate, but we are not liable for losses arising from reliance on general website information. Medical decisions should always be made by qualified professionals.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India, with courts in Bengaluru having jurisdiction.</p>
    </LegalPage>
  )
}

import { LegalPage } from '@/components/LegalPage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({ title: 'Return Policy', description: 'MedHire return, replacement and warranty-claim policy for hospital furniture and medical equipment.', path: '/returns' })

export default function Page() {
  return (
    <LegalPage title="Return Policy" path="/returns" updated="December 2026">
      <h2>Damaged or defective items</h2>
      <p>If a product arrives damaged or develops a manufacturing defect, contact us within 7 days of delivery with your invoice number and photos. We will repair or replace it.</p>
      <h2>Returns of unused items</h2>
      <p>Unused items in their original packaging may be returned within 7 days of delivery, subject to inspection. Return transport costs are borne by the buyer unless the item was faulty.</p>
      <h2>Items we cannot accept back</h2>
      <ul>
        <li>Customised or made-to-order products.</li>
        <li>Mattresses, supports and hygiene products once unsealed or used.</li>
        <li>Products damaged by misuse, incorrect installation by others or normal wear.</li>
      </ul>
      <h2>Refunds</h2>
      <p>Approved refunds are made to the original payment method within 7–10 working days of receiving the returned item.</p>
      <h2>Warranty claims</h2>
      <p>Warranty terms are stated on each quotation and invoice. To raise a claim, call or WhatsApp us with the product name and invoice number.</p>
    </LegalPage>
  )
}

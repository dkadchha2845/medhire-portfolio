import { LegalPage } from '@/components/LegalPage'
import { pageMeta } from '@/lib/seo'

export const metadata = pageMeta({ title: 'Privacy Policy', description: 'How MedHire collects, uses and protects the information you share with us.', path: '/privacy' })

export default function Page() {
  return (
    <LegalPage title="Privacy Policy" path="/privacy" updated="December 2026">
      <p>This policy explains what information MedHire Hospital Accessories collects through this website and how we use it.</p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you send through our quote and contact forms: name, organisation, phone, email, city, requirements and any files you attach.</li>
        <li>Basic, anonymous usage data (pages visited, device type) used to improve the website.</li>
      </ul>
      <h2>How we use it</h2>
      <ul>
        <li>To reply to your enquiry, prepare quotations, and deliver and service your order.</li>
        <li>To keep records required for GST and accounting.</li>
      </ul>
      <p>We do not sell or rent your information. We share it only with service providers who help us run the business (for example, delivery partners), and only as needed.</p>
      <h2>Storage and security</h2>
      <p>Enquiries are stored in our business systems with access limited to our team. Spam protection on our forms is provided by Cloudflare Turnstile.</p>
      <h2>Your choices</h2>
      <p>You can ask us to update or delete your details at any time by contacting us using the details below.</p>
    </LegalPage>
  )
}

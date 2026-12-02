/** Editorial content. [CONFIRM] items are listed in CONTENT-TODO.md. */

/**
 * Sections that still show sample content. Each `true` renders a visible
 * "Sample content" note on the page; set it to `false` once the real content is in.
 */
export const drafts = {
  clientList: true, // [CONFIRM] clientLogos below
  caseStudies: true, // [CONFIRM] caseStudies below
  founderQuote: true, // [CONFIRM] app/about/page.tsx founder message
  timeline: true, // [CONFIRM] timeline below
}

// Testimonials from medhire.co.in — [CONFIRM] approval to reuse names and organisations.
export const testimonials = [
  {
    quote:
      'The ICU beds we ordered have held up beautifully under daily use. Build quality is solid, the motorized functions work smoothly, and their team handled installation without any hassle.',
    name: 'Dr. Ramesh Kulkarni',
    role: 'Medical Superintendent',
    org: 'Bengaluru',
  },
  {
    quote:
      "We've sourced mobility accessories and patient-care equipment from MedHire for over two years. Pricing is fair, delivery is always on time, and their after-sales support is genuinely responsive.",
    name: 'Sunita Nair',
    role: 'Procurement Head',
    org: 'Chennai clinic network',
  },
  {
    quote:
      "What stood out was their quality control: every bed and accessory we received had been inspected and tested before dispatch. It's rare to find a manufacturer this consistent at their price point.",
    name: 'Dr. Arvind Joshi',
    role: 'Director',
    org: 'Hyderabad multispeciality hospital',
  },
] as const

export type FaqItem = { q: string; a: string; confirm?: boolean }
export type FaqGroup = { topic: string; items: FaqItem[] }

export const faqGroups: FaqGroup[] = [
  {
    topic: 'Products',
    items: [
      {
        q: 'What medical equipment does MedHire make?',
        a: 'We make and supply hospital furniture and patient-care equipment: motorized and manual ICU beds, Fowler and semi-Fowler beds, mattresses, wheelchairs and walkers, examination couches, trolleys, bedside screens and lockers, plus everyday medical equipment such as oxygen cylinders and IV stands.',
      },
      {
        q: 'Why should hospitals choose MedHire?',
        a: 'Hospital equipment has to be more than functional. It has to be reliable, durable and supported when it matters. We build to that standard, inspect every unit before dispatch, install on site and stay available for after-sales service, at prices that work for growing hospitals.',
      },
      {
        q: 'Who can buy MedHire equipment?',
        a: 'Hospitals, clinics, nursing homes, diagnostic centres, laboratories, healthcare groups, distributors and individual home-care buyers. Institutions can request a quotation; individuals can also buy selected products from our online shop.',
      },
      {
        q: 'Can you customise sizes, finishes or branding?',
        a: 'Yes, for bulk and institutional orders we can discuss bed sizes, panel colours, finishes and branding. Share your requirement and we will confirm what is possible.',
        confirm: true,
      },
    ],
  },
  {
    topic: 'Quality',
    items: [
      {
        q: 'How does MedHire ensure quality?',
        a: 'Quality checks are built into every stage: incoming material checks, in-process inspection of welds and finishes, and a final function test of every motor, crank, castor lock and side rail before the product is packed and dispatched.',
      },
      {
        q: 'Which certifications do you hold?',
        a: 'We are GST-registered (since 2018) and hold an Import Export Code. Details of product certifications are available on request.',
        confirm: true,
      },
    ],
  },
  {
    topic: 'Ordering and payment',
    items: [
      {
        q: 'Can I get a quotation for bulk or institutional orders?',
        a: 'Yes. Hospitals, healthcare groups, distributors and institutions can send their requirement or tender list through our quote form, and we usually reply with a detailed quotation within 24 hours.',
      },
      {
        q: 'Which payment methods do you accept?',
        a: 'Visa, Mastercard, UPI, NEFT/RTGS bank transfer and cash on delivery.',
      },
    ],
  },
  {
    topic: 'Delivery and installation',
    items: [
      {
        q: 'Do you deliver and install outside Bengaluru?',
        a: 'Yes. We deliver across South India, and our team installs and demonstrates beds and larger equipment on site.',
        confirm: true,
      },
      {
        q: 'How long does delivery take?',
        a: 'Stock items usually ship within a few working days of order confirmation. Bulk and customised orders are scheduled with you at the time of quotation.',
        confirm: true,
      },
    ],
  },
  {
    topic: 'Warranty and service',
    items: [
      {
        q: 'What warranty do your products carry?',
        a: 'Most furniture carries a 1-year warranty against manufacturing defects, and motors and electricals are covered as stated on the product. Exact terms are listed on each quotation.',
        confirm: true,
      },
      {
        q: 'Do you offer annual maintenance (AMC)?',
        a: 'Yes, we offer after-sales service and annual maintenance contracts for beds and equipment we supply.',
        confirm: true,
      },
    ],
  },
]

export const faqPreview = faqGroups.flatMap((g) => g.items).slice(0, 4)

export const audiences = [
  {
    id: 'hospitals',
    title: 'Hospitals & ICUs',
    line: 'Critical care beds and ward furniture, supplied and installed floor by floor.',
    body: 'From a single ICU to a new hospital wing, we supply beds, screens, lockers and trolleys as one coordinated order, deliver to your schedule and install on site.',
    includes: ['motorized-icu-bed-5-function', 'motorized-icu-bed-3-function', 'semi-fowler-hospital-bed', 'bedside-screen', 'abs-anaesthesia-trolley', 'iv-saline-stand'],
  },
  {
    id: 'clinics',
    title: 'Clinics & nursing homes',
    line: 'Affordable, durable furniture with fast delivery and setup.',
    body: 'Practical beds, examination couches and day-care furniture that fit smaller rooms and budgets, without cutting corners on build quality.',
    includes: ['semi-fowler-bed-abs-panel', 'examination-couch-with-backrest', 'hospital-dressing-trolley', 'bedside-locker-laminated', 'patient-waiting-chair-3-seater'],
  },
  {
    id: 'diagnostics',
    title: 'Diagnostic centres',
    line: 'Couches, seating and equipment for high-footfall OPDs.',
    body: 'Examination tables, blood donation couches, waiting seating and everyday equipment built for many patients a day.',
    includes: ['examination-table', 'blood-donation-couch', 'patient-waiting-chair-3-seater', 'stature-meter', 'hub-and-needle-cutter'],
  },
  {
    id: 'home-care',
    title: 'Home care',
    line: 'Hospital-grade comfort at home, explained simply.',
    body: 'Beds, mattresses, wheelchairs and walkers for recovery at home. Buy online or call us. We will help you choose and arrange delivery.',
    includes: ['three-function-manual-icu-bed', 'electric-semi-fowler-mattress', 'electric-reclining-wheelchair', 'walkers', 'commode-chair'],
  },
  {
    id: 'distributors',
    title: 'Distributors & dealers',
    line: 'Bulk supply terms and a catalogue you can sell from.',
    body: 'Partner with us for dependable stock, consistent quality and dealer pricing across our range. Ask for our catalogue and dealership terms.',
    includes: ['motorized-icu-bed-5-function', 'abs-deluxe-fowler-bed', 'foldable-manual-wheelchair', 'abs-head-and-foot-panel', 'b-type-oxygen-cylinder'],
  },
  {
    id: 'government',
    title: 'Government & tenders',
    line: 'Documented credentials and tender-ready quotations.',
    body: 'GST-registered since 2018 with an Import Export Code. We prepare itemised, specification-matched quotations for institutional and government tenders.',
    includes: ['motorized-icu-bed-5-function', 'semi-fowler-hospital-bed', 'bedside-screen', 'waste-carrying-trolley', 'medical-oxygen-cylinder'],
  },
] as const

export const services = [
  {
    id: 'bulk',
    title: 'Bulk & institutional supply',
    body: 'Equip a ward, a floor or a whole hospital in one order, with consolidated quotations, scheduled deliveries and a single point of contact.',
  },
  {
    id: 'installation',
    title: 'Installation & setup',
    body: 'Our team delivers, assembles and installs beds and larger equipment on site, then shows your staff how to use them.',
  },
  {
    id: 'amc',
    title: 'After-sales & AMC',
    body: 'Responsive after-sales service and annual maintenance contracts that keep motors, castors and mechanisms working like new.',
    confirm: true,
  },
  {
    id: 'custom',
    title: 'Customisation',
    body: 'Bed sizes, panel colours, finishes and branding tailored for institutional orders.',
    confirm: true,
  },
  {
    id: 'dealers',
    title: 'Dealer & distributor programme',
    body: 'Dealer pricing, dependable stock and catalogue support for partners across South India.',
  },
  {
    id: 'rental',
    title: 'Equipment rental',
    body: 'Short-term rental of hospital beds for home care and temporary capacity.',
    confirm: true,
  },
] as const

export const process = [
  { n: '01', title: 'Requirement', body: 'Tell us what your ward or facility needs.' },
  { n: '02', title: 'Quotation', body: 'A detailed quote, usually within 24 hours.', confirm: true },
  { n: '03', title: 'Manufacture & QC', body: 'Built and inspected before dispatch.' },
  { n: '04', title: 'Delivery & installation', body: 'Delivered and set up by our team.' },
] as const

// [CONFIRM] Milestones are drafted from known facts; the client should supply real dates.
export const timeline = [
  { year: '2018', title: 'Founded in Bengaluru', body: 'MedHire Hospital Accessories begins, led by Mr. Venkata Shiva Prasad, and registers for GST in November.' },
  { year: '2019', title: 'ICU beds join the range', body: 'Motorized and manual ICU beds become the core of the catalogue.', confirm: true },
  { year: '2021', title: 'Supporting the pandemic response', body: 'Beds, oxygen cylinders and patient-care equipment supplied to hospitals and homes.', confirm: true },
  { year: '2024', title: 'Wider furniture range', body: 'Trolleys, examination furniture and ward furniture expand the range.', confirm: true },
  { year: '2026', title: 'One brand, one home online', body: 'A single brand site and online shop for hospitals and home-care buyers.' },
] as const

// Product videos from medhire4u.com. [CONFIRM] titles mapped by order on the source page.
export const videos = [
  { id: 'jod6VeL5MFg', title: 'Motorized ICU Bed 5 Function Premium' },
  { id: 'pBGHL1rgkng', title: 'ABS Deluxe Fowler Bed' },
  { id: 'jhKtpaOjXo0', title: 'Semi Fowler Hospital Bed' },
  { id: 'lvXn_idhNBM', title: 'Semi Fowler Bed with ABS Panel' },
  { id: 'GAK-APvP2jU', title: 'B Type Oxygen Cylinder' },
  { id: 'wU7kp86AB_M', title: 'IV Saline Stand' },
] as const

export const whyUs = [
  { title: 'In-house manufacturing', body: 'Beds and furniture built under our own supervision.', confirm: true },
  { title: 'Checked before dispatch', body: 'Every unit is function-tested before it is packed.' },
  { title: 'Installation support', body: 'Delivered, assembled and demonstrated on site.' },
  { title: 'After-sales service', body: 'A responsive team when something needs attention.' },
  { title: 'Competitive pricing', body: 'Honest prices for institutions of every size.' },
  { title: 'On-time delivery', body: 'Scheduled deliveries across South India.' },
] as const

// [CONFIRM] Certifications held. Placeholders are shown until certificates are supplied.
export const certifications = [
  { title: 'GST registered', detail: '29AGKPP5326Q1ZI · since 01 Nov 2018', verified: true },
  { title: 'Import Export Code', detail: 'IEC AGKPP5326Q', verified: true },
  { title: 'ISO 13485', detail: 'Medical devices QMS [CONFIRM]', verified: false },
  { title: 'CE marking', detail: 'Selected products [CONFIRM]', verified: false },
] as const

// [CONFIRM] Client list and logo permissions. Placeholders until supplied.
export const clientLogos = [
  'Multispeciality hospital, Bengaluru',
  'Clinic network, Chennai',
  'Multispeciality hospital, Hyderabad',
  'Nursing home, Mysuru',
  'Diagnostic centre, Bengaluru',
  'Medical college, Karnataka',
  'Home-care provider, Bengaluru',
  'Distributor, Kerala',
] as const

// [CONFIRM] Illustrative case studies. Replace with real projects and figures.
export const caseStudies = [
  { stat: '40', unit: 'ICU beds', title: 'New critical care wing', place: 'Multispeciality hospital, Bengaluru', body: 'Five-function motorized beds delivered in two phases and installed over a weekend so the wing opened on time.' },
  { stat: '120', unit: 'ward beds', title: 'Clinic network refit', place: 'Clinic network, Chennai', body: 'Semi-Fowler beds, lockers and screens supplied across six clinics with one consolidated quotation.' },
  { stat: '24', unit: 'hours', title: 'Pandemic surge support', place: 'Hospital, Hyderabad', body: 'Beds and oxygen cylinders dispatched within a day of the order during peak demand.' },
] as const

export type GalleryItem = { src?: string; alt: string; tag: 'Installations' | 'Factory' | 'Products' | 'Events'; w: number; h: number; confirm?: boolean }

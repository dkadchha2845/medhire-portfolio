/**
 * Product catalogue.
 *
 * Shaped so it can later be replaced by an ERPNext fetch (Item + Item Group doctypes):
 *   Category  ⇄ Item Group   (slug = item_group_name slugified)
 *   Product   ⇄ Item         (slug = item_code slugified, specs = Item Attribute/Website Specifications)
 * Swap `getProducts()` / `getCategories()` for API calls; pages only use the helpers below.
 *
 * Sources: specs from medhire4u.com (IndiaMART) listings, model numbers from the client's
 * own catalogue images. Products with `specsConfirm: true` have specs that still need the
 * client's sign-off ([CONFIRM]). Prices are intentionally absent — they live on the shop.
 */
import imageManifest from './product-images.json'

/**
 * A spec awaiting the client's sign-off is written `{ label, value, pending: true }, // [CONFIRM]`:
 * `value` is the figure from the supplier listing ('' when unknown → shown as "On request"),
 * and pending specs are left out of schema.org data. Unconfirmed features and model numbers stay
 * out of the data, noted in a `// [CONFIRM]` comment, so nothing unverified ships to the browser.
 */
export type Spec = { label: string; value: string; pending?: boolean }
export type ProductImage = { src: string; w: number; h: number }

export type Category = {
  slug: string
  index: number
  name: string
  shortName: string
  tagline: string
  intro: string
  cover: string // product slug whose first image is used as the cover
}

export type Product = {
  slug: string
  category: string
  name: string
  model?: string
  brand?: string
  short: string
  description: string
  keySpecs: string[] // 2–3 short specs for cards
  specs: Spec[]
  features: string[]
  variants?: { name: string; note?: string }[]
  video?: string // YouTube id
  brochure?: string // /brochures/<file>.pdf when the client supplies one
  featured?: boolean
  popular?: boolean
  specsConfirm?: boolean
  images: ProductImage[]
}

const img = (slug: string): ProductImage[] => (imageManifest as Record<string, ProductImage[]>)[slug] ?? []

export const categories: Category[] = [
  {
    slug: 'icu-beds',
    index: 1,
    name: 'ICU Beds',
    shortName: 'ICU Beds',
    tagline: 'Motorized and manual beds for intensive care.',
    intro:
      'MedHire supplies ICU beds in Bengaluru for intensive care units, high-dependency wards and step-down rooms. Choose motorized beds with three, five or seven functions, or dependable manual models with crank-driven sections. Every bed is checked for smooth movement, secure castor locks and clean welds before it leaves us, and our team can install it on site.',
    cover: 'motorized-icu-bed-5-function',
  },
  {
    slug: 'hospital-beds',
    index: 2,
    name: 'Fowler & Semi-Fowler Beds',
    shortName: 'Hospital Beds',
    tagline: 'Ward beds for every level of care.',
    intro:
      'From full Fowler beds with ABS panels to simple semi-Fowler and plain ward beds, these hospital beds cover general wards, private rooms, nursing homes and home care across Bengaluru and South India. Mild steel and stainless steel frames, powder-coated finishes and easy-clean panels keep them practical for daily use.',
    cover: 'semi-fowler-bed-abs-panel',
  },
  {
    slug: 'mattresses',
    index: 3,
    name: 'Mattresses',
    shortName: 'Mattresses',
    tagline: 'Foam and electric mattresses sized for hospital beds.',
    intro:
      'Hospital mattresses that fit standard ICU, Fowler and ward beds. Multi-fold foam mattresses with wipe-clean covers suit wards and home care, and the electric semi-Fowler mattress adds a motorized backrest to an ordinary bed.',
    cover: 'multi-fold-foam-mattress',
  },
  {
    slug: 'wheelchairs-mobility',
    index: 4,
    name: 'Wheelchairs & Mobility',
    shortName: 'Wheelchairs & Mobility',
    tagline: 'Wheelchairs, walkers and commode chairs.',
    intro:
      'Wheelchairs and mobility aids for hospitals, rehabilitation centres and home care in Bengaluru: electric reclining wheelchairs, foldable manual chairs, commode wheelchairs and walkers in several heights. We help you pick the right seat width, wheel size and recline for the patient.',
    cover: 'electric-reclining-wheelchair',
  },
  {
    slug: 'ward-ot-furniture',
    index: 5,
    name: 'Ward & OT Furniture',
    shortName: 'Ward & OT Furniture',
    tagline: 'Screens, lockers, seating and panels.',
    intro:
      'The hospital furniture that completes a ward or operating theatre: bedside screens, bedside lockers, waiting-area seating and replacement ABS head and foot panels. Built in steel, laminate and ABS for easy cleaning and long service.',
    cover: 'bedside-screen',
  },
  {
    slug: 'examination-furniture',
    index: 6,
    name: 'Examination Furniture',
    shortName: 'Examination Furniture',
    tagline: 'Couches and tables for OPD, labour and donation rooms.',
    intro:
      'Examination tables and couches for OPDs, clinics and diagnostic centres, plus obstetric and blood donation couches for specialist rooms. Firm cushioned tops, stable mild steel or stainless steel frames, and storage options where you need them.',
    cover: 'examination-couch-with-backrest',
  },
  {
    slug: 'trolleys',
    index: 7,
    name: 'Trolleys',
    shortName: 'Trolleys',
    tagline: 'Dressing, anaesthesia, Mayo and waste trolleys.',
    intro:
      "Hospital trolleys for dressing rooms, operating theatres and housekeeping. Stainless steel dressing, Mayo's and waste-carrying trolleys and an ABS anaesthesia trolley with drawers, all on smooth castors made for busy corridors.",
    cover: 'abs-anaesthesia-trolley',
  },
  {
    slug: 'medical-equipment',
    index: 8,
    name: 'Medical Equipment',
    shortName: 'Medical Equipment',
    tagline: 'Oxygen, IV stands and everyday clinical equipment.',
    intro:
      'Everyday medical equipment for hospitals and clinics in Bengaluru: oxygen cylinders, IV saline stands, stature meters, suction sets, needle cutters and infrared therapy lamps. Sourced and checked by the same team that supplies your beds and furniture.',
    cover: 'iv-saline-stand',
  },
  {
    slug: 'orthopaedic-supports',
    index: 9,
    name: 'Orthopaedic Supports',
    shortName: 'Orthopaedic Supports',
    tagline: 'Supports and braces for recovery.',
    intro:
      'Orthopaedic supports for post-operative recovery and everyday joint care, available with your hospital or pharmacy order.',
    cover: 'knee-support-open-patella',
  },
]

const ICU_DIMENSIONS = '2150 × 965 mm, height 485–710 mm'

export const products: Product[] = [
  // ───────────── ICU beds ─────────────
  {
    slug: 'motorized-icu-bed-5-function',
    category: 'icu-beds',
    name: 'Motorized ICU Bed 5 Function',
    model: 'MEDHIRE 102 (Premium) · MEDHIRE 101 (Excel)',
    short: 'Five motorized positions at the press of a button.',
    description:
      'Our flagship ICU bed. Four motors move the backrest, knee rest, height and Trendelenburg tilt, so nurses can reposition a patient smoothly without lifting. An aluminium frame, engineering-plastic head and foot panels, collapsible side rails and 125 mm locking castors make it suited to ICUs, HDUs and private rooms.',
    keySpecs: ['5 motorized functions', 'Height 485–710 mm', '125 mm locking castors'],
    specs: [
      { label: 'Functions', value: 'Backrest, knee rest, height, Trendelenburg, reverse Trendelenburg' },
      { label: 'Operation', value: 'Electric (motorized)' },
      { label: 'Dimensions (L × W)', value: '2150 × 965 mm' },
      { label: 'Height range', value: '485 mm to 710 mm' },
      { label: 'Frame', value: 'Aluminium' },
      { label: 'Head and foot panels', value: 'High-quality engineering plastic' },
      { label: 'Castors', value: '125 mm with locking system' },
      { label: 'Use', value: 'ICU wards' },
      { label: 'Load capacity', value: '', pending: true }, // [CONFIRM]
      { label: 'Warranty', value: '', pending: true }, // [CONFIRM]
    ],
    features: [
      'Five positions controlled from a handset',
      'Collapsible side rails on both sides',
      'Wipe-clean ABS head and foot panels',
      'Central locking castors for a stable bed',
      'Quality-checked and tested before dispatch',
    ],
    variants: [
      { name: 'Premium', note: 'MEDHIRE 102' },
      { name: 'Deluxe' },
      { name: 'Excel', note: 'MEDHIRE 101' },
      { name: 'Excel Plus' },
    ],
    video: 'jod6VeL5MFg',
    featured: true,
    popular: true,
    images: img('motorized-icu-bed-5-function'),
  },
  {
    slug: 'motorized-icu-bed-7-function-elite',
    category: 'icu-beds',
    name: 'Motorized ICU Bed 7 Function (Elite)',
    model: 'MEDHIRE 103',
    short: 'Seven motorized positions for advanced critical care.',
    description:
      'Our most capable ICU bed adds extra motorized positions to the five-function platform, with an integrated control panel built into the side rail. Designed for critical care units that reposition patients often through the day.',
    keySpecs: ['7 motorized functions', 'Side-rail control panel', 'Locking castors'],
    specs: [
      { label: 'Functions', value: '7 motorized functions', pending: true }, // [CONFIRM list]
      { label: 'Operation', value: 'Electric (motorized)' },
      { label: 'Dimensions', value: ICU_DIMENSIONS, pending: true }, // [CONFIRM]
      { label: 'Frame', value: 'Aluminium', pending: true }, // [CONFIRM]
      { label: 'Warranty', value: '', pending: true }, // [CONFIRM]
    ],
    features: ['Seven motorized positions', 'Control panel on the side rail', 'ABS head and foot panels', 'Split side rails'],
    specsConfirm: true,
    images: img('motorized-icu-bed-7-function-elite'),
  },
  {
    slug: 'motorized-icu-bed-3-function',
    category: 'icu-beds',
    name: 'Motorized ICU Bed 3 Function (Premium)',
    model: 'MEDHIRE 121',
    short: 'Motorized backrest, knee rest and height.',
    description:
      'A three-function motorized bed covering the positions used most often: backrest, knee rest and height. A good fit for HDUs, step-down units and private rooms.',
    keySpecs: ['3 motorized functions', 'Height adjustable', 'Aluminium frame'],
    specs: [
      { label: 'Functions', value: 'Backrest, knee rest, height' },
      { label: 'Dimensions (L × W)', value: '2150 × 965 mm' },
      { label: 'Height range', value: '485 mm to 710 mm' },
      { label: 'Frame', value: 'Aluminium' },
      { label: 'Head and foot panels', value: 'High engineering plastic' },
      { label: 'Castors', value: '125 mm with locking' },
      { label: 'Use', value: 'ICU' },
    ],
    features: ['Three motorized positions', 'Side rails', 'Locking castors', 'Engineering-plastic panels'],
    images: img('motorized-icu-bed-3-function'),
  },
  {
    slug: 'motorized-icu-bed-2-function',
    category: 'icu-beds',
    name: 'Motorized ICU Bed 2 Function (Premium)',
    short: 'Motorized backrest and knee rest.',
    description:
      'An entry motorized ICU bed with powered backrest and knee rest. A practical choice for wards that want motorized comfort at a lower cost.',
    keySpecs: ['2 motorized functions', 'Locking castors', 'ABS panels'],
    specs: [
      { label: 'Functions', value: 'Backrest, knee rest' },
      { label: 'Dimensions', value: '', pending: true }, // [CONFIRM]
      { label: 'Frame', value: '', pending: true }, // [CONFIRM]
      { label: 'Warranty', value: '', pending: true }, // [CONFIRM]
    ],
    features: ['Motorized backrest and knee rest', 'Side rails', 'Locking castors'],
    specsConfirm: true,
    images: img('motorized-icu-bed-2-function'),
  },
  {
    slug: 'manual-icu-bed-5-function',
    category: 'icu-beds',
    name: 'Manual ICU Bed 5 Function (Deluxe)',
    // model: 'MEDHIRE 103', // [CONFIRM] "MEDHIRE 103" is also listed for the 7-function Elite
    short: 'Five positions with smooth crank handles.',
    description:
      'All five ICU positions with no power needed. Crank handles at the foot end adjust backrest, knee rest, height and tilt, which makes it reliable where power is uncertain.',
    keySpecs: ['5 manual functions', 'Crank operated', 'Locking castors'],
    specs: [
      { label: 'Functions', value: 'Backrest, knee rest, height, Trendelenburg, reverse Trendelenburg' },
      { label: 'Operation', value: 'Manual (crank)' },
      { label: 'Dimensions', value: ICU_DIMENSIONS, pending: true }, // [CONFIRM]
      { label: 'Warranty', value: '', pending: true }, // [CONFIRM]
    ],
    features: ['Five crank-driven positions', 'Aluminium side rails', 'ABS head and foot panels'],
    specsConfirm: true,
    images: img('manual-icu-bed-5-function'),
  },
  {
    slug: 'three-function-manual-icu-bed',
    category: 'icu-beds',
    name: 'Three Function Manual ICU Bed',
    model: 'Deluxe / Premium',
    short: 'Backrest, knee rest and height by hand crank.',
    description:
      'A sturdy manual ICU bed with three crank-driven functions. Simple to operate, easy to maintain, and suitable for ICUs, wards and home use.',
    keySpecs: ['3 manual functions', 'Height 485–710 mm', 'Aluminium frame'],
    specs: [
      { label: 'Functions', value: 'Backrest, knee rest, height' },
      { label: 'Operation', value: 'Manual (crank)' },
      { label: 'Dimensions (L × W)', value: '2150 × 965 mm' },
      { label: 'Height range', value: '485 mm to 710 mm' },
      { label: 'Frame', value: 'Aluminium' },
      { label: 'Head and foot panels', value: 'High-quality engineering plastic' },
      { label: 'Castors', value: '125 mm with locking' },
      { label: 'Foldable', value: 'No' },
      { label: 'Use', value: 'ICU wards, home use' },
    ],
    features: ['Three crank handles', 'Collapsible side rails', 'Locking castors'],
    variants: [{ name: 'Deluxe' }, { name: 'Premium' }],
    featured: true,
    images: img('three-function-manual-icu-bed'),
  },

  // ───────────── Fowler & semi-Fowler beds ─────────────
  {
    slug: 'abs-deluxe-fowler-bed',
    category: 'hospital-beds',
    name: 'ABS Deluxe Fowler Bed',
    short: 'Manual Fowler bed with ABS panels and castors.',
    description:
      'A manual Fowler bed with head-side elevation, ABS head and foot panels, side rails and castors. A versatile ward bed that is easy to clean and move.',
    keySpecs: ['Manual Fowler', '3 × 6 ft', 'Castors'],
    specs: [
      { label: 'Operation', value: 'Manual' },
      { label: 'Bed type', value: 'Fowler' },
      { label: 'Size', value: '3 × 6 ft' },
      { label: 'Frame', value: 'Mild steel' },
      { label: 'Elevation', value: 'Head side' },
      { label: 'Wheels', value: 'Yes' },
      { label: 'Colour', value: 'Ivory and cream' },
    ],
    features: ['ABS head and foot panels', 'Head-side elevation', 'Castors for easy movement'],
    video: 'pBGHL1rgkng',
    featured: true,
    images: img('abs-deluxe-fowler-bed'),
  },
  {
    slug: 'full-fowler-bed-2-function-abs-panels',
    category: 'hospital-beds',
    name: 'Full Fowler Bed 2 Function with ABS Panels',
    short: 'Backrest and knee rest with ABS panels.',
    description:
      'A two-function manual Fowler bed that raises both the backrest and the knee section, with ABS head and foot panels and side rails.',
    keySpecs: ['2 manual functions', 'ABS panels', 'Powder coated'],
    specs: [
      { label: 'Functions', value: 'Backrest, knee rest' },
      { label: 'Operation', value: 'Manual' },
      { label: 'Dimensions', value: '2090 × 910 × 600 mm', pending: true }, // [CONFIRM]
      { label: 'Frame', value: 'Mild steel, powder coated' },
      { label: 'Elevation', value: 'Head and leg' },
    ],
    features: ['Two crank-driven functions', 'ABS head and foot panels', 'Side rails'],
    specsConfirm: true,
    images: img('full-fowler-bed-2-function-abs-panels'),
  },
  {
    slug: 'motorized-semi-fowler-backrest-bed-1-function',
    category: 'hospital-beds',
    name: 'Motorized Semi Fowler Backrest Bed 1 Function (Premium)',
    short: 'A motorized backrest on a ward bed.',
    description:
      'A semi-Fowler bed with a motorized backrest, ABS panels and side rails. Gives patients and caregivers easy upright positioning with no cranking.',
    keySpecs: ['1 motorized function', 'ABS panels', 'Side rails'],
    specs: [
      { label: 'Functions', value: 'Backrest (motorized)' },
      { label: 'Dimensions', value: '2100 × 900 × 500 mm', pending: true }, // [CONFIRM]
      { label: 'Frame', value: 'Aluminium', pending: true }, // [CONFIRM]
      { label: 'Castors', value: '125 mm' },
    ],
    features: ['Motorized backrest', 'Engineering-plastic panels', 'Side rails'],
    specsConfirm: true,
    images: img('motorized-semi-fowler-backrest-bed-1-function'),
  },
  {
    slug: 'semi-fowler-hospital-bed',
    category: 'hospital-beds',
    name: 'Semi Fowler Hospital Bed',
    short: 'Stainless steel semi-Fowler bed for wards.',
    description:
      'A stainless steel semi-Fowler bed with a manually adjustable backrest. Corrosion-resistant and simple to keep clean, it is a staple for general wards.',
    keySpecs: ['Stainless steel', '2060 × 925 × 590 mm', 'Head elevation'],
    specs: [
      { label: 'Operation', value: 'Manual' },
      { label: 'Bed type', value: 'Semi Fowler' },
      { label: 'Size', value: '2060 × 925 × 590 mm' },
      { label: 'Frame', value: 'Stainless steel' },
      { label: 'Elevation', value: 'Head side' },
      { label: 'Wheels', value: 'No' },
    ],
    features: ['Stainless steel frame', 'Adjustable backrest', 'Easy-clean perforated top'],
    video: 'jhKtpaOjXo0',
    featured: true,
    popular: true,
    images: img('semi-fowler-hospital-bed'),
  },
  {
    slug: 'semi-fowler-bed-abs-panel',
    category: 'hospital-beds',
    name: 'Semi Fowler Bed with ABS Panel',
    model: '101 MSSFC',
    short: '18-gauge MS semi-Fowler bed with ABS panels.',
    description:
      'An 18-gauge mild steel semi-Fowler bed with ABS head and foot panels, rated to 150 kg. A dependable, good-value ward bed.',
    keySpecs: ['MS 18 gauge', 'Load 150 kg', 'ABS panels'],
    specs: [
      { label: 'Operation', value: 'Manual' },
      { label: 'Bed type', value: 'Semi Fowler' },
      { label: 'Size', value: '3 × 6 ft' },
      { label: 'Frame', value: 'Mild steel, 18 gauge' },
      { label: 'Panels', value: 'ABS' },
      { label: 'Load capacity', value: '150 kg' },
      { label: 'Colour', value: 'Ivory' },
    ],
    features: ['ABS head and foot panels', 'Head-side elevation', '150 kg load rating'],
    video: 'lvXn_idhNBM',
    images: img('semi-fowler-bed-abs-panel'),
  },
  {
    slug: 'plain-bed-classic',
    category: 'hospital-beds',
    name: 'Plain Bed Classic',
    model: 'MEDHIRE 151',
    short: 'A simple, strong mild steel ward bed.',
    description: 'A plain mild steel hospital bed with a polished finish. Strong, simple and easy to maintain for general wards and hostels.',
    keySpecs: ['1900 × 900 × 560 mm', 'Mild steel', 'Polished finish'],
    specs: [
      { label: 'Bed type', value: 'Plain' },
      { label: 'Size', value: 'L 1900 × W 900 × H 560 mm' },
      { label: 'Frame', value: 'Mild steel' },
      { label: 'Finish', value: 'Polished, white' },
      { label: 'Elevation', value: 'No' },
    ],
    features: ['Mild steel frame', 'Polished white finish', 'Low maintenance'],
    images: img('plain-bed-classic'),
  },
  {
    slug: 'attendant-bed',
    category: 'hospital-beds',
    name: 'Attendant Bed',
    short: 'A compact bed for caregivers in patient rooms.',
    description: 'A compact attendant bed for patient rooms, with an epoxy powder-coated mild steel frame.',
    keySpecs: ['Mild steel', 'Load 110 kg', 'Epoxy coated'],
    specs: [
      { label: 'Bed type', value: 'Plain' },
      { label: 'Frame', value: 'Mild steel' },
      { label: 'Finish', value: 'Pre-treated, epoxy powder coated' },
      { label: 'Load capacity', value: '110 kg' },
      { label: 'Minimum order', value: '10 pieces' },
    ],
    features: ['Space-saving design', 'Epoxy powder coat', 'Made in India'],
    images: img('attendant-bed'),
  },
  {
    slug: 'attendant-bed-cum-chair',
    category: 'hospital-beds',
    name: 'Attendant Bed cum Chair',
    model: 'MEDHIRE 154',
    short: 'A chair by day, a bed at night.',
    description: 'A convertible attendant chair that folds out into a cushioned bed, so caregivers can rest beside the patient.',
    keySpecs: ['Converts to bed', 'Cushioned', 'Compact'],
    specs: [
      { label: 'Type', value: 'Attendant bed cum chair' },
      { label: 'Dimensions', value: '', pending: true }, // [CONFIRM]
    ],
    features: ['Converts from chair to bed', 'Cushioned seat and back', 'Armrests'],
    specsConfirm: true,
    images: img('attendant-bed-cum-chair'),
  },

  // ───────────── Mattresses ─────────────
  {
    slug: 'multi-fold-foam-mattress',
    category: 'mattresses',
    name: 'Multi Fold Foam Mattress',
    model: 'MEDHIRE 812',
    short: 'A sectioned foam mattress that follows the bed.',
    description: 'A multi-fold foam mattress with a wipe-clean cover. Its sections follow the backrest and knee rest of Fowler and ICU beds.',
    keySpecs: ['Multi-fold', 'Wipe-clean cover', 'Fits Fowler beds'],
    specs: [
      { label: 'Product code', value: 'MEDHIRE 812' },
      { label: 'Colour', value: 'Blue' },
      { label: 'Use', value: 'Hospital' },
      { label: 'Size', value: '', pending: true }, // [CONFIRM]
    ],
    features: ['Sections bend with the bed', 'Wipe-clean cover', 'Fits standard hospital beds'],
    images: img('multi-fold-foam-mattress'),
  },
  {
    slug: 'electric-semi-fowler-mattress',
    category: 'mattresses',
    name: 'Electric Semi-Fowler Mattress 1 Function',
    model: 'MEDHIRE 145',
    short: 'Adds a motorized backrest to any bed.',
    description: 'A folding mattress with an electric backrest lift. It turns an ordinary bed into a semi-Fowler bed, which is ideal for home care.',
    keySpecs: ['Electric backrest', 'Folding', 'Home care'],
    specs: [
      { label: 'Function', value: 'Electric backrest (1 function)' },
      { label: 'Dimensions', value: '', pending: true }, // [CONFIRM]
    ],
    features: ['Motorized backrest lift', 'Works on an ordinary bed', 'Folds for storage'],
    specsConfirm: true,
    images: img('electric-semi-fowler-mattress'),
  },

  // ───────────── Wheelchairs & mobility ─────────────
  {
    slug: 'electric-reclining-wheelchair',
    category: 'wheelchairs-mobility',
    name: 'Electric Reclining Wheelchair',
    model: 'Med E Move MEW CR01',
    brand: 'Med E Move',
    short: 'Powered mobility with a reclining backrest.',
    description:
      'An electric wheelchair with a reclining backrest and elevating leg rests. Joystick control and a 12V 20Ah battery make independent movement easy indoors and out.',
    keySpecs: ['12V 20Ah battery', 'Reclining back', 'Net 55 kg'],
    specs: [
      { label: 'Type', value: 'Electric wheelchair' },
      { label: 'Frame', value: 'Stainless steel, silver' },
      { label: 'Battery', value: '12V 20Ah' },
      { label: 'Net weight', value: '55 kg' },
      { label: 'Height', value: '68.5 cm' },
      { label: 'Model', value: 'Med E Move / MEW CR01' },
    ],
    features: ['Joystick control', 'Reclining backrest', 'Elevating leg rests', 'Headrest'],
    featured: true,
    popular: true,
    images: img('electric-reclining-wheelchair'),
  },
  {
    slug: 'electric-power-wheelchair',
    category: 'wheelchairs-mobility',
    name: 'Electric Power Wheelchair',
    short: 'A compact, foldable power wheelchair.',
    description: 'A compact folding power wheelchair with joystick control, made for daily independence.',
    keySpecs: ['Joystick control', 'Foldable', 'Rechargeable'],
    specs: [{ label: 'Specifications', value: '', pending: true }], // [CONFIRM] full specification sheet
    features: ['Joystick control', 'Folds for transport', 'Padded seat'],
    specsConfirm: true,
    images: img('electric-power-wheelchair'),
  },
  {
    slug: 'foldable-manual-wheelchair',
    category: 'wheelchairs-mobility',
    name: 'Foldable Manual Wheelchair',
    model: 'Med e Move EOO30',
    brand: 'Med E Move',
    short: 'A light, foldable everyday wheelchair.',
    description: 'A powder-coated foldable wheelchair with 24-inch rear wheels and flip-up footrests. Rated to 110 kg and easy to fold into a car boot.',
    keySpecs: ['Weight 17 kg', 'Capacity 110 kg', 'Seat 18 in'],
    specs: [
      { label: 'Armrest', value: 'Fixed' },
      { label: 'Footrest', value: 'Flip up' },
      { label: 'Weight capacity', value: '110 kg' },
      { label: 'Frame', value: 'Powder coated' },
      { label: 'Front wheel', value: '8 in' },
      { label: 'Rear wheel', value: '24 in' },
      { label: 'Wheelchair weight', value: '17 kg' },
      { label: 'Seat width', value: '18 in' },
    ],
    features: ['Folds flat', 'Flip-up footrests'], // [CONFIRM] then add: 'Puncture-resistant tyres'
    images: img('foldable-manual-wheelchair'),
  },
  {
    slug: 'travel-aluminium-wheelchair',
    category: 'wheelchairs-mobility',
    name: 'Travelling Aluminium Wheelchair',
    short: 'A lightweight wheelchair for travel.',
    description: 'A lightweight aluminium wheelchair with quick-fold frame and attendant brakes, made for trips and transfers.',
    keySpecs: ['Aluminium frame', 'Quick fold', 'Lightweight'],
    specs: [{ label: 'Specifications', value: '', pending: true }], // [CONFIRM] full specification sheet
    features: ['Aluminium frame', 'Folds compactly', 'Attendant brakes'],
    specsConfirm: true,
    images: img('travel-aluminium-wheelchair'),
  },
  {
    slug: 'stair-climbing-wheelchair',
    category: 'wheelchairs-mobility',
    name: 'Stair Climbing Power Wheelchair',
    short: 'Tracked power chair for safe stair transfers.',
    description: 'A tracked, powered chair that lets one attendant move a seated patient up and down stairs safely.',
    keySpecs: ['Tracked drive', 'Attendant operated', 'Foldable'],
    specs: [{ label: 'Specifications', value: '', pending: true }], // [CONFIRM] full specification sheet
    features: ['Rubber tracks', 'Attendant controls', 'Safety harness'],
    specsConfirm: true,
    images: img('stair-climbing-wheelchair'),
  },
  {
    slug: 'non-folding-wheelchair-with-commode',
    category: 'wheelchairs-mobility',
    name: 'Non-Folding Wheelchair with Commode',
    model: 'MEDHIRE 704',
    short: 'A sturdy wheelchair with a built-in commode.',
    description:
      'A non-folding mild steel wheelchair with a built-in commode. It offers secure seating and easy access to hygiene for patients with limited mobility.',
    keySpecs: ['Built-in commode', 'Mild steel', 'Non-folding'],
    specs: [
      { label: 'Frame', value: 'Mild steel' },
      { label: 'Model', value: 'MEDHIRE 704' },
      { label: 'Minimum order', value: '10 pieces' },
    ],
    features: ['Built-in commode', 'Stable non-folding frame', 'Durable for daily use'],
    images: img('non-folding-wheelchair-with-commode'),
  },
  {
    slug: 'recliner-wheelchair-with-commode',
    category: 'wheelchairs-mobility',
    name: 'Recliner Wheelchair with or without Commode',
    short: 'A reclining wheelchair, with optional commode.',
    description:
      'A reclining wheelchair with attendant brakes, drop-back handles, hand brakes, fixed armrests and detachable footrests. Available with or without a commode.',
    keySpecs: ['Reclining', 'Up to 250 lb', 'Seat 17–19 in'],
    specs: [
      { label: 'Type', value: 'Reclining' },
      { label: 'Weight capacity', value: 'Up to 250 lb' },
      { label: 'Seat width', value: '17 to 19 in' },
    ],
    features: ['Attendant brakes', 'Drop-back handle', 'Detachable footrests', 'Rear and front mag wheels', 'Compact fold'],
    variants: [{ name: 'With commode' }, { name: 'Without commode' }],
    images: img('recliner-wheelchair-with-commode'),
  },
  {
    slug: 'commode-chair',
    category: 'wheelchairs-mobility',
    name: 'Commode Chair',
    short: 'A height-adjustable folding commode chair.',
    description: 'A folding commode chair with a removable pail and padded armrests, for wards and home care.',
    keySpecs: ['Folding', 'Removable pail', 'Padded arms'],
    specs: [{ label: 'Specifications', value: '', pending: true }], // [CONFIRM] full specification sheet
    features: ['Removable pail', 'Folding frame', 'Non-slip feet'],
    specsConfirm: true,
    images: img('commode-chair'),
  },
  {
    slug: 'walkers',
    category: 'wheelchairs-mobility',
    name: 'Walkers',
    model: 'MS 10 · MS 50 · MS 90 · MS 120',
    short: 'Folding walkers in four models.',
    description: 'Folding walking frames for post-operative recovery and everyday support, with and without wheels and with a seated rollator option.',
    keySpecs: ['4 models', 'Height adjustable', 'Foldable'],
    specs: [
      { label: 'Material', value: 'Aluminium / steel by model' },
      { label: 'Foldable', value: 'Yes' },
      { label: 'Age group', value: 'Adult' },
    ],
    features: ['Height adjustable legs', 'Folds for storage', 'Non-slip rubber tips'],
    variants: [{ name: 'MS 10' }, { name: 'MS 50' }, { name: 'MS 90' }, { name: 'MS 120' }, { name: 'Folding aluminium walker' }],
    images: img('walkers'),
  },

  // ───────────── Ward & OT furniture ─────────────
  {
    slug: 'bedside-screen',
    category: 'ward-ot-furniture',
    name: 'Bedside Screen (SS / MS)',
    model: 'MEDHIRE 705',
    short: 'A three-panel folding privacy screen.',
    description: 'A three-panel folding bedside screen on castors, in stainless or mild steel with washable curtains.',
    keySpecs: ['H 1675 × W 2440 mm', '3 panels', 'Folding'],
    specs: [
      { label: 'Size', value: 'H 1675 × W 2440 mm' },
      { label: 'Material', value: 'Stainless steel / mild steel' },
      { label: 'Set contains', value: 'Screen and rods' },
      { label: 'Folding', value: 'Yes' },
      { label: 'Panels', value: '3' },
    ],
    features: ['Three folding panels', 'Washable curtains', 'Castors on each leg'],
    popular: true,
    images: img('bedside-screen'),
  },
  {
    slug: 'bedside-locker-laminated',
    category: 'ward-ot-furniture',
    name: 'Bedside Locker (Laminated)',
    model: 'MEDHIRE 701',
    short: 'A laminated locker with drawer and cabinet.',
    description: 'A laminated bedside locker with a drawer and a lower cabinet, on castors.',
    keySpecs: ['L 380 × W 380 × H 820 mm', 'Drawer + cabinet', 'Castors'],
    specs: [
      { label: 'Size', value: 'L 380 × W 380 × H 820 mm' },
      { label: 'Finish', value: 'Laminated' },
    ],
    features: ['Top drawer and cabinet', 'Easy-clean laminate', 'Castors'],
    images: img('bedside-locker-laminated'),
  },
  {
    slug: 'bedside-locker-abs',
    category: 'ward-ot-furniture',
    name: 'Bedside Locker (ABS)',
    model: 'MEDHIRE 702',
    short: 'A moulded ABS locker with two partitions.',
    description: 'A moulded ABS bedside locker with two partitions and four wheels, for hospitals, day-care centres and clinics.',
    keySpecs: ['L 475 × W 475 × H 820 mm', 'ABS body', '4 wheels'],
    specs: [
      { label: 'Material', value: 'ABS' },
      { label: 'Size', value: 'L 475 × W 475 × H 820 mm' },
      { label: 'Wheels', value: '4' },
      { label: 'Partitions', value: '2' },
      { label: 'Colour', value: 'Blue' },
    ],
    features: ['Moulded ABS body', 'Two compartments', 'Wipe clean'],
    images: img('bedside-locker-abs'),
  },
  {
    slug: 'patient-waiting-chair-3-seater',
    category: 'ward-ot-furniture',
    name: 'Patient Waiting Chair, 3 Seater',
    short: 'Steel three-seat waiting bench.',
    description: 'A three-seat waiting chair in stainless steel and aluminium for OPDs, corridors and reception areas.',
    keySpecs: ['3 seats', 'L 5 ft', '26 kg'],
    specs: [
      { label: 'Material', value: 'Stainless steel / aluminium' },
      { label: 'Seating', value: '3 seats' },
      { label: 'Size', value: 'Length 5 ft × height 2 ft' },
      { label: 'Weight', value: '26 kg' },
    ],
    features: ['Three perforated seats', 'Steel frame', 'Floor-friendly feet'],
    images: img('patient-waiting-chair-3-seater'),
  },
  {
    slug: 'abs-head-and-foot-panel',
    category: 'ward-ot-furniture',
    name: 'ABS Head and Foot Panel',
    short: 'Universal ABS panels for bed upgrades.',
    description: 'Universal ABS head and foot panels that upgrade semi-Fowler and Fowler beds. Light, strong and easy to clean.',
    keySpecs: ['Universal fit', '5.4 kg / pair', 'ABS'],
    specs: [
      { label: 'Material', value: 'ABS' },
      { label: 'Fits', value: 'Semi-Fowler / Fowler beds' },
      { label: 'Size', value: 'Standard (universal)' },
      { label: 'Weight', value: '5.4 kg per pair' },
      { label: 'Origin', value: 'Made in India' },
    ],
    features: ['Universal fit', 'Lightweight', 'Wipe clean'],
    images: img('abs-head-and-foot-panel'),
  },

  // ───────────── Examination furniture ─────────────
  {
    slug: 'examination-table',
    category: 'examination-furniture',
    name: 'Examination Table (MS)',
    short: 'A sturdy mild steel examination table.',
    description: 'A mild steel examination table with a cushioned top and a 1-year warranty.',
    keySpecs: ['2 × 6 × 3 ft', 'Mild steel', '1-year warranty'],
    specs: [
      { label: 'Operation', value: 'Manual' },
      { label: 'Frame', value: 'Mild steel' },
      { label: 'Overall size', value: '2 ft (W) × 6 ft (L) × 3 ft (H)' },
      { label: 'Height adjustable', value: 'No' },
      { label: 'Warranty', value: '1 year' },
    ],
    features: ['Cushioned top', 'Stable frame'], // [CONFIRM] then add: 'Footstep available'
    images: img('examination-table'),
  },
  {
    slug: 'examination-couch',
    category: 'examination-furniture',
    name: 'Examination Couch',
    model: 'MEDHIRE 201',
    short: 'A couch with a glass-fronted storage cabinet.',
    description: 'An examination couch with a cushioned top and an under-couch storage cabinet.',
    keySpecs: ['L 1830 × W 575 × H 850 mm', 'Storage', 'Cushioned'],
    specs: [{ label: 'Size', value: 'L 1830 × W 575 × H 850 mm' }],
    features: ['Cushioned top', 'Built-in storage', 'Stable base'],
    images: img('examination-couch'),
  },
  {
    slug: 'examination-couch-with-backrest',
    category: 'examination-furniture',
    name: 'Examination Couch with Backrest',
    model: 'MEDHIRE 202',
    short: 'An adjustable backrest and three drawers.',
    description: 'An examination couch with an adjustable backrest, three drawers and cabinet storage, plus an optional head-rest cushion.',
    keySpecs: ['L 1830 × W 575 × H 850 mm', '3 drawers', 'Adjustable back'],
    specs: [
      { label: 'Size', value: 'L 1830 × W 575 × H 850 mm' },
      { label: 'Frame', value: 'Mild steel' },
      { label: 'Adjustable', value: 'Head rest' },
      { label: 'Drawers', value: '3' },
      { label: 'Accessories', value: 'Head rest cushion (optional)' },
    ],
    features: ['Adjustable backrest', 'Three drawers', 'Cabinet storage'],
    featured: true,
    images: img('examination-couch-with-backrest'),
  },
  {
    slug: 'telescopic-obstetric-gynaec-table',
    category: 'examination-furniture',
    name: 'Telescopic Obstetric & Gynaec Table (SS)',
    short: 'A stainless steel labour table.',
    description: 'A telescopic obstetric and gynaecology table in stainless steel for labour rooms.',
    keySpecs: ['Stainless steel', 'Telescopic', 'Labour rooms'],
    specs: [
      { label: 'Finish', value: 'Stainless steel' },
      { label: 'Size', value: 'Medium' },
      { label: 'Use', value: 'Labour' },
    ],
    features: ['Telescopic section', 'Stainless steel', 'Easy to sanitise'],
    images: img('telescopic-obstetric-gynaec-table'),
  },
  {
    slug: 'blood-donation-couch',
    category: 'examination-furniture',
    name: 'Blood Donation Couch',
    short: 'A reclining donor chair with arm supports.',
    description: 'A reclining mild steel blood donation couch with an adjustable seat, arm supports and an IV rod.',
    keySpecs: ['Adjustable seat', 'Mild steel', 'IV rod'],
    specs: [
      { label: 'Material', value: 'Mild steel' },
      { label: 'Colour', value: 'Blue' },
      { label: 'Adjustable seat', value: 'Yes' },
      { label: 'Use', value: 'Blood donation' },
    ],
    features: ['Reclining position', 'Padded arm supports', 'IV rod'],
    images: img('blood-donation-couch'),
  },

  // ───────────── Trolleys ─────────────
  {
    slug: 'hospital-dressing-trolley',
    category: 'trolleys',
    name: 'Hospital Dressing Trolley',
    model: 'MEDHIRE 601',
    short: 'A stainless steel two-shelf dressing trolley.',
    description: 'A stainless steel dressing trolley with two shelves, a bowl and a bucket, on smooth castors.',
    keySpecs: ['Stainless steel', '2 shelves', 'Bowl + bucket'],
    specs: [
      { label: 'Material', value: 'Stainless steel' },
      { label: 'Model', value: 'MEDHIRE 601' },
      { label: 'Use', value: 'Clinic and hospital' },
    ],
    features: ['Two shelves', 'Bowl and bucket holders', 'Smooth castors'],
    images: img('hospital-dressing-trolley'),
  },
  {
    slug: 'abs-anaesthesia-trolley',
    category: 'trolleys',
    name: 'ABS Anaesthesia Trolley',
    model: 'MEDHIRE 500B',
    short: 'A drawer trolley for anaesthesia and medication.',
    description: 'An ABS anaesthesia trolley with drawers, a waste bin and a side bin. It keeps medication organised and close at hand in the OT.',
    keySpecs: ['770 × 510 × 1015 mm', 'Drawers', 'Waste + side bin'],
    specs: [
      { label: 'Material', value: 'ABS' },
      { label: 'Size', value: '770 × 510 × 1015 mm (830 mm wide with push handle)' },
      { label: 'Use', value: 'Anaesthesia' },
      { label: 'Components', value: 'Drawers, waste bin, side bin' },
      { label: 'Colour', value: 'Silver' },
    ],
    features: ['Waste and side bins', 'Push handle'], // [CONFIRM] then add: 'Lockable drawers'
    featured: true,
    images: img('abs-anaesthesia-trolley'),
  },
  {
    slug: 'mayos-trolley',
    category: 'trolleys',
    name: "Mayo's Trolley (SS)",
    model: 'MEDHIRE 605',
    short: 'A height-adjustable instrument tray stand.',
    description: "A stainless steel Mayo's trolley with an adjustable tray that reaches over the operating table.",
    keySpecs: ['L 1115 × W 445 × H 965 mm', 'Stainless steel', 'Adjustable'],
    specs: [
      { label: 'Material', value: 'Stainless steel' },
      { label: 'Size', value: 'L 1115 × W 445 × H 965 mm' },
      { label: 'Model', value: 'MEDHIRE 605' },
    ],
    features: ['Height-adjustable tray', 'Stainless steel', 'Castors'],
    popular: true,
    images: img('mayos-trolley'),
  },
  {
    slug: 'waste-carrying-trolley',
    category: 'trolleys',
    name: 'Waste Carrying Trolley (SS)',
    model: 'MEDHIRE 504',
    short: 'A colour-coded three-bin waste trolley.',
    description: 'A stainless steel trolley carrying three colour-coded 60-litre buckets for biomedical waste segregation.',
    keySpecs: ['3 × 60 L buckets', 'Colour coded', 'Stainless steel'],
    specs: [
      { label: 'Material', value: 'Stainless steel' },
      { label: 'Buckets', value: '3 × 60 litres' },
      { label: 'Colours', value: 'Yellow, red, blue' },
      { label: 'Model', value: 'MEDHIRE 504' },
    ],
    features: ['Colour-coded segregation', 'Removable buckets', 'Castors'],
    images: img('waste-carrying-trolley'),
  },

  // ───────────── Medical equipment ─────────────
  {
    slug: 'b-type-oxygen-cylinder',
    category: 'medical-equipment',
    name: 'B Type Oxygen Cylinder',
    short: 'Portable aluminium oxygen in four sizes.',
    description: 'A portable aluminium B-type oxygen cylinder for home use, medical facilities and emergency kits. Available in 2, 5, 10 and 46 litre capacities.',
    keySpecs: ['2 / 5 / 10 / 46 L', '150 kgf/cm²', 'Aluminium'],
    specs: [
      { label: 'Working pressure', value: '150 kgf/cm²' },
      { label: 'Capacity', value: '2, 5, 10 and 46 litre' },
      { label: 'Material', value: 'Aluminium' },
      { label: 'Origin', value: 'Made in India' },
    ],
    features: ['Lightweight aluminium', 'Carry bag available', 'Regulator compatible'],
    variants: [{ name: '2 L' }, { name: '5 L' }, { name: '10 L' }, { name: '46 L' }],
    video: 'GAK-APvP2jU',
    images: img('b-type-oxygen-cylinder'),
  },
  {
    slug: 'medical-oxygen-cylinder',
    category: 'medical-equipment',
    name: 'Medical Oxygen Cylinder',
    short: 'A large medical oxygen cylinder.',
    description: 'A full-size medical oxygen cylinder for wards and ambulances.',
    keySpecs: ['Medical grade', 'Large capacity', 'Ward use'],
    specs: [{ label: 'Specifications', value: '', pending: true }], // [CONFIRM] full specification sheet
    features: ['High-capacity cylinder', 'Standard valve'],
    specsConfirm: true,
    images: img('medical-oxygen-cylinder'),
  },
  {
    slug: 'iv-saline-stand',
    category: 'medical-equipment',
    name: 'IV Saline Stand (SS)',
    model: 'MEDHIRE 600',
    short: 'Height-adjustable stainless steel drip stand.',
    description: 'A stainless steel IV stand on a five-wheel base, adjustable from 1200 mm to 2025 mm, with hooks for multiple bags. Delivered pre-assembled.',
    keySpecs: ['1200–2025 mm', 'Stainless steel', '5 castors'],
    specs: [
      { label: 'Height', value: 'Minimum 1200 mm, maximum 2025 mm' },
      { label: 'Material', value: 'Stainless steel' },
      { label: 'Base', value: 'Wheels' },
      { label: 'Use', value: 'Clinic, day care and hospital' },
      { label: 'Delivery', value: 'Pre-assembled' },
    ],
    features: ['Height adjustable', 'Multi-hook top', 'Stable wheeled base'],
    video: 'wU7kp86AB_M',
    featured: true,
    images: img('iv-saline-stand'),
  },
  {
    slug: 'infrared-lamp-il50',
    category: 'medical-equipment',
    name: 'Infrared Lamp IL50',
    brand: 'Beurer',
    short: 'A table-top infrared therapy lamp.',
    description: 'A table-top infrared lamp for relief from colds and muscle strain.',
    keySpecs: ['Infrared', 'Table top', 'Beurer'],
    specs: [
      { label: 'Lamp type', value: 'Infrared' },
      { label: 'Use', value: 'Cold and muscle strain' },
      { label: 'Brand', value: 'Beurer' },
      { label: 'Positioning', value: 'Table top' },
    ],
    features: ['Infrared heat therapy', 'Tilting lamp head'], // [CONFIRM] then add: 'Timer'
    images: img('infrared-lamp-il50'),
  },
  {
    slug: 'hub-and-needle-cutter',
    category: 'medical-equipment',
    name: 'Hub and Needle Cutter',
    short: 'Manual 500 ml syringe hub cutter.',
    description: 'A manual hub and needle cutter with a 500 ml container for safe sharps disposal.',
    keySpecs: ['500 ml', 'Manual', 'Plastic'],
    specs: [
      { label: 'Material', value: 'Plastic' },
      { label: 'Capacity', value: '500 ml' },
      { label: 'Operation', value: 'Manual' },
    ],
    features: ['Cuts hub and needle', 'Sealed container', 'No power needed'],
    images: img('hub-and-needle-cutter'),
  },
  {
    slug: 'stature-meter',
    category: 'medical-equipment',
    name: 'Stature Meter',
    short: 'A wall-mounted height measure.',
    description: 'A wall-mounted stature meter for quick, accurate height measurement in OPDs and clinics.',
    keySpecs: ['Wall mounted', 'Height measure', 'OPD'],
    specs: [{ label: 'Specifications', value: '', pending: true }], // [CONFIRM] full specification sheet
    features: ['Wall mounted', 'Easy-read scale'],
    specsConfirm: true,
    images: img('stature-meter'),
  },
  {
    slug: 'trachotube-suction',
    category: 'medical-equipment',
    name: 'Trachotube Suction',
    short: 'A closed suction set for tracheostomy care.',
    description: 'A closed tracheostomy suction set for airway care in ICUs.',
    keySpecs: ['Closed suction', 'ICU use', 'Single patient'],
    specs: [{ label: 'Specifications', value: '', pending: true }], // [CONFIRM] full specification sheet
    features: ['Closed suction system', 'Single-patient use'],
    specsConfirm: true,
    images: img('trachotube-suction'),
  },

  // ───────────── Orthopaedic supports ─────────────
  {
    slug: 'knee-support-open-patella',
    category: 'orthopaedic-supports',
    name: 'Knee Support with Open Patella',
    brand: 'Vissco',
    short: 'An elastic knee support with patella opening.',
    description: 'A cotton-elastic knee support with an open patella for comfortable compression during recovery.',
    keySpecs: ['Cotton elastic', 'Open patella', 'S – XL'],
    specs: [
      { label: 'Material', value: 'Cotton elastic' },
      { label: 'Brand', value: 'Vissco' },
      { label: 'Support level', value: 'Basic' },
      { label: 'Sizes', value: 'Medium', pending: true }, // [CONFIRM full range]
    ],
    features: ['Open patella design', 'Breathable cotton elastic', 'Easy to wear'],
    images: img('knee-support-open-patella'),
  },
]

// ───────────── Helpers (swap internals for ERPNext later) ─────────────
export const getCategories = () => categories
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)
export const getProducts = () => products
export const getProductsByCategory = (slug: string) => products.filter((p) => p.category === slug)
export const getProduct = (category: string, slug: string) =>
  products.find((p) => p.category === category && p.slug === slug)
export const getFeatured = () => products.filter((p) => p.featured)
export const getPopular = () => products.filter((p) => p.popular)
export const productHref = (p: Pick<Product, 'category' | 'slug'>) => `/products/${p.category}/${p.slug}`
export const categoryHref = (slug: string) => `/products/${slug}`
export const coverImage = (c: Category) => products.find((p) => p.slug === c.cover)?.images[0]
export const getRelated = (p: Product, n = 4) =>
  products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, n)

/** Five functions of the flagship bed, used by the home showpiece and fallback stepper. */
export const fiveFunctions = [
  { id: 'backrest', label: 'Backrest up', line: 'Raises the patient upright for breathing, feeding and comfort, up to about 75°.' },
  { id: 'knee', label: 'Knee rest up', line: 'Lifts the knees to stop patients sliding down and to ease pressure on the back.' },
  { id: 'height', label: 'Height up and down', line: 'Moves the whole platform from 485 mm to 710 mm for safe transfers and nursing care.' },
  { id: 'trend', label: 'Trendelenburg tilt', line: 'Tilts the head end down to improve blood flow to the heart and brain.' },
  { id: 'reverse', label: 'Reverse Trendelenburg', line: 'Tilts the head end up to help breathing and reduce reflux.' },
] as const

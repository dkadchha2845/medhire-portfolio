/**
 * Blog / resources. Structure is ready; articles beyond these starter guides are out of scope
 * (PRD §13). Add a new object to `posts` to publish an article. Body is simple blocks so it
 * can later come from a CMS or ERPNext Web Page.
 */
export type Block = { type: 'p' | 'h2' | 'ul'; text?: string; items?: string[] }
export type Post = {
  slug: string
  title: string
  excerpt: string
  date: string // ISO
  readMins: number
  tag: string
  cover?: string
  body: Block[]
}

export const posts: Post[] = [
  {
    slug: 'how-to-choose-an-icu-bed',
    title: 'How to choose an ICU bed',
    excerpt: 'Motorized or manual, three functions or five: a practical guide for hospital buyers.',
    date: '2026-11-18',
    readMins: 5,
    tag: 'Buying guide',
    cover: '/products/motorized-icu-bed-5-function-1.jpg',
    body: [
      { type: 'p', text: 'An ICU bed is used around the clock, by many hands, for patients who often cannot move themselves. Choosing well saves nursing time, protects patients and lasts for years. Here is how we help hospitals decide.' },
      { type: 'h2', text: '1. Motorized or manual?' },
      { type: 'p', text: 'Motorized beds let a single nurse reposition a patient at the press of a button, which matters in busy ICUs. Manual beds with crank handles are dependable where power is uncertain, and cost less to buy and maintain.' },
      { type: 'h2', text: '2. How many functions do you need?' },
      { type: 'ul', items: ['Backrest and knee rest: comfort, breathing and feeding.', 'Height adjustment: safer transfers and less strain on staff.', 'Trendelenburg and reverse: clinical positioning for circulation and breathing.'] },
      { type: 'p', text: 'Five-function beds cover all of these and are the standard choice for intensive care. Three-function beds suit HDUs and private rooms.' },
      { type: 'h2', text: '3. Check the details that wear out' },
      { type: 'p', text: 'Look at castor size and locking, side-rail latches, panel material and the frame. Aluminium frames resist corrosion; ABS panels are easy to clean and do not chip.' },
      { type: 'h2', text: '4. Plan installation and service' },
      { type: 'p', text: 'Ask who will install the beds, train your staff and service the motors. A supplier who answers the phone after delivery is worth more than a small discount.' },
    ],
  },
  {
    slug: 'fowler-vs-semi-fowler-beds',
    title: 'Fowler vs semi-Fowler beds: what is the difference?',
    excerpt: 'Two names that are easy to mix up, and how to pick the right one for your ward.',
    date: '2026-10-30',
    readMins: 4,
    tag: 'Explainer',
    cover: '/products/semi-fowler-bed-abs-panel-1.jpg',
    body: [
      { type: 'p', text: 'Both beds raise the patient’s upper body. The difference is how far and how much of the bed moves.' },
      { type: 'h2', text: 'Semi-Fowler beds' },
      { type: 'p', text: 'A semi-Fowler bed adjusts the backrest only, typically up to about 45°. It is simple, affordable and ideal for general wards.' },
      { type: 'h2', text: 'Full Fowler beds' },
      { type: 'p', text: 'A full Fowler bed adjusts both the backrest and the knee section, so patients can sit upright comfortably without sliding down. It suits longer stays and post-operative care.' },
    ],
  },
  {
    slug: 'equipping-a-home-care-room',
    title: 'Equipping a home-care room',
    excerpt: 'The essentials for caring for a patient at home, and what you can skip.',
    date: '2026-10-08',
    readMins: 4,
    tag: 'Home care',
    cover: '/products/electric-reclining-wheelchair-1.jpg',
    body: [
      { type: 'p', text: 'Bringing a patient home is a relief and a responsibility. The right equipment makes care safer for the patient and easier for the family.' },
      { type: 'ul', items: ['A bed with an adjustable backrest, or an electric semi-Fowler mattress on an existing bed.', 'A pressure-relieving mattress for long stays in bed.', 'A wheelchair or walker sized to the patient.', 'A commode chair and an IV stand if needed.'] },
      { type: 'p', text: 'Not sure what you need? Call or WhatsApp us. We will ask a few questions and suggest a simple, sensible set-up.' },
    ],
  },
]

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)

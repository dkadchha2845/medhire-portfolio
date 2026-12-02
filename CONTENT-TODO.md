# Content to confirm before launch

Every item below is marked `[CONFIRM]` in the code. Nothing here is invented as fact on the live pages:

- Unconfirmed product features and model numbers are hidden. Unconfirmed spec values show the figure from the supplier listing, or **"On request"** when there is none.
- Sample sections carry a visible **"Sample content"** note.
- Unverified certifications are hidden.

Once the client has confirmed an item, update the file listed and delete the `[CONFIRM]` marker.

**How to find them all:** `grep -rn "CONFIRM" app components data lib public`

---

## 1. Company facts: `data/site.ts`

| Item | Current value | Needed |
|---|---|---|
| Production domain (`url`) | `https://medhire.co.in` | Final domain. Used for canonical URLs, the sitemap, schema and OG tags |
| Online shop (`shopUrl`) | `https://medhire.co.in/shop/` | The real e-commerce URL. Used by "Shop online" and "Buy online" |
| WhatsApp number (`whatsapp`) | `918047782806` (the landline) | **A WhatsApp Business number.** Neither current site publishes one, and a landline can't receive WhatsApp |
| Map pin (`geo`) | 13.0137, 77.5371 (approximate) | Exact coordinates from Google Maps |
| Opening hours (`hours`, `hoursSchema`) | Mon–Sat, 9:30 am–6:30 pm | Real hours (they also appear in Google's business schema) |
| Business nature | "Manufacturer, trader and distributor" | IndiaMART says "Trader – Wholesaler/Distributor". Confirm the wording |
| Quote turnaround (`quoteSla`) | 24 hours | Real figure. Shown in the announcement bar, on the quote page and in the process |
| Social links | Generic Instagram / LinkedIn / YouTube home pages | Real profile URLs, or remove them |
| Google Business Profile (`googleBusinessUrl`) | empty | Profile link (for reviews and the footer) |
| Stats (`stats`) | 8+ years (worked out from `founded`), 500+ products delivered, 200+ hospital clients, 100% quality-checked | Taken from medhire.co.in. Confirm the last three, and that 2018 is the founding year (home "Numbers" section, about page milestones) |

## 2. Brand

- [ ] **Official vector logo** (SVG or AI). The current mark is redrawn from the PNG supplied: `components/ui/Logo.tsx`, `app/icon.svg`, `public/brand/medhire-mark.svg`.
- [ ] Then re-run `node scripts/make-brand-images.mjs` to regenerate `public/og.jpg` and `app/apple-icon.png`.

## 3. Product data: `data/products.ts`

These products have `specsConfirm: true` or `[CONFIRM]` values. Until they're confirmed, flagged features and model numbers are hidden, and specs show the listing figure or "On request".

| Product | What to confirm |
|---|---|
| Motorized ICU Bed 5 Function (MEDHIRE 102) | Load capacity, warranty |
| Motorized ICU Bed 7 Function (Elite) | Full list of the 7 functions, dimensions, frame material, warranty |
| Motorized ICU Bed 2 Function (Premium) | Dimensions, frame, warranty. **No photo yet** |
| Manual ICU Bed 5 Function (Deluxe) | Model number ("MEDHIRE 103" is also listed for the 7-function Elite), dimensions, warranty |
| Full Fowler Bed 2 Function, ABS panels | Dimensions (2090 × 910 × 600 mm?) |
| Motorized Semi Fowler Backrest Bed | Dimensions (2100 × 900 × 500 mm?), frame |
| Attendant Bed cum Chair | Dimensions |
| Multi Fold Foam Mattress | Size(s) |
| Electric Semi-Fowler Mattress | Dimensions |
| Electric Power Wheelchair | Specifications |
| Foldable Manual Wheelchair | Puncture-resistant tyres? |
| Travelling Aluminium Wheelchair | Specifications |
| Stair Climbing Power Wheelchair | Specifications |
| Commode Chair | Specifications |
| Examination Table (MS) | Footstep included? |
| ABS Anaesthesia Trolley | Lockable drawers? |
| Medical Oxygen Cylinder | Specifications |
| Infrared Lamp IL50 | Timer? |
| Stature Meter | Specifications |
| Trachotube Suction | Specifications |
| Knee Support with Open Patella | Full size range |

Also needed:

- [ ] **Warranty terms** for every product line. Used on the product pages, the Quality page and the FAQ.
- [ ] **Brochures** (PDF). Put them in `public/brochures/` and set `brochure` on the product. Until then, the product page offers "Download spec sheet", which prints the page.
- [ ] **Product videos.** Titles in `data/content.ts → videos` were matched by their order on medhire4u.com. Check each one.
- [ ] **Prices are deliberately not shown** anywhere on this site. They stay on the shop.

## 4. Editorial content: `data/content.ts`

| Item | Where it shows | Status |
|---|---|---|
| Testimonials (names and organisations) | Home, Clients | From medhire.co.in. Get **permission to publish** |
| Milestones 2019 / 2021 / 2024 | About → Milestones | Drafted. Shows a "Draft milestones" note (`drafts.timeline`) |
| "In-house manufacturing" claim | About → Why us | Confirm |
| FAQ: customisation, certifications, delivery outside Bengaluru, delivery times, warranty, AMC | FAQ, home FAQ | Answers drafted. Confirm each |
| Services: After-sales & AMC, Customisation, Equipment rental, Quotation (24 h) | Services | Confirm we offer each one, and the wording |
| Certifications: ISO 13485, CE marking | Quality | **Hidden** until certificates are supplied (`verified: false`). GST and IEC are shown (verified) |
| Client list | Clients | Placeholder descriptions. Shows a "Sample list" note (`drafts.clientList`). Needs names or logos **with written permission** |
| Case studies (40 ICU beds, 120 ward beds, 24-hour surge) | Clients | **Illustrative.** Shows a note (`drafts.caseStudies`). Replace with real projects |
| Founder message | About | Drafted. Shows a "Draft message" note (`drafts.founderQuote`). Founder to approve or rewrite |
| Materials by product line | Quality (`app/quality/page.tsx`) | Confirm |

When real content replaces a sample section, set its flag in `drafts` (top of `data/content.ts`) to `false`, and the visible note disappears.

## 5. Photos

- [ ] **Installation and factory photos.** The Gallery has 5 "Photo to come" placeholders (`app/gallery/page.tsx`).
- [ ] **Motorized ICU Bed 2 Function:** no product photo.
- [ ] Higher-resolution originals. Every supplied product photo is 1080 px wide or less, which looks soft on large and retina screens. 2000 px or wider is ideal.

To add a photo, save it as `public/products/<product-slug>-<n>.jpg` (for example `motorized-icu-bed-2-function-1.jpg`), then run `npm run images`. The WebP sizes and `data/product-images.json` are generated automatically.

## 6. Legal and policies

- [ ] **Privacy, Terms, Shipping and Returns** (`app/privacy`, `app/terms`, `app/shipping`, `app/returns`) are plain-English drafts. They need **legal review**, especially the return windows, shipping zones and the data-retention wording.
- [ ] Confirm the GSTIN and IEC printed in the footer and on the Quality page.
- [ ] **Code ownership at handover.** `LICENSE` names the developer as copyright holder of the code and design; MedHire's name, logo and photos stay the client's. If the contract transfers the code to the client, update the copyright line in `LICENSE` and the Licence section in `README.md`.

## 7. Launch configuration

- [ ] **Redirects.** `public/_redirects` maps the old WooCommerce URLs to new pages. Export the real list of old URLs (Google Search Console → Pages) and check every 301.
- [ ] **Turnstile keys.** Create a Turnstile widget for the domain, then set `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`. Until then the forms use Cloudflare's always-pass **test** keys, so there is no bot protection.
- [ ] **ERPNext.** Set `ERPNEXT_URL`, `ERPNEXT_API_KEY` and `ERPNEXT_API_SECRET`, then test one quote end to end. File attachments are not uploaded to ERPNext yet; see `TODO(ERPNext)` in `lib/lead.ts`.
- [ ] Submit `https://<domain>/sitemap.xml` in Google Search Console.

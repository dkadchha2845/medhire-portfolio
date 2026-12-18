# MedHire: portfolio website

The corporate site for **MedHire** (Medhire Hospital Accessories), a Bengaluru maker and supplier of ICU beds, hospital furniture and medical equipment.

- **Stack:** Next.js (App Router, TypeScript) and Tailwind CSS v4. Motion uses GSAP (ScrollTrigger, SplitText, Flip) and Lenis; the 3D bed uses React Three Fiber and drei.
- **Hosting:** exported as static HTML and hosted on **Vercel** (`vercel.json`). One Vercel Function handles the forms. It also runs on Cloudflare Pages unchanged (see the end of the deploy section).

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # static export to ./out
npm start       # serve ./out locally
```

Requires Node 20 or later. `npm run dev` and `npm run build` first run `scripts/optimize-images.mjs`, which:

- makes WebP sizes of every product photo;
- rewrites `data/product-images.json`.

Content still waiting for the client is tracked in **[CONTENT-TODO.md](CONTENT-TODO.md)**.

---

## Folder structure

```
app/                    Routes (one folder per page)
  layout.tsx            Fonts, metadata, boot script, header/footer/drawer shell
  page.tsx              Home
  products/             /products, /products/[category], /products/[category]/[product]
  api/lead/route.dev.ts Lead endpoint for `next dev` only (not part of the export)
  sitemap.ts robots.ts  Generated at build
  fonts/                Aspekta variable font + its OFL licence
components/
  layout/               Announcement bar, header, menu drawer, footer, preloader, WhatsApp button
  home/                 One file per home section
  three/                3D bed (Bed, BedCanvas), SVG fallback (BedSchematic), poses, loading gate
  motion/               Lenis, reveals, parallax, pixel cursor, background colour shifts
  fx/                   LiquidBg: self-animating WebGL liquid background for a section
  product/              Product card, browser (search/filter), gallery with zoom
  forms/                Quote and contact forms, fields, Turnstile, submit helper
  ui/                   Buttons, headings, accordion, odometer, YouTube facade, icons
data/                   ALL editable content (see below)
lib/
  lead.ts               Form validation, Turnstile check, ERPNext mapping (shared by dev + prod)
  seo.ts                Page metadata and schema.org JSON-LD
  gsap.ts               GSAP registration + media-query constants
  fx/                   gl.ts (tiny WebGL1 quad helper), shaders.ts (liquid GLSL), pointer.ts (shared mouse store)
  image-loader.ts       next/image loader for pre-generated WebP sizes
api/lead.ts             Vercel Function: POST /api/lead in production
functions/api/lead.ts   Same endpoint as a Cloudflare Pages Function (alternative host)
vercel.json             Vercel build settings, security headers, cache rules, 301s
public/
  products/             Client product photos (source JPEGs)
  _headers _redirects   Cloudflare Pages versions of the headers and 301s (not used on Vercel)
scripts/
  optimize-images.mjs   WebP sizes + product photo manifest
  make-brand-images.mjs OG image and Apple touch icon
```

## Editing content

All copy and data lives in `/data`. Pages only read from it.

| File | What's in it |
|---|---|
| `data/site.ts` | Name, phone, WhatsApp, email, address, hours, GST/IEC, social links, nav, stats, trust points |
| `data/products.ts` | Categories and products (specs, features, variants, video, brochure, featured/popular flags) |
| `data/content.ts` | Testimonials, FAQ, services, process steps, timeline, videos, certifications, clients, case studies, gallery |
| `data/blog.ts` | Blog posts |

### Add a product

1. Add an entry to the `rawProducts` array in `data/products.ts`. The `slug` must be unique and `category` must be one of the category slugs.
2. Save its photos as `public/products/<slug>-1.jpg`, `<slug>-2.jpg` and so on.
3. Run `npm run images`, or just `npm run dev`.

The pages, sitemap, menu, search and structured data pick it up automatically.

- **Do not add prices.** They live on the shop.
- **Unconfirmed values:** keep `[CONFIRM]` in a code comment, never inside the string, so it can't reach the page or the JavaScript bundle.
  - A spec: write `{ label: 'Dimensions', value: '2100 × 900 mm', pending: true }, // [CONFIRM]`. It shows the listing figure (or "On request" when `value` is `''`) and is left out of the Product schema.
  - A feature or model number: leave it out of the data and note it in the comment, for example `// [CONFIRM] then add: 'Timer'`.

### Sample content

`drafts` at the top of `data/content.ts` controls the visible "Sample content" notes on the client list, case studies, founder message and milestones. Set a flag to `false` when the real content is in.

### Moving products to ERPNext

`data/products.ts` is shaped for ERPNext:

| Site | ERPNext |
|---|---|
| Category | Item Group |
| Product | Item |
| Specs | Website Specifications / Item Attributes |

Pages call only the helpers at the bottom of the file (`getProducts`, `getProduct`, `getCategories`, ...). To switch, make those helpers fetch from `/api/resource/Item` at build time and keep the same return shape.

---

## Forms and leads

The `/quote` (three steps, with file upload) and `/contact` forms post `multipart/form-data` to `/api/lead`.

**Two runtimes, one handler.** Both call `handleLeadRequest()` in `lib/lead.ts`:

- in development, `app/api/lead/route.dev.ts` handles the request;
- in production, the Vercel Function `api/lead.ts` does (or `functions/api/lead.ts` on Cloudflare Pages). The `.dev.ts` page extension keeps the dev route out of the static export.

**Checks, in order:**

1. A honeypot field.
2. Server-side validation.
3. Cloudflare Turnstile verification.
4. The request is sent to ERPNext.

**ERPNext.** When `ERPNEXT_URL`, `ERPNEXT_API_KEY` and `ERPNEXT_API_SECRET` are set, each submission creates a **Lead** (see `toErpNextLead`). Without them the lead is only logged (stub mode) and the visitor still gets a reference number. File attachments are validated (3 files, 10 MB each) but not uploaded to ERPNext yet; see `TODO(ERPNext)` in `lib/lead.ts`.

**Turnstile.** Without keys, the widget and the server use Cloudflare's public always-pass **test** keys. **Set real keys before launch.**

Environment variables (see `.env.example`):

| Variable | Where |
|---|---|
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Build-time (Vercel → Settings → Environment Variables; redeploy after changing it) |
| `TURNSTILE_SECRET_KEY` | The function (mark it Sensitive) |
| `ERPNEXT_URL`, `ERPNEXT_API_KEY`, `ERPNEXT_API_SECRET` | The function (mark the key and secret Sensitive) |

## Deploying to Vercel

The Vercel project is linked to the GitHub repository, so every push to `main` builds and goes live, and every other branch gets a preview URL. `vercel.json` holds everything the build needs:

- **Framework preset: Other.** The site is a static export, so Vercel just runs `npm run build` (images are optimised first, then `next build` writes `out/`) and serves `out/`.
- **Clean URLs** (`/about` rather than `/about.html`).
- **Security headers and the CSP** from `_headers`, plus long caching for `/_next/static`, `/_img` and `/products`.
- **The 301 redirects** from the old site. Check them first (CONTENT-TODO §7).
- **`api/lead.ts`** becomes the live `POST /api/lead` function.

To set it up again from scratch: import the repository in Vercel, leave the settings as they are (they come from `vercel.json`), and add the variables above to Production (and Preview if you want working forms on previews). Use **Node 22**.

To use your own domain, add it under Project → Settings → Domains. The canonical URLs, sitemap and Open Graph tags already point at `https://medhire.co.in` (`data/site.ts`), so change `site.url` if the final domain is different.

### Cloudflare Pages instead

1. Create a Pages project from the repository.
2. Set **Build command** to `npm run build` and **Build output directory** to `out`.
3. Set **Environment variable** `NODE_VERSION` to `22`.
4. Add the variables above to Production (and to Preview if you want working forms on previews).
5. Pages picks up `functions/` automatically, which makes `/api/lead` live.
6. `public/_headers` sets the CSP and security headers plus long caching for `/_next/static` and `/_img`. `public/_redirects` holds the 301s from the old site.

The CSP allows `'unsafe-inline'` scripts: Next's static export inlines its bootstrap data. It also allows exactly these third-party origins:

| Origin | Used for |
|---|---|
| `challenges.cloudflare.com` | Turnstile |
| `youtube-nocookie.com`, `i.ytimg.com` | Video facades |
| `google.com/maps` | The map |

If you add a service, add it to the CSP in `vercel.json` (and `public/_headers` if you use Cloudflare).

---

## Fonts

Measured from the two references in Chrome DevTools (Computed → font-family and Network → Font):

| Reference | Fonts found | Licence |
|---|---|---|
| integratedbio.com | **Aspekta** (sans), Roboto Mono | Aspekta: SIL OFL. Roboto Mono: Google Fonts (OFL) |
| oevra.com | **Suisse Int'l** (sans), **Space Mono** | Suisse Int'l: **commercial** (Swiss Typefaces). Space Mono: Google Fonts (OFL) |

Used on this site:

| Role | Font | Source |
|---|---|---|
| Sans (headlines, UI, body) | **Aspekta** variable | Exact match for Integrated Bio. **Also replaces Suisse Int'l**, a commercial font that is not copied. Both are neo-grotesks with similar proportions. Self-hosted from the author's official OFL release (`app/fonts/`, licence included), **not** taken from the reference site |
| Mono labels such as `(01)` | **Space Mono** | Exact match for Oevra, via `next/font/google` |
| Accent words (*real care*, *every ward*) | **Newsreader**, upright, light (330), optical sizing on | Google Fonts (OFL, Production Type), via `next/font/google`. A text serif with a real display cut, set upright in logo green against the light grotesk. It replaces Instrument Serif italic, which read as a generic template accent. MedHire's own pairing; not taken from either reference. The style lives in the `accent` utility in `globals.css`: drop `font-family` there for a sans-only accent |

Roboto Mono was not used: one mono face (Space Mono) keeps the labels consistent.

## Design notes and deviations

- **Palette:**
  - deep clinical green (`green-900` `#0c2b1d`) and the logo green (`green-700` `#136239`);
  - warm paper white (`#f6f5f0`) with sage and mist neutrals;
  - one small lime "signal" accent (`#b9e27c`) for live dots, the cursor on dark surfaces and the 404 ECG trace.

  Tokens live in `app/globals.css` (`@theme`).
- **Hero size:** the brief asks for a headline of at least 72 px. On phones the hero line is about 54 px (`clamp(3.4rem, …, 9rem)`) so "hospital furniture" fits at 360 px without breaking mid-word. It reaches 72 px from roughly 900 px wide and goes up to 144 px.
- **3D bed:** built from primitives in code (`components/three/Bed.tsx`), with no downloaded model, so it costs no extra network weight and its sections can move independently. A real GLB from the client's CAD can replace it later with the same pose API (`poses.ts`).
- **Liquid backgrounds:** these give the flowing-liquid feel of the Integrated Bio backgrounds. Original GLSL written for this site; no video, shader, image or code was taken from it. See "Liquid and cursor" below.
- **Pixel cursor:** the stepped, pixel-grid feel is inspired by primero.com. The cross, the dithered trail and all code are MedHire's own; nothing was copied from that site. It replaced the earlier grain-halo cursor.
- **Years in business** is worked out at build time from `site.founded` (`yearsInBusiness` and `yearsInWords` in `data/site.ts`), so "Eight years" and "8+" move on by themselves each year after a rebuild.
- **Reduced motion:** turns off Lenis, the preloader, pinning, scrubbing, the cursor and 3D, and freezes each liquid background on one still frame. The SVG schematic and a 5-step stepper replace the pinned "Five functions" scene, and the categories become a plain swipe row. No content is ever hidden behind an animation.

## Interaction map

| Interaction | Where it lives |
|---|---|
| Load intro, on every full page load (not on in-app navigation): the logo reveal plays centred on green with the wordmark rising below the cross, then the overlay lifts (about 2.35 s). Pure CSS from first paint, so it never waits for hydration | `components/layout/Preloader.tsx`; timings in the boot script in `app/layout.tsx`; `.preloader` and `.mark-reveal` in `globals.css` |
| Hero: masked headline reveal, cycling second line every 2.5 s | `components/home/Hero.tsx`, `CyclingLine.tsx` |
| 3D motorized ICU bed: pointer-reactive turntable, lazy-loaded | `components/home/HeroStage.tsx`, `components/three/*` |
| "Five functions. One bed.": pinned scene, scroll drives bed pose, camera, labels and progress | `components/home/FiveFunctions.tsx` |
| Velocity-reactive trust marquee, pauses on hover | `components/home/TrustMarquee.tsx` |
| Pinned categories gallery: SplitText titles, image wipes, prev/next thumbnails (swipe cards on mobile) | `components/home/CategoriesGallery.tsx` |
| Product card grainy glow: a lime radial gradient dithered through the noise tile, which steps to keep the grain alive | `components/product/ProductCard.tsx` + `.card-glow` |
| Process loop: arcs drawn on scroll, orbiting dot, after-sales loop arrow | `components/home/ProcessLoop.tsx` |
| Odometer numbers: proportional digits (no gap after a "1"), small green `+` / `%` suffixes | `components/ui/Odometer.tsx`, `components/home/HomeSections.tsx` |
| Background colour shifts between sections (`data-theme`) | `components/motion/BgFx.tsx` |
| Masked text reveals, staggered reveals, image parallax and wipes | `components/motion/Reveal.tsx`, `Parallax.tsx` |
| Liquid backgrounds (hero, green sections, footer): self-animating, flow speeds up with scroll velocity, bends and glows around the cursor | `components/fx/LiquidBg.tsx`, `lib/fx/shaders.ts` (`LIQUID_FRAG`) |
| Pixel cursor: a pixel plus replaces the system cursor and sits exactly on the pointer. Its arms step out a pixel over links and back in on press. It shows a pixel "View" / "Drag" tag, and a chunky trail that breaks into a dithered fade. The system cursor returns only for text fields, selects and embeds. Green on light surfaces, lime on dark ones (fine pointers only) | `components/motion/Cursor.tsx`, `.cursor*` in `globals.css` |
| Side drawer menu: page scales to 0.97, items stagger, focus trap, Esc | `components/layout/MenuDrawer.tsx` |
| Header hides on scroll down and returns frosted on scroll up | `components/layout/Header.tsx` |
| Footer logo lockup: plays the same logo reveal as the load intro when it scrolls into view (the cross opens from its centre and turns upright, its lines draw in, the nodes pop, and the letters rise one by one). It resets once it is fully off-screen, so it replays | `components/layout/FooterLockup.tsx`, `components/ui/LogoReveal.tsx`, `.mark-reveal` in `globals.css` |
| Gallery filter with GSAP Flip | `components/GalleryGrid.tsx` |
| Product photo magnifier and zoom dialog | `components/product/ProductGallery.tsx` |
| Film grain | `.grain` in `globals.css` |
| 404 "This page flatlined." | `app/not-found.tsx` |

## Performance and accessibility

**Performance**

- Hero text is server-rendered HTML and paints before any 3D.
- Three.js loads only after the intro on desktop, or on first interaction on mobile, and never when reduced motion is on or WebGL is missing.
- Rendering pauses when the bed is off-screen.
- Images are pre-sized WebP with correct `sizes`.
- YouTube loads only on click (thumbnail facade); the map only when scrolled near.

**Liquid and cursor**

- Each `LiquidBg` draws a domain-warped noise height field, lit by a moving light, on a half-resolution canvas. It uses a third of full resolution and every other frame on touch devices.
- It starts on idle, only once the section is near the viewport, and stops drawing while off-screen.
- The GSAP ticker drives it: scroll velocity from ScrollTrigger speeds the flow up, and a 2.6 s tween reveals it.
- Change the colours, grain and scale in `PALETTES` in `LiquidBg.tsx`. Keep the `lum` band:
  - **dark tone:** linear luminance stays at or below 0.055, so `white/60`+ and `mint-200` text pass AA;
  - **light tone:** linear luminance stays at or above 0.6, so `green-700` labels and `ink-60` pass AA.
- The cursor is nine DOM squares, moved with `transform` only and written straight from `pointermove` so it never lags. `cursor: none` is set only while it runs (`html[data-cursor-fx]` in `globals.css`). Buttons have no hover movement; their hover is colour only.
- The trail is one 2D canvas on a 12 px grid. Each cell holds energy that fades in about 0.4 s, and a 4×4 Bayer threshold dithers the tail. It draws only while something is lit, so an idle cursor costs nothing.
- It reads the surface under the pointer (`.on-dark`, `data-theme="green"`, or the background's luminance) to pick green or lime. Tune `PX`, `CELL`, `RADIUS`, `DECAY` and `TRAIL` at the top of `Cursor.tsx`.
- Touch devices and reduced motion get the normal system cursor and no trail canvas.
- Without WebGL, each section shows its normal background colour.

**Accessibility**

- Skip link and visible focus rings throughout.
- WAI-ARIA tabs and accordions.
- The drawer traps focus and returns it to the opener.
- Form errors are announced and focused.
- Tap targets are at least 44 px.
- A real `<h1>` stays in the DOM behind decorative split headlines.

## Licence

Proprietary: © 2026 Dhrumil Kadchha, all rights reserved (see `LICENSE`). This is a private
repository; don't copy or reuse any part of it without written permission. The MedHire name,
logo and product photos belong to Medhire Hospital Accessories. The open-source libraries
and OFL fonts it uses keep their own licences, listed in `THIRD_PARTY_NOTICES.md`.

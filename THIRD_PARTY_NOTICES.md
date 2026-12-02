# Third-party notices

The MedHire website's own code and content are proprietary (see `LICENSE`). It is built on the
open-source and free-to-use software and fonts below, each under its own licence. Versions
are the ones in `package-lock.json` at the time of writing. The full licence text for each
package ships inside it under `node_modules/<package>/`.

## Runtime libraries (shipped to visitors)

| Package | Licence | Notes |
|---|---|---|
| `next` | MIT | Framework, static export |
| `react`, `react-dom` | MIT | |
| `gsap` | GSAP Standard "No Charge" licence | Free for commercial use, including all plugins (ScrollTrigger, SplitText, Flip). Terms: https://gsap.com/standard-license |
| `@gsap/react` | GSAP Standard "No Charge" licence | `useGSAP` hook. Same terms as above |
| `lenis` | MIT | Smooth scrolling |
| `three` | MIT | 3D bed |
| `@react-three/fiber` | MIT | React renderer for three.js |
| `@react-three/drei` | MIT | three.js helpers |

## Build tools (not shipped)

| Package | Licence |
|---|---|
| `tailwindcss`, `@tailwindcss/postcss` | MIT |
| `typescript` | Apache-2.0 |
| `sharp` | Apache-2.0 (image optimisation in `scripts/optimize-images.mjs`) |
| `@types/*` | MIT |

## Fonts

All three are under the SIL Open Font License 1.1, which allows use, embedding and
self-hosting on commercial websites. They are self-hosted with the site; none was taken from a
reference website.

| Font | Designer | Source | Licence |
|---|---|---|---|
| Aspekta (variable) | Ivo Dolenc | Official OFL release, `app/fonts/AspektaVF.woff2` | OFL 1.1, full text in `app/fonts/Aspekta-OFL.txt` |
| Newsreader | Production Type | Google Fonts, via `next/font/google` | OFL 1.1 |
| Space Mono | Colophon Foundry | Google Fonts, via `next/font/google` | OFL 1.1 |

## Design references

The motion and layout take their feel from integratedbio.com (liquid backgrounds), oevra.com
(type, labels, product cards) and primero.com (pixel cursor). No images, copy, logos, code,
shaders or font files were copied from any of them; everything here was written for MedHire.
See "Design notes and deviations" in `README.md`.

## Brand assets and photography

The MedHire name, the logo (redrawn as SVG from the supplied artwork), the product
photographs and the company and product information belong to Medhire Hospital Accessories.
They are used with its permission and are not covered by any open licence.

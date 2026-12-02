import { RevealMark, RevealWord } from '@/components/ui/LogoReveal'

/**
 * Load intro, on every full page load (motion allowed): the MedHire cross plays the same reveal
 * as the footer lockup, the wordmark rises centred below it, and the green overlay lifts
 * (~2.35 s in all). Pure CSS keyed off the boot script in app/layout.tsx, so it starts at first
 * paint and never waits for JavaScript to hydrate. Client-side page changes don't replay it.
 */
export function Preloader() {
  return (
    <div className="preloader no-print fixed inset-0 z-[100] items-center justify-center bg-green-900 text-white" aria-hidden="true">
      <div
        data-play
        className="mark-reveal flex flex-col items-center text-[clamp(3.25rem,2rem+5.5vw,6.75rem)] leading-none font-[620] tracking-[-0.05em] [--t0:0.15s]"
      >
        <RevealMark className="w-[1.15em] [--logo-fill:#fff] [--logo-line:var(--color-green-900)]" />
        <RevealWord className="mt-[0.32em]" />
      </div>
    </div>
  )
}

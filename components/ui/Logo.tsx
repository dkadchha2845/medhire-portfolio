/**
 * MedHire logo, redrawn as SVG from the supplied JPG (green cross with network/globe lines).
 * [CONFIRM] Replace with the official vector logo when the client supplies it.
 */
import { useId } from 'react'

export function LogoMark({ className = '', title }: { className?: string; title?: string }) {
  const id = `mh-cross-${useId().replace(/:/g, '')}`
  return (
    <svg viewBox="0 0 100 100" className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <defs>
        <clipPath id={id}>
          <rect x="31" y="2" width="38" height="96" rx="9" />
          <rect x="2" y="30" width="96" height="40" rx="9" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>
        <rect width="100" height="100" fill="var(--logo-fill, #136239)" />
        <g fill="none" stroke="var(--logo-line, #fff)" strokeWidth="3.4" strokeLinecap="round">
          <path data-mark-line pathLength={1} d="M62 -4C44 12 26 34 31 58S47 96 50 104" />
          <path data-mark-line pathLength={1} d="M22 4C38 14 60 34 63 56S58 96 56 104" />
          <path data-mark-line pathLength={1} d="M-4 74C22 64 42 60 63 56S90 44 104 36" />
          <path data-mark-line pathLength={1} d="M31 39C50 34 72 26 104 16" />
        </g>
        <g fill="var(--logo-line, #fff)">
          <circle data-mark-dot cx="45" cy="22" r="6" />
          <circle data-mark-dot cx="31" cy="39" r="6" />
          <circle data-mark-dot cx="63" cy="56" r="6" />
        </g>
      </g>
    </svg>
  )
}

export function Logo({ className = '', tone = 'dark' }: { className?: string; tone?: 'dark' | 'light' }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark className="h-8 w-8 shrink-0" />
      <span
        className={`text-[1.45rem] leading-none font-[620] tracking-[-0.045em] ${tone === 'light' ? 'text-white' : 'text-ink'}`}
      >
        medhire
      </span>
    </span>
  )
}

import type { ReactNode } from 'react'
import { Label } from './Label'
import { RevealText } from '@/components/motion/Reveal'

/** Numbered label + split-text heading + optional intro and action, used by most sections. */
export function SectionHead({
  n,
  label,
  title,
  intro,
  action,
  className = '',
  id,
  tone = 'dark',
  as = 'h2',
}: {
  n?: string | number
  label: string
  title: ReactNode
  intro?: ReactNode
  action?: ReactNode
  className?: string
  id?: string
  tone?: 'dark' | 'light'
  as?: 'h1' | 'h2'
}) {
  return (
    <div className={`grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end ${className}`}>
      <div className="max-w-[60rem]">
        <Label n={n} className={tone === 'light' ? 'text-mint-200' : 'text-green-700'}>
          {label}
        </Label>
        <RevealText as={as} id={id} className="headline mt-5 text-display">
          {title}
        </RevealText>
        {intro ? (
          <p className={`mt-6 max-w-2xl text-lead ${tone === 'light' ? 'text-white/70' : 'text-ink-60'}`}>{intro}</p>
        ) : null}
      </div>
      {action ? <div className="lg:pb-2">{action}</div> : null}
    </div>
  )
}

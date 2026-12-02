import Link from 'next/link'
import type { ReactNode } from 'react'
import { Icon } from './Icon'

type Variant = 'primary' | 'outline' | 'light' | 'ghost-light' | 'dark'

const styles: Record<Variant, string> = {
  primary: 'bg-green-700 text-white hover:bg-green-800',
  dark: 'bg-ink text-white hover:bg-green-900',
  outline: 'border border-ink/20 text-ink hover:border-green-700 hover:text-green-700 bg-white/40',
  light: 'bg-white text-ink hover:bg-mint-100',
  'ghost-light': 'border border-white/30 text-white hover:border-white hover:bg-white/10',
}
// Hover is colour only: the button and its arrow stay still.
const chip: Record<Variant, string> = {
  primary: 'bg-white/15 group-hover:bg-white/25',
  dark: 'bg-white/15 group-hover:bg-white/25',
  outline: 'bg-ink/5 group-hover:bg-green-700 group-hover:text-white',
  light: 'bg-green-700 text-white group-hover:bg-green-800',
  'ghost-light': 'bg-white/15 group-hover:bg-white/25',
}

export function Button({
  href,
  children,
  variant = 'primary',
  icon = 'arrow',
  external = false,
  className = '',
  size = 'md',
  onClick,
  type,
  ...rest
}: {
  href?: string
  children: ReactNode
  variant?: Variant
  icon?: string | null
  external?: boolean
  className?: string
  size?: 'sm' | 'md' | 'lg'
  onClick?: () => void
  type?: 'button' | 'submit'
} & Record<string, unknown>) {
  const pad = size === 'lg' ? 'h-14 pl-6 pr-2 text-[1.0625rem]' : size === 'sm' ? 'h-11 pl-4 pr-1.5 text-sm' : 'h-12 pl-5 pr-1.5 text-[0.95rem]'
  const chipSize = size === 'lg' ? 'h-10 w-10' : size === 'sm' ? 'h-8 w-8' : 'h-9 w-9'
  const cls = `group inline-flex items-center gap-3 rounded-full font-medium tracking-[-0.01em] transition-colors duration-300 ${pad} ${styles[variant]} ${icon ? '' : 'pr-5'} ${className}`
  const inner = (
    <>
      <span>{children}</span>
      {icon ? (
        <span className={`grid ${chipSize} shrink-0 place-items-center rounded-full transition-colors duration-300 ${chip[variant]}`}>
          <Icon name={icon} size={18} />
        </span>
      ) : null}
    </>
  )
  return href ? (
    external || /^(https?:|tel:|mailto:)/.test(href) ? (
      <a href={href} className={cls} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls} {...rest}>
        {inner}
      </Link>
    )
  ) : (
    <button type={type ?? 'button'} onClick={onClick} className={cls} {...rest}>
      {inner}
    </button>
  )
}

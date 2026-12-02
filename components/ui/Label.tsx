/** Bracketed monospace label, e.g. "(01) ICU BEDS". */
export function Label({
  n,
  children,
  className = '',
  dot = false,
  as: Tag = 'p',
}: {
  n?: string | number
  children?: React.ReactNode
  className?: string
  dot?: boolean
  as?: 'p' | 'span' | 'div'
}) {
  const num = typeof n === 'number' ? String(n).padStart(2, '0') : n
  return (
    <Tag className={`label inline-flex items-center gap-2 ${className}`}>
      {dot ? <span aria-hidden className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-current text-green-500" /> : null}
      {num !== undefined ? <span>({num})</span> : null}
      {children ? <span>{children}</span> : null}
    </Tag>
  )
}

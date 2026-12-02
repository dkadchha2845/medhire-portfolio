/**
 * Visible marker for sample content that is waiting for the client's real data.
 * Toggled per section by the `drafts` flags in data/content.ts; set a flag to false once the
 * real content is in, and the note disappears.
 */
export function DraftNote({ show, children = 'Sample content, to be replaced', tone = 'light', className }: {
  show: boolean
  children?: React.ReactNode
  tone?: 'light' | 'dark'
  className?: string
}) {
  if (!show) return null
  return (
    <p
      className={[
        'label inline-flex items-center gap-2 rounded-full border border-dashed px-3 py-1.5 text-[0.68rem]',
        tone === 'dark' ? 'border-white/35 text-white/70' : 'border-ink/30 text-ink-60',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-signal" />
      {children}
    </p>
  )
}

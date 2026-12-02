import { LogoMark } from './Logo'

/**
 * The animated pieces of the MedHire lockup. The motion itself is CSS (`.mark-reveal` in
 * globals.css), shared by the load intro and the footer, so both play the exact same reveal:
 * the cross opens from its centre while turning upright, its network lines draw in, the nodes
 * pop, then the wordmark rises letter by letter. Place both inside a `.mark-reveal` element.
 */
export function RevealMark({ className = '' }: { className?: string }) {
  return (
    <span data-mark className={`block ${className}`}>
      <LogoMark className="block h-auto w-full overflow-visible" />
    </span>
  )
}

const letters = 'medhire'.split('')

/**
 * "medhire" with each letter in its own box. The vertical padding keeps the tops of d/h clear of
 * the mask; the last letter drops the negative tracking so its whole glyph sits inside the box
 * (and is neither clipped nor pushed off-centre).
 */
export function RevealWord({ className = '' }: { className?: string }) {
  return (
    <span data-word className={`-my-[0.12em] flex py-[0.12em] ${className}`}>
      {letters.map((l, i) => (
        <span
          key={i}
          data-l
          className="inline-block will-change-transform last:tracking-normal"
          style={{ ['--i' as string]: i }}
        >
          {l}
        </span>
      ))}
    </span>
  )
}

'use client'

import { useId, useState } from 'react'
import { Icon } from './Icon'

export type AccordionItem = { q: string; a: string }

/** Accessible accordion: buttons with aria-expanded/aria-controls, regions labelled by them. */
export function Accordion({ items, defaultOpen = -1, className = '' }: { items: readonly AccordionItem[]; defaultOpen?: number; className?: string }) {
  const [open, setOpen] = useState(defaultOpen)
  const base = useId()
  return (
    <ul className={`border-t hairline ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        const btn = `${base}-b${i}`
        const panel = `${base}-p${i}`
        return (
          <li key={item.q} className="border-b hairline">
            <h3>
              <button
                id={btn}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panel}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className="group flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[1.125rem] leading-snug font-[460] tracking-[-0.015em] sm:text-[1.3rem]"
              >
                <span className="transition-colors group-hover:text-green-700">{item.q}</span>
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-[var(--ease-expo)] ${
                    isOpen ? 'rotate-45 border-green-700 bg-green-700 text-white' : 'border-ink/15'
                  }`}
                >
                  <Icon name="plus" size={18} />
                </span>
              </button>
            </h3>
            <div id={panel} role="region" aria-labelledby={btn} className="acc-panel" data-open={isOpen} inert={!isOpen}>
              <div>
                <p className="max-w-3xl pb-6 text-body text-ink-60">{item.a}</p>
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}

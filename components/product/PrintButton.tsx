'use client'

import { Icon } from '@/components/ui/Icon'

/**
 * "Download spec sheet": opens the browser's print dialog with a print stylesheet that turns
 * the product page into a one-page spec sheet (Save as PDF). Used until the client supplies
 * PDF brochures — then set `brochure` on the product and a direct download link is shown.
 */
export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex h-12 items-center gap-2 rounded-full border border-ink/15 px-5 transition-colors hover:border-green-700 hover:text-green-700"
    >
      <Icon name="download" size={18} /> Download spec sheet
    </button>
  )
}

import { Icon } from '@/components/ui/Icon'
import { whatsappHref } from '@/data/site'

/** Floating WhatsApp button (wa.me link with a pre-filled message). */
export function WhatsAppFab() {
  return (
    <a
      href={whatsappHref()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with MedHire on WhatsApp"
      className="wa-fab no-print group fixed right-4 bottom-4 z-[70] grid h-14 w-14 place-items-center rounded-full bg-green-700 text-white shadow-[0_10px_30px_-8px_rgba(12,43,29,0.55)] transition-[scale,opacity,visibility] duration-500 ease-[var(--ease-expo)] hover:scale-105 sm:right-6 sm:bottom-6"
    >
      <Icon name="whatsapp" size={26} />
      <span className="pointer-events-none absolute right-[calc(100%+10px)] hidden translate-x-2 rounded-full bg-ink px-3 py-1.5 text-sm whitespace-nowrap opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Chat on WhatsApp
      </span>
    </a>
  )
}

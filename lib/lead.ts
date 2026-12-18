/**
 * Lead handling shared by the dev API route (app/api/lead/route.dev.ts) and the production
 * functions: the Vercel Function (api/lead.ts) and the Cloudflare Pages Function
 * (functions/api/lead.ts). Runtime-agnostic: Web APIs only.
 */

export type LeadKind = 'quote' | 'contact'
export type LeadLine = { product: string; qty: number }
export type Lead = {
  kind: LeadKind
  name: string
  phone: string
  email?: string
  organisation?: string
  orgType?: string
  city?: string
  message?: string
  timeline?: string
  lines?: LeadLine[]
  files?: { name: string; size: number; type: string }[]
  page?: string
}

export const MAX_FILE_MB = 10
export const MAX_FILES = 3
export const ACCEPTED_FILES = '.pdf,.jpg,.jpeg,.png,.webp,.xlsx,.xls,.csv,.doc,.docx'

const str = (v: FormDataEntryValue | null, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')
const PHONE = /^[+\d][\d\s-]{7,16}$/
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

export function parseLead(fd: FormData): { ok: true; lead: Lead } | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {}
  const kind = (str(fd.get('kind')) === 'quote' ? 'quote' : 'contact') as LeadKind
  const lead: Lead = {
    kind,
    name: str(fd.get('name'), 120),
    phone: str(fd.get('phone'), 20),
    email: str(fd.get('email'), 160) || undefined,
    organisation: str(fd.get('organisation'), 160) || undefined,
    orgType: str(fd.get('orgType'), 60) || undefined,
    city: str(fd.get('city'), 80) || undefined,
    message: str(fd.get('message'), 4000) || undefined,
    timeline: str(fd.get('timeline'), 60) || undefined,
    page: str(fd.get('page'), 200) || undefined,
  }
  if (str(fd.get('company_website'))) errors.form = 'Spam detected' // honeypot

  if (lead.name.length < 2) errors.name = 'Please enter your name.'
  if (!PHONE.test(lead.phone)) errors.phone = 'Please enter a valid phone number.'
  if (lead.email && !EMAIL.test(lead.email)) errors.email = 'Please enter a valid email address.'
  if (kind === 'contact' && !lead.message) errors.message = 'Please tell us how we can help.'

  if (kind === 'quote') {
    try {
      const raw = JSON.parse(str(fd.get('lines'), 8000) || '[]') as LeadLine[]
      lead.lines = raw
        .filter((l) => l && typeof l.product === 'string' && l.product.trim())
        .slice(0, 40)
        .map((l) => ({ product: l.product.slice(0, 160), qty: Math.max(1, Math.min(9999, Math.round(Number(l.qty) || 1))) }))
    } catch {
      lead.lines = []
    }
    if (!lead.lines?.length && !lead.message) errors.lines = 'Add at least one product, or describe what you need.'
    if (!lead.city) errors.city = 'Please enter your city.'
  }

  const files = fd.getAll('files').filter((f): f is File => typeof f === 'object' && f !== null && 'size' in f && (f as File).size > 0)
  if (files.length > MAX_FILES) errors.files = `Attach up to ${MAX_FILES} files.`
  if (files.some((f) => f.size > MAX_FILE_MB * 1024 * 1024)) errors.files = `Each file must be under ${MAX_FILE_MB} MB.`
  lead.files = files.map((f) => ({ name: f.name, size: f.size, type: f.type }))

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, lead }
}

/** Cloudflare Turnstile server-side check. */
export async function verifyTurnstile(token: string, secret: string, ip?: string | null) {
  if (!token) return false
  const body = new FormData()
  body.append('secret', secret)
  body.append('response', token)
  if (ip) body.append('remoteip', ip)
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body })
  const data = (await res.json()) as { success?: boolean }
  return !!data.success
}

/** Maps a website lead to an ERPNext "Lead" document. */
export function toErpNextLead(lead: Lead) {
  const lines = lead.lines?.map((l) => `• ${l.product} × ${l.qty}`).join('\n')
  return {
    doctype: 'Lead',
    lead_name: lead.name,
    company_name: lead.organisation,
    mobile_no: lead.phone,
    email_id: lead.email,
    city: lead.city,
    source: 'Website',
    type: lead.orgType,
    request_type: lead.kind === 'quote' ? 'Request for Information' : 'Product Enquiry',
    notes: [lead.kind === 'quote' ? 'Quote request' : 'Contact form', lines, lead.timeline && `Timeline: ${lead.timeline}`, lead.message, lead.page && `Page: ${lead.page}`]
      .filter(Boolean)
      .join('\n\n'),
  }
}

/**
 * Sends the lead to ERPNext.
 * TODO(ERPNext): enable once credentials exist —
 *   POST `${ERPNEXT_URL}/api/resource/Lead` with header
 *   `Authorization: token ${ERPNEXT_API_KEY}:${ERPNEXT_API_SECRET}` and body JSON.stringify(toErpNextLead(lead)).
 *   Attach files with POST `${ERPNEXT_URL}/api/method/upload_file` (doctype=Lead, docname=<new lead name>).
 * Until then this logs the lead and returns a local reference.
 */
export async function sendToErpNext(lead: Lead, env: { ERPNEXT_URL?: string; ERPNEXT_API_KEY?: string; ERPNEXT_API_SECRET?: string }) {
  const ref = `MH-${Date.now().toString(36).toUpperCase()}`
  if (env.ERPNEXT_URL && env.ERPNEXT_API_KEY && env.ERPNEXT_API_SECRET) {
    const res = await fetch(`${env.ERPNEXT_URL.replace(/\/$/, '')}/api/resource/Lead`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `token ${env.ERPNEXT_API_KEY}:${env.ERPNEXT_API_SECRET}` },
      body: JSON.stringify(toErpNextLead(lead)),
    })
    if (!res.ok) throw new Error(`ERPNext responded ${res.status}`)
    const data = (await res.json()) as { data?: { name?: string } }
    return data.data?.name ?? ref
  }
  console.log('[lead:stub]', JSON.stringify(toErpNextLead(lead)))
  return ref
}

/** Full request handler (Web Request → Response), used by both runtimes. */
export async function handleLeadRequest(
  request: Request,
  env: { TURNSTILE_SECRET_KEY?: string; ERPNEXT_URL?: string; ERPNEXT_API_KEY?: string; ERPNEXT_API_SECRET?: string },
) {
  const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } })
  let fd: FormData
  try {
    fd = await request.formData()
  } catch {
    return json({ ok: false, error: 'Invalid form data.' }, 400)
  }
  const parsed = parseLead(fd)
  if (!parsed.ok) return json({ ok: false, errors: parsed.errors }, 422)

  // Cloudflare's public test secret always passes; set TURNSTILE_SECRET_KEY in production.
  const secret = env.TURNSTILE_SECRET_KEY || '1x0000000000000000000000000000000AA'
  const token = typeof fd.get('cf-turnstile-response') === 'string' ? (fd.get('cf-turnstile-response') as string) : ''
  try {
    const human = await verifyTurnstile(token, secret, request.headers.get('CF-Connecting-IP') ?? request.headers.get('x-real-ip'))
    if (!human) return json({ ok: false, error: 'Please complete the security check and try again.' }, 400)
  } catch {
    return json({ ok: false, error: 'Security check unavailable. Please try again, or call us.' }, 503)
  }

  try {
    const id = await sendToErpNext(parsed.lead, env)
    return json({ ok: true, id })
  } catch {
    return json({ ok: false, error: 'We could not save your request. Please call or WhatsApp us.' }, 502)
  }
}

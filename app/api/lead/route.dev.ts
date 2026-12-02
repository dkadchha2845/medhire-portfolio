/**
 * Development-only lead endpoint (this file is only picked up by `next dev`; see
 * pageExtensions in next.config.ts). Production uses the Cloudflare Pages Function in
 * functions/api/lead.ts, because a static export cannot contain POST route handlers.
 */
import { handleLeadRequest } from '@/lib/lead'

export async function POST(request: Request) {
  return handleLeadRequest(request, {
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
    ERPNEXT_URL: process.env.ERPNEXT_URL,
    ERPNEXT_API_KEY: process.env.ERPNEXT_API_KEY,
    ERPNEXT_API_SECRET: process.env.ERPNEXT_API_SECRET,
  })
}

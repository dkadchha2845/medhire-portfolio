/**
 * Vercel Function: POST /api/lead
 * Same job as the Cloudflare Pages Function in functions/api/lead.ts, and it shares all of its
 * logic through lib/lead.ts: verifies Turnstile, validates the form and forwards the lead to
 * ERPNext (stubbed, only logged, until the ERPNEXT_* variables are set). Configure in
 * Vercel → Project → Settings → Environment Variables:
 *   TURNSTILE_SECRET_KEY, ERPNEXT_URL, ERPNEXT_API_KEY, ERPNEXT_API_SECRET
 * (NEXT_PUBLIC_TURNSTILE_SITE_KEY is read at build time by the site itself.)
 */
// the explicit .js is required: Vercel runs this file as an ES module, which does not resolve
// extensionless imports (TypeScript maps it back to lib/lead.ts)
import { handleLeadRequest } from '../lib/lead.js'

export default {
  async fetch(request: Request) {
    if (request.method !== 'POST') {
      return new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), {
        status: 405,
        headers: { 'Content-Type': 'application/json', Allow: 'POST' },
      })
    }
    return handleLeadRequest(request, {
      TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
      ERPNEXT_URL: process.env.ERPNEXT_URL,
      ERPNEXT_API_KEY: process.env.ERPNEXT_API_KEY,
      ERPNEXT_API_SECRET: process.env.ERPNEXT_API_SECRET,
    })
  },
}

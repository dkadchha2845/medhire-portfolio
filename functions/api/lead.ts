/**
 * Cloudflare Pages Function: POST /api/lead
 * Verifies Turnstile, validates the form and forwards the lead to ERPNext (stubbed until
 * ERPNEXT_* secrets are set). Configure in Cloudflare → Pages → Settings → Variables:
 *   TURNSTILE_SECRET_KEY, ERPNEXT_URL, ERPNEXT_API_KEY, ERPNEXT_API_SECRET
 */
import { handleLeadRequest } from '../../lib/lead'

type Env = {
  TURNSTILE_SECRET_KEY?: string
  ERPNEXT_URL?: string
  ERPNEXT_API_KEY?: string
  ERPNEXT_API_SECRET?: string
}

export const onRequestPost = async ({ request, env }: { request: Request; env: Env }) => handleLeadRequest(request, env)

export const onRequest = async () =>
  new Response(JSON.stringify({ ok: false, error: 'Method not allowed' }), {
    status: 405,
    headers: { 'Content-Type': 'application/json', Allow: 'POST' },
  })

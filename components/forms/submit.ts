export type SubmitResult = { ok: true; id: string } | { ok: false; error?: string; errors?: Record<string, string> }

/** Posts a form to /api/lead (dev route locally, Cloudflare Pages Function in production). */
export async function submitLead(fd: FormData): Promise<SubmitResult> {
  fd.set('page', window.location.pathname + window.location.search)
  try {
    const res = await fetch('/api/lead', { method: 'POST', body: fd })
    const data = (await res.json().catch(() => ({}))) as SubmitResult
    if (res.ok && data.ok) return data
    return { ok: false, error: (data as { error?: string }).error, errors: (data as { errors?: Record<string, string> }).errors }
  } catch {
    return { ok: false, error: 'You seem to be offline. Please try again, or call us.' }
  }
}

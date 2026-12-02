'use client'

import Link from 'next/link'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Icon } from '@/components/ui/Icon'
import { TextField, TextArea, SelectField, Honeypot } from './Field'
import { Turnstile } from './Turnstile'
import { submitLead } from './submit'
import { getCategories, getProducts, getProductsByCategory } from '@/data/products'
import { audiences } from '@/data/content'
import { site, whatsappHref } from '@/data/site'
import { ACCEPTED_FILES, MAX_FILE_MB, MAX_FILES } from '@/lib/lead'

const ORG_TYPES = ['Hospital', 'Clinic / nursing home', 'Diagnostic centre', 'Home care / individual', 'Distributor / dealer', 'Government / tender', 'Other'] as const
const TIMELINES = ['As soon as possible', 'Within 1 month', '1–3 months', 'Just exploring'] as const
const STEPS = ['Products', 'Your details', 'Timeline & notes'] as const
const AUDIENCE_TO_ORG: Record<string, (typeof ORG_TYPES)[number]> = {
  hospitals: 'Hospital',
  clinics: 'Clinic / nursing home',
  diagnostics: 'Diagnostic centre',
  'home-care': 'Home care / individual',
  distributors: 'Distributor / dealer',
  government: 'Government / tender',
}

type Line = { product: string; qty: number }
type Status = { state: 'idle' | 'sending' | 'done' | 'error'; id?: string; error?: string }

/**
 * Multi-step quote request: (1) products and quantities → (2) organisation details →
 * (3) timeline, notes and file upload. Prefills from ?product=, ?variant=, ?category=, ?for=.
 */
export function QuoteForm() {
  const form = useRef<HTMLFormElement>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const [step, setStep] = useState(0)
  const [lines, setLines] = useState<Line[]>([])
  const [pick, setPick] = useState('')
  const [other, setOther] = useState('')
  const [orgType, setOrgType] = useState('')
  const [files, setFiles] = useState<File[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const [status, setStatus] = useState<Status>({ state: 'idle' })
  const [name, setName] = useState('')

  // Prefill from the URL (read on the client so the page stays statically exported).
  useEffect(() => {
    const q = new URLSearchParams(window.location.search)
    const all = getProducts()
    const prod = all.find((p) => p.slug === q.get('product'))
    const variant = q.get('variant')
    if (prod) setLines([{ product: `${prod.name}${variant ? ` — ${variant}` : ''}`, qty: 1 }])
    const cat = q.get('category')
    if (!prod && cat) setPick(getProductsByCategory(cat)[0]?.name ?? '')
    const aud = audiences.find((a) => a.id === q.get('for'))
    if (aud) setOrgType(AUDIENCE_TO_ORG[aud.id] ?? '')
  }, [])

  useEffect(() => {
    if (step > 0 || status.state !== 'idle') heading.current?.focus()
  }, [step, status.state])

  const add = (product: string) => {
    const p = product.trim()
    if (!p) return
    setLines((ls) => (ls.some((l) => l.product === p) ? ls.map((l) => (l.product === p ? { ...l, qty: l.qty + 1 } : l)) : [...ls, { product: p, qty: 1 }]))
    setErrors((e) => ({ ...e, lines: '' }))
  }

  const val = (n: string) => (form.current?.elements.namedItem(n) as HTMLInputElement | null)?.value.trim() ?? ''

  const validate = (s: number) => {
    const e: Record<string, string> = {}
    if (s === 0 && !lines.length && !val('message')) e.lines = 'Add at least one product (or skip ahead and describe what you need in the notes).'
    if (s === 1) {
      if (val('name').length < 2) e.name = 'Please enter your name.'
      if (!/^[+\d][\d\s-]{7,16}$/.test(val('phone'))) e.phone = 'Please enter a valid phone number.'
      if (val('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val('email'))) e.email = 'Please enter a valid email address.'
      if (!val('city')) e.city = 'Please enter your city.'
    }
    if (s === 2) {
      if (files.length > MAX_FILES) e.files = `Attach up to ${MAX_FILES} files.`
      if (files.some((f) => f.size > MAX_FILE_MB * 1024 * 1024)) e.files = `Each file must be under ${MAX_FILE_MB} MB.`
    }
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) requestAnimationFrame(() => (form.current?.querySelector<HTMLElement>(`[name="${first === 'lines' ? 'pick' : first}"]`) ?? null)?.focus())
    return !first
  }

  const next = () => {
    if (step === 0 && !lines.length) {
      // Allow skipping products: they can describe the need in notes on step 3.
      setErrors({})
      setStep(1)
      return
    }
    if (validate(step)) setStep((s) => Math.min(2, s + 1))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (step < 2) return next()
    if (!validate(1)) return setStep(1)
    if (!lines.length && !val('message')) {
      setErrors({ message: 'Add a product on step 1, or describe what you need here.' })
      return
    }
    if (!validate(2)) return
    if (!token) {
      setErrors({ form: 'Please complete the security check above the button.' })
      return
    }
    const fd = new FormData(form.current!)
    fd.set('kind', 'quote')
    fd.set('lines', JSON.stringify(lines))
    fd.delete('files')
    files.forEach((f) => fd.append('files', f))
    setStatus({ state: 'sending' })
    const res = await submitLead(fd)
    if (res.ok) {
      setName(val('name'))
      setStatus({ state: 'done', id: res.id })
    } else {
      setErrors(res.errors ?? {})
      setStatus({ state: 'error', error: res.error ?? 'Please check the highlighted fields.' })
      setResetKey((k) => k + 1)
      setToken('')
      if (res.errors && (res.errors.name || res.errors.phone || res.errors.city || res.errors.email)) setStep(1)
    }
  }

  if (status.state === 'done') {
    return (
      <div className="rounded-card bg-green-900 p-8 text-white on-dark sm:p-12" role="status">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-signal text-green-900">
          <Icon name="check" size={24} />
        </span>
        <h2 ref={heading} tabIndex={-1} className="headline mt-8 text-display outline-none">
          Thank you{name ? `, ${name.split(' ')[0]}` : ''}.
        </h2>
        <p className="mt-5 max-w-xl text-lead text-white/75">
          Your request is with our team (reference <span className="font-mono text-mint-200">{status.id}</span>). We usually reply with a detailed quotation within{' '}
          {site.quoteSla}.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <a href={whatsappHref(`Hi MedHire, following up on my quote request ${status.id}.`)} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-5 text-green-900">
            <Icon name="whatsapp" size={18} /> Follow up on WhatsApp
          </a>
          <Link href="/products" className="inline-flex h-12 items-center rounded-full border border-white/30 px-5 hover:border-white">
            Keep browsing
          </Link>
        </div>
      </div>
    )
  }

  const categories = getCategories()
  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="relative rounded-card bg-mist p-5 sm:p-10" aria-labelledby="quote-step-title">
      <Honeypot />
      {/* Progress */}
      <ol className="grid grid-cols-3 gap-2" aria-label="Steps">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? 'step' : undefined}>
            <span className="block h-[3px] overflow-hidden rounded-full bg-ink/10">
              <span className={`block h-full origin-left bg-green-700 transition-transform duration-700 ease-[var(--ease-expo)] ${i <= step ? 'scale-x-100' : 'scale-x-0'}`} />
            </span>
            <span className={`label mt-2 block ${i === step ? 'text-ink' : 'text-ink-60'}`}>
              ({String(i + 1).padStart(2, '0')}) <span className="hidden sm:inline">{s}</span>
            </span>
          </li>
        ))}
      </ol>

      <h2 id="quote-step-title" ref={heading} tabIndex={-1} className="headline mt-10 text-h3 outline-none">
        {step === 0 ? 'What do you need?' : step === 1 ? 'Who is it for?' : 'When, and anything else?'}
      </h2>

      {/* Step 1: products */}
      <div hidden={step !== 0} className="mt-8">
        <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor="pick" className="mb-2 block text-[0.95rem] font-medium">
              Choose a product
            </label>
            <select
              id="pick"
              name="pick"
              value={pick}
              onChange={(e) => setPick(e.target.value)}
              aria-describedby={errors.lines ? 'lines-error' : undefined}
              className="h-13 w-full appearance-none rounded-[16px] border border-ink/15 bg-white/80 px-4 outline-none focus:border-green-700"
            >
              <option value="">Select from our range…</option>
              {categories.map((c) => (
                <optgroup key={c.slug} label={c.name}>
                  {getProductsByCategory(c.slug).map((p) => (
                    <option key={p.slug}>{p.name}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <button type="button" onClick={() => (add(pick), setPick(''))} disabled={!pick} className="h-13 self-end rounded-full bg-ink px-6 text-white transition-colors hover:bg-green-800 disabled:opacity-40">
            Add
          </button>
        </div>
        <div className="mt-3 grid gap-3 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor="other" className="mb-2 block text-[0.95rem] font-medium">
              Something not listed?
            </label>
            <input
              id="other"
              value={other}
              onChange={(e) => setOther(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  add(other)
                  setOther('')
                }
              }}
              placeholder="e.g. ICU bed with weighing scale"
              className="h-13 w-full rounded-[16px] border border-ink/15 bg-white/80 px-4 outline-none placeholder:text-ink/40 focus:border-green-700"
            />
          </div>
          <button type="button" onClick={() => (add(other), setOther(''))} disabled={!other.trim()} className="h-13 self-end rounded-full border border-ink/20 px-6 transition-colors hover:border-green-700 disabled:opacity-40">
            Add
          </button>
        </div>
        {errors.lines ? (
          <p id="lines-error" role="alert" className="mt-3 text-sm text-danger">
            {errors.lines}
          </p>
        ) : null}

        <ul className="mt-6 space-y-2" aria-label="Your list" aria-live="polite">
          {lines.map((l, i) => (
            <li key={l.product} className="flex items-center gap-3 rounded-[16px] bg-white/80 p-2 pl-4">
              <span className="min-w-0 flex-1 truncate">{l.product}</span>
              <span className="flex items-center gap-1">
                <button type="button" aria-label={`Decrease quantity of ${l.product}`} onClick={() => setLines((ls) => ls.map((x, k) => (k === i ? { ...x, qty: Math.max(1, x.qty - 1) } : x)))} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5">
                  <Icon name="minus" size={16} />
                </button>
                <label className="sr-only" htmlFor={`qty-${i}`}>
                  Quantity of {l.product}
                </label>
                <input
                  id={`qty-${i}`}
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={9999}
                  value={l.qty}
                  onChange={(e) => setLines((ls) => ls.map((x, k) => (k === i ? { ...x, qty: Math.max(1, Math.min(9999, Number(e.target.value) || 1)) } : x)))}
                  className="h-11 w-16 rounded-[12px] border border-ink/12 text-center tabular-nums outline-none focus:border-green-700"
                />
                <button type="button" aria-label={`Increase quantity of ${l.product}`} onClick={() => setLines((ls) => ls.map((x, k) => (k === i ? { ...x, qty: x.qty + 1 } : x)))} className="grid h-11 w-11 place-items-center rounded-full hover:bg-ink/5">
                  <Icon name="plus" size={16} />
                </button>
                <button type="button" aria-label={`Remove ${l.product}`} onClick={() => setLines((ls) => ls.filter((_, k) => k !== i))} className="grid h-11 w-11 place-items-center rounded-full text-ink-60 hover:bg-ink/5 hover:text-danger">
                  <Icon name="close" size={16} />
                </button>
              </span>
            </li>
          ))}
          {!lines.length ? <li className="rounded-[16px] border border-dashed border-ink/15 p-5 text-center text-ink-60">No products added yet.</li> : null}
        </ul>
      </div>

      {/* Step 2: details */}
      <div hidden={step !== 1} className="mt-8 grid gap-5 sm:grid-cols-2">
        <TextField label="Your name" name="name" required autoComplete="name" error={errors.name} />
        <TextField label="Organisation" name="organisation" autoComplete="organization" />
        <SelectField label="Type of organisation" name="orgType" options={ORG_TYPES} value={orgType} onChange={(e) => setOrgType(e.target.value)} />
        <TextField label="City" name="city" required autoComplete="address-level2" error={errors.city} />
        <TextField label="Phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" error={errors.phone} hint="We will call or WhatsApp you on this number." />
        <TextField label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      </div>

      {/* Step 3: timeline, notes, files */}
      <div hidden={step !== 2} className="mt-8 space-y-6">
        <fieldset>
          <legend className="mb-3 text-[0.95rem] font-medium">When do you need it?</legend>
          <div className="flex flex-wrap gap-2">
            {TIMELINES.map((t) => (
              <label key={t} className="cursor-pointer">
                <input type="radio" name="timeline" value={t} className="peer sr-only" />
                <span className="inline-flex h-11 items-center rounded-full border border-ink/15 bg-white/70 px-4 transition-colors peer-checked:border-green-700 peer-checked:bg-green-700 peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-green-700">
                  {t}
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        <TextArea label="Notes" name="message" error={errors.message} placeholder="Ward size, delivery location, tender reference, preferred variants…" />
        <div>
          <label htmlFor="files" className="mb-2 block text-[0.95rem] font-medium">
            Attach a tender document or list <span className="font-normal text-ink-60">(optional)</span>
          </label>
          <label htmlFor="files" className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-[16px] border border-dashed border-ink/25 bg-white/60 p-5 text-center transition-colors hover:border-green-700">
            <Icon name="upload" size={22} className="text-green-700" />
            <span>
              <span className="font-medium text-green-700">Choose files</span> or drop them here
            </span>
            <span className="text-sm text-ink-60">
              PDF, image, Excel or Word · up to {MAX_FILES} files, {MAX_FILE_MB} MB each
            </span>
          </label>
          <input
            id="files"
            name="files"
            type="file"
            multiple
            accept={ACCEPTED_FILES}
            aria-describedby={errors.files ? 'files-error' : undefined}
            onChange={(e) => setFiles(Array.from(e.target.files ?? []))}
            className="sr-only"
          />
          {files.length ? (
            <ul className="mt-3 space-y-1 text-sm">
              {files.map((f) => (
                <li key={f.name} className="flex justify-between gap-3 rounded-[12px] bg-white/70 px-3 py-2">
                  <span className="truncate">{f.name}</span>
                  <span className="shrink-0 text-ink-60">{(f.size / 1024 / 1024).toFixed(1)} MB</span>
                </li>
              ))}
            </ul>
          ) : null}
          {errors.files ? (
            <p id="files-error" role="alert" className="mt-2 text-sm text-danger">
              {errors.files}
            </p>
          ) : null}
        </div>
        <Turnstile onToken={setToken} resetKey={resetKey} />
      </div>

      {errors.form || status.state === 'error' ? (
        <p role="alert" className="mt-6 rounded-[14px] bg-danger/10 px-4 py-3 text-danger">
          {errors.form || status.error}{' '}
          {status.state === 'error' ? (
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="underline">
              WhatsApp us instead
            </a>
          ) : null}
        </p>
      ) : null}

      <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => setStep((s) => s - 1)} className="inline-flex h-12 items-center gap-2 rounded-full px-4 hover:bg-ink/5">
            <Icon name="arrow" size={16} className="rotate-180" /> Back
          </button>
        ) : (
          <span className="text-sm text-ink-60">{lines.length ? `${lines.length} item${lines.length > 1 ? 's' : ''} in your list` : 'Step 1 of 3'}</span>
        )}
        <button
          type="submit"
          disabled={status.state === 'sending'}
          className="group inline-flex h-13 items-center gap-3 rounded-full bg-green-700 pr-2 pl-6 font-medium text-white transition-colors hover:bg-green-800 disabled:opacity-70"
        >
          {step < 2 ? (step === 0 && !lines.length ? 'Skip for now' : 'Continue') : status.state === 'sending' ? 'Sending…' : 'Send request'}
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
            {status.state === 'sending' ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Icon name="arrow" size={17} />}
          </span>
        </button>
      </div>
    </form>
  )
}

'use client'

import { useRef, useState, type FormEvent } from 'react'
import { Icon } from '@/components/ui/Icon'
import { TextField, TextArea, SelectField, Honeypot } from './Field'
import { Turnstile } from './Turnstile'
import { submitLead } from './submit'
import { whatsappHref } from '@/data/site'

const TOPICS = ['Product enquiry', 'Bulk / institutional order', 'Service or AMC', 'Dealership', 'Other'] as const

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [token, setToken] = useState('')
  const [resetKey, setResetKey] = useState(0)
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const fd = new FormData(form.current!)
    const v = (k: string) => String(fd.get(k) ?? '').trim()
    const errs: Record<string, string> = {}
    if (v('name').length < 2) errs.name = 'Please enter your name.'
    if (!/^[+\d][\d\s-]{7,16}$/.test(v('phone'))) errs.phone = 'Please enter a valid phone number.'
    if (v('email') && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v('email'))) errs.email = 'Please enter a valid email address.'
    if (!v('message')) errs.message = 'Please tell us how we can help.'
    if (!token && !Object.keys(errs).length) errs.form = 'Please complete the security check above the button.'
    setErrors(errs)
    const first = Object.keys(errs).find((k) => k !== 'form')
    if (first) return form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()
    if (errs.form) return

    fd.set('kind', 'contact')
    if (v('topic')) fd.set('message', `[${v('topic')}] ${v('message')}`)
    setState('sending')
    const res = await submitLead(fd)
    if (res.ok) {
      setState('done')
      form.current?.reset()
    } else {
      setErrors(res.errors ?? {})
      setMsg(res.error ?? 'Please check the highlighted fields.')
      setState('error')
      setResetKey((k) => k + 1)
      setToken('')
    }
  }

  if (state === 'done') {
    return (
      <div role="status" className="rounded-card bg-green-900 p-8 text-white on-dark sm:p-10">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-signal text-green-900">
          <Icon name="check" size={22} />
        </span>
        <p className="headline mt-6 text-h3">Message received.</p>
        <p className="mt-3 text-white/75">Thank you. Someone from our team will get back to you shortly, usually the same working day.</p>
        <button type="button" onClick={() => setState('idle')} className="mt-7 inline-flex h-11 items-center rounded-full border border-white/30 px-5 hover:border-white">
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form ref={form} onSubmit={onSubmit} noValidate className="relative grid gap-5 rounded-card bg-mist p-5 sm:grid-cols-2 sm:p-10" aria-label="Contact form">
      <Honeypot />
      <TextField label="Your name" name="name" required autoComplete="name" error={errors.name} />
      <TextField label="Phone" name="phone" type="tel" required autoComplete="tel" inputMode="tel" error={errors.phone} />
      <TextField label="Email" name="email" type="email" autoComplete="email" error={errors.email} />
      <SelectField label="Topic" name="topic" options={TOPICS} />
      <TextArea label="Message" name="message" required error={errors.message} className="sm:col-span-2" />
      <div className="sm:col-span-2">
        <Turnstile onToken={setToken} resetKey={resetKey} />
      </div>
      {errors.form || state === 'error' ? (
        <p role="alert" className="rounded-[14px] bg-danger/10 px-4 py-3 text-danger sm:col-span-2">
          {errors.form || msg}{' '}
          {state === 'error' ? (
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="underline">
              WhatsApp us instead
            </a>
          ) : null}
        </p>
      ) : null}
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={state === 'sending'}
          className="inline-flex h-13 items-center gap-3 rounded-full bg-green-700 pr-2 pl-6 font-medium text-white transition-colors hover:bg-green-800 disabled:opacity-70"
        >
          {state === 'sending' ? 'Sending…' : 'Send message'}
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white/15">
            {state === 'sending' ? <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" /> : <Icon name="arrow" size={17} />}
          </span>
        </button>
      </div>
    </form>
  )
}

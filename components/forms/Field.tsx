import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

const base =
  'w-full rounded-[16px] border bg-white/80 px-4 text-[1rem] text-ink outline-none transition-colors placeholder:text-ink/40 focus:border-green-700 aria-[invalid=true]:border-danger'

type Common = { label: string; name: string; error?: string; hint?: ReactNode; required?: boolean; className?: string }

function Wrap({ label, name, error, hint, required, className = '', children }: Common & { children: ReactNode }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="mb-2 block text-[0.95rem] font-medium">
        {label}
        {required ? <span className="text-green-700"> *</span> : <span className="font-normal text-ink-60"> (optional)</span>}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${name}-hint`} className="mt-1.5 text-sm text-ink-60">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${name}-error`} className="mt-1.5 text-sm text-danger" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  )
}

const describedBy = (name: string, error?: string, hint?: ReactNode) => (error ? `${name}-error` : hint ? `${name}-hint` : undefined)

export function TextField({ label, name, error, hint, required, className, ...rest }: Common & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Wrap label={label} name={name} error={error} hint={hint} required={required} className={className}>
      <input
        id={name}
        name={name}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        className={`${base} h-13 border-ink/15`}
        {...rest}
      />
    </Wrap>
  )
}

export function TextArea({ label, name, error, hint, required, className, ...rest }: Common & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Wrap label={label} name={name} error={error} hint={hint} required={required} className={className}>
      <textarea
        id={name}
        name={name}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        rows={5}
        className={`${base} border-ink/15 py-3.5 leading-relaxed`}
        {...rest}
      />
    </Wrap>
  )
}

export function SelectField({
  label,
  name,
  error,
  hint,
  required,
  className,
  options,
  ...rest
}: Common & SelectHTMLAttributes<HTMLSelectElement> & { options: readonly string[] }) {
  return (
    <Wrap label={label} name={name} error={error} hint={hint} required={required} className={className}>
      <select
        id={name}
        name={name}
        required={required}
        aria-invalid={!!error}
        aria-describedby={describedBy(name, error, hint)}
        className={`${base} h-13 appearance-none border-ink/15 bg-[url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' fill='none' stroke='%230e1411' stroke-width='1.6'%3E%3Cpath d='m5 8 5 5 5-5'/%3E%3C/svg%3E")] bg-[length:20px] bg-[right_14px_center] bg-no-repeat pr-10`}
        {...rest}
      >
        <option value="">Select…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </Wrap>
  )
}

/** Hidden honeypot field (bots fill it, people never see it). */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Company website
        <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}

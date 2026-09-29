import { useState, type FormEvent } from 'react'
import { AlertCircle, CheckCircle2, Info, Loader2, Send } from 'lucide-react'
import { site } from '../config/site'

type Status = 'idle' | 'loading' | 'success' | 'error' | 'not-configured'
interface Values { name: string; email: string; message: string }
type Errors = Partial<Record<keyof Values, string>>

function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Please write at least 10 characters.'
  return e
}

/** Sends the message through whichever provider is configured in src/config/site.ts. */
async function send(v: Values): Promise<void> {
  const { provider, formspree, emailjs, resend } = site.form
  const payload = { name: v.name, email: v.email, message: v.message }

  if (provider === 'formspree') {
    const r = await fetch(formspree.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!r.ok) throw new Error(`Formspree responded with ${r.status}`)
    return
  }
  if (provider === 'emailjs') {
    const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id: emailjs.serviceId,
        template_id: emailjs.templateId,
        user_id: emailjs.publicKey,
        template_params: { from_name: v.name, reply_to: v.email, message: v.message, to_email: site.email },
      }),
    })
    if (!r.ok) throw new Error(`EmailJS responded with ${r.status}`)
    return
  }
  if (provider === 'resend') {
    const r = await fetch(resend.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!r.ok) throw new Error(`Resend endpoint responded with ${r.status}`)
  }
}

function isConfigured(): boolean {
  const { provider, formspree, emailjs, resend } = site.form
  if (provider === 'formspree') return !!formspree.endpoint
  if (provider === 'emailjs') return !!(emailjs.serviceId && emailjs.templateId && emailjs.publicKey)
  if (provider === 'resend') return !!resend.endpoint
  return false
}

const field =
  'w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition focus:border-cyan/60 focus:outline-none focus:ring-2 focus:ring-cyan/30'

export default function ContactForm() {
  const [values, setValues] = useState<Values>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')

  const set = (k: keyof Values) => (e: { target: { value: string } }) => setValues((v) => ({ ...v, [k]: e.target.value }))

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) return

    if (!isConfigured()) {
      setStatus('not-configured')
      return
    }
    setStatus('loading')
    try {
      await send(values)
      setStatus('success')
      setValues({ name: '', email: '', message: '' })
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Portfolio message from ${values.name}`)}&body=${encodeURIComponent(values.message + '\n\n— ' + values.name + ' (' + values.email + ')')}`

  return (
    <form onSubmit={onSubmit} noValidate aria-label="Contact form" className="glass rounded-3xl p-6 sm:p-8">
      <div className="space-y-5">
        {(
          [
            ['name', 'Name', 'text', 'name'],
            ['email', 'Email', 'email', 'email'],
          ] as const
        ).map(([key, label, type, autoComplete]) => (
          <div key={key}>
            <label htmlFor={`cf-${key}`} className="mb-1.5 block text-sm text-zinc-300">{label}</label>
            <input
              id={`cf-${key}`}
              type={type}
              autoComplete={autoComplete}
              value={values[key]}
              onChange={set(key)}
              aria-invalid={!!errors[key]}
              aria-describedby={errors[key] ? `cf-${key}-err` : undefined}
              className={`${field} ${errors[key] ? 'border-red-400/70' : 'border-white/10'}`}
            />
            {errors[key] && <p id={`cf-${key}-err`} role="alert" className="mt-1.5 text-xs text-red-300">{errors[key]}</p>}
          </div>
        ))}
        <div>
          <label htmlFor="cf-message" className="mb-1.5 block text-sm text-zinc-300">Message</label>
          <textarea
            id="cf-message"
            rows={5}
            value={values.message}
            onChange={set('message')}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? 'cf-message-err' : undefined}
            className={`${field} resize-y ${errors.message ? 'border-red-400/70' : 'border-white/10'}`}
          />
          {errors.message && <p id="cf-message-err" role="alert" className="mt-1.5 text-xs text-red-300">{errors.message}</p>}
        </div>
      </div>

      <button type="submit" disabled={status === 'loading'} className="btn-primary mt-6 w-full disabled:cursor-wait disabled:opacity-70">
        {status === 'loading' ? (<><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…</>) : (<><Send size={16} aria-hidden="true" /> Send Message</>)}
      </button>

      <div aria-live="polite" className="mt-4 text-sm">
        {status === 'success' && (
          <p className="flex items-start gap-2 text-emerald-300"><CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" /> Message sent. Thank you, I will get back to you soon.</p>
        )}
        {status === 'error' && (
          <p className="flex items-start gap-2 text-red-300">
            <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>The message could not be sent. Please try again, or email <a className="underline" href={`mailto:${site.email}`}>{site.email}</a> directly.</span>
          </p>
        )}
        {status === 'not-configured' && (
          <p className="flex items-start gap-2 text-amber-200/90">
            <Info size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
            <span>
              This form is not connected to an email service yet, so nothing was sent.{' '}
              <a className="underline" href={mailto}>Open your email app with this message</a> instead.
            </span>
          </p>
        )}
      </div>
    </form>
  )
}

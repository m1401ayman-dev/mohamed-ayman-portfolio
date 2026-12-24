'use client'
import { useState } from 'react'
import { SITE } from '@/data/site'

/**
 * With NEXT_PUBLIC_FORMSPREE_ID set (free form ID from formspree.io), the message is delivered directly.
 * Without it, the form falls back to opening the visitor's email app with a prepared message.
 * The WhatsApp button works either way: it opens a chat with the same message already written.
 */
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID

type FormStatus = 'idle' | 'sending' | 'sent' | 'prepared' | 'error'

const input =
  'w-full rounded-md border border-ink/[.18] bg-paper2 px-4 py-3.5 text-[.95rem] text-ink outline-none transition-colors placeholder:text-ink/[.5] focus:border-resolved'
const label = 'mb-1.5 block text-[.82rem] font-semibold text-ink/[.75]'

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')

  const compose = (form: HTMLFormElement) => {
    const f = new FormData(form)
    const get = (k: string) => String(f.get(k) ?? '').trim()
    const name = [get('firstName'), get('lastName')].filter(Boolean).join(' ')
    const body = [
      `Name: ${name || '-'}`,
      `Email: ${get('email') || '-'}`,
      `Company / Project: ${get('company') || '-'}`,
      '',
      'Project details:',
      get('message') || '-',
    ].join('\n')
    return { f, name, body }
  }

  const sendWhatsApp = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form
    if (!form || !form.reportValidity()) return
    window.open(`${SITE.whatsapp}?text=${encodeURIComponent(compose(form).body)}`, '_blank', 'noopener,noreferrer')
  }

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const { f, name, body } = compose(form)

    if (FORMSPREE_ID) {
      setStatus('sending')
      try {
        const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: f,
        })
        if (!res.ok) throw new Error(String(res.status))
        form.reset()
        setStatus('sent')
      } catch {
        setStatus('error')
      }
      return
    }

    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(`Project enquiry from ${name || 'website visitor'}`)}&body=${encodeURIComponent(body)}`
    setStatus('prepared')
  }

  return (
    <form onSubmit={submit} className="border border-ink/[.15] bg-paper2 p-5 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-first" className={label}>First name</label>
          <input id="cf-first" className={input} name="firstName" required autoComplete="given-name" />
        </div>
        <div>
          <label htmlFor="cf-last" className={label}>Last name</label>
          <input id="cf-last" className={input} name="lastName" autoComplete="family-name" />
        </div>
      </div>
      <div className="mt-3 grid gap-3">
        <div>
          <label htmlFor="cf-email" className={label}>Email address</label>
          <input id="cf-email" className={input} type="email" name="email" required autoComplete="email" />
        </div>
        <div>
          <label htmlFor="cf-company" className={label}>Company / project <span className="font-normal text-ink/[.55]">(optional)</span></label>
          <input id="cf-company" className={input} name="company" autoComplete="organization" />
        </div>
        <div>
          <label htmlFor="cf-message" className={label}>Project details</label>
          <textarea id="cf-message" className={`${input} min-h-[180px] resize-y`} name="message" required />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-4">
        <button type="submit" className="ink-button" disabled={status === 'sending'}>
          {FORMSPREE_ID ? (status === 'sending' ? 'Sending…' : 'Send message') : 'Send by email'}
        </button>
        <button type="button" onClick={sendWhatsApp} className="rounded-md border border-ink/[.20] px-5 py-3 text-[.9rem] font-semibold text-ink transition-colors hover:border-ink/[.45]">
          Send on WhatsApp
        </button>
        <p role="status" aria-live="polite" className="text-[.82rem] text-ink/[.66]">
          {status === 'sent' && 'Thanks — your message was sent. I will reply by email.'}
          {status === 'error' && <>Something went wrong. Please email me directly at <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a>.</>}
          {status === 'prepared' && <>Your email app should open with a prepared message. If nothing opened, write to <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a>.</>}
        </p>
      </div>
    </form>
  )
}

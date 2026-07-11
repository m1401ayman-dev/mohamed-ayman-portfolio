'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { SITE } from '@/data/site'

type FormStatus = 'idle' | 'prepared'

const inputClass =
  'peer w-full border border-white/[0.085] bg-black/[0.38] px-[1.125rem] pb-3.5 pt-7 font-inter text-[0.92rem] text-white outline-none transition-all duration-300 placeholder:text-transparent hover:border-white/[0.16] focus:border-gold/[0.72] focus:bg-black/[0.52]'

const labelClass =
  'pointer-events-none absolute left-[1.125rem] top-3.5 text-[0.6rem] font-extrabold uppercase tracking-[0.17em] text-white/[0.32] transition-all duration-300 peer-focus:top-1.5 peer-focus:text-[0.54rem] peer-focus:text-gold peer-[:not(:placeholder-shown)]:top-1.5 peer-[:not(:placeholder-shown)]:text-[0.54rem]'

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    const form = new FormData(e.currentTarget)
    const firstName = String(form.get('firstName') ?? '').trim()
    const lastName = String(form.get('lastName') ?? '').trim()
    const email = String(form.get('email') ?? '').trim()
    const company = String(form.get('company') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()
    const fullName = [firstName, lastName].filter(Boolean).join(' ')

    const subject = encodeURIComponent(`Project enquiry from ${fullName || 'website visitor'}`)
    const body = encodeURIComponent(
      [
        `Name: ${fullName || '-'}`,
        `Email: ${email || '-'}`,
        `Company / Project: ${company || '-'}`,
        '',
        'Project details:',
        message || '-',
      ].join('\n')
    )

    window.location.href = `mailto:${SITE.email}?subject=${subject}&body=${body}`
    setStatus('prepared')
  }

  return (
    <form onSubmit={handleSubmit} className="premium-surface flex flex-col gap-2 p-3 sm:p-4">
      <div className="px-2 pb-3 pt-2 sm:px-3">
        <div className="mb-2 text-[0.62rem] font-extrabold uppercase tracking-[0.2em] text-gold">Project intake</div>
        <p className="max-w-md text-[0.78rem] leading-relaxed text-white/[0.42]">
          Share the project context. Your email app will open with a prepared message for review before sending.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="relative">
          <input
            type="text"
            id="fn"
            name="firstName"
            autoComplete="given-name"
            placeholder="First Name"
            required
            className={inputClass}
          />
          <label htmlFor="fn" className={labelClass}>
            First Name
          </label>
        </div>
        <div className="relative">
          <input
            type="text"
            id="ln"
            name="lastName"
            autoComplete="family-name"
            placeholder="Last Name"
            className={inputClass}
          />
          <label htmlFor="ln" className={labelClass}>
            Last Name
          </label>
        </div>
      </div>

      <div className="relative">
        <input
          type="email"
          id="em"
          name="email"
          autoComplete="email"
          placeholder="Email Address"
          required
          className={inputClass}
        />
        <label htmlFor="em" className={labelClass}>
          Email Address
        </label>
      </div>

      <div className="relative">
        <input
          type="text"
          id="co"
          name="company"
          autoComplete="organization"
          placeholder="Company / Project"
          className={inputClass}
        />
        <label htmlFor="co" className={labelClass}>
          Company / Project
        </label>
      </div>

      <div className="relative">
        <textarea
          id="msg"
          name="message"
          autoComplete="off"
          placeholder="Project Details"
          required
          rows={6}
          className={`${inputClass} resize-y leading-relaxed`}
        />
        <label htmlFor="msg" className={labelClass}>
          Project Details
        </label>
      </div>

      <div className="flex flex-col gap-4 px-1 pt-4 sm:flex-row sm:items-center sm:justify-between sm:px-0">
        <button
          type="submit"
          className="group relative inline-flex min-h-[3.25rem] items-center justify-center overflow-hidden border border-gold/[0.72] bg-gradient-to-r from-gold via-gold2 to-gold px-8 py-3.5 font-syne text-[0.68rem] font-extrabold uppercase tracking-[0.18em] text-black shadow-[0_20px_70px_rgba(200,168,75,0.20)] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_26px_90px_rgba(200,168,75,0.28)]"
        >
          <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 skew-x-[-18deg] bg-white/[0.20] opacity-0 blur-md transition-all duration-700 group-hover:left-[115%] group-hover:opacity-100" />
          <span className="relative z-10">Open Email App →</span>
        </button>

        {status === 'prepared' && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[0.78rem] font-semibold leading-relaxed text-gold sm:max-w-[270px]"
          >
            ✓ Your email app should open with a prepared message. Please review and send it from there.
          </motion.p>
        )}
      </div>
    </form>
  )
}

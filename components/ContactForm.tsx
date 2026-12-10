'use client'

import { FormEvent, useState } from 'react'

type Division = 'group' | 'construction' | 'management' | 'equities'

const fieldClass =
  'w-full bg-brand-white text-brand-black border-2 border-brand-black rounded-sm px-4 py-3 text-base focus:outline-none focus:ring-2 focus:ring-brand-black focus:ring-offset-2 placeholder:text-brand-silver'

export default function ContactForm({ division }: { division: Division }) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    setStatus('sending')
    setErrorMsg('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          division,
          name: data.get('name'),
          email: data.get('email'),
          phone: data.get('phone'),
          message: data.get('message'),
          website: data.get('website'),
        }),
      })
      if (res.ok) {
        form.reset()
        setStatus('sent')
      } else {
        const j = await res.json().catch(() => ({}))
        setErrorMsg(j?.error || 'Something went wrong. Please try again.')
        setStatus('error')
      }
    } catch {
      setErrorMsg('Network error. Please try again.')
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div role="status" className="border-l-4 border-brand-black pl-8 py-4">
        <h3 className="text-2xl md:text-3xl font-bold text-brand-black mb-2">Thank you.</h3>
        <p className="text-brand-silver-dark">
          Your message has been sent. We will get back to you shortly.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-6 px-6 py-3 border-2 border-brand-black text-brand-black font-medium hover:bg-brand-black hover:text-brand-white transition-colors"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6" noValidate={false}>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-brand-silver-dark mb-2">Name *</label>
          <input id="name" name="name" type="text" required maxLength={100} autoComplete="name" className={fieldClass} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-brand-silver-dark mb-2">Email *</label>
          <input id="email" name="email" type="email" required maxLength={254} autoComplete="email" className={fieldClass} />
        </div>
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-brand-silver-dark mb-2">Phone (optional)</label>
        <input id="phone" name="phone" type="tel" maxLength={40} autoComplete="tel" className={fieldClass} />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-brand-silver-dark mb-2">Message *</label>
        <textarea id="message" name="message" required minLength={10} maxLength={5000} rows={6} className={fieldClass} />
      </div>
      {/* Honeypot field for bots */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="px-8 py-4 bg-brand-black text-brand-white font-medium border-2 border-brand-black hover:bg-brand-white hover:text-brand-black transition-colors disabled:opacity-60"
        >
          {status === 'sending' ? 'Sending…' : 'Send Message'}
        </button>
        {status === 'error' && (
          <p role="alert" className="text-brand-black font-medium">{errorMsg}</p>
        )}
      </div>
    </form>
  )
}

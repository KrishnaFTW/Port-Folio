import { useState } from 'react'
import emailjs from '@emailjs/browser'
import Section from '../components/ui/Section.jsx'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('')

  async function onSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      setStatus('success')
      setForm({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let’s work together">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <div className="text-sm text-zinc-400">Email</div>
          <a
            href="mailto:krishnaranode@gmail.com"
            className="mt-1 block text-lg font-semibold text-white"
          >
            krishnaranode@gmail.com
          </a>
        </div>

        <form className="card p-6" onSubmit={onSubmit}>
          <div className="grid gap-3">
            <input
              required
              placeholder="Name"
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-500"
              value={form.name}
              onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            />
            <input
              required
              type="email"
              placeholder="Email"
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-500"
              value={form.email}
              onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
            />
            <textarea
              required
              rows={5}
              placeholder="Message"
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-zinc-500"
              value={form.message}
              onChange={(e) =>
                setForm((p) => ({ ...p, message: e.target.value }))
              }
            />
            <button className="btn btn-primary" disabled={status === 'sending'}>
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
            {status === 'success' ? (
              <p className="text-xs text-emerald-300">Message sent successfully.</p>
            ) : null}
            {status === 'error' ? (
              <p className="text-xs text-rose-300">
                Failed to send. Check EmailJS env variables.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </Section>
  )
}


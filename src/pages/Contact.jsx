import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { company } from '../config.js'

const socials = [
  ['linkedin', 'LinkedIn', 'in'],
  ['youtube', 'YouTube', '▶'],
  ['x', 'X', 'X'],
]

const field = 'w-full rounded-md border border-primary/25 bg-paper px-3 py-2 text-sm outline-primary'
const iconWrap = 'grid size-9 shrink-0 place-items-center rounded-full bg-primary text-paper'

export default function Contact() {
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    setStatus({ type: 'sending', message: '' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      if (res.status === 429) throw new Error('Too many requests. Please wait a minute and try again.')
      const data = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(data.error || 'Could not send your enquiry. Please call us.')
      form.reset()
      setStatus({ type: 'success', message: 'Thank you! Your enquiry has been sent.' })
    } catch (error) {
      setStatus({ type: 'error', message: error.message })
    }
  }

  return (
    <>
      <section className="bg-tint">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-2 lg:grid-cols-[1fr_1.4fr_1.4fr]">
          <img src="/img/hero-contact.jpg" alt="Office building" className="hidden h-full w-full rounded-lg object-cover lg:block" />

          <div>
            <h1 className="text-4xl font-extrabold">Contact Us</h1>
            <p className="mt-1 text-xl font-bold">We're Here to Help You!</p>
            <p className="mt-4 text-sm leading-6">
              Get in touch with our team for any GeM, Tender or Business Support. We are happy to assist you.
            </p>
            <ul className="mt-5 space-y-4 font-semibold">
              <li>
                <a href={company.phoneHref} className="flex items-center gap-3">
                  <span className={iconWrap}><Phone className="size-4" /></span> {company.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 break-all">
                  <span className={iconWrap}><Mail className="size-4" /></span> {company.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <span className={iconWrap}><MapPin className="size-4" /></span>
                <span>{company.location}<br />(Services Across India)</span>
              </li>
            </ul>
            <div className="mt-6 flex items-center gap-3">
              <span className="font-bold">Follow Us</span>
              {socials.map(([key, name, mark]) =>
                company.social[key] ? (
                  <a key={key} href={company.social[key]} target="_blank" rel="noopener noreferrer" aria-label={name} className={iconWrap}>
                    <span className="text-sm font-bold">{mark}</span>
                  </a>
                ) : (
                  <span key={key} title={name} className={iconWrap}>
                    <span className="text-sm font-bold">{mark}</span>
                  </span>
                ),
              )}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3 self-start rounded-xl bg-paper p-6 shadow-lg">
            <h2 className="text-xl font-bold">Send Us an Enquiry</h2>
            <input className={field} name="name" placeholder="Your Name" aria-label="Your Name" required minLength={2} maxLength={80} autoComplete="name" />
            <input className={field} name="mobile" type="tel" placeholder="Your Mobile Number" aria-label="Your Mobile Number" required pattern="[0-9+ \-]{10,16}" maxLength={16} autoComplete="tel" />
            <textarea className={field} name="message" rows={5} placeholder="Your Message" aria-label="Your Message" required minLength={5} maxLength={2000} />
            {/* Honeypot: hidden from people, filled by spam bots */}
            <input name="website" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" disabled={status.type === 'sending'} className="w-full rounded-md bg-primary py-3 font-bold text-paper hover:bg-accent disabled:opacity-60">
              {status.type === 'sending' ? 'Sending...' : 'Submit'}
            </button>
            <p role="status" className={`text-sm font-semibold ${status.type === 'error' ? 'text-red-600' : 'text-primary'}`}>
              {status.message}
            </p>
          </form>
        </div>
      </section>

      <footer className="bg-accent px-4 py-4 text-center text-sm font-semibold text-paper">
        {company.name} | Perfect Tender Consultancy – Grow Together, Achieve More
      </footer>
    </>
  )
}

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import LocalTime from '../components/LocalTime'
import { WhatsAppIcon } from '../components/Icons'
import Faq from '../sections/Faq'
import { googleReviews, profile, waLink } from '../data/site'
import './Contact.css'

const topics = ['Website', 'Web app / CRM', '3D Tour / Render', 'AI Ad Film', 'Video / Reels', 'Brand Posters']
const empty = { name: '', reach: '', topic: 'Website', message: '' }

export default function Contact() {
  const [form, setForm] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null)
  const [mapMode, setMapMode] = useState('map')
  const nameRef = useRef(null)
  const reachRef = useRef(null)
  const msgRef = useRef(null)
  const refs = { name: nameRef, reach: reachRef, message: msgRef }

  /* warn before leaving with an unsent message */
  useEffect(() => {
    const dirty = [form.name, form.reach, form.message].some((v) => v.trim())
    if (!dirty) return
    const warn = (e) => { e.preventDefault(); e.returnValue = '' }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [form])

  const set = (k) => (e) => {
    const value = e.target.value
    setForm((f) => ({ ...f, [k]: value }))
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }))
  }

  const validate = () => {
    const v = { name: form.name.trim(), reach: form.reach.trim(), topic: form.topic, message: form.message.trim() }
    const e = {}
    if (!v.name) e.name = 'Add your name so I know who’s writing.'
    if (!v.reach) e.reach = 'Add an email or a phone number so I can reply.'
    else if (!/@/.test(v.reach) && v.reach.replace(/\D/g, '').length < 7) e.reach = 'That doesn’t look like an email or a phone number.'
    if (v.message.length < 10) e.message = 'Tell me a little more about what you want to create.'
    setErrors(e)
    const first = Object.keys(e)[0]
    if (first) refs[first].current?.focus()
    return first ? null : v
  }

  const body = (v) => `Hi Rifad,\n\nProject type: ${v.topic}\n${v.message}\n\nName: ${v.name}\nReach me at: ${v.reach}`

  const submit = (via) => (ev) => {
    if (ev) ev.preventDefault()
    const v = validate()
    if (!v) return
    if (via === 'wa') window.open(waLink(body(v)), '_blank', 'noopener')
    else window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${v.topic} enquiry from ${v.name}`)}&body=${encodeURIComponent(body(v))}`
    setSent(via)
    setForm(empty)
  }

  const onKey = (e) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) submit('wa')(e)
  }

  return (
    <div className="page contact">
      <section className="contact-hero wrap" aria-labelledby="contact-title">
        <div className="contact-copy" data-stagger="90">
          <h1 id="contact-title" className="t-display" data-reveal>Let’s talk.</h1>
          <p className="t-statement" data-reveal>
            Tell me about your business — website, web app, interactive 3D tour, AI ad film, video reels or brand posters. I’ll come back with a plan and a price.
          </p>
          <div className="contact-ways" data-reveal>
            <a className="btn btn-primary" href={waLink('Hi Rifad, I would like to talk about a project (website / 3D / video).')} target="_blank" rel="noreferrer">
              <WhatsAppIcon /> WhatsApp {profile.phone}
            </a>
            <a className="btn contact-mail" href={`mailto:${profile.email}`}><Mail aria-hidden="true" /> {profile.email}</a>
            <a className="btn" href={profile.phoneHref}><Phone aria-hidden="true" /> Call</a>
          </div>
        </div>
        <figure className="contact-photo" data-reveal>
          <img src="/portrait.webp" alt="Muhammed Rifad KP, the developer you will be talking to" width="630" height="787" />
          <figcaption className="contact-chip glass">
            <span className="contact-chip-name">Rifad, in Calicut</span>
            <LocalTime />
          </figcaption>
        </figure>
      </section>

      <section className="contact-write wrap section" aria-labelledby="form-title">
        <div className="contact-write-head" data-stagger="80">
          <h2 id="form-title" className="t-h2" data-reveal>Write to me.</h2>
          <p className="contact-note" data-reveal>
            Fill this in and it opens WhatsApp, or your email app, with the message written out. You press send there, so you keep a copy.
          </p>
        </div>
        <form className="contact-form" noValidate onSubmit={submit('wa')} data-reveal>
          <div className="field">
            <label htmlFor="f-name">Your name</label>
            <input
              id="f-name" ref={nameRef} name="name" autoComplete="name"
              value={form.name} onChange={set('name')} placeholder="Arjun Menon…"
              aria-invalid={!!errors.name} aria-describedby={errors.name ? 'e-name' : undefined}
            />
            {errors.name && <p id="e-name" className="field-error">{errors.name}</p>}
          </div>
          <div className="field">
            <label htmlFor="f-reach">Email or phone</label>
            <input
              id="f-reach" ref={reachRef} name="contact" autoComplete="email" inputMode="email" spellCheck="false"
              value={form.reach} onChange={set('reach')} placeholder="you@company.com or +971…"
              aria-invalid={!!errors.reach} aria-describedby={errors.reach ? 'e-reach' : undefined}
            />
            {errors.reach && <p id="e-reach" className="field-error">{errors.reach}</p>}
          </div>
          <div className="field">
            <span className="field-label">What are we making?</span>
            <div className="contact-topics" role="group" aria-label="Project type">
              {topics.map((t) => (
                <button
                  key={t}
                  type="button"
                  className="btn btn-small"
                  aria-pressed={form.topic === t}
                  onClick={() => setForm((f) => ({ ...f, topic: t }))}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="field">
            <label htmlFor="f-msg">What do you need?</label>
            <textarea
              id="f-msg" ref={msgRef} name="message" rows="6"
              value={form.message} onChange={set('message')} onKeyDown={onKey}
              placeholder="A website for my clinic, an interactive 3D tour, a Malayalam AI ad film, or promo reels…"
              aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-msg' : undefined}
            />
            {errors.message && <p id="e-msg" className="field-error">{errors.message}</p>}
          </div>
          <div className="form-actions">
            <button type="submit" className="btn btn-primary"><WhatsAppIcon /> Send on WhatsApp</button>
            <button type="button" className="btn" onClick={submit('mail')}><Mail aria-hidden="true" /> Send by email</button>
          </div>
          <p className="form-status t-small" aria-live="polite">
            {sent === 'wa' && 'WhatsApp opened with your message. Press send there and I’ll reply.'}
            {sent === 'mail' && 'Your email app opened with the message. Press send there and I’ll reply.'}
          </p>
        </form>
      </section>

      <section className="contact-loc wrap section" aria-labelledby="loc-title">
        <div className="contact-loc-head" data-stagger="70">
          <h2 id="loc-title" className="t-h2" data-reveal>Find me in Kozhikode.</h2>
          <p className="contact-note" data-reveal>
            Based in {profile.address.formatted}. Meet in person across Kozhikode district or work remotely from anywhere in India, the UAE and Qatar.
          </p>
          <dl className="contact-loc-meta glass" data-reveal>
            <div>
              <dt className="t-small muted">Address</dt>
              <dd>{profile.address.formatted}</dd>
            </div>
            <div>
              <dt className="t-small muted">Plus Code</dt>
              <dd className="tabular">{profile.address.plusCode}</dd>
            </div>
            <div>
              <dt className="t-small muted">Hours</dt>
              <dd>Open 24 hours · Mon – Sun</dd>
            </div>
          </dl>
          <div className="contact-loc-actions" data-reveal>
            <a className="btn btn-primary btn-small" href={profile.mapsUrl} target="_blank" rel="noreferrer">
              <MapPin aria-hidden="true" /> Open in Google Maps <ArrowUpRight aria-hidden="true" />
            </a>
            {googleReviews.profileUrl && (
              <a className="btn btn-small" href={googleReviews.profileUrl} target="_blank" rel="noreferrer">
                Leave a Google review <ArrowUpRight aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className="contact-map-wrap" data-reveal>
          <div className="contact-map-tabs" role="tablist" aria-label="Choose map view">
            <button
              type="button"
              role="tab"
              aria-selected={mapMode === 'map'}
              className={`btn btn-small ${mapMode === 'map' ? 'is-active' : ''}`}
              onClick={() => setMapMode('map')}
            >
              Map pin
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mapMode === 'street'}
              className={`btn btn-small ${mapMode === 'street' ? 'is-active' : ''}`}
              onClick={() => setMapMode('street')}
            >
              Street View
            </button>
          </div>
          <div className="contact-map-frame">
            <iframe
              key={mapMode}
              title={mapMode === 'map' ? 'Muhammed Rifad KP location map in Theekkuni, Cherapuram, Kozhikode' : 'Muhammed Rifad KP Street View in Theekkuni, Cherapuram, Kozhikode'}
              src={mapMode === 'map' ? profile.mapsPinEmbed : profile.mapsStreetViewEmbed}
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        </div>
      </section>

      <Faq />
    </div>
  )
}

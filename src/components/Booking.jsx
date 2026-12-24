import React, { useState, useRef } from 'react'
import { wa } from '../data/site.js'
import { SERVICES } from './Services.jsx'

const EVENTS = ['Wedding', 'Engagement', 'Party / Function', 'Other']
const EMPTY = { name: '', phone: '', date: '', event: '', location: '', service: '', people: '', details: '' }
const clean = (s, max = 200) => String(s).replace(/[<>\u0000-\u001F\u007F]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, max)
const todayStr = () => { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 10) }
const normPhone = (p) => String(p).replace(/[\s\-()]/g, '').replace(/^(\+?91)(?=\d{10}$)/, '')

function validate(f) {
  const e = {}
  const name = clean(f.name, 80)
  if (!name) e.name = 'Please enter your full name.'
  else if (!/^[\p{L}][\p{L}\s.'-]{1,}$/u.test(name)) e.name = 'Please use letters only.'
  const ph = normPhone(f.phone)
  if (!ph) e.phone = 'Please enter your phone number.'
  else if (!/^[6-9]\d{9}$/.test(ph)) e.phone = 'Enter a valid 10-digit mobile number.'
  if (!f.date) e.date = 'Please choose your event date.'
  else if (f.date < todayStr()) e.date = 'The date cannot be in the past.'
  if (!f.event) e.event = 'Please select an event type.'
  if (!clean(f.location, 120)) e.location = 'Please enter the event location.'
  if (!f.service) e.service = 'Please select a service.'
  const n = Number(f.people)
  if (f.people === '' ) e.people = 'Please enter the number of people.'
  else if (!Number.isInteger(n) || n < 1 || n > 200) e.people = 'Enter a number between 1 and 200.'
  return e
}

function buildMessage(f) {
  const d = new Date(f.date + 'T00:00:00')
  const date = isNaN(d) ? f.date : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
  const lines = [
    'Namaste Raj Mehndi Artist ji, mujhe mehndi booking ke baare mein jaankari chahiye.', '',
    `Naam: ${clean(f.name, 80)}`,
    `Phone number: ${normPhone(f.phone)}`,
    `Event: ${f.event}`,
    `Tareekh: ${date}`,
    `Jagah: ${clean(f.location, 120)}`,
    `Mehndi ki type: ${f.service}`,
    `Kitne log: ${Number(f.people)}`,
  ]
  const det = clean(f.details, 500)
  if (det) lines.push(`Aur jaankari: ${det}`)
  lines.push('', 'Dhanyavaad.')
  return lines.join('\n')
}

function openWa(url) {
  const coarse = window.matchMedia && window.matchMedia('(pointer:coarse)').matches
  if (coarse) window.location.href = url
  else window.open(url, '_blank', 'noopener,noreferrer')
}

export default function Booking() {
  const [f, setF] = useState(EMPTY)
  const [err, setErr] = useState({})
  const [done, setDone] = useState(null)
  const [copied, setCopied] = useState('')
  const formRef = useRef(null)
  const min = todayStr()

  const set = (k) => (ev) => {
    const v = ev.target.value
    setF((p) => ({ ...p, [k]: v }))
    if (err[k]) setErr((p) => { const n = { ...p }; delete n[k]; return n })
  }
  const blur = (k) => () => { const e = validate(f); setErr((p) => { const n = { ...p }; if (e[k] && f[k] !== '') n[k] = e[k]; return n }) }

  const submit = (ev) => {
    ev.preventDefault()
    const e = validate(f)
    setErr(e)
    const first = Object.keys(e)[0]
    if (first) { const el = formRef.current && formRef.current.querySelector(`[name="${first}"]`); el && el.focus(); return }
    const text = buildMessage(f)
    const url = wa(text)
    setDone({ text, url })
    openWa(url)
  }
  const copy = async () => {
    try { await navigator.clipboard.writeText(done.text); setCopied('Message copied.') } catch { setCopied('Copy was not possible. Please select and copy the message above.') }
  }

  const field = (k, label, input, hint) => (
    <div className={'bk-f' + (err[k] ? ' has-err' : '')}>
      <label htmlFor={'bk-' + k}>{label}</label>
      {input}
      {err[k] && <p className="bk-err" id={'bk-' + k + '-e'} role="alert">{err[k]}</p>}
      {hint && !err[k] && <p className="bk-hint" id={'bk-' + k + '-h'}>{hint}</p>}
    </div>
  )
  const a = (k, hint) => ({ id: 'bk-' + k, name: k, value: f[k], onChange: set(k), onBlur: blur(k), 'aria-invalid': err[k] ? 'true' : 'false', 'aria-describedby': err[k] ? 'bk-' + k + '-e' : hint ? 'bk-' + k + '-h' : undefined, required: true })

  return (
    <section id="booking" className="bk sec" aria-labelledby="bk-h">
      <div className="wrap bk-grid">
        <header className="bk-head rv">
          <p className="eyebrow">Book Your Date</p>
          <h2 className="h2" id="bk-h">Begin your <em>enquiry</em></h2>
          <p className="lead">Share a few details and your message opens in WhatsApp, ready to send. Pricing is shared on enquiry.</p>
        </header>
        <div className="bk-card rv" style={{ '--d': '.1s' }}>
          {done ? (
            <div className="bk-done" role="status">
              <h3 className="bk-done-t">Your message is ready</h3>
              <p>WhatsApp should have opened with your enquiry. Please press send there to complete it. If nothing opened, use the buttons below.</p>
              <pre className="bk-pre">{done.text}</pre>
              <div className="bk-actions">
                <button type="button" className="btn btn-solid" onClick={() => openWa(done.url)}>Open WhatsApp again</button>
                <button type="button" className="btn btn-line" onClick={copy}>Copy message</button>
                <button type="button" className="bk-link" onClick={() => { setDone(null); setCopied('') }}>Edit details</button>
              </div>
              <p className="bk-copied" aria-live="polite">{copied}</p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate autoComplete="on">
              <div className="bk-row">
                {field('name', 'Full Name', <input type="text" autoComplete="name" maxLength={80} {...a('name')} />)}
                {field('phone', 'Phone Number', <input type="tel" inputMode="tel" autoComplete="tel" maxLength={16} placeholder="10-digit mobile number" {...a('phone')} />)}
              </div>
              <div className="bk-row">
                {field('date', 'Wedding / Event Date', <input type="date" min={min} {...a('date')} />)}
                {field('event', 'Event Type', <select {...a('event')}><option value="">Select event type</option>{EVENTS.map((x) => <option key={x}>{x}</option>)}</select>)}
              </div>
              {field('location', 'Event Location', <input type="text" autoComplete="off" maxLength={120} placeholder="City or venue" {...a('location')} />)}
              <div className="bk-row">
                {field('service', 'Required Service', <select {...a('service')}><option value="">Select a service</option>{SERVICES.map((s) => <option key={s.name}>{s.name}</option>)}</select>)}
                {field('people', 'Number of People', <input type="number" inputMode="numeric" min="1" max="200" step="1" {...a('people', 'Between 1 and 200')} />, 'Between 1 and 200')}
              </div>
              <div className="bk-f">
                <label htmlFor="bk-details">Additional Details <span className="bk-opt">(optional)</span></label>
                <textarea id="bk-details" name="details" rows="4" maxLength={500} value={f.details} onChange={set('details')} />
              </div>
              <button type="submit" className="btn btn-solid bk-submit">Send Enquiry on WhatsApp</button>
              <p className="bk-note">Enquire for Pricing. Available 24 x 7.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

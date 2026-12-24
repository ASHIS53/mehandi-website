import React from 'react'
import { SITE, SOCIAL, wa, tel, mail, fmt } from '../data/site.js'

export default function Contact() {
  const social = [['Instagram', SOCIAL.instagram], ['Facebook', SOCIAL.facebook], ['Google Maps', SOCIAL.maps]].filter(([, u]) => u)
  return (
    <section id="contact" className="ct dark sec" aria-labelledby="ct-h">
      <div className="wrap">
        <div className="ct-cta rv">
          <p className="eyebrow">Contact</p>
          <h2 className="h2" id="ct-h">Let&rsquo;s Make Your Wedding <em>Memories</em> Beautiful.</h2>
          <div className="ct-btns">
            <a className="btn btn-gold" href={tel}>Call</a>
            <a className="btn btn-light" href={wa('Hello, I would like to enquire about mehndi services.')} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </div>
        </div>
        <dl className="ct-list rv" style={{ '--d': '.1s' }}>
          <div className="ct-row"><dt>Call</dt><dd><a className="ct-a" href={tel}>{fmt(SITE.callNumber)}</a></dd></div>
          <div className="ct-row"><dt>WhatsApp</dt><dd><a className="ct-a" href={wa()} target="_blank" rel="noopener noreferrer">{fmt(SITE.whatsappNumber)}</a></dd></div>
          <div className="ct-row"><dt>Email</dt><dd><a className="ct-a ct-mail" href={mail}>{SITE.email}</a></dd></div>
          <div className="ct-row"><dt>Availability</dt><dd>{SITE.availability}</dd></div>
          <div className="ct-row"><dt>Service area</dt><dd>Weddings and destination bookings &mdash; enquire for your city</dd></div>
          {social.length > 0 && (
            <div className="ct-row"><dt>Follow</dt><dd className="ct-soc">{social.map(([n, u]) => <a key={n} className="ct-a" href={u} target="_blank" rel="noopener noreferrer">{n}</a>)}</dd></div>
          )}
        </dl>
      </div>
    </section>
  )
}

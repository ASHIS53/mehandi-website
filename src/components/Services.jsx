import React from 'react'
import { src, srcSet, byId } from '../lib/img.js'
import { wa } from '../data/site.js'

export const SERVICES = [
  { name: 'Bridal Mehndi', img: 'i42', text: 'Full-hand and full-arm bridal designs, drawn with fine traditional detailing for your ceremony.' },
  { name: 'Engagement Mehndi', img: 'i25', text: 'Elegant, graceful designs to set the tone for the celebrations ahead.' },
  { name: 'Wedding Guest Mehndi', img: 'i37', text: 'Beautiful designs for family and friends, applied with care so everyone is ready to celebrate.' },
  { name: 'Family Packages', img: 'i28', text: 'Coordinated mehndi for the whole family, planned together around your event.' },
  { name: 'Arabic Mehndi', img: 'i07', text: 'Flowing, open Arabic patterns with a clean, contemporary finish.' },
  { name: 'Destination Wedding Bookings', img: 'i29', text: 'Mehndi artistry for weddings away from home. Enquire with your city and dates.' },
  { name: 'Customised Designs', img: 'i19', text: 'Motifs, names and stories drawn into a design made only for you.' },
]

export default function Services() {
  return (
    <section id="services" className="sv sec" aria-labelledby="sv-h">
      <div className="wrap">
        <header className="sv-head rv">
          <p className="eyebrow">Services</p>
          <h2 className="h2" id="sv-h">Mehndi for every <em>celebration</em></h2>
          <p className="lead">From the bride to her closest guests, each design is made with patience and a steady hand.</p>
        </header>
        <ol className="sv-list">
          {SERVICES.map((s, i) => (
            <li className="sv-item rv" key={s.name} style={{ '--d': '.06s' }}>
              <span className="sv-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div className="sv-ph">
                <img src={src(s.img, 480)} srcSet={srcSet(s.img)} sizes="(min-width:900px) 200px, 30vw" width={byId[s.img].w} height={byId[s.img].h} alt={byId[s.img].alt} loading="lazy" decoding="async" />
              </div>
              <div className="sv-body">
                <h3 className="sv-name">{s.name}</h3>
                <p className="sv-text">{s.text}</p>
              </div>
              <div className="sv-act">
                <span className="sv-price">Enquire for Pricing</span>
                <a className="btn btn-line" href={wa(`Hello, I would like to enquire about ${s.name}.`)} target="_blank" rel="noopener noreferrer" aria-label={`Enquire about ${s.name} on WhatsApp`}>Enquire</a>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

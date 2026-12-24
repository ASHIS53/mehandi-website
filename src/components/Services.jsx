import React from 'react'
import { src, srcSet, byId } from '../lib/img.js'
import { wa } from '../data/site.js'

export const SERVICES = [
  { name: 'Bridal Mehndi', img: 'i42', text: 'Beautiful and detailed bridal designs for your dream wedding.' },
  { name: 'Engagement Mehndi', img: 'i25', text: 'Special and elegant designs for your engagement ceremony.' },
  { name: 'Wedding Mehndi', img: 'i37', text: 'Traditional and modern mehndi designs for wedding celebrations.' },
  { name: 'Party Mehndi', img: 'i28', text: 'Stylish and attractive designs for parties and special functions.' },
  { name: 'Normal Mehndi', img: 'i16', text: 'Simple, beautiful and elegant mehndi designs.' },
  { name: 'Arabic Mehndi', img: 'i17', text: 'Gorgeous Arabic patterns with stylish floral designs.' },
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

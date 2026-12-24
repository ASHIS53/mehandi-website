import React from 'react'
import { SITE, wa, tel, mail, fmt } from '../data/site.js'

const NAV = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Designs', '#collection'],
  ['Gallery', '#gallery'],
  ['Services', '#services'],
  ['Reviews', '#testimonials'],
  ['Book Your Date', '#booking'],
]
const SERVICES = [
  'Bridal Mehndi',
  'Wedding Mehndi',
  'Engagement Mehndi',
  'Arabic Mehndi',
  'Traditional Mehndi',
  'Rajasthani Mehndi',
  'Modern Mehndi',
  'Hands & Feet',
  'Family & Guest Mehndi',
  'Destination Bookings',
]

export default function Footer() {
  return (
    <footer className="ft dark">
      <div className="wrap">
        <div className="ft-grid">
          <div className="ft-brand">
            <a href="#top" className="ft-logo" aria-label={`${SITE.name}, back to top`}>
              <img src="logo-192.png" width="72" height="72" alt="" loading="lazy" />
              <span>{SITE.name}</span>
            </a>
            <p>Bridal mehndi, drawn by hand and made to become part of your story.</p>
          </div>

          <nav className="ft-col" aria-label="Footer">
            <h2 className="ft-h">Explore</h2>
            <ul>
              {NAV.map(([t, h]) => (
                <li key={h}><a href={h}>{t}</a></li>
              ))}
            </ul>
          </nav>

          <div className="ft-col">
            <h2 className="ft-h">Services</h2>
            <ul>
              {SERVICES.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="ft-col">
            <h2 className="ft-h">Contact</h2>
            <ul>
              <li><a href={tel}>Call {fmt(SITE.callNumber)}</a></li>
              <li><a href={wa('Hello, I would like to enquire about bridal mehndi.')} target="_blank" rel="noopener noreferrer">WhatsApp {fmt(SITE.whatsappNumber)}</a></li>
              <li><a className="ft-mail" href={mail}>{SITE.email}</a></li>
              <li className="ft-av">{SITE.availability}</li>
            </ul>
          </div>
        </div>

        <div className="ft-base">
          <p>&copy; {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  )
}

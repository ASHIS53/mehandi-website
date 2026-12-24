import React from 'react'
import { wa } from '../data/site.js'

// Add real reviews here when available: { quote: '', name: '', event: '' }
const REVIEWS = []

export default function Testimonials() {
  return (
    <section id="testimonials" className="ts sec" aria-labelledby="ts-h">
      <div className="wrap">
        <header className="ts-head rv">
          <p className="eyebrow">Testimonials</p>
          <h2 className="h2" id="ts-h">Kind words from our <em>brides</em></h2>
        </header>
        {REVIEWS.length ? (
          <ul className="ts-cards">
            {REVIEWS.map((r, i) => (
              <li className="ts-card rv" key={i}>
                <blockquote className="ts-q">{r.quote}</blockquote>
                <p className="ts-by">{r.name}{r.event ? `, ${r.event}` : ''}</p>
              </li>
            ))}
          </ul>
        ) : (
          <div className="ts-empty rv">
            <span className="ts-mark" aria-hidden="true">&ldquo;</span>
            <p className="ts-line">Kind words from our brides will appear here.</p>
            <p className="ts-sub">Were you a part of our story? We would love to hear how your mehndi felt on your big day.</p>
            <a className="btn btn-solid" href={wa('Hello, I would like to share feedback about my mehndi experience.')} target="_blank" rel="noopener noreferrer">Share your feedback</a>
          </div>
        )}
      </div>
    </section>
  )
}

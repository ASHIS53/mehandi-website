import React from 'react'

const POINTS = [
  ['Intricate detailing', 'Fine linework and dense, patient patterns, drawn by hand.'],
  ['Personalised bridal designs', 'Your story, your outfit and your ceremony shape the design.'],
  ['Traditional and contemporary styles', 'From classic bridal motifs to modern Arabic and minimal work.'],
  ['Attention to detail', 'Every curve, edge and finish is checked before we call it done.'],
  ['Wedding and destination bookings', 'Available for weddings in your city and for destination celebrations.'],
  ['Available 24 x 7', 'Reach us any day, at any hour, for your enquiry.'],
]

export default function Why() {
  return (
    <section id="why" className="wy dark sec" aria-labelledby="wy-h">
      <div className="wrap wy-grid">
        <header className="wy-head rv">
          <p className="eyebrow">Why Raj Mehndi Artist</p>
          <h2 className="h2" id="wy-h">Crafted with <em>care</em>, from first line to last</h2>
          <p className="lead">What you can expect when you book with us.</p>
        </header>
        <ol className="wy-list">
          {POINTS.map(([t, d], i) => (
            <li className="wy-item rv" key={t} style={{ '--d': '.05s' }}>
              <span className="wy-n" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="wy-t">{t}</h3>
                <p className="wy-d">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

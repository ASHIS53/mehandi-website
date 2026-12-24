import React from 'react'

const POINTS = [
  ['Professional mehndi artist', 'Careful, skilled work for every design, big or small.'],
  ['Traditional and modern designs', 'Classic bridal motifs and stylish contemporary patterns, side by side.'],
  ['Customer satisfaction', 'We want you to love your mehndi on the day and long after.'],
  ['Quality service', 'Neat, patient application with attention to every detail.'],
  ['Affordable prices', 'Beautiful mehndi that is fair on your budget. Enquire for pricing.'],
  ['Home service available', 'We can come to you. Available 24 hours, 7 days a week.'],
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

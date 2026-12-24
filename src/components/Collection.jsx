import React from 'react'
import { byId, src, srcSet } from '../lib/img.js'

const STYLES = [
  { id: 'i42', cat: 'bridal', t: 'Royal Bridal', d: 'Full-arm bridal designs with fine, layered detailing.', cls: 'a' },
  { id: 'i16', cat: 'hands', t: 'Traditional Indian', d: 'Classic palm motifs in a deep, rich stain.', cls: 'b' },
  { id: 'i17', cat: 'hands', t: 'Arabic', d: 'Flowing floral and paisley work across the hand.', cls: 'c' },
  { id: 'i07', cat: 'hands', t: 'Minimal & Contemporary', d: 'Geometric and floral lines with room to breathe.', cls: 'd' },
  { id: 'i24', cat: 'bridal', t: 'Rajasthani', d: 'Detailed bridal hands, rooted in festive tradition.', cls: 'e' },
  { id: 'i18', cat: 'hands', t: 'Intricate Full-Hand', d: 'Dense lattice and florals from fingertip to wrist.', cls: 'f' },
  { id: 'i04', cat: 'atwork', t: 'Hands & Feet', d: 'Hands and feet adorned together for the ceremony.', cls: 'g' },
  { id: 'i28', cat: 'guests', t: 'Engagement & Family', d: 'Matching mehndi for the couple and those closest.', cls: 'h' },
]

export function goGallery(cat) {
  window.dispatchEvent(new CustomEvent('gallery-filter', { detail: cat }))
  window.__galleryFilter = cat
  const el = document.getElementById('gallery')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Collection() {
  return (
    <section id="collection" className="sec co-sec" aria-labelledby="co-h">
      <div className="wrap">
        <header className="co-head">
          <p className="eyebrow rv">Styles</p>
          <h2 id="co-h" className="h2 rv" style={{ '--d': '.1s' }}>Signature <em>Mehndi</em> Collection</h2>
          <p className="lead rv" style={{ '--d': '.2s' }}>From heirloom bridal work to quiet, modern lines. Choose a style to see the photographs.</p>
        </header>
        <ul className="co-grid">
          {STYLES.map((s, i) => {
            const g = byId[s.id]
            return (
              <li key={s.t} className={`co-card co-k-${s.cls} rv`} style={{ '--d': `${(i % 3) * 0.12}s` }}>
                <button type="button" className="co-btn" onClick={() => goGallery(s.cat)} aria-label={`Explore ${s.t} in the gallery`}>
                  <span className="co-img" style={{ backgroundColor: g.color }}>
                    <img src={src(s.id, 480)} srcSet={srcSet(s.id)} sizes="(min-width:900px) 30vw, 90vw" width={g.w} height={g.h} alt={g.alt} loading="lazy" decoding="async" />
                  </span>
                  <span className="co-txt">
                    <span className="co-no">{String(i + 1).padStart(2, '0')}</span>
                    <span className="co-t">{s.t}</span>
                    <span className="co-d">{s.d}</span>
                    <span className="co-x">Explore <i aria-hidden="true">&rarr;</i></span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

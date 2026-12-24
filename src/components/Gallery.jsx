import React, { useState, useEffect, useMemo, useCallback } from 'react'
import { IMAGES, src, srcSet } from '../lib/img.js'
import Lightbox from './Lightbox.jsx'

const FILTERS = [
  ['all', 'All'], ['bridal', 'Bridal'], ['hands', 'Hands'], ['guests', 'Guests & Family'], ['atwork', 'At Work'],
]
const valid = (c) => FILTERS.some(([k]) => k === c)

export default function Gallery() {
  const [cat, setCat] = useState(() => (valid(window.__galleryFilter) ? window.__galleryFilter : 'all'))
  const [open, setOpen] = useState(-1)

  useEffect(() => {
    const h = (e) => { if (valid(e.detail)) { setCat(e.detail); setOpen(-1) } }
    window.addEventListener('gallery-filter', h)
    return () => window.removeEventListener('gallery-filter', h)
  }, [])

  const counts = useMemo(() => {
    const c = { all: IMAGES.length }
    IMAGES.forEach((g) => { c[g.cat] = (c[g.cat] || 0) + 1 })
    return c
  }, [])
  const items = useMemo(() => (cat === 'all' ? IMAGES : IMAGES.filter((g) => g.cat === cat)), [cat])
  const close = useCallback(() => setOpen(-1), [])

  return (
    <section id="gallery" className="sec gl-sec" aria-labelledby="gl-h">
      <div className="wrap">
        <header className="gl-head">
          <div>
            <p className="eyebrow rv">Portfolio</p>
            <h2 id="gl-h" className="h2 rv" style={{ '--d': '.1s' }}>Bridal <em>Mehndi</em> Gallery</h2>
          </div>
          <p className="lead rv" style={{ '--d': '.2s' }}>Real work, real brides and clients. Tap any photograph to view it full screen.</p>
        </header>
        <div className="gl-filters rv" role="group" aria-label="Filter gallery">
          {FILTERS.map(([k, label]) => (
            <button key={k} type="button" className="gl-f" aria-pressed={cat === k} onClick={() => setCat(k)}>
              {label} <sup>{counts[k]}</sup>
            </button>
          ))}
        </div>
        <p className="sr" role="status">Showing {items.length} photographs</p>
        <ul className="gl-grid" key={cat}>
          {items.map((g, i) => (
            <li key={g.id} className="gl-item" style={{ '--i': Math.min(i, 12) }}>
              <button type="button" className="gl-tile" onClick={() => setOpen(i)} aria-label={`Open photo: ${g.alt}`} style={{ backgroundColor: g.color, aspectRatio: `${g.w} / ${g.h}` }}>
                <img src={src(g.id, 480)} srcSet={srcSet(g.id)} sizes="(min-width:1000px) 24vw, (min-width:640px) 32vw, 48vw" width={g.w} height={g.h} alt={g.alt} loading="lazy" decoding="async" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      {open >= 0 && <Lightbox items={items} index={open} onClose={close} onIndex={setOpen} />}
    </section>
  )
}

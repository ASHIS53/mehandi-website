import React from 'react'
import { byId, src, srcSet } from '../lib/img.js'

function Frame({ id, cls, sizes, eager }) {
  const g = byId[id]
  return (
    <figure className={`hr-frame ${cls}`}>
      <img
        src={src(id, 800)}
        srcSet={srcSet(id)}
        sizes={sizes}
        width={g.w}
        height={g.h}
        alt={g.alt}
        style={{ backgroundColor: g.color }}
        loading={eager ? undefined : 'lazy'}
        fetchpriority={eager ? 'high' : undefined}
        decoding="async"
      />
    </figure>
  )
}

function Ornament({ className }) {
  return (
    <svg className={className} viewBox="0 0 240 16" width="240" height="16" aria-hidden="true" focusable="false">
      <path d="M0 8H98M142 8H240" stroke="currentColor" strokeWidth="1" fill="none" />
      <path d="M120 1l7 7-7 7-7-7z" stroke="currentColor" strokeWidth="1" fill="none" />
      <circle cx="104" cy="8" r="1.6" fill="currentColor" />
      <circle cx="136" cy="8" r="1.6" fill="currentColor" />
    </svg>
  )
}

export default function Hero() {
  return (
    <section id="top" className="hr" aria-labelledby="hr-title">
      <div className="hr-grain" aria-hidden="true" />
      <div className="wrap hr-grid">
        <div className="hr-copy">
          <p className="eyebrow hr-in" style={{ '--d': '.1s' }}>Raj Mehndi Artist &nbsp;·&nbsp; Bridal Mehndi</p>
          <Ornament className="hr-orn hr-in" />
          <h1 id="hr-title" className="hr-title hr-in" style={{ '--d': '.2s' }}>
            Where Tradition Meets <em>Timeless Artistry.</em>
          </h1>
          <p className="hr-sub hr-in" style={{ '--d': '.35s' }}>
            Exquisite bridal mehndi artistry, thoughtfully crafted to celebrate your most beautiful moments.
          </p>
          <div className="hr-cta hr-in" style={{ '--d': '.5s' }}>
            <a className="btn btn-solid" href="#gallery">Explore Bridal Collection</a>
            <a className="btn btn-line" href="#booking">Book Your Wedding Date</a>
          </div>
          <p className="hr-chip hr-in" style={{ '--d': '.65s' }}>
            <span className="hr-dot" aria-hidden="true" />
            Available 24 × 7 · All seven days
          </p>
        </div>

        <div className="hr-art">
          <span className="hr-arch" aria-hidden="true" />
          <Frame id="i42" cls="hr-main" sizes="(max-width:760px) 82vw, 42vw" eager />
          <Frame id="i20" cls="hr-f2" sizes="(max-width:760px) 34vw, 18vw" />
          <Frame id="i16" cls="hr-f3" sizes="(max-width:760px) 30vw, 16vw" />
          <Frame id="i25" cls="hr-f4" sizes="(max-width:760px) 30vw, 16vw" />
        </div>
      </div>

      <a className="hr-scroll" href="#about" aria-label="Scroll to About">
        <span>Scroll</span>
        <i aria-hidden="true" />
      </a>
    </section>
  )
}

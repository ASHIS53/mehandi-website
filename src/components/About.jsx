import React from 'react'
import { byId, src, srcSet } from '../lib/img.js'

function Pic({ id, cls, sizes, style }) {
  const g = byId[id]
  return (
    <figure className={`ab-pic ${cls}`} style={style}>
      <img
        src={src(id, 800)}
        srcSet={srcSet(id)}
        sizes={sizes}
        width={g.w}
        height={g.h}
        alt={g.alt}
        loading="lazy"
        decoding="async"
        style={{ backgroundColor: g.color }}
      />
    </figure>
  )
}

const STYLES = ['Bridal', 'Engagement', 'Arabic', 'Traditional', 'Rajasthani']

export default function About() {
  return (
    <section id="about" className="ab sec" aria-labelledby="ab-title">
      <div className="wrap ab-grid">
        <div className="ab-media">
          <Pic id="i34" cls="ab-a rv" sizes="(max-width:900px) 70vw, 34vw" />
          <Pic id="i03" cls="ab-b rv" sizes="(max-width:900px) 60vw, 28vw" style={{ '--d': '.15s' }} />
          <Pic id="i33" cls="ab-c rv" sizes="(max-width:900px) 40vw, 18vw" style={{ '--d': '.3s' }} />
          <img className="ab-badge rv" src="logo-192.png" width="96" height="96" alt="Raj Mehndi Artist emblem" loading="lazy" style={{ '--d': '.4s' }} />
        </div>

        <div className="ab-copy">
          <p className="eyebrow rv">The Artist</p>
          <h2 id="ab-title" className="h2 rv" style={{ '--d': '.1s' }}>
            An Art That Becomes <em>Part of Your Story.</em>
          </h2>
          <span className="ab-rule rv" aria-hidden="true" style={{ '--d': '.15s' }} />
          <p className="lead rv" style={{ '--d': '.2s' }}>
            Mehndi, for me, is not decoration. It is drawn slowly, by hand, and meant to stay in your memory long after the celebration.
          </p>
          <p className="ab-p rv" style={{ '--d': '.25s' }}>
            Every bride receives a personalised design, composed around her outfit, her hands and the character of her day. Traditional motifs sit beside contemporary lines, with the fine detailing of Arabic and the rich storytelling of Rajasthani styles.
          </p>
          <p className="ab-p rv" style={{ '--d': '.3s' }}>
            Available for weddings, engagements, parties and special functions, with home service available. Open 24 hours, 7 days a week.
          </p>
          <ul className="ab-styles rv" aria-label="Mehndi styles" style={{ '--d': '.35s' }}>
            {STYLES.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

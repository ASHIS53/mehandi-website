import React from 'react'
import { byId, src, srcSet } from '../lib/img.js'

const PH = [['i38', 'a'], ['i36', 'b'], ['i40', 'c'], ['i42', 'd']]

export default function Experience() {
  return (
    <section id="experience" className="sec dark ex-sec" aria-labelledby="ex-h">
      <div className="wrap ex-wrap">
        <div className="ex-copy">
          <p className="eyebrow rv">The Experience</p>
          <h2 id="ex-h" className="h2 rv" style={{ '--d': '.1s' }}>More Than Mehndi. <em>A Memory for a Lifetime.</em></h2>
          <p className="lead rv" style={{ '--d': '.2s' }}>Every bride is different, so every design is drawn for her: her outfit, her story, her wedding day. Choose deeply traditional patterns, clean contemporary lines, or a blend of both.</p>
          <p className="lead rv" style={{ '--d': '.3s' }}>Calm, careful artistry that fits into your wedding-day rhythm, so the mehndi becomes part of the memory itself.</p>
          <a href="#booking" className="btn btn-gold rv" style={{ '--d': '.4s' }}>Book Your Date</a>
        </div>
        <div className="ex-collage" aria-hidden={false}>
          {PH.map(([id, k], i) => {
            const g = byId[id]
            return (
              <figure key={id} className={`ex-ph ex-${k} rv`} style={{ '--d': `${i * 0.12}s`, backgroundColor: g.color }}>
                <img src={src(id, 800)} srcSet={srcSet(id)} sizes="(min-width:900px) 24vw, 46vw" width={g.w} height={g.h} alt={g.alt} loading="lazy" decoding="async" />
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}

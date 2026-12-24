import React from 'react'

const WORDS = ['Bridal Mehndi', 'Arabic', 'Rajasthani', 'Traditional', 'Engagement', 'Full-Hand', 'Hands & Feet', 'Wedding Season']

export default function Marquee() {
  const row = (hide) => (
    <ul className="mq-row" aria-hidden={hide || undefined}>
      {WORDS.map((w) => (
        <li key={w}><span>{w}</span><i aria-hidden="true">&#10022;</i></li>
      ))}
    </ul>
  )
  return (
    <div className="mq" role="presentation">
      <p className="sr">Bridal, Arabic, Rajasthani, Traditional, Engagement and Full-Hand mehndi.</p>
      <div className="mq-track">{row(false)}{row(true)}</div>
    </div>
  )
}

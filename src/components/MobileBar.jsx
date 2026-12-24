import React from 'react'
import { SITE, tel, wa } from '../data/site.js'

export default function MobileBar() {
  return (
    <div className="mb" role="region" aria-label="Quick contact">
      <a className="mb-a mb-call" href={tel}>Call Now</a>
      <a className="mb-a mb-wa" href={wa('Namaste Raj Mehndi Artist ji, mujhe apne event ke liye mehndi ke baare mein jaankari chahiye.')} target="_blank" rel="noopener noreferrer">WhatsApp</a>
    </div>
  )
}

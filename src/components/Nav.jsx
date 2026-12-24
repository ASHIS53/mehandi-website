import React, { useEffect, useRef, useState } from 'react'
import { SITE } from '../data/site.js'

const LINKS = [
  ['Home', '#top'],
  ['About', '#about'],
  ['Designs', '#collection'],
  ['Gallery', '#gallery'],
  ['Services', '#services'],
  ['Reviews', '#testimonials'],
]

export default function Nav() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const btnRef = useRef(null)
  const panelRef = useRef(null)

  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      setSolid(window.scrollY > 60)
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const panel = panelRef.current
    const focusables = () => panel.querySelectorAll('a[href],button')
    const first = focusables()[0]
    if (first) first.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        btnRef.current && btnRef.current.focus()
      } else if (e.key === 'Tab') {
        const items = [btnRef.current, ...focusables()]
        const i = items.indexOf(document.activeElement)
        if (e.shiftKey && i <= 0) {
          e.preventDefault()
          items[items.length - 1].focus()
        } else if (!e.shiftKey && i === items.length - 1) {
          e.preventDefault()
          items[0].focus()
        }
      }
    }
    const onResize = () => window.innerWidth > 900 && setOpen(false)
    document.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`nv${solid ? ' is-solid' : ''}${open ? ' is-open' : ''}`}>
      <div className="nv-bar">
        <a className="nv-brand" href="#top" onClick={close} aria-label={`${SITE.name}, home`}>
          <img className="nv-logo" src="logo-96.png" width="44" height="44" alt="" />
          <span className="nv-word">{SITE.name}</span>
        </a>

        <nav className="nv-links" aria-label="Primary">
          {LINKS.map(([t, h]) => (
            <a key={h} href={h} className="nv-link">{t}</a>
          ))}
        </nav>

        <a className="nv-cta btn btn-gold" href="#booking">Book Your Date</a>

        <button
          ref={btnRef}
          className="nv-burger"
          type="button"
          aria-expanded={open}
          aria-controls="nv-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span />
        </button>
      </div>

      <div id="nv-menu" ref={panelRef} className="nv-panel" aria-hidden={!open} {...(!open ? { inert: '' } : {})}>
        <nav aria-label="Mobile">
          <ul>
            {LINKS.map(([t, h], i) => (
              <li key={h} style={{ '--i': i }}>
                <a href={h} onClick={close}>{t}</a>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-gold nv-pcta" href="#booking" onClick={close} style={{ '--i': LINKS.length }}>Book Your Date</a>
        <p className="nv-pnote" style={{ '--i': LINKS.length + 1 }}>{SITE.tagline}</p>
      </div>
    </header>
  )
}

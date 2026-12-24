import React, { useEffect, useRef, useCallback } from 'react'
import { byId, src, srcSet } from '../lib/img.js'

export default function Lightbox({ items, index, onClose, onIndex }) {
  const ref = useRef(null)
  const closeRef = useRef(null)
  const touch = useRef(null)
  const n = items.length
  const go = useCallback((d) => onIndex((index + d + n) % n), [index, n, onIndex])

  useEffect(() => {
    const prev = document.activeElement
    const ov = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current && closeRef.current.focus()
    return () => { document.body.style.overflow = ov; prev && prev.focus && prev.focus() }
  }, [])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') return onClose()
      if (e.key === 'ArrowRight') return go(1)
      if (e.key === 'ArrowLeft') return go(-1)
      if (e.key === 'Tab' && ref.current) {
        const f = ref.current.querySelectorAll('button')
        if (!f.length) return
        const a = f[0], z = f[f.length - 1]
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus() }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [go, onClose])

  useEffect(() => {
    ;[1, -1].forEach((d) => {
      const it = items[(index + d + n) % n]
      const im = new Image()
      im.srcset = srcSet(it.id)
      im.src = src(it.id, 1600)
    })
  }, [index, items, n])

  const g = items[index]
  const big = Math.max(...byId[g.id].widths)
  return (
    <div
      className="lb" ref={ref} role="dialog" aria-modal="true" aria-label="Photo viewer"
      onClick={(e) => { if (e.target === e.currentTarget || e.target.classList.contains('lb-stage')) onClose() }}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX }}
      onTouchEnd={(e) => {
        if (touch.current == null) return
        const dx = e.changedTouches[0].clientX - touch.current
        touch.current = null
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
      }}
    >
      <button type="button" ref={closeRef} className="lb-close" onClick={onClose} aria-label="Close viewer">&times;</button>
      <button type="button" className="lb-nav lb-prev" onClick={() => go(-1)} aria-label="Previous photo">&#8249;</button>
      <button type="button" className="lb-nav lb-next" onClick={() => go(1)} aria-label="Next photo">&#8250;</button>
      <div className="lb-stage">
        <img key={g.id} className="lb-img" src={src(g.id, big)} width={g.w} height={g.h} alt={g.alt} style={{ backgroundColor: g.color }} />
      </div>
      <p className="lb-cap" aria-live="polite"><span>{g.alt}</span><b>{index + 1} / {n}</b></p>
    </div>
  )
}

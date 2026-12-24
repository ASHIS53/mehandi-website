import { useEffect } from 'react'
// Pointer-only polish: magnetic buttons, hero tilt/glow, tile spotlight. No-ops on touch / reduced motion.
export default function useFx() {
  useEffect(() => {
    const fine = matchMedia('(hover:hover) and (pointer:fine)').matches
    const calm = matchMedia('(prefers-reduced-motion:reduce)').matches
    if (!fine || calm) return
    const root = document.documentElement
    let raf = 0
    const onMove = (e) => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const hero = document.querySelector('.hr')
        if (hero) {
          const r = hero.getBoundingClientRect()
          if (e.clientY >= r.top && e.clientY <= r.bottom) {
            hero.style.setProperty('--mx', ((e.clientX / innerWidth) - 0.5).toFixed(3))
            hero.style.setProperty('--my', (((e.clientY - r.top) / r.height) - 0.5).toFixed(3))
            hero.style.setProperty('--gx', e.clientX + 'px')
            hero.style.setProperty('--gy', (e.clientY - r.top) + 'px')
          }
        }
        const btn = e.target.closest && e.target.closest('.btn')
        document.querySelectorAll('.btn.is-mag').forEach((b) => { if (b !== btn) { b.style.transform = ''; b.classList.remove('is-mag') } })
        if (btn) {
          const r = btn.getBoundingClientRect()
          const dx = (e.clientX - (r.left + r.width / 2)) / r.width
          const dy = (e.clientY - (r.top + r.height / 2)) / r.height
          btn.classList.add('is-mag')
          btn.style.transform = `translate(${(dx * 10).toFixed(1)}px,${(dy * 8).toFixed(1)}px)`
        }
        const tile = e.target.closest && e.target.closest('.gl-tile, .co-img')
        if (tile) {
          const r = tile.getBoundingClientRect()
          tile.style.setProperty('--sx', (e.clientX - r.left) + 'px')
          tile.style.setProperty('--sy', (e.clientY - r.top) + 'px')
        }
      })
    }
    root.addEventListener('pointermove', onMove, { passive: true })
    return () => { root.removeEventListener('pointermove', onMove); cancelAnimationFrame(raf) }
  }, [])
}

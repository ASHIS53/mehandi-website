import React, { useEffect, useRef, useState, useCallback } from 'react'
import videos from '../data/videos.json'

function Reel({ v, i, featured, active, setActive, muted, setMuted }) {
  const box = useRef(null)
  const vid = useRef(null)
  const [near, setNear] = useState(false)
  const [playing, setPlaying] = useState(false)
  const label = `Mehndi reel ${i + 1}`

  useEffect(() => {
    const el = box.current
    if (!el || !('IntersectionObserver' in window)) { setNear(true); return }
    const nearIo = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); nearIo.disconnect() } }, { rootMargin: '300px' })
    const outIo = new IntersectionObserver(([e]) => { if (!e.isIntersecting) { vid.current && !vid.current.paused && vid.current.pause() } }, { threshold: 0.1 })
    nearIo.observe(el); outIo.observe(el)
    return () => { nearIo.disconnect(); outIo.disconnect() }
  }, [])

  useEffect(() => { if (active !== v.id && vid.current && !vid.current.paused) vid.current.pause() }, [active, v.id])
  useEffect(() => { if (vid.current) vid.current.muted = muted }, [muted, near])

  const toggle = () => {
    const el = vid.current
    if (!el) { setNear(true); setActive(v.id); return }
    if (el.paused) { setActive(v.id); el.muted = muted; const p = el.play(); p && p.catch(() => {}) } else el.pause()
  }

  return (
    <div className={'rl-card rv' + (featured ? ' rl-feat' : '')} ref={box} style={{ '--d': '.05s' }}>
      <div className="rl-frame" style={{ aspectRatio: '9 / 16' }}>
        <img className="rl-poster" src={`video/${v.id}.webp`} width={v.w} height={v.h} alt="" loading="lazy" decoding="async" />
        {near && (
          <video ref={vid} src={`video/${v.id}.mp4`} poster={`video/${v.id}.webp`} preload={featured ? 'metadata' : 'none'} muted={muted} loop playsInline
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} aria-label={label} />
        )}
        <button type="button" className="rl-hit" onClick={toggle} aria-label={`${playing ? 'Pause' : 'Play'} ${label}`} aria-pressed={playing}>
          <span className={'rl-icon' + (playing ? ' is-on' : '')} aria-hidden="true">
            {playing
              ? <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
              : <svg viewBox="0 0 24 24" width="20" height="20"><path fill="currentColor" d="M8 5v14l11-7z" /></svg>}
          </span>
        </button>
        <button type="button" className="rl-mute" onClick={() => setMuted(!muted)} aria-label={muted ? 'Unmute reels' : 'Mute reels'} aria-pressed={!muted}>
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path fill="currentColor" d="M3 9v6h4l5 4V5L7 9z" />
            {muted ? <path stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M16 9l5 6M21 9l-5 6" /> : <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12" />}
          </svg>
        </button>
      </div>
    </div>
  )
}

export default function Reels() {
  const [active, setActive] = useState(null)
  const [muted, setMutedRaw] = useState(true)
  const setMuted = useCallback((m) => setMutedRaw(m), [])
  const [first, ...rest] = videos
  const props = { active, setActive, muted, setMuted }
  return (
    <section id="reels" className="rl sec" aria-labelledby="rl-h">
      <div className="wrap">
        <header className="rl-head rv">
          <p className="eyebrow">Reels</p>
          <h2 className="h2" id="rl-h">In <em>Motion</em></h2>
          <p className="lead">Watch the artistry unfold. Tap a reel to play or pause.</p>
        </header>
        <div className="rl-layout">
          <Reel v={first} i={0} featured {...props} />
          <div className="rl-grid">
            {rest.map((v, k) => <Reel key={v.id} v={v} i={k + 1} {...props} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

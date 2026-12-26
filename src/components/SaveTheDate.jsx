import { useEffect, useRef, useState } from 'react'
import config from '../config.js'
import { downloadIcs } from '../lib/calendar.js'
import Ganesh from './Ganesh.jsx'
import Section from './Section.jsx'

const { wedding, text: t } = config
const LENGTH = 250 // unrolled paper height in px, matches --len in styles.css
const part = (o) => new Intl.DateTimeFormat('en-GB', { timeZone: wedding.timeZone, ...o }).format(new Date(wedding.start))
const date = { weekday: part({ weekday: 'long' }), day: part({ day: 'numeric' }), month: part({ month: 'long' }), year: part({ year: 'numeric' }) }

function Countdown() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const s = Math.floor((new Date(wedding.start) - now) / 1000)
  if (s <= 0) return <p className="countdown"><b>{t.dayArrived}</b></p>
  const v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60]
  return (
    <p className="countdown">
      {v.map((n, i) => <span key={i}><b>{String(n).padStart(2, '0')}</b><small>{t.units[i]}</small></span>)}
    </p>
  )
}

export default function SaveTheDate({ art, petals }) {
  const [pull, setPull] = useState(0)
  const [dragging, setDragging] = useState(false)
  const [open, setOpen] = useState(false)
  const start = useRef(null)
  const scroll = useRef(null)

  const reveal = () => {
    setDragging(false)
    setPull(1)
    if (open) return
    setOpen(true)
    setTimeout(() => {
      const r = scroll.current.getBoundingClientRect()
      const c = document.querySelector('.petals').getBoundingClientRect()
      petals.current?.burst(r.left - c.left + r.width / 2, r.top - c.top + r.height / 2, 90)
    }, 650)
  }
  const down = (e) => {
    if (open) return
    e.currentTarget.setPointerCapture(e.pointerId)
    start.current = e.clientY
    setDragging(true)
  }
  const move = (e) => {
    if (start.current === null || open) return
    const p = Math.max(0, Math.min(1, (e.clientY - start.current) / LENGTH))
    if (p > 0.92) { start.current = null; reveal() } else setPull(p)
  }
  const end = (e) => {
    if (start.current === null) return
    const moved = e.clientY - start.current
    start.current = null
    setDragging(false)
    // A tap, or a pull past a third of the way, finishes the reveal.
    if (e.type !== 'pointercancel' && (Math.abs(moved) < 8 || moved > LENGTH / 3)) reveal()
    else setPull(0)
  }

  return (
    <Section kicker={t.saveTheDate} title={t.pullToReveal} className={`save ${open ? 'revealed' : ''}`}>
      <div ref={scroll} className={`scroll ${dragging ? 'dragging' : ''}`} style={{ '--p': pull }}>
        <div className="paper" aria-hidden={!open}>
          <Ganesh />
          <span className="weekday">{date.weekday}</span>
          <b className="day">{date.day}</b>
          <em>{date.month}</em>
          <span className="year">{date.year}</span>
          <small>{wedding.revealLine}</small>
          <img src={art.blush} alt="" /><img src={art.cream} alt="" /><img src={art.cream} alt="" /><img src={art.wine} alt="" />
        </div>
        <div className="rod top" />
        <div className="lower">
          <div className="rod" />
          <button className="tassel" aria-label={t.dragHint} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onClick={(e) => e.detail === 0 && reveal()}>
            <svg viewBox="0 0 40 96" aria-hidden="true">
              <path d="M20 0V34" stroke="#c9a35c" strokeWidth="1.600" />
              <path d="M13 50 L8 92 H32 L27 50Z" fill="#6e1f2f" />
              <path d="M15 52L12 92M20 52V92M25 52L28 92" stroke="#a24a5c" strokeWidth="1.200" />
              <circle cx="20" cy="39" r="7" fill="#7d2437" /><rect x="12" y="45" width="16" height="7" rx="2" fill="url(#gold)" />
            </svg>
          </button>
          {!open && !dragging && <svg className="finger" viewBox="0 0 32 36" aria-hidden="true"><path d="M11 17V5a3 3 0 0 1 6 0v9l8 2q4 1 3 6l-2 11H12L4 22q-1-4 3-4z" fill="#fff" stroke="#3a2226" strokeWidth="1.800" strokeLinejoin="round" /></svg>}
        </div>
      </div>
      <p className="hint" role="status">{open ? `${t.seeYou} ${date.weekday}, ${date.day} ${date.month} ${date.year}` : t.dragHint}</p>
      <div className="after" inert={!open}>
        <Countdown />
        <button className="btn ghost" onClick={() => downloadIcs(config)}>{t.addToCalendar}</button>
      </div>
    </Section>
  )
}

import { useRef, useState } from 'react'

const mod = (a, n) => ((a % n) + n) % n

// Looping 3D carousel: one card per swipe. Vertical scrolling still works over it.
export default function Carousel({ items, render, label, className = '' }) {
  const n = items.length
  const [pos, setPos] = useState(0)
  const [drag, setDrag] = useState(null)
  const start = useRef(0)
  const width = useRef(1)
  const active = mod(pos, n)

  const down = (e) => {
    if (n < 2) return
    start.current = e.clientX
    width.current = e.currentTarget.clientWidth * 0.6
    e.currentTarget.setPointerCapture(e.pointerId)
    setDrag(0)
  }
  const amount = (e) => Math.max(-1, Math.min(1, (e.clientX - start.current) / width.current))
  const move = (e) => drag !== null && setDrag(amount(e))
  const up = (e) => {
    if (drag === null) return
    const d = amount(e)
    if (Math.abs(d) > 0.14) setPos(pos - Math.sign(d))
    setDrag(null)
  }
  const key = (e) => {
    if (e.key === 'ArrowRight') setPos(pos + 1)
    if (e.key === 'ArrowLeft') setPos(pos - 1)
  }
  const offsetOf = (i) => {
    const o = mod(i - pos, n)
    return (o > n / 2 ? o - n : o) + (drag || 0)
  }

  return (
    <div className={`carousel ${className}`} role="group" aria-roledescription="carousel" aria-label={label}>
      <div className="stage" tabIndex={0} onKeyDown={key} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => setDrag(null)}>
        {items.map((item, i) => {
          const o = offsetOf(i)
          const far = Math.abs(o)
          return (
            <div
              key={i}
              className={`slide ${i === active ? 'active' : ''}`}
              aria-hidden={i !== active}
              style={{
                transform: `translateX(${o * 84}%) translateZ(${-far * 90}px) rotateY(${-o * 24}deg)`,
                opacity: far > 1.5 ? 0 : 1,
                zIndex: 10 - Math.round(far * 2),
                transition: drag === null ? undefined : 'none',
              }}
            >
              {render(item)}
            </div>
          )
        })}
      </div>
      <div className="dots">
        {items.map((item, i) => (
          <button key={i} className={i === active ? 'active' : ''} aria-label={`${i + 1} / ${n}`} aria-current={i === active} onClick={() => setPos(pos + i - active)} />
        ))}
      </div>
    </div>
  )
}

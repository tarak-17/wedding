import { useEffect, useRef } from 'react'

// Roses and marigold strings pinned to the screen edges. Scroll sets one CSS
// variable (--s position, --v speed) and the stylesheet does the parallax.
export default function Decor({ art, open }) {
  const ref = useRef(null)
  useEffect(() => {
    let raf = 0, prev = window.scrollY, swing = 0
    const step = () => {
      const y = window.scrollY
      swing = swing * 0.9 + Math.max(-14, Math.min(14, (y - prev) * 0.35)) * 0.1
      prev = y
      ref.current.style.setProperty('--s', y)
      ref.current.style.setProperty('--v', swing.toFixed(2))
      raf = Math.abs(swing) > 0.02 ? requestAnimationFrame(step) : 0
    }
    const onScroll = () => { raf ||= requestAnimationFrame(step) }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf) }
  }, [])
  return (
    <div ref={ref} className={`decor ${open ? 'bloom' : ''}`} aria-hidden="true">
      <div className="soft s1"><img src={art.softBlush} alt="" /></div>
      <div className="soft s2"><img src={art.softCream} alt="" /></div>
      {['l1', 'l2', 'r1', 'r2'].map((k) => (
        <div key={k} className={`string ${k}`}><img src={k.endsWith('1') ? art.garlandLong : art.garlandShort} alt="" /></div>
      ))}
      {['tl', 'tr', 'bl', 'br'].map((k) => (
        <div key={k} className={`corner ${k}`}><div><img src={art.bouquet} alt="" /></div></div>
      ))}
    </div>
  )
}

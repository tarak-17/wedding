import { useEffect, useRef } from 'react'

const CONFETTI = ['#d6a748', '#6e1f2f', '#f0b9bd', '#f3d9a0']
const rand = (a, b) => a + Math.random() * (b - a)

// One canvas draws every falling petal and confetti piece.
export default function Petals({ sprites, active, apiRef }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!active) return
    const cv = ref.current
    const ctx = cv.getContext('2d')
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w, h, raf, last = 0
    const size = () => {
      w = cv.clientWidth
      h = cv.clientHeight
      cv.width = w * dpr
      cv.height = h * dpr
    }
    size()
    const drift = (y) => ({
      loop: true, x: rand(0, w), y, vx: rand(-8, 8), vy: rand(22, 48), r: rand(0, 6), vr: rand(-1, 1),
      s: rand(7, 14), sprite: sprites[(Math.random() * sprites.length) | 0], phase: rand(0, 6),
    })
    let bits = Array.from({ length: 13 }, () => drift(rand(-h, h * 0.6)))
    const burst = (x, y, count = 70) => {
      for (let i = 0; i < count; i++) {
        const a = rand(-Math.PI, 0)
        const v = rand(120, 460)
        bits.push({
          x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: rand(0, 6), vr: rand(-6, 6), s: rand(6, 13), phase: rand(0, 6), g: 420,
          ...(i % 2 ? { sprite: sprites[i % sprites.length] } : { color: CONFETTI[i % 8 >> 1] }),
        })
      }
    }
    const shower = () => {
      for (let i = 0; i < 40; i++) bits.push({ ...drift(rand(-h * 0.8, 0)), loop: false, vy: rand(90, 200), s: rand(9, 18) })
    }
    apiRef.current = { burst, shower }
    const tick = (t) => {
      raf = requestAnimationFrame(tick)
      const dt = Math.min((t - last) / 1000, 0.05)
      last = t
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, w, h)
      bits = bits.filter((b) => b.loop || b.y < h + 30)
      for (const b of bits) {
        if (b.g) {
          b.vy = Math.min(b.vy + b.g * dt, 170)
          b.vx *= 1 - 1.4 * dt
        }
        b.x += (b.vx + Math.sin(t / 900 + b.phase) * 14) * dt
        b.y += b.vy * dt
        b.r += b.vr * dt
        if (b.loop && b.y > h + 20) Object.assign(b, drift(-20))
        ctx.save()
        ctx.translate(b.x, b.y)
        ctx.rotate(b.r)
        ctx.scale(1, 0.55 + 0.45 * Math.sin(t / 500 + b.phase))
        if (b.sprite) ctx.drawImage(b.sprite, -b.s / 2, -b.s / 2, b.s, b.s)
        else {
          ctx.fillStyle = b.color
          ctx.fillRect(-b.s / 3, -b.s / 4, b.s / 1.6, b.s / 2.4)
        }
        ctx.restore()
      }
    }
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', size)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', size)
      apiRef.current = null
    }
  }, [active, sprites, apiRef])
  return <canvas ref={ref} className="petals" aria-hidden="true" />
}

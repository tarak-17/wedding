import { useEffect, useRef, useState } from 'react'

// "seen" starts the blur-in once; "on" lets animations run only while visible.
export default function Section({ kicker, title, className = '', children }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      setOn(e.isIntersecting)
      if (e.isIntersecting) setSeen(true)
    }, { rootMargin: '0px 0px -12% 0px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return (
    <section ref={ref} className={`section ${className} ${on ? 'on' : ''} ${seen ? 'seen' : ''}`}>
      {kicker && <p className="kicker rise">{kicker}</p>}
      {title && <h2 className="rise">{title}</h2>}
      {children}
    </section>
  )
}

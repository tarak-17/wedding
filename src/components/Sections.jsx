import { useState } from 'react'
import config from '../config.js'
import Carousel from './Carousel.jsx'
import Ganesh from './Ganesh.jsx'
import { Scene, SceneIcon } from './Scenes.jsx'
import Section from './Section.jsx'

const { venue, reception, rsvp, functions, photos, text: t } = config

export const Festivities = () => (
  <Section kicker={t.festivitiesKicker} title={t.festivities}>
    <Carousel items={functions} label={t.festivities} className="events" render={(f) => (
      <article className="event">
        <Scene name={f.scene} />
        <div className="event-fade" />
        <span className="event-icon"><SceneIcon name={f.scene} /></span>
        <div className="event-body">
          <span className="when">{f.when}</span>
          <h3>{f.name}</h3>
          <p>{f.place}</p>
          <div className="dress">
            <i style={{ background: f.colors.length > 1 ? `linear-gradient(135deg, ${f.colors[0]} 50%, ${f.colors[1]} 50%)` : f.colors[0] }} />
            <span><small>{t.dressCode}</small>{f.dress}</span>
          </div>
        </div>
      </article>
    )} />
  </Section>
)

export const Story = () => (
  <Section kicker={t.storyKicker} title={t.story}>
    <Carousel items={photos} label={t.story} className="photos" render={(p) => (
      <figure><img src={p.src} alt={p.caption} draggable="false" /><figcaption>{p.caption}</figcaption></figure>
    )} />
  </Section>
)

export const Reception = ({ art }) => (
  <Section className="reception">
    <div className="wine-card">
      <img className="bloom-a" src={art.bouquet} alt="" /><img className="bloom-b" src={art.bouquet} alt="" />
      {Array.from({ length: 9 }, (_, i) => <i key={i} className="spark" style={{ left: `${(i * 37 + 9) % 94}%`, top: `${(i * 53 + 12) % 92}%`, animationDelay: `${i * 0.35}s` }} />)}
      <p className="kicker rise">{t.receptionKicker}</p>
      <h2 className="rise">{t.reception}</h2>
      <svg className="glasses" viewBox="0 0 60 60" aria-hidden="true" fill="none" stroke="url(#gold)" strokeWidth="2" strokeLinecap="round">
        <g className="glass-l"><path d="M13 14 L27 11 L27 30 Q22 36 17 32Z" fill="#e9c46a55" /><path d="M22 34 L25 50 M19 52 L31 49" /></g>
        <g className="glass-r"><path d="M47 14 L33 11 L33 30 Q38 36 43 32Z" fill="#e9c46a55" /><path d="M38 34 L35 50 M41 52 L29 49" /></g>
      </svg>
      <p className="r-date rise">{reception.date}</p>
      <p className="rise">{reception.time}</p>
      <p className="rise">{reception.place}</p>
      <span className="pill rise">{t.dressCode}: {reception.dress}</span>
    </div>
  </Section>
)

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    const el = document.createElement('textarea')
    el.value = text
    el.style.cssText = 'position:fixed;opacity:0'
    document.body.append(el)
    el.select()
    const ok = document.execCommand('copy')
    el.remove()
    return ok
  }
}

export function Location() {
  const [copied, setCopied] = useState(false)
  const onCopy = async () => {
    if (!(await copy(`${venue.name}, ${venue.address}`))) return
    setCopied(true)
    setTimeout(() => setCopied(false), 2200)
  }
  const link = { href: venue.mapsUrl, target: '_blank', rel: 'noreferrer' }
  return (
    <Section kicker={t.locationKicker} title={t.location}>
      <a className="map rise" {...link} aria-label={`${venue.name}. ${t.tapMap}`}>
        <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <rect width="320" height="200" fill="#f3e6d8" />
          <path d="M0 0H120L90 60L0 80Z M210 0H320V54L236 40Z M0 150L120 140L150 200H0Z" fill="#eadac6" />
          <path d="M232 128L320 110V200H214Z" fill="#dfe6d0" />
          <ellipse cx="176" cy="78" rx="58" ry="29" fill="#c4dfe0" /><ellipse cx="176" cy="78" rx="44" ry="20" fill="#d3e9e8" />
          <path d="M166 82V72H186V82M170 72Q176 63 182 72" fill="#d9b98d" />
          <path d="M-10 108L96 96Q124 140 200 134T330 78 M96 96L122 -10 M200 134L216 210" stroke="#fff" strokeWidth="11" fill="none" />
          <path className="route" pathLength="100" d="M30 104L96 96Q124 140 200 134Q250 130 270 92" />
          <circle cx="30" cy="104" r="6" fill="#fff" stroke="#6e1f2f" strokeWidth="3" />
          <g transform="translate(270 90)"><g className="pin"><path d="M0 0Q-17-20-17-31A17 17 0 0 1 17-31Q17-20 0 0" fill="#6e1f2f" /><circle cy="-31" r="6.500" fill="#fff" /></g></g>
        </svg>
        <span className="map-tag"><b>{venue.name}</b><small>{t.tapMap}</small></span>
      </a>
      <h3 className="venue rise">{venue.name}</h3>
      <p className="address rise">{venue.address}</p>
      <div className="actions rise">
        <a className="btn" {...link}>{t.directions}</a>
        <button className="btn ghost" onClick={onCopy} aria-live="polite">{copied ? t.copied : t.copyAddress}</button>
      </div>
    </Section>
  )
}

export const Rsvp = () => (
  <Section kicker={t.rsvpKicker} title={t.rsvp}>
    <a className="btn rise" target="_blank" rel="noreferrer" href={`https://wa.me/${rsvp.whatsapp}?text=${encodeURIComponent(rsvp.message)}`}>{t.rsvpButton}</a>
  </Section>
)

export const Closing = () => (
  <Section className="closing">
    <div className="rise"><Ganesh ring /></div>
    <h2 className="rise">{t.closing}</h2>
    <p className="families rise">{t.families}</p>
  </Section>
)

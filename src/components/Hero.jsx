import config from '../config.js'
import Ganesh from './Ganesh.jsx'
import Section from './Section.jsx'

const { groom, bride, text: t } = config
const STEP = 0.13

function Typed({ text, delay }) {
  // Long names shrink so they always fit on one line.
  const size = Math.min(1, 9 / [...text].length)
  let i = 0
  return (
    <h1 className={`name ${isLatin(text) ? '' : 'tall'}`} aria-label={text} style={{ '--fit': size }}>
      {text.split(' ').map((word, w) => (
        <span key={w} aria-hidden="true">
          {w > 0 && ' '}
          {pieces(word).map((ch) => <span key={i} className="ch" style={{ animationDelay: `${delay + i++ * STEP}s` }}>{ch}</span>)}
        </span>
      ))}
    </h1>
  )
}
// Telugu, Hindi and similar scripts join letters, so those names appear word by word.
const isLatin = (s) => /^[\u0000-\u024f]*$/.test(s)
const pieces = (word) => (isLatin(word) ? [...word] : [word])
const Late = ({ at, className = '', children }) => <div className={`late ${className}`} style={{ animationDelay: `${at}s` }}>{children}</div>

export default function Hero({ photo, open }) {
  const g = 1.1
  const b = g + groom.name.length * STEP + 1.3
  const end = b + bride.name.length * STEP
  return (
    <Section className={`hero ${open ? 'play' : ''}`}>
      <div className="arch">
        {photo && <img src={photo} alt="" />}
        <div className="veil" />
      </div>
      <div className="arch-line" />
      <div className="hero-body">
        <Late at={0.2}><Ganesh ring /></Late>
        <Late at={0.6} className="kicker">{t.together}</Late>
        <Typed text={groom.name} delay={g} />
        <Late at={b - 1.2} className="parents"><b>{groom.relation}</b>{groom.parents}</Late>
        <Late at={b - 0.6} className="amp">&amp;</Late>
        <Typed text={bride.name} delay={b} />
        <Late at={end + 0.2} className="parents"><b>{bride.relation}</b>{bride.parents}</Late>
        <Late at={end + 0.7} className="line">{t.inviteLine}</Late>
      </div>
      <Late at={end + 1.3} className="scroll-cue">
        <span>{t.scroll}</span>
        <svg viewBox="0 0 24 22" aria-hidden="true"><path d="M5 3l7 6 7-6M5 11l7 6 7-6" /></svg>
      </Late>
    </Section>
  )
}

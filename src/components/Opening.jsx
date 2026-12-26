import config from '../config.js'
import Ganesh from './Ganesh.jsx'

const { text: t } = config

export default function Opening({ art, stage, onOpen }) {
  const ready = stage === 'ready'
  return (
    <div className={`opening is-${stage}`}>
      {art && ['b1', 'b2', 'b3', 'f1', 'f2'].map((k, i) => (
        <div key={k} className={`float ${k}`}><img src={i % 2 ? art.softCream : art.softBlush} alt="" /></div>
      ))}
      <div className="camera">
        <button className="book" onClick={onOpen} disabled={!ready} aria-label={t.tapToOpen}>
          <span className="pages" />
          <span className="page"><Ganesh /><em>{config.groom.name} &amp; {config.bride.name}</em></span>
          <span className="cover">
            <span className="front">
              <span className="border" />
              <Ganesh ring />
              <strong>{t.bookTitle}</strong>
              <small>{t.bookSubtitle}</small>
              {art && <><img className="cr1" src={art.blush} alt="" /><img className="cr2" src={art.cream} alt="" /><img className="cr3" src={art.blush} alt="" /></>}
            </span>
            <span className="back" />
          </span>
        </button>
      </div>
      <div className="prompt" role="status">
        <span className={ready ? 'tapdot' : 'loader'} />
        <span>{stage === 'loading' ? t.loading : t.tapToOpen}</span>
      </div>
    </div>
  )
}

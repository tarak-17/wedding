import { useCallback, useEffect, useRef, useState } from 'react'
import config from './config.js'
import { loadImage, makeArt, softPhoto } from './lib/art.js'
import Decor from './components/Decor.jsx'
import { GoldDefs } from './components/Ganesh.jsx'
import Hero from './components/Hero.jsx'
import Opening from './components/Opening.jsx'
import Petals from './components/Petals.jsx'
import SaveTheDate from './components/SaveTheDate.jsx'
import { Closing, Festivities, Location, Reception, Rsvp, Story } from './components/Sections.jsx'

const { music, photos, heroPhoto, groom, bride } = config
const VOLUME = 0.45
const wait = (ms) => new Promise((r) => setTimeout(r, ms))

function loadAudio() {
  if (!music.mp3) return { audio: null, ready: Promise.resolve() }
  const audio = new Audio()
  audio.loop = true
  audio.preload = 'auto'
  const ready = new Promise((r) => { audio.oncanplaythrough = r; audio.onerror = r })
  audio.src = music.mp3
  audio.load()
  return { audio, ready }
}

export default function App() {
  const [assets, setAssets] = useState(null)
  const [stage, setStage] = useState('loading') // loading → ready → opening → open
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)
  const petals = useRef(null)

  useEffect(() => {
    let live = true
    document.title = `${groom.name} & ${bride.name} · Wedding Invitation`
    history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
    const sound = loadAudio()
    audio.current = sound.audio
    const art = makeArt()
    const names = groom.name + bride.name
    const fonts = ['600 40px "Playfair Display"', 'italic 500 20px "Playfair Display"', '500 14px Montserrat', '600 14px Montserrat']
    const pictures = Promise.all(photos.map((p) => loadImage(p.src)))
    // Slow networks: open anyway after 12 s rather than trapping the guest on the loader.
    const everything = Promise.all([pictures, sound.ready, ...fonts.map((f) => document.fonts.load(f, names).catch(() => {}))])
    Promise.race([everything, wait(12000)]).then(async () => {
      const hero = await Promise.race([pictures.then((all) => all[heroPhoto - 1]), wait(100)])
      if (!live) return
      setAssets({ art, hero: softPhoto(hero) })
      setStage('ready')
    })
    const onHide = () => { if (document.hidden) sound.audio?.pause() }
    const sync = () => setPlaying(!!sound.audio && !sound.audio.paused)
    document.addEventListener('visibilitychange', onHide)
    sound.audio?.addEventListener('play', sync)
    sound.audio?.addEventListener('pause', sync)
    return () => {
      live = false
      document.removeEventListener('visibilitychange', onHide)
      sound.audio?.pause()
    }
  }, [])

  const play = useCallback(() => {
    const a = audio.current
    if (!a) return
    a.volume = 0
    a.play().catch(() => {})
    const id = setInterval(() => {
      a.volume = Math.min(VOLUME, a.volume + 0.02)
      if (a.volume >= VOLUME || a.paused) clearInterval(id)
    }, 100)
  }, [])

  const open = () => {
    if (stage !== 'ready') return
    setStage('opening')
    play() // must start inside the tap, or phones block the sound
    setTimeout(() => petals.current?.shower(), 700)
    setTimeout(() => setStage('open'), 2500)
  }

  const started = stage === 'opening' || stage === 'open'
  useEffect(() => {
    document.documentElement.classList.toggle('locked', stage !== 'open')
  }, [stage])

  return (
    <div className="app">
      <GoldDefs />
      {assets && (
        <>
          <Decor art={assets.art} open={started} />
          <main inert={stage !== 'open'}>
            <Hero photo={assets.hero} open={stage === 'open'} />
            <SaveTheDate art={assets.art} petals={petals} />
            {config.functions.length > 0 && <Festivities />}
            {photos.length > 0 && <Story />}
            {config.reception && <Reception art={assets.art} />}
            <Location />
            {config.rsvp.whatsapp && <Rsvp />}
            <Closing />
          </main>
          <Petals sprites={assets.art.petals} active={started} apiRef={petals} />
        </>
      )}
      {stage === 'open' && music.mp3 && (
        <button className={`music ${playing ? 'playing' : ''}`} aria-label={playing ? 'Pause music' : 'Play music'} onClick={() => (playing ? audio.current.pause() : play())}><i /><i /><i /></button>
      )}
      {stage === 'open' && !music.mp3 && music.youtube && (
        <a className="music song" href={music.youtube} target="_blank" rel="noreferrer">♫ {config.text.ourSong}</a>
      )}
      {stage !== 'open' && <Opening art={assets?.art} stage={stage} onOpen={open} />}
    </div>
  )
}

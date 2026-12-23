import React, { useState, useEffect, useRef } from 'react'
import Room from './scene/Room'
import Desktop from './desktop/Desktop'
import { CV, titles } from './desktop/Apps'
import { work, github, linkedin, email } from './data'
import { clickSound, rain, music, tracks } from './audio/studio'

const paths = {
  exit: 'M10 7 5 12l5 5M5 12h14',
  sound: 'M3 9v6h4l5 4V5L7 9H3 M16 9q3 3 0 6 M19 6q6 6 0 12',
  mute: 'M3 9v6h4l5 4V5L7 9H3 M16 10l5 5m0-5-5 5',
  eye: 'M2 12Q12-3 22 12 12 27 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  expand: 'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5',
  shrink: 'M8 4v5H3m13-5v5h5M3 15h5v5m8 0v-5h5',
  file: 'M5 3h9l5 5v13H5ZM14 3v6h5M9 13h6m-6 4h5',
  mouse: 'M5 9a7 7 0 0 1 14 0v6a7 7 0 0 1-14 0ZM12 6v4',
  next: 'M6 5v14l10-7ZM19 5v14',
  pause: 'M8 5v14M16 5v14',
  close: 'M6 6l12 12M6 18 18 6',
}
function Symbol({ name }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}
function Quick({ close }) {
  const ref = useRef(null)
  useEffect(() => {
    ref.current.showModal()
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label="Quick view"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close()
      }}
    >
      <div className="sheet">
        <button aria-label="Close quick view" onClick={close}>
          <Symbol name="close" />
        </button>
        <h2>Tanmay Vishe</h2>
        <p>Full-stack developer · Mumbai, India</p>
        <div className="social">
          <a href={CV} download>
            Download résumé
          </a>
          <a href={github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href={linkedin} target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </div>
        <h3>Selected work</h3>
        {work.slice(0, 4).map(([name, , desc, , , url]) => (
          <a
            className="quick-project"
            key={name}
            href={url}
            target="_blank"
            rel="noreferrer"
          >
            <strong>{name}</strong>
            <span>{desc}</span>
          </a>
        ))}
        <a href={'mailto:' + email}>{email}</a>
      </div>
    </dialog>
  )
}
export default function App() {
  const hash = location.hash.slice(1)
  const initial = Object.hasOwn(titles, hash) ? hash : null
  const [zoom, setZoom] = useState(Boolean(initial)),
    [active, open] = useState(initial)
  const [lit, light] = useState(true),
    [strings, setStrings] = useState(true)
  const [hints, show] = useState(false),
    [audio, sound] = useState(false),
    [quick, preview] = useState(false)
  const [tape, setTape] = useState(null),
    [full, setFull] = useState(false),
    [arrived, setArrived] = useState(false)
  const [notice, setNotice] = useState('')
  const timer = useRef(null)
  function message(text) {
    clearTimeout(timer.current)
    setNotice(text)
    timer.current = setTimeout(() => setNotice(''), 1900)
  }
  function leave() {
    setArrived(false)
    setZoom(false)
    open(null)
    show(false)
  }
  function play(n) {
    setTape(n)
    music(n)
  }
  function activate(key) {
    if (audio) clickSound()
    switch (key) {
      case 'lamp':
        light(!lit)
        return
      case 'lights':
        setStrings(!strings)
        return
      case 'music':
        play(tape === null ? 0 : null)
        return
      default:
        open(Object.hasOwn(titles, key) ? key : null)
        setZoom(true)
        show(false)
    }
  }
  useEffect(() => {
    if (!zoom) return
    const id = setTimeout(
      () => setArrived(true),
      matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 1180,
    )
    return () => clearTimeout(id)
  }, [zoom])
  useEffect(() => {
    const esc = (e) => {
      if (e.key !== 'Escape' || quick) return
      if (active) open(null)
      else if (zoom) leave()
      else show(false)
    }
    const fs = () => setFull(!!document.fullscreenElement)
    document.addEventListener('keydown', esc)
    document.addEventListener('fullscreenchange', fs)
    return () => {
      document.removeEventListener('keydown', esc)
      document.removeEventListener('fullscreenchange', fs)
    }
  }, [zoom, active, quick])
  async function fullscreen() {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()
    } catch {
      message('Full screen is unavailable in this browser.')
    }
  }
  return (
    <main className={arrived ? 'arrived' : ''}>
      <Room
        {...{
          zoom,
          lit,
          strings,
          show: hints,
          activate,
          playing: tape !== null,
        }}
      >
        <Desktop {...{ zoom, active, open, leave }} />
      </Room>
      {!zoom && tape === null && (
        <div className="swipe">Swipe to look around</div>
      )}
      {tape !== null && (
        <aside className="playing">
          <span>{tracks[tape][0]}</span>
          <button aria-label="Stop music" onClick={() => play(null)}>
            <Symbol name="pause" />
          </button>
          <button
            aria-label="Next tape"
            onClick={() => play((tape + 1) % tracks.length)}
          >
            <Symbol name="next" />
          </button>
        </aside>
      )}
      <div className="hud">
        {zoom ? (
          <button className="quick" onClick={leave}>
            <Symbol name="exit" />
            Back to room
          </button>
        ) : (
          <button className="quick" onClick={() => preview(true)}>
            <Symbol name="file" />
            Quick view
          </button>
        )}
        {!zoom && (
          <button className="enter" onClick={() => activate('computer')}>
            <Symbol name="mouse" />
            <span>Click the computer to explore</span>
            <span>Tap the computer to explore</span>
          </button>
        )}
        <div className="controls">
          {!zoom && (
            <button
              title="Show interactive objects"
              aria-label="Show interactive objects"
              aria-pressed={hints}
              onClick={() => show(!hints)}
            >
              <Symbol name="eye" />
            </button>
          )}
          <button
            aria-pressed={audio}
            title="Rain ambience"
            aria-label="Rain ambience"
            onClick={() => {
              rain(!audio)
              sound(!audio)
              message(audio ? 'Rain muted' : 'Mumbai rain')
            }}
          >
            <Symbol name={audio ? 'sound' : 'mute'} />
          </button>
          {document.fullscreenEnabled && (
            <button
              title={full ? 'Exit full screen' : 'Full screen'}
              aria-label={full ? 'Exit full screen' : 'Full screen'}
              onClick={fullscreen}
            >
              <Symbol name={full ? 'shrink' : 'expand'} />
            </button>
          )}
        </div>
      </div>
      {notice && (
        <div className="notice" role="status">
          {notice}
        </div>
      )}
      {quick && <Quick close={() => preview(false)} />}
    </main>
  )
}

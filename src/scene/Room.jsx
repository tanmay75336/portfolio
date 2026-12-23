import React from 'react'
import { targets } from './geometry'
import { useCamera } from './useCamera'
import './room.css'

const dust = Array.from({ length: 52 }, (_, i) => ({
  left: ((i * 683) % 1580) + 40 + 'px',
  top: ((i * 433) % 600) + 82 + 'px',
  animationDelay: -((i * 3.38) % 10) + 's',
  animationDuration: 7 + (i % 6) + 's',
}))
const drops = Array.from({ length: 36 }, (_, i) => ({
  left: ((i * 73) % 270) + 'px',
  animationDelay: -((i * 1.73) % 4) + 's',
  animationDuration: 1.8 + (i % 4) + 's',
}))
export default function Room({
  children,
  zoom,
  lit,
  strings,
  show,
  activate,
  playing,
}) {
  const { stage, canvas } = useCamera({ zoom, lit, strings })
  return (
    <div
      className={
        'room' +
        (zoom ? ' near' : '') +
        (lit ? '' : ' unlit') +
        (strings ? '' : ' dim')
      }
    >
      <canvas ref={canvas} aria-hidden="true" />
      <div className="stage" ref={stage}>
        <div className="plate" />
        <div className="rain">
          {drops.map((s, i) => (
            <i key={i} style={s} />
          ))}
        </div>
        <div className="motes">
          {dust.map((s, i) => (
            <i key={i} style={s} />
          ))}
        </div>
        <div className="steam">
          <i />
          <i />
          <i />
        </div>
        <div className="indicator" />
        {playing && <div className="radio-light" />}
        <div className="screen-glow" />
        {children}
        <div className="postit" aria-hidden="true">
          Click
          <br />
          me!
        </div>
        {!zoom &&
          targets.map(([id, name, left, top, width, height]) => (
            <button
              key={id}
              aria-label={name}
              className={'object ' + id + (show ? ' hint' : '')}
              onClick={() => activate(id)}
              style={{ left, top, width, height }}
            >
              <span>{name}</span>
            </button>
          ))}
      </div>
    </div>
  )
}

import React, { useEffect, useState, useRef } from 'react'
import { Icon, Paint } from './Icon'
import { titles, AppBody } from './Apps'
import { clamp } from '../scene/geometry'
import './desktop.css'

const time = () =>
  new Date().toLocaleTimeString('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
  })
function Window({ id, open, minimize, close }) {
  const ref = useRef(null)
  const [max, toggle] = useState(false)
  function drag(e) {
    if (e.target.closest('button') || max || e.button !== 0) return
    const panel = ref.current,
      parent = panel.parentElement
    const scale = parent.getBoundingClientRect().width / parent.offsetWidth
    const x = e.clientX / scale - panel.offsetLeft,
      y = e.clientY / scale - panel.offsetTop
    const bar = e.currentTarget
    bar.setPointerCapture(e.pointerId)
    bar.onpointermove = (ev) => {
      panel.style.left =
        clamp(
          ev.clientX / scale - x,
          0,
          parent.offsetWidth - panel.offsetWidth,
        ) + 'px'
      panel.style.top =
        clamp(
          ev.clientY / scale - y,
          0,
          parent.offsetHeight - panel.offsetHeight,
        ) + 'px'
    }
    bar.onlostpointercapture = () => (bar.onpointermove = null)
  }
  return (
    <section
      ref={ref}
      className={'win' + (max ? ' max' : '')}
      role="dialog"
      aria-label={titles[id]}
    >
      <header
        onPointerDown={drag}
        onDoubleClick={(e) => {
          if (!e.target.closest('button')) toggle(!max)
        }}
      >
        <Icon id={id} />
        <b>{titles[id]}</b>
        <button aria-label="Minimize" onClick={minimize}>
          _
        </button>
        <button
          aria-label={max ? 'Restore' : 'Maximize'}
          onClick={() => toggle(!max)}
        >
          □
        </button>
        <button aria-label="Close" onClick={close}>
          ×
        </button>
      </header>
      <div className={'contents ' + id}>
        <AppBody id={id} open={open} />
      </div>
    </section>
  )
}
export default function Desktop({ zoom, active, open, leave }) {
  const [menu, showMenu] = useState(false),
    [clock, update] = useState(time),
    [min, hide] = useState(false)
  useEffect(() => {
    const timer = setInterval(() => update(time()), 5000)
    return () => clearInterval(timer)
  }, [])
  useEffect(() => {
    hide(false)
    showMenu(false)
  }, [active, zoom])
  function launch(key) {
    hide(false)
    showMenu(false)
    open(key)
  }
  return (
    <div className="glass" inert={!zoom} aria-label="Computer screen">
      <div
        className="desktop"
        onPointerDown={(e) => {
          if (!e.target.closest('.start,.menu')) showMenu(false)
        }}
      >
        <Paint />
        <div className="workspace">
          <div className="identity">
            <h1>Tanmay Vishe</h1>
            <p>Full-stack developer</p>
          </div>
          <nav aria-label="Desktop icons">
            {['about', 'projects', 'resume', 'contact', 'terminal'].map(
              (id) => (
                <button key={id} onClick={() => launch(id)}>
                  <Icon id={id} />
                  {titles[id]}
                </button>
              ),
            )}
          </nav>
          {active && (
            <div className="window-area" hidden={min}>
              <Window
                key={active}
                id={active}
                open={launch}
                minimize={() => hide(true)}
                close={() => launch(null)}
              />
            </div>
          )}
        </div>
        {menu && (
          <div className="menu">
            <strong>Tanmay Vishe</strong>
            {Object.entries(titles).map(([id, title]) => (
              <button key={id} onClick={() => launch(id)}>
                <Icon id={id} />
                {title}
              </button>
            ))}
            <button className="shutdown" onClick={leave}>
              Return to room
            </button>
          </div>
        )}
        <footer className="taskbar">
          <button
            className="start"
            aria-expanded={menu}
            onClick={() => showMenu(!menu)}
          >
            <i />
            start
          </button>
          {active && (
            <button
              className="task"
              aria-pressed={!min}
              onClick={() => hide(!min)}
            >
              <Icon id={active} />
              {titles[active]}
            </button>
          )}
          <time title="Mumbai time">{clock}</time>
        </footer>
      </div>
    </div>
  )
}

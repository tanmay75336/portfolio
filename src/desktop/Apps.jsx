import React, { useState, useRef, useEffect } from 'react'
import { email, github, linkedin, work } from '../data'
import { Icon } from './Icon'

export const titles = {
  about: 'My Computer',
  projects: 'Projects',
  resume: 'Résumé',
  contact: 'Contact',
  terminal: 'Terminal',
  skills: 'Skills',
  game: 'Memory',
}
export const CV = './documents/Tanmay-Vishe-Resume.pdf'
function Link({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
function Projects({ open }) {
  const [index, select] = useState(null)
  if (index === null)
    return (
      <>
        <h2>My projects</h2>
        <div className="files">
          {work.map(([name, type, desc], i) => (
            <button key={name} onClick={() => select(i)}>
              <Icon id="projects" />
              <span>
                <b>{name}</b>
                <small>{desc}</small>
              </span>
            </button>
          ))}
        </div>
      </>
    )
  const [title, type, , p1, p2, url, action] = work[index]
  return (
    <article>
      <button className="back" onClick={() => select(null)}>
        All projects
      </button>
      <h2>{title}</h2>
      <b>{type}</b>
      <p>{p1}</p>
      <p>{p2}</p>
      <div className="links">
        <Link href={url}>{action}</Link>
        <button onClick={() => open('contact')}>Contact me</button>
      </div>
    </article>
  )
}
function Terminal({ open }) {
  const [history, save] = useState([
    'Tanmay PC [Version 1.0]',
    'Type help for commands.',
  ])
  const field = useRef(null)
  useEffect(() => {
    field.current?.focus()
    field.current?.scrollIntoView({ block: 'nearest' })
  }, [history])
  function run(e) {
    e.preventDefault()
    const cmd = field.current.value.trim().toLowerCase()
    field.current.value = ''
    if (cmd === 'clear') {
      save([])
      return
    }
    const result =
      cmd === 'help'
        ? 'about   projects   skills   resume   contact   game   whoami   clear'
        : cmd === 'whoami'
          ? 'Tanmay Kiran Vishe, full-stack developer in Mumbai.'
          : Object.hasOwn(titles, cmd)
            ? 'Opening ' + titles[cmd] + '...'
            : 'Unknown command. Type help.'
    save([...history, 'C:\\Tanmay> ' + cmd, result])
    if (Object.hasOwn(titles, cmd) && cmd !== 'terminal') open(cmd)
  }
  return (
    <div className="console" onClick={() => field.current?.focus()}>
      <pre>{history.join('\n')}</pre>
      <form onSubmit={run}>
        <label htmlFor="cmd">C:\Tanmay&gt;</label>
        <input
          id="cmd"
          ref={field}
          autoCapitalize="none"
          spellCheck="false"
          autoComplete="off"
        />
      </form>
    </div>
  )
}
function makeBoard() {
  const deck = [...Array(12)].map((_, i) => Object.keys(titles)[i % 6])
  for (let i = 11; i > 0; i--) {
    let n = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[n]] = [deck[n], deck[i]]
  }
  return deck
}
function Memory() {
  const [deck, set] = useState(makeBoard),
    [shown, flip] = useState([]),
    [done, mark] = useState([]),
    [moves, count] = useState(0)
  useEffect(() => {
    if (shown.length !== 2) return
    const [a, b] = shown
    const id = setTimeout(() => {
      if (deck[a] === deck[b]) mark((match) => [...match, a, b])
      flip([])
    }, 670)
    return () => clearTimeout(id)
  }, [shown, deck])
  return (
    <>
      <h2>{done.length === 12 ? 'All pairs found!' : 'Match the icons'}</h2>
      <div className="board">
        {deck.map((key, i) => {
          const visible = done.includes(i) || shown.includes(i)
          return (
            <button
              key={i}
              aria-label={visible ? titles[key] : 'Card ' + (i + 1)}
              disabled={visible}
              onClick={() => {
                if (shown.length === 2) return
                if (shown.length === 1) count(moves + 1)
                flip([...shown, i])
              }}
            >
              {visible ? <Icon id={key} /> : '?'}
            </button>
          )
        })}
      </div>
      <div className="links">
        <span>Moves {moves}</span>
        <button
          onClick={() => {
            set(makeBoard())
            mark([])
            flip([])
            count(0)
          }}
        >
          New game
        </button>
      </div>
    </>
  )
}
export function AppBody({ id, open }) {
  switch (id) {
    case 'projects':
      return <Projects open={open} />
    case 'about':
      return (
        <>
          <h2>Tanmay Vishe</h2>
          <b>Full-stack developer · Mumbai, India</b>
          <p>
            I’m a third-year IT student at Rajiv Gandhi Institute of Technology.
            A lot of my projects start with a problem I run into at college.
          </p>
          <p>
            At the end of a practical, I had to get my files off a shared lab
            computer. I didn’t want to leave a personal account signed in.
            That’s why I built ShareFilesFree.
          </p>
          <div className="links">
            <button onClick={() => open('projects')}>See projects</button>
            <button onClick={() => open('skills')}>Skills</button>
            <button onClick={() => open('resume')}>Résumé</button>
          </div>
        </>
      )
    case 'skills':
      return (
        <>
          <h2>What I work with</h2>
          <p>
            <b>Interfaces</b>
            <br />
            React, Next.js, TypeScript, HTML and CSS
          </p>
          <p>
            <b>APIs and services</b>
            <br />
            FastAPI, Express, Spring Boot
          </p>
          <p>
            <b>Data and machine learning</b>
            <br />
            Python, regression models, nearest neighbors, PostgreSQL, MongoDB
          </p>
          <button onClick={() => open('projects')}>Browse projects</button>
        </>
      )
    case 'resume':
      return (
        <>
          <h2>Tanmay Kiran Vishe</h2>
          <b>B.E. Information Technology · 2024–2028</b>
          <p>Rajiv Gandhi Institute of Technology, Mumbai</p>
          <p>
            My work includes IPOCraft, a platform for following Indian IPOs, and
            Prompt2Craft, an editable PowerPoint generator.
          </p>
          <div className="links">
            <a href={CV} download>
              Download résumé
            </a>
            <Link href={CV}>Open PDF</Link>
          </div>
        </>
      )
    case 'contact':
      return (
        <>
          <h2>Contact me</h2>
          <p>
            I’m looking for internship opportunities in full-stack development
            and machine learning.
          </p>
          <p>
            <a href={'mailto:' + email}>{email}</a>
          </p>
          <div className="links">
            <Link href={github}>GitHub</Link>
            <Link href={linkedin}>LinkedIn</Link>
          </div>
        </>
      )
    case 'terminal':
      return <Terminal open={open} />
    case 'game':
      return <Memory />
  }
}

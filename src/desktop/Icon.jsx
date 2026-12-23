import React from 'react'
const shapes = {
  projects: (
    <>
      <path
        d="M3 38V10Q3 7 6 7H20L24 12H43V39Z"
        fill="#f5ab2c"
        stroke="#985e05"
      />
      <path d="M6 14H41V30H6Z" fill="white" />
      <path
        d="M3 40L7 17Q7 15 10 15H46L42 38Q42 40 40 40Z"
        fill="url(#yellow)"
        stroke="#ae7217"
      />
      <path d="M7 19L44 17" stroke="#fff5bd" strokeWidth="3" />
    </>
  ),
  about: (
    <>
      <rect
        x="6"
        y="2"
        width="35"
        height="29"
        rx="4"
        fill="url(#silver)"
        stroke="#535a69"
      />
      <rect
        x="10"
        y="6"
        width="27"
        height="20"
        rx="2"
        fill="url(#blue)"
        stroke="#282d58"
      />
      <path d="M12 8H34L13 19Z" fill="#b6f2ff" opacity=".6" />
      <path
        d="M16 31L14 35L5 36L1 42H46L42 36L32 35L30 31Z"
        fill="url(#silver)"
        stroke="#43486b"
      />
      <path stroke="#585975" strokeWidth="2" d="M10 38H37M6 41H40" />
    </>
  ),
  resume: (
    <>
      <path d="M8 3H30L41 14V45H8Z" fill="url(#paper)" stroke="#59546b" />
      <path d="M29 3V15H41" fill="#a5bcdf" stroke="#7d8dbd" />
      <path
        d="M14 11H25M14 17H25M14 23H35M14 29H35M14 35H29"
        stroke="#3762a9"
        strokeWidth="2.3"
      />
    </>
  ),
  contact: (
    <>
      <rect
        x="2"
        y="10"
        width="44"
        height="30"
        rx="3"
        fill="url(#yellow)"
        stroke="#835232"
      />
      <path d="M3 38L24 19L45 38" fill="#ffe39c" stroke="#c88027" />
      <path d="M3 11L24 29L45 11" fill="url(#paper)" stroke="#9f722e" />
    </>
  ),
  terminal: (
    <>
      <rect x="1" y="5" width="46" height="37" rx="3" fill="url(#silver)" />
      <path d="M4 9H44V39H4Z" fill="#141718" />
      <path
        d="M9 17L15 22L9 27M19 27H30"
        stroke="#fff"
        strokeWidth="3"
        fill="none"
      />
    </>
  ),
  skills: (
    <>
      <path fill="#538534" d="M5 4H19V43H5Z" />
      <path fill="#c03221" d="M20 7H31V43H20Z" />
      <path d="M31 11L40 9L47 41L38 43Z" fill="#ffbd41" />
      <path
        stroke="#fff"
        strokeWidth="3"
        d="M6 11H18M21 14H30M6 36H18M21 35H30"
      />
    </>
  ),
  game: (
    <>
      <circle cx="24" cy="24" r="21" fill="url(#blue)" />
      <path
        stroke="white"
        strokeWidth="5"
        d="M9 24H23M16 17V31M30 26H34M35 20H39"
      />
    </>
  ),
}
export function Paint() {
  return (
    <svg className="paint" width="0" height="0" aria-hidden="true">
      <defs>
        {Object.entries({
          yellow: ['#fff4a4', '#f5a327'],
          blue: ['#57d9fa', '#1336bf'],
          silver: ['white', '#81869a'],
          paper: ['white', '#dceafe'],
        }).map(([id, [a, b]]) => (
          <linearGradient key={id} id={id} x2=".5" y2="1">
            <stop stopColor={a} />
            <stop offset="1" stopColor={b} />
          </linearGradient>
        ))}
      </defs>
    </svg>
  )
}
export function Icon({ id }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48">
      {shapes[id]}
    </svg>
  )
}

// Positions on the original 1672 × 941 room plate, in pixels.
export const room = { w: 1672, h: 941 }
export const glass = { x: 782, y: 475, w: 327, h: 249 }
export const targets = [
  ['computer', 'Open computer', 576, 312, 410, 360],
  ['lamp', 'Desk lamp', 214, 269, 192, 214],
  ['resume', 'Résumé', 40, 705, 491, 91],
  ['skills', 'Skills', 364, 524, 193, 151],
  ['game', 'Memory game', 301, 624, 65, 72],
  ['terminal', 'Terminal', 1006, 345, 215, 348],
  ['music', 'Cassette player', 1304, 511, 344, 137],
  ['about', 'About me', 547, 78, 343, 230],
  ['projects', 'Projects', 245, 5, 270, 307],
  ['lights', 'String lights', 555, 5, 557, 70],
  ['contact', 'Contact', 1361, 649, 109, 103],
  ['keyboard', 'Open desktop', 558, 690, 666, 95],
]
export const clamp = (n, a, b) => Math.min(b, Math.max(a, n))
export const mix = (a, b, f) => a + (b - a) * f
export function frame(w, h, zoom, pan = 0) {
  const small = w / h < 1.15
  const fill = Math.max(w / room.w, h / room.h)
  const scale = mix(fill, Math.min(w / 362, h / 299), zoom)
  const margin = room.w * fill - w
  const x0 = clamp(
    w / 2 - (small ? glass.x : room.w / 2) * fill + pan,
    -margin,
    0,
  )
  const left = mix(x0 + glass.x * fill, w / 2, zoom) - glass.x * scale
  const top =
    mix((h - room.h * fill) / 2 + glass.y * fill, h / 2, zoom) - glass.y * scale
  return { scale, left, top, margin }
}

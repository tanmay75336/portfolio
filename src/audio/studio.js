export const tracks = [
  [
    'Marine Drive',
    [50, 45, 47, 43],
    [66, 69, 73, 76, 74, 73, 69, 66, 64, 66, 69, 73, 71, 69, 66, 64],
    76,
  ],
  [
    'Local Train',
    [48, 52, 53, 50],
    [67, 72, 76, 79, 76, 71, 67, 64, 69, 72, 76, 74, 69, 65, 64, 62],
    92,
  ],
  [
    'After Hours',
    [45, 41, 48, 43],
    [72, 71, 67, 64, 69, 65, 64, 60, 64, 67, 71, 72, 74, 71, 67, 62],
    66,
  ],
]
let audio, master, ambience, tape, interval
function context() {
  if (!audio) {
    audio = new AudioContext()
    master = audio.createGain()
    master.gain.value = 0.62
    master.connect(audio.destination)
  }
  audio.resume()
  return audio
}
function noise(seconds) {
  const a = context(),
    buf = a.createBuffer(1, a.sampleRate * seconds, a.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  const src = a.createBufferSource()
  src.buffer = buf
  return src
}
export function clickSound() {
  const a = context(),
    src = noise(0.04),
    amp = a.createGain()
  amp.gain.setValueAtTime(0.18, a.currentTime)
  amp.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + 0.04)
  src.connect(amp).connect(master)
  src.start()
}
export function rain(on) {
  if (!on) {
    ambience?.stop()
    ambience = null
    return
  }
  const a = context(),
    filter = a.createBiquadFilter(),
    gain = a.createGain()
  ambience = noise(5)
  ambience.loop = true
  filter.type = 'lowpass'
  filter.frequency.value = 1900
  gain.gain.value = 0
  gain.gain.setTargetAtTime(0.105, a.currentTime, 0.4)
  ambience.connect(filter).connect(gain).connect(master)
  ambience.start()
}
export function music(track) {
  clearInterval(interval)
  if (tape) {
    const last = tape
    last.gain.setTargetAtTime(0, audio.currentTime, 0.045)
    setTimeout(() => last.disconnect(), 350)
  }
  if (track === null) return
  const a = context(),
    [, roots, melody, bpm] = tracks[track],
    step = 30 / bpm
  tape = a.createGain()
  tape.connect(master)
  let beat = 0,
    when = a.currentTime + 0.02
  function note(key, t, length, gain, type = 'sine') {
    const osc = a.createOscillator(),
      amp = a.createGain()
    osc.type = type
    osc.frequency.value = 440 * 2 ** ((key - 69) / 12)
    amp.gain.setValueAtTime(0, t)
    amp.gain.linearRampToValueAtTime(gain, t + 0.035)
    amp.gain.exponentialRampToValueAtTime(0.0001, t + length)
    osc.connect(amp).connect(tape)
    osc.start(t)
    osc.stop(t + length + 0.02)
  }
  function schedule() {
    when = Math.max(when, a.currentTime)
    while (when < a.currentTime + 0.15) {
      const root = roots[(beat >> 3) % 4]
      if (beat % 8 === 0) {
        note(root - 12, when, step * 8, 0.16)
        for (const n of [root, root + 7, root + 14])
          note(n, when, step * 9, 0.08)
      }
      if (beat % 4 !== 3) {
        const n = melody[(beat >> 1) % 16] - (beat % 2) * 12
        note(n, when, step * 3, 0.09, 'triangle')
        note(n, when + step * 0.75, step * 3, 0.022)
      }
      if (beat % 2 === 0) note(36, when, 0.17, 0.09)
      beat++
      when += step
    }
  }
  schedule()
  interval = setInterval(schedule, 70)
}

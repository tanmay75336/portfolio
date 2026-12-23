import { useEffect, useRef } from 'react'
import { frame, clamp } from './geometry'

export function useCamera(state) {
  const stage = useRef(null),
    canvas = useRef(null),
    options = useRef(state)
  options.current = state
  useEffect(() => {
    const el = stage.current,
      surface = canvas.current
    let swiped = false,
      webgl,
      raf,
      stopped = false,
      pan = 0,
      drag = null,
      last = 0,
      previous = 0
    let x = 0,
      y = 0,
      dx = 0,
      dy = 0,
      progress = 0,
      lamp = 1,
      lights = 1,
      dirty = true
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const invalidate = () => {
      dirty = true
    }
    function move(e) {
      if (drag && !options.current.zoom && e.pointerType !== 'mouse') {
        if (Math.abs(e.clientX - drag.x) > 7) swiped = true
        pan = drag.pan + e.clientX - drag.x
        dirty = true
      } else if (e.pointerType === 'mouse') {
        x = (e.clientX / innerWidth) * 2 - 1
        y = 1 - (e.clientY / innerHeight) * 2
      }
    }
    function guard(e) {
      if (swiped && e.detail > 0) {
        e.stopPropagation()
        e.preventDefault()
      }
      swiped = false
    }
    function down(e) {
      swiped = false
      drag = { pan, x: e.clientX }
    }
    function up() {
      drag = null
    }
    function lost() {
      surface.classList.remove('ready')
      webgl = null
    }
    surface.addEventListener('webglcontextlost', lost)
    window.addEventListener('click', guard, true)
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', up)
    window.addEventListener('resize', invalidate)
    import('./render')
      .then(({ mountRenderer }) => mountRenderer(surface))
      .then((r) => {
        if (stopped) r?.dispose()
        else {
          webgl = r
          dirty = true
        }
      })
      .catch(() => lost())
    function tick(now) {
      raf = requestAnimationFrame(tick)
      const dt = Math.min(60, now - previous)
      previous = now
      const { zoom, lit, strings } = options.current
      const reduced = motion.matches
      const shifting = progress !== Number(zoom)
      const lightChange =
        Math.abs(lamp - lit) + Math.abs(lights - strings) > 0.002
      const moving =
        !reduced && !zoom && Math.abs(dx - x) + Math.abs(dy - y) > 0.005
      if (
        !dirty &&
        !shifting &&
        !lightChange &&
        !moving &&
        (reduced || zoom || now - last < 100)
      )
        return
      if (!dirty && !shifting && now - last < 30) return
      last = now
      dirty = false
      lamp += (Number(lit) - lamp) * Math.min(1, dt / 70)
      lights += (Number(strings) - lights) * Math.min(1, dt / 95)
      progress = reduced
        ? Number(zoom)
        : clamp(progress + ((zoom ? 1 : -1) * dt) / 1160, 0, 1)
      const z = progress * progress * (3 - 2 * progress)
      dx = reduced ? 0 : dx + (x - dx) * 0.15
      dy = reduced ? 0 : dy + (y - dy) * 0.15
      const w = innerWidth,
        h = innerHeight
      const f = frame(w, h, z, pan)
      if (!zoom && progress === 0) pan = f.left - frame(w, h, 0).left
      if (!webgl && !reduced && matchMedia('(pointer:fine)').matches) {
        const extra = 0.011 * (1 - z)
        f.left -= (w / 2 + dx * 300) * extra
        f.top -= (h / 2 - dy * 190) * extra
        f.scale *= 1 + extra
      }
      el.style.transform =
        'translate(' + f.left + 'px,' + f.top + 'px) scale(' + f.scale + ')'
      if (webgl) {
        webgl.draw(f, w, h, dx, dy, z, lamp, lights, now / 1000)
        surface.classList.add('ready')
      }
    }
    tick(performance.now())
    return () => {
      stopped = true
      cancelAnimationFrame(raf)
      surface.removeEventListener('webglcontextlost', lost)
      window.removeEventListener('click', guard, true)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', up)
      window.removeEventListener('resize', invalidate)
      webgl?.dispose()
    }
  }, [])
  return { stage, canvas }
}

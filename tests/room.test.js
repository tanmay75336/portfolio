import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { frame, room, glass, targets } from '../src/scene/geometry.js'
import { work } from '../src/data.js'

for (const [w, h] of [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1920, 1080],
  [2560, 1080],
]) {
  test('Monitor frame at ' + w + ' × ' + h, () => {
    for (const pan of [-4000, 0, 4000]) {
      const initial = frame(w, h, 0, pan)
      assert.ok(initial.left <= 0.001 && initial.top <= 0.001)
      assert.ok(initial.left + room.w * initial.scale >= w - 0.001)
      assert.ok(initial.top + room.h * initial.scale >= h - 0.001)
      const end = frame(w, h, 1, pan)
      assert.ok(Math.abs(end.left + glass.x * end.scale - w / 2) < 0.001)
      assert.ok(Math.abs(end.top + glass.y * end.scale - h / 2) < 0.001)
      assert.ok(end.scale * glass.w <= w && end.scale * glass.h <= h)
    }
  })
}
test('Room hotspots fit inside the original scene', () => {
  assert.equal(new Set(targets.map(([id]) => id)).size, targets.length)
  targets.forEach(([, , x, y, w, h]) =>
    assert.ok(x >= 0 && y >= 0 && x + w <= room.w && y + h <= room.h),
  )
})
test('Project destinations and essential files', () => {
  assert.equal(work.length, 6)
  work.forEach((p) => assert.equal(new URL(p[5]).protocol, 'https:'))
  for (const path of [
    'room/study.webp',
    'room/hills.webp',
    'documents/Tanmay-Vishe-Resume.pdf',
    'fonts/caveat.woff',
  ])
    assert.ok(existsSync('public/' + path))
})

import { expect, test } from 'bun:test'
import distance from '../ui/Text3d/js/distance.js'
import han from '../ui/Text3d/js/han.js'
import write from '../ui/Text3d/js/write.js'
import pen, { writingSpan } from '../ui/wgpu/geo/pen.js'

test('distance keeps the original coverage, interior, counter and row padding separate', () => {
  const width = 9,
    data = new Uint8ClampedArray(width * width * 4)
  for (let y = 1; y <= 7; ++y)
    for (let x = 1; x <= 7; ++x)
      if (x !== 4 || y !== 4) data[4 * (width * y + x) + 3] = 255
  const alpha = () => data.filter((_, i) => i % 4 === 3),
    original = alpha()
  distance(data, width, width)
  expect(alpha()).toEqual(original)
  const at = (x, y) => data[4 * (y * width + x)]
  expect(at(4, 4)).toBeLessThan(128)
  expect(at(2, 2)).toBeGreaterThan(at(1, 1))
  expect(at(1, 1)).toBeGreaterThan(128)
  expect(at(0, 0)).toBe(at(8, 8))
})

test('the two slogans have finite stroke guides and the horizontal stroke goes left to right', () => {
  for (const char of '万物本于一，行于一，归于一为人工智能而生的开发新范式') {
    const guide = han[char]
    expect(guide).toMatch(/^(?:[0-9a-f]{2}){2,}(?: (?:[0-9a-f]{2}){2,})*$/)
    const t = pen(guide)(0.5, 0.5)
    expect(t).toBeGreaterThanOrEqual(0)
    expect(t).toBeLessThanOrEqual(1)
  }
  const one = pen(han.一)
  expect(one(0.1, 0.5)).toBeLessThan(one(0.9, 0.5))
})

test('a right-to-left caption writes the first logical grapheme first across wrapped lines', () => {
  const data = new Uint8ClampedArray(8 * 4 * 4).fill(255)
  write(
    data,
    8,
    4,
    [
      ['ب', 0, 4, 8],
      ['ا', 0, 0, 4],
      ['ت', 1, 4, 8]
    ],
    2,
    2,
    1,
    true
  )
  const at = (x, y) => data[(x + y * 8) * 4 + 1]
  expect(at(6, 0)).toBeLessThan(at(2, 0))
  expect(at(2, 0)).toBeLessThan(at(6, 2))
  expect(at(6, 2)).toBeLessThan(250)
})

test('writing spans hand off cleanly with minimal overlap between adjacent characters', () => {
  const [a_start, a_dur] = writingSpan(0, 0.2),
    [b_start, b_dur] = writingSpan(0.2, 0.4)
  expect(a_start).toBe(0)
  expect(b_start).toBeGreaterThan(a_start + a_dur * 0.85)
  expect(b_start + b_dur).toBeLessThan(0.45)
})

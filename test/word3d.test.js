import { expect, test } from 'bun:test'
import read from '@1-/read'
import { DRAFT, END, FLIGHT_END, IMPACT } from '../ui/Logo3d/js/timing.js'
import motion from '../ui/Logo3d/js/motion.js'
import { poseMake, STRIKE } from '../ui/Logo3d/js/pose.js'
import track from '../ui/Logo3d/js/word.js'
import {
  FILL,
  HATCH,
  LAYER,
  SPACER,
  GAP,
  FRAME,
  DEPTH,
  DIRECTION,
  FORM,
  SWEEP,
  paramsMake
} from '../ui/wgpu/draft/letter.js'
import mesh, { UNIT } from '../ui/Word3d/js/mesh.js'
import outline from '../ui/Word3d/js/outline.js'

test('wordmark strips preserve counters and separate the pivots of adjacent letters', () => {
  const [vertices, indices] = mesh(
      'M0 0H8V10H0ZM2 2H6V8H2ZM10 0H20V10H10Z',
      [0, 0, 20, 10]
    ),
    pivots = new Set()
  let area = 0
  for (let i = 0; i < vertices.length; i += 4) pivots.add(vertices[i + 3])
  for (let i = 2; i < indices.length; ++i) {
    const k = indices[i]
    if (k !== indices[i - 1] && indices[i - 1] !== indices[i - 2]) {
      const i0 = indices[i - 2] * 4,
        i1 = indices[i - 1] * 4,
        i2 = k * 4,
        z0 = vertices[i0 + 2],
        z1 = vertices[i1 + 2],
        z2 = vertices[i2 + 2]
      if (!z0 && !z1 && !z2) {
        area +=
          Math.abs(
            (vertices[i1] - vertices[i0]) *
              (vertices[i2 + 1] - vertices[i0 + 1]) -
              (vertices[i2] - vertices[i0]) *
                (vertices[i1 + 1] - vertices[i0 + 1])
          ) / 2
      } else {
        expect(Math.sign(z0) * Math.sign(z1)).toBe(-1)
      }
    }
  }
  expect(area / (UNIT * UNIT)).toBeCloseTo((80 - 24 + 100) / 200, 6)
  expect([...pivots]).toEqual([0.2 * UNIT, 0.75 * UNIT])
  expect(indices.byteLength % 4).toBe(0)
  expect(indices.every((i) => i * 4 < vertices.length)).toBe(true)
})

test('real WebC wordmark SVG packs into a compact aligned mesh', async () => {
  const svg = await read(
      new URL('../ui/Logo3d/res/wordmark.svg', import.meta.url).pathname
    ),
    box = svg
      .match(/viewBox="([^"]+)"/)[1]
      .split(/\s+/)
      .map(Number),
    d = svg.match(/ d="([^"]+)"/)[1],
    [vertices, indices] = mesh(d, box)
  expect(vertices.length / 4).toBeLessThan(1600)
  expect(indices.byteLength % 4).toBe(0)
  expect(indices.every((i) => i * 4 < vertices.length)).toBe(true)
})

test('outline rejects empty SVG input', () => {
  expect(() => outline('')).toThrow('Missing wordmark SVG')
})

test('WebC and caption build in lockstep with the mark, then take the solid blade shockwave', () => {
  const pose = poseMake(),
    params = paramsMake(),
    [step, , replay] = motion(pose, END),
    update = (dt) => {
      step(dt, false)
      return track(params, pose)
    }
  params[DIRECTION] = -1

  // Act 1: WebC writes first and caption follows organically.
  expect(update(0.05)).toBe(0)
  expect(params[FORM]).toBe(0)
  expect(params[SWEEP]).toBe(0)
  const caption_mid = update(0.45)
  expect(params[FORM]).toBeGreaterThan(0)
  expect(params[FORM]).toBeLessThan(1)
  expect(caption_mid).toBeGreaterThan(0)
  expect(caption_mid).toBeLessThan(params[FORM])
  expect(params[HATCH]).toBe(0)
  expect(params[FRAME]).toBe(0)
  expect(params[FILL]).toBe(0)

  // Hatch overlaps the end of outline writing without stalling.
  update(0.3)
  expect(params[HATCH]).toBeGreaterThan(0)
  expect(params[HATCH]).toBeLessThan(1)
  expect(params[FORM]).toBeGreaterThan(0)
  expect(params[FORM]).toBeLessThan(1)

  // Act 2 -> Act 3: lifting transitions immediately into spacer injection (no dead pause).
  update(0.86)
  expect(params[HATCH]).toBe(1)
  expect(params[FRAME]).toBe(1)
  expect(params[GAP]).toBe(1)
  expect(params[SPACER]).toBeGreaterThan(0)
  expect(params[FILL]).toBe(0)

  // Act 3: spacer and crimson enamel pour together.
  update(0.64)
  expect(params[SPACER]).toBeGreaterThan(params[FILL])
  expect(params[FILL]).toBeGreaterThan(0)
  expect(params[FILL]).toBeLessThan(1)

  // Drafting and filling complete together right as the blade enters at DRAFT.
  expect(update(DRAFT - 2.3)).toBe(1)
  expect(params[FORM]).toBe(1)
  expect(params[HATCH]).toBe(1)
  expect(params[SPACER]).toBe(1)
  expect(params[FILL]).toBe(1)
  expect(params[LAYER]).toBe(0)
  expect(params[GAP]).toBe(0)

  // Act 4: blade strike hits already-solid enamel with depth bounce and glaze sweep.
  expect(update(IMPACT + 0.05)).toBe(1)
  expect(pose[STRIKE]).toBeGreaterThan(0)
  expect(params[FILL]).toBe(1)
  expect(params[LAYER]).toBe(0)
  expect(params[SWEEP]).toBeGreaterThan(0)
  expect(params[DEPTH]).toBeGreaterThan(0)

  // Both mark and typography settle cleanly at END.
  const settled = step(END - (DRAFT + IMPACT + 0.05) + 0.05, false)
  expect(settled).toBe(false)
  expect(track(params, pose)).toBe(1)
  expect(params[FILL]).toBe(1)
  expect(params[LAYER]).toBe(0)
  expect(params[GAP]).toBe(0)
  expect(params[FORM]).toBe(1)
  expect(params[SWEEP]).toBe(1)
  expect(Math.abs(params[DEPTH])).toBeLessThan(0.001)
  expect(params[DIRECTION]).toBe(-1)

  // Post-settle replay keeps typography solid while re-running the blade shockwave.
  expect(replay()).toBe(true)
  expect(update(0.75)).toBe(1)
  expect(params[FORM]).toBe(1)
  expect(params[FILL]).toBe(1)
  expect(params[LAYER]).toBe(0)
  expect(params[DEPTH]).toBeGreaterThan(0)
  expect(params[SWEEP]).toBeGreaterThan(0)
  expect(step(FLIGHT_END, false)).toBe(false)
  expect(track(params, pose)).toBe(1)
  expect(params[FILL]).toBe(1)
  expect(Math.abs(params[DEPTH])).toBeLessThan(0.001)
})

test('a replay during drafting restarts writing and reduced motion completes the pass', () => {
  const pose = poseMake(),
    params = paramsMake(),
    [step, , replay] = motion(pose, END)
  expect(step(0.5, false)).toBe(true)
  expect(track(params, pose)).toBeGreaterThan(0)
  expect(replay()).toBe(true)
  step(0, false)
  expect(track(params, pose)).toBe(0)
  expect(params[FORM]).toBe(0)
  expect(step(0, true)).toBe(false)
  expect(track(params, pose)).toBe(1)
  expect(params[FILL]).toBe(1)
})

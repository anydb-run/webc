import { DRAFT, END, FLIGHT_END, LAND } from '../ui/Logo3d/js/timing.js'
import { expect, test } from 'bun:test'
import mesh, { DENSITY, RADIUS, SCALE, SEGMENTS } from '../ui/Logo3d/js/mesh.js'
import motion from '../ui/Logo3d/js/motion.js'
import { flightPath, flightStep } from '../ui/Logo3d/js/flight.js'
import {
  poseMake,
  CUT,
  EXTRUDE,
  FILL,
  HATCH,
  IDLE,
  KICK,
  OUTLINE,
  PASS,
  REPLAY,
  SPACER_FLOW,
  SPACER_GAP,
  STRIKE,
  TAIL,
  TILT,
  TRAVEL,
  YAW,
  PITCH,
  ZOOM
} from '../ui/Logo3d/js/pose.js'

test('the disc drafts outline, hatch, extrusion and fill before the blade slices', () => {
  const pose = poseMake(),
    [step, , replay] = motion(pose)
  step(0, false)
  expect(pose[OUTLINE]).toBe(0)
  expect(pose[HATCH]).toBe(0)
  expect(pose[SPACER_GAP]).toBe(0)
  expect(pose[SPACER_FLOW]).toBe(0)
  expect(pose[EXTRUDE]).toBe(0)
  expect(pose[FILL]).toBe(0)
  expect(pose[TILT]).toBe(0)
  expect(pose[CUT]).toBe(0)
  expect(pose[STRIKE]).toBeLessThan(0)
  step(DRAFT * 0.25, false)
  expect(pose[OUTLINE]).toBeGreaterThan(0.5)
  expect(pose[FILL]).toBe(0)
  step(DRAFT * 0.16, false)
  expect(pose[HATCH]).toBe(1)
  expect(pose[SPACER_GAP]).toBeGreaterThan(0)
  expect(pose[SPACER_FLOW]).toBe(0)
  expect(pose[FILL]).toBe(0)
  step(DRAFT * 0.12, false)
  expect(pose[EXTRUDE]).toBe(1)
  expect(pose[SPACER_GAP]).toBe(1)
  expect(pose[SPACER_FLOW]).toBe(0)
  expect(pose[TILT]).toBeCloseTo(0.72)
  expect(pose[FILL]).toBe(0)
  step(DRAFT * 0.2, false)
  expect(pose[SPACER_FLOW]).toBeGreaterThan(0.5)
  expect(pose[FILL]).toBeGreaterThan(0)
  expect(pose[FILL]).toBeLessThan(pose[SPACER_FLOW])
  step(DRAFT * 0.27, false)
  expect(pose[OUTLINE]).toBe(1)
  expect(pose[HATCH]).toBe(1)
  expect(pose[EXTRUDE]).toBe(1)
  expect(pose[FILL]).toBe(1)
  expect(pose[SPACER_GAP]).toBe(0)
  expect(pose[SPACER_FLOW]).toBe(1)
  expect(pose[TILT]).toBeCloseTo(0.72)
  expect(pose[ZOOM]).toBeCloseTo(0.89)
  step(LAND, false)
  expect(pose[KICK]).toBeGreaterThan(0)
  expect(pose[ZOOM]).toBeGreaterThan(1)
  step(FLIGHT_END, false)
  expect(pose[CUT]).toBe(1)
  expect(pose[IDLE]).toBe(1)
  const rest = pose.slice()
  expect(replay()).toBe(true)
  step(0, false)
  for (const field of [CUT, KICK, TILT, ZOOM, IDLE, FILL])
    expect(pose[field]).toBeCloseTo(rest[field])
})

test('the disc opens on impact and starts a replay from its resting shape', () => {
  const pose = poseMake(),
    [step, , replay] = motion(pose)
  step(DRAFT, false)
  expect(pose[CUT]).toBe(0)
  expect(pose[TILT]).toBeCloseTo(0.72)
  expect(pose[ZOOM]).toBeCloseTo(0.89)
  expect(pose[IDLE]).toBe(0)
  step(LAND, false)
  expect(pose[KICK]).toBeGreaterThan(0)
  expect(pose[ZOOM]).toBeGreaterThan(1)
  step(FLIGHT_END, false)
  expect(pose[CUT]).toBe(1)
  expect(pose[IDLE]).toBe(1)
  const rest = pose.slice()
  replay()
  step(0, false)
  for (const field of [CUT, KICK, TILT, ZOOM, IDLE])
    expect(pose[field]).toBeCloseTo(rest[field])
})

test('home logo stays at rest across frames and pointer movement until replay', () => {
  const pose = poseMake(),
    [step, aim, replay] = motion(pose),
    settle = () => {
      for (let i = 0; i < 240; ++i) if (!step(1 / 60, false)) return
      throw new Error('Logo did not settle')
    }
  expect(step(0, false)).toBe(true)
  expect(pose[STRIKE]).toBeLessThan(0)
  for (let i = 0; i < 360; ++i) if (!step(1 / 60, false)) break
  const rest = pose.slice()
  expect(rest[STRIKE]).toBeGreaterThan(1)
  expect(step(60, false)).toBe(false)
  expect(pose).toEqual(rest)

  aim(0.13, -0.07)
  settle()
  expect(pose[YAW]).toBeCloseTo(0.13)
  expect(pose[PITCH]).toBeCloseTo(-0.07)
  expect(pose[STRIKE]).toBe(rest[STRIKE])
  aim(0, 0)
  settle()
  expect(pose).toEqual(rest)

  expect(replay()).toBe(true)
  expect(step(0.2, false)).toBe(true)
  expect(pose[REPLAY]).toBe(1)
  expect(step(0.3, false)).toBe(true)
  expect(pose[STRIKE]).toBeLessThan(0)
  settle()
  expect(pose[REPLAY]).toBe(0)
  expect(pose[CUT]).toBe(1)
  expect(pose[IDLE]).toBe(1)
  expect(pose[FILL]).toBe(1)
  expect(pose[YAW]).toBe(0)
  expect(pose[PITCH]).toBe(0)
})

test('a tap carries the current approach through the logo without stopping', () => {
  const path = flightPath(331, 132, 56 / 64, 390, 844, true),
    [above, below, angle] = path,
    span = above + below
  for (const loop of [false, true]) {
    for (const tap of [0.2, 0.71, 0.85]) {
      const pose = poseMake(),
        [step, , replay] = motion(pose),
        sample = (dt) => {
          step(dt, false)
          expect(flightStep(pose, path)).toBeCloseTo(angle)
        }
      if (loop) {
        step(END, false)
        replay()
      } else {
        step(DRAFT, false)
      }
      sample(tap)
      const before = pose.slice()
      expect(replay()).toBe(true)
      expect(replay()).toBe(false)
      sample(0)
      expect(pose).toEqual(before)
      sample(LAND - tap - 0.001)
      const approach = pose[TRAVEL] % span
      sample(0.001)
      expect(pose[TAIL]).toBeGreaterThan(0)
      const distance = pose[TRAVEL] % span
      expect(distance).toBeGreaterThan(approach)
      expect(distance).toBeLessThan(below)
      sample(0.001)
      expect((pose[TRAVEL] % span) - distance).toBeCloseTo(
        distance - approach,
        1
      )
      step(0.3, false)
      expect(pose[REPLAY]).toBe(1)
      expect(pose[PASS]).toBe(0)
      expect(step(2, false)).toBe(false)
      expect(pose[REPLAY]).toBe(0)
    }
  }
})

test('a tap during the landing turn keeps the current angle', () => {
  const pose = poseMake(),
    [step, , replay] = motion(pose),
    path = flightPath(331, 132, 56 / 64, 390, 844, true)
  step(END, false)
  const angle = flightStep(pose, path)
  expect(replay()).toBe(true)
  step(0, false)
  expect(flightStep(pose, path)).toBeCloseTo(angle)
  expect(pose[TRAVEL]).toBe(0)
})

test('one straight pass clears the bottom and returns through the top', () => {
  for (const [vw, vh, left, top, width] of [
    [1280, 800, 828, 151, 207],
    [701, 800, 445, 151, 207],
    [390, 844, 303, 104, 56],
    [390, 844, 31, 104, 56]
  ]) {
    const pose = poseMake(),
      [step, , replay] = motion(pose),
      x = left + width / 2,
      y = top + width / 2,
      unit = width / 64,
      path = flightPath(x, y, unit, vw, vh, true),
      [above, below, angle] = path
    expect(x + y * Math.tan(angle)).toBeLessThan(vw)
    expect(x - (vh - y) * Math.tan(angle)).toBeGreaterThan(0)
    expect((below - 46) * unit * Math.cos(angle)).toBeGreaterThan(vh - y)
    expect((above - 46) * unit * Math.cos(angle)).toBeGreaterThan(y)
    if (vw === 1280) expect(angle).toBeCloseTo(Math.PI / 4)

    step(END, false)
    expect(replay()).toBe(true)
    let previous = 0
    for (let i = 0; i < 120; ++i) {
      step(1 / 100, false)
      const rotation = flightStep(pose, path)
      expect(pose[TRAVEL]).toBeGreaterThanOrEqual(previous)
      if (pose[TAIL] > 0.001) expect(rotation).toBeCloseTo(angle)
      previous = pose[TRAVEL]
    }
    expect(previous).toBeCloseTo(above + below)
    expect(pose[TAIL]).toBe(0)
    expect(step(1, false)).toBe(false)
    expect(pose[REPLAY]).toBe(0)
  }
})

test('entry uses only the upper leg and the trail peaks at maximum speed', () => {
  const pose = poseMake(),
    [step] = motion(pose),
    path = flightPath(331, 132, 56 / 64, 390, 844, false),
    [above, below, angle] = path,
    sample = (dt) => {
      step(dt, false)
      return flightStep(pose, path)
    }
  expect(below).toBeLessThan(above)
  sample(DRAFT)
  expect(pose[TRAVEL]).toBeCloseTo(-above)
  expect(pose[TAIL]).toBe(0)
  expect(sample(0.5)).toBeCloseTo(angle)
  expect(pose[TRAVEL]).toBeCloseTo(-above / 2)
  expect(pose[TAIL]).toBeGreaterThan(0)
  expect(sample(0.7)).toBeCloseTo(Math.PI / 4)
  expect(pose[TRAVEL]).toBe(0)
  expect(pose[TAIL]).toBe(0)
})

test('reduced motion settles immediately and disabling it does not replay', () => {
  const pose = poseMake(),
    [step, aim, replay] = motion(pose)
  aim(0.2, 0.1)
  step(0.05, false)
  expect(step(0, true)).toBe(false)
  expect(pose[YAW]).toBe(0)
  expect(pose[PITCH]).toBe(0)
  expect(pose[STRIKE]).toBeGreaterThan(1)
  expect(step(0.05, false)).toBe(false)
  expect(replay()).toBe(true)
  step(0.4, false)
  expect(pose[REPLAY]).toBe(1)
  expect(replay()).toBe(true)
  step(0.3, false)
  expect(pose[PASS]).toBeGreaterThan(0)
  expect(step(0, true)).toBe(false)
  expect(pose[PASS]).toBe(0)
  expect(pose[REPLAY]).toBe(0)
})

test('logo strips close the bevels and isolate the front used for trails', () => {
  const [vertex, index, split, front] = mesh(),
    used = new Set(index),
    strips = (start, end, part) => {
      let triangles = 0
      for (let i = start; i < end; ++i) {
        const j = index[i]
        expect(vertex[j * 4 + 3]).toBe(part)
        if (
          i >= start + 2 &&
          j !== index[i - 2] &&
          j !== index[i - 1] &&
          index[i - 1] !== index[i - 2]
        )
          ++triangles
      }
      return triangles
    }
  expect(used.size).toBe(vertex.length / 4)
  expect(index.byteLength % 4).toBe(0)
  expect(index[front]).toBe(index[front - 1])
  expect(split % 2).toBe(0)
  expect(strips(0, front, 0)).toBe(2)
  expect(strips(0, split, 0)).toBe(2 + 4 * 4 * 2)
  expect(strips(split, index.length, 1)).toBe(SEGMENTS + 5 * (SEGMENTS + 2) * 2)
})

test('packed bevels preserve the SVG and offset both edges equally', () => {
  const [vertex] = mesh(),
    point = (i) => [vertex[i * 4] / SCALE, vertex[i * 4 + 1] / SCALE],
    [x, y] = point(1),
    outer = (64 * (x + 32) - 43 * (y + 32)) / Math.hypot(64, 43),
    inner = (16 * (11 - x) + 5 * (32 - y)) / Math.hypot(16, 5)
  expect(outer).toBeGreaterThan(0)
  expect(Math.abs(outer - inner)).toBeLessThan(2 / SCALE)
  expect([8, 9, 10, 11].map(point)).toEqual([
    [-32, -32],
    [11, 32],
    [16, 16],
    [32, 11]
  ])
})

test('logo arc stays within one eighth of a pixel and reaches both chord ends', () => {
  const [vertex] = mesh(),
    rim = [],
    error = RADIUS * DENSITY * (1 - Math.cos(Math.PI / (2 * SEGMENTS)))
  for (let i = 0; i < vertex.length; i += 4) {
    if (vertex[i + 3] === 1 && !vertex[i + 1]) rim.push(vertex[i] / SCALE)
  }
  expect(rim).toContain(-1)
  expect(rim).toContain(1)
  expect(error).toBeLessThanOrEqual(1 / 8)
})

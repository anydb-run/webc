import { expect, test } from 'bun:test'
import { follow, mix, press, progress, ramp, settle } from '../ui/ease/_.js'

test('motion clamps both directions and follows elapsed time across frames', () => {
  expect(progress(0, 1, 1)).toBe(0)
  expect(ramp(1, 1, 1)).toBe(1)
  expect(progress(0, 1, 2)).toBe(0)
  expect(progress(0, 2, 1)).toBe(1)
  expect(mix(10, 20, ramp(3, 4, 2))).toBe(15)
  expect(follow(follow(3, 8, 12, 0.01), 8, 12, 0.03)).toBeCloseTo(
    follow(3, 8, 12, 0.04),
    10
  )
})

test('follow returns exact target when equal or within eps', () => {
  expect(follow(1, 1, 9, 0.016)).toBe(1)
  const mid = follow(0, 1, 8, 0.05)
  expect(mid).toBeGreaterThan(0.3)
  expect(mid).toBeLessThan(0.4)
  expect(follow(0.9995, 1, 8, 0.05, 0.001)).toBe(1)
  expect(follow(0, 1, 8, 0.05, 0.001)).toBe(mid)
})

test('press accelerates closure and settle rings only after contact', () => {
  expect(press(-1, 0, 1)).toBe(0)
  expect(press(2, 0, 1)).toBe(1)
  expect(press(0.5, 1, 0)).toBeCloseTo(0.5 ** 2.2, 10)
  // Closure finishes faster near the end than smoothstep.
  expect(press(0.95, 0, 1) - press(0.85, 0, 1)).toBeGreaterThan(
    ramp(0.95, 0, 1) - ramp(0.85, 0, 1)
  )
  expect(settle(-0.2)).toBe(0)
  expect(settle(0)).toBe(0)
  const peak = settle(0.04),
    rebound = settle(0.13)
  expect(peak).toBeGreaterThan(0)
  expect(rebound).toBeLessThan(0)
  expect(Math.abs(settle(0.6))).toBeLessThan(0.001)
})

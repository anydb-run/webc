import {
  COUNT,
  LANE_LI,
  LOW_Y,
  LOW_DY,
  HIGH_Y,
  HIGH_DY,
  LOCK_STEP,
  LOCK_WAIT,
  WING_DELAY,
  MOVE_MIN,
  MOVE_RANGE,
  CRUISE_MIN,
  CRUISE_RANGE,
  GOAL_RANGE
} from './rule.js'

// SplitMix64, identical to std:rand/rng_i32. Only advance at state transitions.
export const random = (seed, stream) => {
  let state = seed ^ BigInt(stream)
  const next = () => {
    state = BigInt.asUintN(64, state + 0x9e3779b97f4a7c15n)
    let z = state
    z = BigInt.asUintN(64, (z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n)
    z = BigInt.asUintN(64, (z ^ (z >> 27n)) * 0x94d049bb133111ebn)
    return Number((z ^ (z >> 31n)) >> 32n)
  }
  // Match Rng.range including rejected draws. These small bounds keep products exact.
  return (bound) => {
    let product = next() * bound
    while (product >>> 0 < 0x100000000 % bound) product = next() * bound
    return Math.floor(product / 0x100000000)
  }
}

// Q6 quintic smoothstep interpolation matching captcha/src/formation.i.
const mix = (from, to, age, d) => {
  if (age <= 0) return from
  if (age >= d) return to
  const u = Math.round(
    (64 * age ** 3 * (10 * d * d - 15 * age * d + 6 * age * age)) / d ** 5
  )
  return (from * (64 - u) + to * u + 32) >> 6
}

// Arithmetic shift rounds signed lane displacements identically to Wasm.
export const place = (fleet, a, b) => {
  for (let i = 0; i < COUNT; ++i) {
    const p = i < COUNT / 2 ? a : b
    fleet[i].x = LANE_LI[2 * i] + ((LANE_LI[2 * i + 1] * p + 32) >> 6)
    fleet[i].y =
      i & 1
        ? HIGH_Y + ((HIGH_DY * p + 32) >> 6)
        : LOW_Y + ((LOW_DY * p + 32) >> 6)
  }
}

const goal = (at, offset) => (at < 32 ? 64 - offset : offset)

export default (seed, slots) => {
  const initial = random(seed, 0),
    cruise = random(seed, 1)
  let a = initial(65),
    b = initial(65),
    left,
    right,
    from_l,
    from_r,
    start = 0,
    duration = 0,
    next = LOCK_STEP - 1,
    delay_l = 0,
    delay_r = 0,
    focus,
    held = 0
  place(slots, a, b)
  const move = (tick) => {
      const age = tick - start
      if (!duration || age > duration + WING_DELAY) return
      const x = mix(from_l, left, age - delay_l, duration),
        y = mix(from_r, right, age - delay_r, duration)
      if (a === x && b === y) return
      a = x
      b = y
      place(slots, a, b)
    },
    lock = (tick, hit) => {
      held = hit && hit === focus ? held + 1 : 1
      focus = hit
      if (tick < next || (tick < next + LOCK_WAIT && held < LOCK_STEP)) return
      const lane = hit?.lane,
        first = lane === undefined ? cruise(2) === 0 : lane < COUNT / 2,
        delay = cruise(WING_DELAY + 1)
      start = tick
      from_l = a
      from_r = b
      duration = MOVE_MIN + cruise(MOVE_RANGE)
      next = tick + CRUISE_MIN + cruise(CRUISE_RANGE)
      delay_l = first ? 0 : delay
      delay_r = first ? delay : 0
      left = goal(a, cruise(GOAL_RANGE))
      right = goal(b, cruise(GOAL_RANGE))
    }
  return { move, lock }
}

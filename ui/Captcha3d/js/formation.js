// SplitMix64, identical to std:rand/rng_i32. Only advance at state transitions.
export const random = (seed, stream) => {
  let state = BigInt(seed) ^ BigInt(stream)
  const next = () => {
    state = BigInt.asUintN(64, state + 0x9e3779b97f4a7c15n)
    let z = state
    z = BigInt.asUintN(64, (z ^ (z >> 30n)) * 0xbf58476d1ce4e5b9n)
    z = BigInt.asUintN(64, (z ^ (z >> 27n)) * 0x94d049bb133111ebn)
    return Number((z ^ (z >> 31n)) >> 32n)
  }
  // Match Rng.range including rejected draws. All formation bounds fit in 7 bits.
  return (bound) => {
    let product = next() * bound
    while (product >>> 0 < 0x100000000 % bound) product = next() * bound
    return Math.floor(product / 0x100000000)
  }
}

// Q6 interpolation. Even the longest quintic fits in a signed 32-bit integer.
const mix = (from, to, age, d, impact) => {
  if (age <= 0) return from
  if (age >= d) return to
  const t = age,
    u = impact
      ? 64 - Math.round((64 * (d - t) ** 2) / (d * d))
      : Math.round(
          (64 * t ** 3 * (10 * d * d - 15 * t * d + 6 * t * t)) / d ** 5
        )
  return (from * (64 - u) + to * u + 32) >> 6
}

export const place = (fleet, left, right) => {
  const a = left / 64,
    b = right / 64,
    gap = (1 - a) * (1 - b)
  fleet[0].x = Math.round(116 + 40 * a ** 4)
  fleet[0].y = Math.round(465 + 170 * a)
  fleet[1].x = Math.round(390 - 66 * a)
  fleet[1].y = Math.round(635 - 170 * a)
  fleet[2].x = Math.round(415 - 6 * a - 12 * b + 47 * gap)
  fleet[2].y = Math.round(227 + 20 * (2 - a - b) + 106 * gap)
  fleet[3].x = Math.round(641 + 55 * (1 - b) ** 3)
  fleet[3].y = Math.round(635 - 170 * b)
  fleet[4].x = Math.round(882 - 28 * b ** 4)
  fleet[4].y = Math.round(465 + 170 * b)
}

// Choose an opposite band. A hit can reverse an unfinished move.
const goal = (at, prev, offset, impact) => {
  const up = impact && at >= 16 && at <= 48 ? prev < 32 : at < 32
  return up ? 64 - offset : offset
}

export default (seed, slots) => {
  const initial = random(seed, 0),
    cruise = random(seed, 1),
    dodge = random(seed, 2)
  let a = initial(65),
    b = initial(65),
    left = a,
    right = b,
    fromL = a,
    fromR = b,
    impact = false,
    start = 0,
    duration = 0,
    next = 2,
    delayL = 0,
    delayR = 0,
    focus,
    held = 0
  const move = (tick) => {
      const age = tick - start
      if (age > duration + 5) return
      a = mix(fromL, left, age - delayL, duration, impact)
      b = mix(fromR, right, age - delayR, duration, impact)
      place(slots, a, b)
    },
    pause = (until) => {
      left = fromL = a
      right = fromR = b
      duration = 0
      next = until
      held = 0
    },
    lock = (tick, hit, damaged) => {
      held = hit && hit === focus ? held + 1 : 1
      focus = hit
      if (!damaged && (tick < next || (tick < next + 6 && held < 3))) return
      const draw = damaged ? dodge : cruise,
        lane = hit?.lane ?? 2,
        first = lane === 2 ? draw(2) === 0 : lane < 2,
        delay = damaged && lane === 2 ? 0 : draw(6)
      start = tick
      fromL = a
      fromR = b
      impact = damaged
      duration = damaged ? 20 : 16 + draw(11)
      next = tick + 30 + draw(15)
      delayL = first ? 0 : delay
      delayR = first ? delay : 0
      if (damaged && lane === 2) {
        const down = hit.y < 300
        left = down ? draw(9) : 64 - draw(9)
        right = down ? draw(9) : 64 - draw(9)
      } else {
        left = goal(a, left, draw(impact ? 10 : 20), impact)
        right = goal(b, right, draw(impact ? 10 : 20), impact)
      }
      if (damaged && hit.hp === 1) {
        left = (a + left + 1) >> 1
        right = (b + right + 1) >> 1
      }
    }
  return { move, lock, pause }
}

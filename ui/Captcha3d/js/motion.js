import { aimAt, ray_li } from './aim.js'
import formation, { random } from './formation.js'
import {
  AIM_CENTER,
  AIM_MASK,
  COUNT,
  HP,
  ROUND_COUNT,
  ROUND_GAP,
  SHOT_GAP,
  TICK_COUNT,
  TRIGGER
} from './rule.js'

// Replace the board halfway through the transition, while it is invisible.
export const CHANGE = ROUND_GAP >> 1
const rate = (spin) => (1.14 + spin(541) / 1000) * (spin(2) ? 1 : -1)

export default (seed) => {
  const fleet = Array.from({ length: COUNT }, (_, lane) => ({ lane })),
    commands = new Uint8Array(TICK_COUNT),
    projectile = { tick: -Infinity, ray: null, hit: undefined, reach: 0 },
    board = (round) => {
      const route = seed ^ (BigInt(round) << 32n),
        spin = random(route, 2)
      for (const ship of fleet) {
        ship.yaw_rate = rate(spin)
        ship.pitch_rate = rate(spin)
        ship.hits = 0
        ship.struck = -Infinity
      }
      return formation(route, fleet)
    }
  let pattern = board(0)
  const game = {
    light_seed: Number(seed & 65535n) / 256,
    fleet,
    commands,
    projectile,
    tick: 0,
    round: 0,
    born: 0,
    ready: 0,
    contact: undefined,
    reach: 0,
    step(input, pressed_at = game.tick) {
      const t = game.tick++,
        age = t - game.ready,
        aim = input & AIM_MASK,
        ray = ray_li[aim],
        fire = input >= TRIGGER && t - projectile.tick >= SHOT_GAP,
        // Do not score a transition tap sampled by a late animation frame.
        late = fire && age >= 0 && pressed_at < game.ready
      commands[t] =
        late || (!fire && t && commands[t - 1] < TRIGGER) ? aim : input
      if (age < 0) {
        if (age === CHANGE - ROUND_GAP) {
          pattern = board(++game.round)
          game.born = t
        }
        game.contact = undefined
        game.reach = ray.sky
      } else {
        pattern.move(age)
        game.contact = aimAt(fleet, ray, game)
      }
      if (fire) {
        const hit = late ? undefined : game.contact
        projectile.tick = t
        projectile.ray = ray
        projectile.hit = hit
        projectile.reach = late ? ray.sky : game.reach
        if (hit) {
          hit.struck = t
          if (++hit.hits === HP) {
            game.ready = t + ROUND_GAP
            return game.round + 1 === ROUND_COUNT
          }
        }
      }
      if (age >= 0) pattern.lock(age, game.contact)
      return false
    }
  }
  game.step(AIM_CENTER)
  return game
}

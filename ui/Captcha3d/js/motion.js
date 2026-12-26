import { rotate, WARP } from './orbit.js'
import formation, { random } from './formation.js'

// Same 50 ms simulation as captcha/src/motion.i. No target identity on the client.
export const COUNT = 5,
  TICK_MS = 50,
  TICKS = 45000 / TICK_MS,
  HP = 4,
  WIDTH = 1000,
  HEIGHT = 1200,
  TRAVEL = 470,
  TRIGGER = 128,
  rays = Array.from({ length: 128 }, (_, a) => {
    const x = 390 + Math.floor((a * 37) / 10),
      y = 957 + Math.floor((a - 64) ** 2 / 80),
      dx = 82 + Math.floor((843 * a) / 127) - x,
      dy = y - 542
    return { x, y, dx, dy, angle: Math.atan(dx / dy) }
  })

const HOLD = 300 / TICK_MS

// Ray parameter at first contact with the glass surface.
const entry = (x, y, dx, dy, r) => {
  const cross = x * dy - y * dx,
    norm = dx * dx + dy * dy,
    det = r * r * norm - cross * cross
  return det < 0 ? Infinity : (x * dx + y * dy - Math.sqrt(det)) / norm
}

export const aimAt = (fleet, ray, sight) => {
  const { x: gx, y: gy, dx, dy } = ray
  let nearest = Infinity,
    hit
  for (const ship of fleet) {
    const x = ship.x - gx,
      y = gy - ship.y,
      edge = entry(x, y, dx, dy, 95)
    if (edge < nearest) {
      nearest = edge
      hit = ship
    }
  }
  sight.reach = hit ? nearest * dy : gy - 100
  return hit
}

// Ships own their glyph and health. Slots own their aim geometry.
const RECOVER = WARP + 12

export default (seed) => {
  const fleet = Array.from({ length: COUNT }, (_, lane) => ({
      lane,
      x: 0,
      y: 0,
      hp: HP,
      flash: -100,
      arc: 0,
      tx: 0,
      ty: 0
    })),
    slots = fleet.slice(),
    { move, lock, pause } = formation(seed, slots),
    jump = random(seed, 3),
    commands = new Uint8Array(TICKS),
    sight = { reach: 0 }
  let tick = 0,
    beam,
    since = 0,
    warped = -RECOVER,
    from = -1,
    turn = 0,
    firing = false
  const step = (input) => {
    const age = tick - warped
    if (age < WARP) {
      // Rotation consumes real ticks, never extra input or damage.
      commands[tick++] = input
      return
    }
    move(tick)
    if (age === WARP) {
      for (const ship of fleet) {
        ship.x = ship.tx
        ship.y = ship.ty
      }
    }
    const hit = aimAt(slots, rays[input & 127], sight)
    // Holding fire must not immediately damage the ship arriving in the old slot.
    firing = input >= TRIGGER && (age >= RECOVER || hit?.lane !== from)
    const contact = firing ? hit : undefined
    if (beam !== contact) {
      beam = contact
      since = tick
    }
    const damaged = !!beam && tick - since === HOLD
    if (damaged) {
      since = tick
      hit.flash = tick + 1
      --hit.hp
    }
    if (damaged && hit.hp === HP / 2) {
      from = hit.lane
      const shift = 1 + jump(COUNT - 1)
      turn = shift <= 2 ? COUNT + shift : shift - 2 * COUNT
      rotate(slots, shift)
      warped = tick
      beam = undefined
      firing = false
      hit.flash = -100
      pause(tick + RECOVER)
    } else if (hit?.hp !== 0) lock(tick, hit, damaged)
    commands[tick++] = input
    return hit
  }
  return {
    fleet,
    commands,
    step,
    get turn() {
      return tick - warped <= WARP ? turn : 0
    },
    get phase() {
      return (tick - 1 - warped) / WARP
    },
    get beam() {
      return beam
    },
    get progress() {
      return beam ? (tick - 1 - since) / HOLD : 0
    },
    get firing() {
      return firing
    },
    get reach() {
      return sight.reach
    },
    get tick() {
      return tick
    }
  }
}

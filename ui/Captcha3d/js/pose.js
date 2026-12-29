import { clamp, smooth, TURN } from '../../ease/_.js'
import { ray_li, reachVisible } from './aim.js'
import { FLIGHT } from './effect.js'
import { CENTER_X, HALF } from './rail.js'
import { tongueLength } from './tongue.js'
import { CHANGE } from './motion.js'
import { MAGNIFY } from './cloud.js'
import {
  COUNT,
  AIM_MASK,
  HP,
  SHOT_GAP as PULSE,
  TICK_COUNT,
  TICK_MS,
  ROUND_GAP
} from './rule.js'

const SKY = [
  [0.46, 0.13, 0.92],
  [0.02, 0.89, 0.67],
  [1, 0.34, 0.1],
  [0.19, 0.34, 1],
  [1, 0.13, 0.56],
  [0.87, 0.56, 0.1]
]

// Closed-form response to an impulse, sampled at render time. The first
// displacement peaks early, then the rebound settles before the next possible tap.
const IMPACT = PULSE * FLIGHT,
  SLOSH = 500 / TICK_MS,
  AIM_GAP = 7,
  SHIP_FLOATS = 12,
  shipOffset = (i) => 12 + i * SHIP_FLOATS,
  recoil = (age) => {
    if (age < 0 || age >= PULSE) return 0
    const u = age / PULSE
    return 2.1 * Math.exp(-3.6 * u) * Math.sin(TURN * u)
  },
  // Reserve five degrees for the baked-in tilt. Push toward center, picking
  // the direction at contact so it cannot flip during the rebound.
  PITCH = Math.PI / 18,
  pitchAt = (ship, t, age) => {
    const base = PITCH * Math.sin(t * ship.pitch_rate),
      kick = recoil(age)
    if (!kick) return base
    const angle = (t - (age * TICK_MS) / 1000) * ship.pitch_rate,
      tilt = base + (Math.sin(angle) > 0 ? -0.08 : 0.08) * kick
    return Math.max(-PITCH, Math.min(PITCH, tilt))
  },
  transition = (left) => {
    if (left <= 0) return 0
    const entrance = ROUND_GAP - CHANGE
    // The sign distinguishes the departing reel from the incoming one.
    return left <= entrance
      ? smooth(left / entrance)
      : -smooth(clamp((ROUND_GAP - left - IMPACT) / (CHANGE - IMPACT)))
  },
  fleetWrite = (state, game, frame, visibility, dt) => {
    const { uniform: pose, fluid } = state,
      t = ((frame - game.born) * TICK_MS) / 1000
    let lead = 0
    for (let i = 0; i < COUNT; ++i) {
      const ship = game.fleet[i],
        since = frame - ship.struck - IMPACT,
        k = shipOffset(i),
        aimed = ship === game.contact,
        yaw = t * ship.yaw_rate,
        pitch = pitchAt(ship, t, since),
        hp = HP - ship.hits + Number(since < 0),
        focus =
          dt < 0 || t === 0 ? 0 : clamp(pose[k + 7] + dt * (aimed ? 6 : -9))
      lead = Math.max(lead, HP - hp)
      pose[k] = ship.x
      pose[k + 1] = ship.y
      pose[k + 2] = 0
      pose[k + 3] = hp ? visibility * (1 + MAGNIFY * smooth(focus)) : 0
      pose[k + 4] = hp ? 0 : clamp(since / (CHANGE - IMPACT))
      pose[k + 6] = hp
      pose[k + 7] = focus
      pose[k + 8] = Math.cos(yaw)
      pose[k + 9] = Math.sin(yaw)
      pose[k + 10] = Math.cos(pitch)
      pose[k + 11] = Math.sin(pitch)
    }
    // Advance the leading ball's damage into the rail over one shot interval.
    // A refresh or a seek starts at the corresponding absolute level.
    const level = game.round + lead / HP
    fluid[3] =
      dt <= 0
        ? level
        : Math.min(level, fluid[3] + dt * (1000 / (HP * PULSE * TICK_MS)))
  },
  // Reconstruct half a second of damped slosh from the existing input history.
  // Reversals cancel tilt but still agitate the surface. No per-frame state.
  fluidWrite = (out, game, fraction, age) => {
    const { commands, tick } = game
    let slope = 0,
      motion = 0
    for (let i = 0; i < SLOSH && i + 1 < tick; ++i) {
      const k = tick - 1 - i,
        dx = (commands[k] & AIM_MASK) - (commands[k - 1] & AIM_MASK)
      if (!dx) continue
      const u = (i + fraction) / SLOSH,
        impulse = dx * (1 - u) ** 2
      slope += impulse * Math.sin(TURN * u)
      motion += Math.abs(impulse)
    }
    const cooling = Math.max(0, (age - PULSE) / 5)
    out[0] = Math.tanh(slope / 11)
    out[1] = Math.min(1, motion / 20)
    out[2] = Math.max(0, 1 - cooling) ** 2
  },
  turretWrite = (state, game, current, age, fraction, elevation) => {
    const { uniform: pose, joint } = state,
      { tick, commands } = game,
      { mount_x: x, mount_y: y, cos, sin } = current,
      pan = (x - CENTER_X) / HALF,
      kick = recoil(age),
      // Use a short history of the same aim commands, independent of frame rate.
      travel = x - ray_li[commands[Math.max(0, tick - 3)] & AIM_MASK].mount_x,
      speed = Math.tanh(travel / 58),
      pitch = Math.min(
        0.8,
        Math.max(
          0.22,
          0.32 +
            0.31 * Math.abs(pan) +
            0.1 * Math.abs(speed) +
            elevation +
            0.18 * kick
        )
      )
    fluidWrite(state.fluid, game, fraction, age)
    joint[0] = cos
    joint[1] = sin
    joint[2] = pitch
    joint[3] = Math.sqrt(1 - pitch * pitch)
    pose[3] = pan
    pose[4] = x
    pose[5] = y
    pose[6] = speed
    pose[7] = 13 * kick
  }

export const poseMake = () => {
    // Scene: three vec4 headers, three per ship, six controls.
    const controls = shipOffset(COUNT),
      uniform = new Float32Array(controls + 24),
      vec = (i) => uniform.subarray(controls + 4 * i, controls + 4 * i + 4)
    return {
      uniform,
      fluid: vec(0),
      effects: vec(1),
      joint: vec(2),
      shot: vec(3),
      timer: vec(4),
      sky: vec(5),
      time: -1,
      vertices: null
    }
  },
  poseWrite = (state, game, fraction = 0, elevation = 0) => {
    const { uniform: pose, timer, effects, shot, sky } = state,
      { tick, commands, projectile, light_seed: seed } = game,
      frame = tick - 1 + fraction,
      t = (frame * TICK_MS) / 1000,
      dt = state.time < 0 ? 0 : t - state.time,
      remaining = Math.max(0, TICK_COUNT - frame),
      angle = t * 0.59 + seed,
      current = ray_li[commands[tick - 1] & AIM_MASK],
      age = frame - projectile.tick,
      flying = age < PULSE,
      target = flying ? projectile.hit : game.contact,
      ray = flying ? projectile.ray : current,
      phase = transition(game.ready - frame),
      power = Math.abs(phase),
      tint = SKY[game.round % SKY.length]
    for (let i = 0; i < 3; ++i) sky[i] = tint[i] + (1 - tint[i]) * power
    sky[3] = phase
    state.time = t
    timer[2] = (remaining * TICK_MS) / 1000
    timer[3] = remaining / TICK_COUNT
    pose[0] = flying ? 1 - age / PULSE : 0
    pose[1] = seed
    pose[2] = t
    turretWrite(state, game, current, age, fraction, elevation)
    pose[8] = -190 + 240 * Math.sin(t * 0.54 + seed) + 135 * pose[3]
    pose[9] = -220 + 130 * Math.cos(t * 0.62)
    pose[10] = game.round
    effects[0] = Math.cos(angle)
    effects[1] = Math.sin(angle)
    effects[2] = tongueLength(game.reach + pose[7], flying, t)
    fleetWrite(state, game, frame, 1 - power, dt)
    let reach = flying ? projectile.reach : game.reach
    if (target) {
      const k = shipOffset(target.lane),
        scale = pose[k + 3]
      if (scale > 1) reach = reachVisible(ray, target, reach, scale)
      if (flying && age > IMPACT) {
        const u = (age - IMPACT) / (PULSE - IMPACT),
          push = 36 * u * (1 - u)
        pose[k + 2] = push / 10
        pose[k] += push * ray.sin
        pose[k + 1] -= push * ray.cos
        reach += push
      }
    }
    effects[3] = flying ? 0 : reach - (target ? AIM_GAP : 0)
    if (!flying) {
      pose[11] = 0
      return
    }
    pose[11] = target ? reach : -reach
    shot[0] = ray.tip_x
    shot[1] = ray.tip_y
    shot[2] = ray.cos
    shot[3] = ray.sin
  }

// Match Pose in shader.js up to UNIFORM_SIZE. Flight controls stay on the CPU.
export const YAW = 0,
  PITCH = 1,
  STRIKE = 2,
  HEIGHT = 3,
  ORIGIN = 4,
  TRAVEL = 5,
  TAIL = 6,
  CUT = 7,
  KICK = 8,
  TILT = 9,
  ZOOM = 10,
  IDLE = 11,
  UNIFORM_SIZE = IDLE + 1,
  REPLAY = UNIFORM_SIZE,
  PASS = REPLAY + 1,
  poseMake = () => new Float32Array(PASS + 1),
  LAND = 0.88,
  SPAN = 80

const { min, max } = Math,
  IMPACT = 0.68,
  ALIGN = 0.12,
  TURN = 0.26,
  END = 2.05,
  RUN = LAND - ALIGN,
  MARGIN = 52,
  clamp = (x) => max(0, min(1, x)),
  smooth = (x) => x * x * (3 - 2 * x),
  ramp = (value, start, end) => smooth(clamp((value - start) / (end - start))),
  // Scale the trail by the derivative of the flight curve.
  trail = (length, u) => min(85, length * 0.2) * 4 * u * (1 - u),
  mix = (a, b, u) => a + (b - a) * u,
  ease = (from, to, factor) =>
    Math.abs(to - from) < 0.0001 ? to : mix(from, to, factor),
  // All vertices share the same opening, spring response and perspective.
  strike = (pose, time) => {
    const t = time - IMPACT,
      blend = smooth(pose[PASS] / TURN),
      tilt_time = mix(t, ALIGN + TURN - IMPACT, blend),
      open = pose[REPLAY] * ramp(time, ALIGN + TURN, ALIGN),
      thrust = ramp(t, 0.04, 0.265) * (1 - blend),
      rebound = max(0, t - 0.25),
      kick = thrust * Math.exp(-5.6 * rebound) * Math.cos(12 * rebound)
    pose[STRIKE] = t
    pose[CUT] = thrust + open
    pose[KICK] = kick
    pose[TILT] = 0.72 * ramp(tilt_time, 0.1, -0.65) * (1 - open) - 0.14 * kick
    pose[ZOOM] =
      0.89 + 0.11 * max(ramp(tilt_time, -0.34, 0.2), open) + 0.018 * kick
    pose[IDLE] = ramp(t, 0.36, 1.15) + pose[REPLAY] * ramp(time, ALIGN, 0)
  }

// Keep the diagonal unless it would intersect a side edge.
export const REST = LAND + TURN - IMPACT,
  flightPath = (x, y, unit, vw, vh, replay) => {
    const inset = 16 * unit,
      slope = clamp(
        min((vw - x - inset) / max(1, y), (x - inset) / max(1, vh - y))
      ),
      scale = Math.hypot(1, slope) / unit
    return [
      MARGIN + max(0, y) * scale,
      replay ? MARGIN + max(0, vh - y) * scale : SPAN / 2,
      Math.atan(slope)
    ]
  },
  flightStep = (pose, [above, below, angle]) => {
    // Enter from the top on load. A replay adds the leg below the logo.
    const time = pose[STRIKE] + IMPACT,
      loop = pose[REPLAY],
      start = loop ? 0 : -above,
      span = above + below,
      length = loop ? span : above,
      u = clamp((time - ALIGN) / RUN),
      next = pose[PASS] / RUN,
      turn =
        (loop ? ramp(time, 0, ALIGN) : 1) *
        ramp(time - pose[PASS], LAND + TURN, LAND)
    // Overlap departure with braking so neither position nor velocity resets.
    pose[TRAVEL] = start + length * smooth(u) + span * smooth(next)
    pose[TAIL] = min(85, trail(length, u) + trail(span, next))
    return mix(Math.PI / 4, angle, turn)
  }

export default (pose) => {
  let time = 0,
    launch = 0,
    yaw = 0,
    pitch = 0
  const aim = (x, y) => {
      yaw = Math.fround(x)
      pitch = Math.fround(y)
    },
    replay = () => {
      if (launch) return false
      if (time < LAND) {
        launch = max(time, LAND - TURN)
      } else {
        // Reverse any unfinished turn from its current angle.
        time = ALIGN * clamp((LAND + TURN - time) / TURN)
        pose[REPLAY] = 1
      }
      return true
    },
    advance = (dt) => {
      time += dt
      if (launch && time >= launch + TURN) {
        time = ALIGN + time - launch
        pose[REPLAY] = 1
        launch = 0
      }
      time = min(END, time)
      pose[PASS] = launch ? max(0, time - launch) : 0
      if (time === END) pose[REPLAY] = 0
      strike(pose, time)
    },
    step = (dt, reduced) => {
      if (reduced) {
        launch = 0
        aim(0, 0)
      }
      if (time < END) advance(reduced ? END : dt)
      const factor = reduced ? 1 : 1 - Math.exp(-9 * dt)
      pose[YAW] = ease(pose[YAW], yaw, factor)
      pose[PITCH] = ease(pose[PITCH], pitch, factor)
      return time < END || pose[YAW] !== yaw || pose[PITCH] !== pitch
    }
  return [step, aim, replay]
}

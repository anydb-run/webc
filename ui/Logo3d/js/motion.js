import { ALIGN, DRAFT, END, FLIGHT_END, LAND, TURN } from './timing.js'
import { clamp, follow } from '../../ease/_.js'
import { AGE, PASS, PITCH, REPLAY, YAW } from './pose.js'
import { strike } from './flight.js'

const { min, max } = Math

// State machine advancing Logo3d drafting, flight, replay, and pointer tilt.
export default (pose, duration = END) => {
  let time = 0,
    flight = 0,
    in_flight = false,
    launch = 0,
    yaw = 0,
    pitch = 0
  const aim = (x, y) => {
      yaw = Math.fround(x)
      pitch = Math.fround(y)
    },
    replay = () => {
      if (launch) return false
      if (!in_flight && time < DRAFT) {
        time = 0
        pose[AGE] = 0
        strike(pose, 0, false)
        return true
      }
      const ft = in_flight ? flight : time - DRAFT
      if (ft < LAND) {
        in_flight = true
        flight = ft
        launch = max(ft, LAND - TURN)
      } else {
        // Reverse any unfinished turn from its current angle.
        in_flight = true
        flight = ALIGN * clamp((LAND + TURN - ft) / TURN)
        pose[REPLAY] = 1
      }
      time = max(time, DRAFT)
      pose[AGE] = max(pose[AGE], DRAFT)
      return true
    },
    advance = (dt) => {
      if (in_flight) {
        const moving = flight < FLIGHT_END
        flight += dt
        if (launch && flight >= launch + TURN) {
          flight = ALIGN + flight - launch
          pose[REPLAY] = 1
          launch = 0
          time = max(time, DRAFT)
        }
        flight = min(FLIGHT_END, flight)
        pose[AGE] = max(pose[AGE], DRAFT)
        if (!moving) return
        pose[PASS] = launch ? max(0, flight - launch) : 0
        if (flight >= FLIGHT_END) pose[REPLAY] = 0
        strike(pose, flight, true)
        return
      }
      const moving = time < END
      time = min(duration, time + dt)
      pose[AGE] = time
      // Keep the CPU clock running without changing the settled GPU pose.
      if (!moving) return
      pose[PASS] = 0
      strike(pose, min(END, time), false)
    },
    active = () => (in_flight ? flight < FLIGHT_END : time < duration),
    step = (dt, reduced) => {
      if (reduced) {
        launch = 0
        in_flight = false
        pose[REPLAY] = pose[PASS] = 0
        aim(0, 0)
        time = duration
        flight = FLIGHT_END
        pose[AGE] = duration
        strike(pose, END, false)
      } else if (active()) {
        advance(dt)
      }
      pose[YAW] = reduced ? yaw : follow(pose[YAW], yaw, 9, dt, 0.0001)
      pose[PITCH] = reduced ? pitch : follow(pose[PITCH], pitch, 9, dt, 0.0001)
      return active() || pose[YAW] !== yaw || pose[PITCH] !== pitch
    }
  return [step, aim, replay]
}

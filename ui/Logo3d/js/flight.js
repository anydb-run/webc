import {
  ALIGN,
  DRAFT,
  DRAFT_EXTRUDE_END,
  DRAFT_EXTRUDE_START,
  DRAFT_FILL_END,
  DRAFT_FILL_START,
  DRAFT_HATCH_END,
  DRAFT_HATCH_START,
  DRAFT_OUTLINE,
  DRAFT_SPACER_CLOSE,
  DRAFT_SPACER_END,
  DRAFT_SPACER_OPEN,
  DRAFT_SPACER_START,
  IMPACT,
  LAND,
  RUN,
  TURN
} from './timing.js'
import { clamp, mix, ramp, smooth } from '../../ease/_.js'
import { ASSEMBLY_TILT, draftTrack } from '../../wgpu/draft/_.js'
import {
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
  SPAN,
  STRIKE,
  TAIL,
  TILT,
  TRAVEL,
  ZOOM
} from './pose.js'

const { min, max } = Math,
  MARGIN = 52,
  // Scale the trail by the derivative of the flight curve.
  trail = (length, u) => min(85, length * 0.2) * 4 * u * (1 - u)

// All vertices share the same opening, spring response and perspective.
export const strike = (pose, time, slicing = false) => {
    let ft = time
    if (slicing) {
      pose[OUTLINE] =
        pose[HATCH] =
        pose[EXTRUDE] =
        pose[FILL] =
        pose[SPACER_FLOW] =
          1
      pose[SPACER_GAP] = 0
    } else {
      const u = time / DRAFT,
        [outline, hatch, extrude, fill] = draftTrack(
          u,
          DRAFT_OUTLINE,
          DRAFT_HATCH_START,
          DRAFT_HATCH_END,
          DRAFT_EXTRUDE_START,
          DRAFT_EXTRUDE_END,
          DRAFT_FILL_START,
          DRAFT_FILL_END
        )
      pose[OUTLINE] = outline
      pose[HATCH] = hatch
      pose[EXTRUDE] = extrude
      pose[FILL] = fill
      if (time < DRAFT) {
        pose[SPACER_GAP] =
          ramp(u, DRAFT_SPACER_OPEN, DRAFT_EXTRUDE_END) *
          (1 - ramp(u, DRAFT_SPACER_CLOSE, 1))
        pose[SPACER_FLOW] = clamp(
          (u - DRAFT_SPACER_START) / (DRAFT_SPACER_END - DRAFT_SPACER_START)
        )
        pose[STRIKE] = -IMPACT
        pose[CUT] = pose[KICK] = pose[IDLE] = 0
        pose[TILT] = ASSEMBLY_TILT * extrude
        pose[ZOOM] = mix(0.95, 0.89, extrude)
        return
      }
      pose[SPACER_GAP] = 0
      pose[SPACER_FLOW] = 1
      ft = time - DRAFT
    }
    const t = ft - IMPACT,
      blend = smooth(pose[PASS] / TURN),
      tilt_time = mix(t, ALIGN + TURN - IMPACT, blend),
      open = pose[REPLAY] * ramp(ft, ALIGN + TURN, ALIGN),
      thrust = ramp(t, 0.04, 0.265) * (1 - blend),
      rebound = max(0, t - 0.25),
      kick = thrust * Math.exp(-5.6 * rebound) * Math.cos(12 * rebound)
    pose[STRIKE] = t
    pose[CUT] = thrust + open
    pose[KICK] = kick
    pose[TILT] =
      ASSEMBLY_TILT * ramp(tilt_time, 0.1, -0.65) * (1 - open) - 0.14 * kick
    pose[ZOOM] =
      0.89 + 0.11 * max(ramp(tilt_time, -0.34, 0.2), open) + 0.018 * kick
    pose[IDLE] = ramp(t, 0.36, 1.15) + pose[REPLAY] * ramp(ft, ALIGN, 0)
  },
  // Keep the diagonal unless it would intersect a side edge.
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

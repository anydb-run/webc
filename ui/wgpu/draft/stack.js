import { clamp, press, settle } from '../../ease/_.js'

// Top-down layered compression: cover lands on spacer first, then both
// press into the base paper, followed by an optional center cap lock.
// Returns [lower, upper, cap, impact] where gaps stay in [0, 1].
export const stackPress = (
  t,
  upper_start = 0.04,
  upper_end = 0.54,
  lower_start = 0.28,
  lower_end = 0.8,
  cap_start = 0.42,
  cap_end = 0.94,
  power = 2.2,
  damping = 24,
  freq = 42
) => {
  const upper = 1 - press(t, upper_start, upper_end, power),
    lower = 1 - press(t, lower_start, lower_end, power),
    cap = 1 - press(t, cap_start, cap_end, power),
    impact =
      0.38 * settle(t - upper_end, damping, freq) +
      0.72 * settle(t - lower_end, damping * 0.9, freq * 0.92) +
      (cap_end < 1 ? 0.55 * settle(t - cap_end, damping, freq) : 0)
  return [clamp(lower), clamp(upper), clamp(cap), impact]
}

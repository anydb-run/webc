// Shared scalar easing and angular math helpers for motion tracks.
export const TURN = Math.PI * 2,
  clamp = (x) => Math.max(0, Math.min(1, x)),
  smooth = (x) => x * x * (3 - 2 * x),
  progress = (x, start, end) =>
    start === end ? +(x >= end) : clamp((x - start) / (end - start)),
  ramp = (x, start, end) => smooth(progress(x, start, end)),
  // Gravity-style accelerating closure curve for seated impacts.
  press = (x, start, end, power = 2.2) => progress(x, start, end) ** power,
  // Damped spring pulse triggered at t > 0 to convey mechanical lock-in.
  settle = (t, damping = 18, freq = 34) =>
    t > 0 ? Math.exp(-damping * t) * Math.sin(freq * t) : 0,
  mix = (a, b, u) => a + (b - a) * u,
  follow = (from, to, rate, dt, eps = 0) => {
    if (from === to) return to
    const next = to + (from - to) * Math.exp(-rate * dt)
    return eps && Math.abs(to - next) < eps ? to : next
  }

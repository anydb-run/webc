# Animation Progress and Easing

Compute glyph, position, and opacity on a single timeline. Import functions as needed; no canvas or graphics device required.

```js
import { follow, mix, press, ramp, settle } from '../ease/_.js'

const opacity = ramp(seconds, 0.2, 0.8)
const offset = mix(16, 0, opacity)
const close = press(seconds, 0.2, 0.8)
const kick = settle(seconds - 0.8)
const next = follow(current, target, 12, dt, 0.001)
```

- `clamp(x)` clamps a value to the range 0 to 1. Calling `smooth(x)` on a value in that range eases the change at both endpoints.
- `progress(x, start, end)` returns linear progress clamped to 0 through 1. `ramp` takes the same arguments and returns smoothed progress. Swapping the start and end values reverses playback. When they are equal, progress jumps from 0 to 1 at that moment.
- `press(x, start, end, power = 2.2)` returns a power-curved press progress: ease-in early, accelerating into final seating. A larger `power` makes the approach to contact crisper.
- `settle(t, damping = 18, freq = 34)` returns a damped sinusoidal impact pulse after the moment of contact. Returns 0 when `t <= 0`; suitable for layering a subtle settling dip or rebound.
- `mix(a, b, u)` interpolates by ratio. When the ratio exceeds 0 to 1, it extrapolates in the original direction.
- `follow(from, to, rate, dt, eps = 0)` exponentially approaches the target over elapsed seconds `dt`. The larger the positive `rate`, the faster the tracking. When a positive `eps` is supplied, the function returns the target directly once the remaining distance drops below that value, making it easy to stop refreshing.
- `TURN` is the radians in one full revolution.

Functions hold no playback state, create no timers, and require no teardown.

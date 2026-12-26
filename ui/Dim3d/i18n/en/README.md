# Engineering Dimension Annotation Overlay

A vector overlay that renders real-time numeric annotations alongside the WebGPU drawing plane. Stays crisp on high-DPI displays, with no extra texture memory or shader overhead; nodes are automatically unmounted once the ruler is retracted.

```js
const [update, unmount] = Dim3d(
  host,
  [
    [40.6, -8.575, 13.85, 0],
    [-40, 37.8, 18, 0, 'Ø ']
  ],
  { span: 128, font_size: 3.1, ink: [0.086, 0.314, 0.761] }
)

update([1, 1], rect.width / 64, 1)
unmount()
```

- `Dim3d(host, spec_li, opt?)`: `host` is the container that hosts the overlay; `spec_li` is an array of annotation tuples `[x, y, value_units, align, prefix]`, where `align` takes `0` (left), `1` (center), or `2` (right), and `prefix` is optional (e.g. the diameter symbol `Ø `).
- Options in `opt`: `span` (viewport edge length, default `128`), `font_size` (font size in SVG user units, default `3.25`), `ink` (normalized RGB array), `flip_y` (flip the Y axis to match WebGPU's positive-up, default `true`), `count` (roll digits with progress, default `true`), `slide` (slide-in offset, default `1.6`), `decimals` (decimal places, default `2`).
- `update(prog_li, unit?, alpha?)`: updates the numeric values and positions for each item based on its `0..1` progress and a real-time scale factor; automatically snaps to the exact final value when progress approaches `1`, and skips DOM writes when nothing has changed; returns whether an update was performed this frame.
- Edge cases: no unit suffix is shown; monospaced digits prevent counting jitter; when every annotation's opacity is at or below `0.002`, the `<svg>` node is automatically removed; `unmount()` is idempotent.

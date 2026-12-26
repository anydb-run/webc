# 3D Wordmark Synchronized with the Icon

Shares the WebGPU device, pointer input, and frame loop with the main icon. The wordmark and description trace their strokes simultaneously, starting with diagonal lines on a 2D underlay; the underlay stays in place while the middle spacer and taller upper 3D frame rise as hollow skeletons, then slowly fill with liquid in a staggered sequence. When the solid forms return to their original positions, the underlay fades out. Hovering over or tapping either line makes the same positions on both lines rise and fall together, and the icon tilts accordingly.

```pug
.HeroRow
  .Stage3d.Logo3d.HeroMark(aria-hidden="true")
    canvas
  .H1
    h1.Stage3d.Word3d
      canvas(aria-hidden="true")
      span WebC
    .Brief= t.brief
```

```js
import word_svg from '../../ui/Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../../ui/Logo3d/js/const.js'

const unmount = Logo3d(mark, Word3d(track, word_svg, WORD_THEME))
```

Set only `--hero-aspect` (viewport aspect ratio) on the parent container. The wordmark SVG source is imported in JS via `?raw`; colors and stroke widths are passed through the `theme` parameter, and `--hero-word` is no longer used. See [Hero](../../../Hero/i18n/zh/README.md) for the title and description layout.

- SVG glyph requirements: all letters are merged left-to-right into a single path, counters immediately follow outer contours, use only absolute coordinates `M/L/H/V/Q/Z` and close paths, and horizontal ranges must not overlap. Use a three-color vertical gradient at 0%, 55%, and 100%; the first `<use>` uses `y` to specify extrusion thickness and sidewall color, and the second draws the letter faces; all colors use six-digit hexadecimal.
- Synchronous function `track(out, pose)`: writes the offsets defined in the [glyph parameters](../../../wgpu/draft/letter.js) and returns the [3D overview](../../../Text3d/i18n/zh/README.md) progress (0 to 1).
- The [forming progress](../../js/form.js) calls `form(out, t)` by default, where `t` is the overall progress from 0 to 1. To follow icon assembly or disassembly, call the [assembly functions](../../js/assembly.js) `stack(out, gap, spacer, layer, frame, fill)` and `assembly(out, time, paper, face, written = 1)`. `assembly` returns `FORM`, which can be passed directly to the overview to synchronize writing; `written` specifies when writing is complete.
- `HATCH` controls the hatch-line progress on the underlay, `GAP` and `SPACER` control the mid-layer gasket spacing and fluid injection, `FRAME` controls the thickness of the top-layer hollow frame (without hatch lines), `FILL` controls the main liquid level, and `LAYER` controls the distance between the glyph face and the underlay. `CLEARANCE` in the [projection parameters](../../js/projection.js) only increases the hover height of the main title, measured in character heights.
- `SWEEP` controls fold propagation. `PULL`, `DUST`, and `CLOCK` control forces and particles on the side nearest to the icon, resetting to zero at rest.
- The wordmark and 3D description support parallel initialization and stop committing once the parameters stabilize; when motion effects are turned off, when leaving the viewport, or on device loss, restore the hidden glyphs and full description.

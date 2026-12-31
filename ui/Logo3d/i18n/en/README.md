# 3D Logo on the Homepage

Supports flat outline stroking, diagonal cross-sections, ceramic layered liquid fills, 3D wireframe extrusion, and primary-face liquid fills, followed by a 3D logo with diagonal slice fly-in, bounce hover, and click-to-replay. Toggle between the static image and the canvas via [Stage3d](../../../Stage3d/i18n/zh/README.md); WebGPU rendering is driven by [wgpu](../../../wgpu/i18n/zh/README.md), falling back to the built-in SVG when the device is unavailable or reduced motion is enabled.

The container must declare both `Stage3d` and `Logo3d`, with the canvas as the first child element; the container width is specified via styles. The fallback SVG is passed into [Stage3d](../../../Stage3d/i18n/zh/README.md) through a JS `import` and is mounted only when reduced motion is preferred, WebGPU is unavailable, or an error occurs.

```html
<div class="Stage3d Logo3d" aria-hidden="true"><canvas></canvas></div>
```

```js
import word_svg from '../Logo3d/res/wordmark.svg?raw'
import { WORD_THEME } from '../Logo3d/js/const.js'

const unmount = Logo3d(host)

// Optional: synchronously drive the 3D wordmark
const unmountWithWord = Logo3d(host, Word3d(track, word_svg, WORD_THEME))
```

- `Logo3d(host, companion)`: `host` is the container holding the canvas; `companion` is an optional accompanying component (e.g., the [3D wordmark](../../../Word3d/i18n/zh/README.md)).
- When the logotype is passed in synchronously, the main title and subtitle begin drawing simultaneously, with the hollow baseline extending as the writing progresses. The underlay fills with hatching lines in place; the shorter mid-layer pad and the taller, hatching-free hollow upper skeleton then lift up, followed by staggered liquid injection before settling back onto the underlay. Click the icon to replay. The total text duration is adjusted via `TITLE_DRAW` in the [animation timeline](../../js/timing.js), without changing the icon fly-in speed.
- Returns an idempotent `unmount()` function. Calling it stops the loop, unbinds pointer events, and releases GPU resources.

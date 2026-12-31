# 3D Canvas and Static Fallback Image

By default, launch WebGPU directly without rendering a placeholder or waiting on a timeout. Only when reduced motion is enabled, WebGPU is unavailable, initialization or rendering fails, or the device is lost does JS dynamically mount `<img class="StageFallback">`, which is automatically removed once the first frame is restored.

```html
<div class="Stage3d Mark" aria-hidden="true"><canvas></canvas></div>
```

```stylus
.Mark
  width 160px

  &>canvas
    inset 0
    width 100%
    height 100%
```

```js
import logo_url from './res/logo.svg'

const unmount = Stage3d(host, poseMake, render, animate, companion, logo_url)
```

- `fallback_url`: the static fallback SVG URL brought in via a JS `import`. CSS no longer uses `::before` or `--stage-image`.

- `poseMake()`: Creates the animation state for this instance.
- `render(device, canvas, pose)`: Asynchronously returns `[draw, stop, drop]`. `draw(force, rect)` returns `false` when a frame cannot be submitted; `drop()` releases temporary render attachments during idle periods.
- `animate(host, pose, frame, hide, connect)`: Binds the driving loop and input, returning a cleanup function. If `frame(force, rect, idle)` returns a falsy value, the frame returns `SKIP`; idle frames return `STOP`. `hide?.()` synchronously resets when leaving the viewport, hiding the page, or when reduced motion is active.
- `companion`: An optional companion canvas (e.g., [3D wordmark](../../../Word3d/i18n/zh/README.md)) that receives `(device, host, pose)` and returns `[sync, release, reset, connect, rest]` (the last two may be omitted). A companion canvas failure does not prevent the active canvas from continuing.
- If reduced motion is enabled on first mount, the component skips device request and defers initialization until motion is restored. The static image is retained when the device is unavailable, initialization fails, a draw exception occurs, or the device is lost; no automatic retry is performed.
- Returns an idempotent unmount function `unmount()`; unmounting during async initialization will not start the loop.

## Load the scene on demand

In the home view, import `lazyStage` from `Stage3d/lazy.js`. Move the imports for the renderer, mesh, and shaders into the scene module, and default-export a mount function that accepts a container and returns an unmount function. The view imports the static layout styles up front.

```js
const mount = lazyStage(() => import('./scene.js'), logo_url)
const unmount = mount(host)
```

When the browser does not provide WebGPU or the user has enabled reduced motion, only the fallback image is shown. Loading of the scene begins once motion is restored. If the import fails, the fallback image is kept; an import that completes after unmounting will not start the animation.

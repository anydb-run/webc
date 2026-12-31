# Lightweight WebGPU runtime primitives

Lightweight WebGPU runtime primitives for WebC 3D assets. Pure JS module with no styles or demos; supports direct per-file imports and tree-shaking. The directory is organized into three layers by responsibility: core runtime at the root, `geo/` for geometry and paths, and `draft/` for drafting, color palettes, and shader fragments.

## Core Runtime (Root Layer)

- `_.js`: Exports `mount(host, init)` (manages adapters, devices, device loss, async keep-alive, the `onLeave` safety net, and idempotent unmount) and `observe(host, onState)` (unified monitoring of viewport visibility, page hidden, scaling, and reduced-motion effects)
- `scope.js`: Exports a LIFO resource-scope factory returning `[own, slot, dispose, guard]`, unifying rollback of async init failures, release on replaceable single-resource slot swaps, and immediate destruction of new resources after unmount
- `loop.js`: Exports the driver loop and the `READY`, `SKIP`, `STOP`, and `NEXT` constants, unifying `requestAnimationFrame` management, sleep-timer wakeups, reduced-motion pause (explicitly disableable via `pause_reduced`), and ready-state transitions
- `point.js`: Exports `pointHost`, `pointDoc`, `ndcOf`, and `pointNdc`; reuses global pointer events via `dom/point.js`, coalescing them into a single layout read per frame and uniformly handling blur, leave, and viewport-change resets
- `gpu.js`: exports `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (allocates only when given a byte count; allocates and uploads when given data), `frameMake` (shares the uniform at binding 0 and allows a single submission), `attachMake`, `textureMake` (automatically destroys the texture on upload failure), `canvasRelease` (resets the temporary 2D canvas to prompt WebKit to reclaim memory promptly), `pixelScale`, `dirtySync`, `canvasSize`, and `contextInit`
- `pipeline.js`: exports `ADDITIVE`, `solidPipeline` (multi-sampled depth pipeline), `flatPipeline` (unbuffered single-sample flat pipeline), and `quadPipeline` (single-sample particle / fullscreen triangle-strip pipeline; pass false for opaque output to disable blending)
- `solid.js`: Encapsulates a multisample render channel for a single-index mesh (merged into one `GPUBuffer`) and a single uniform block; uses `scope.js` internally to guarantee init rollback and idempotent release, returning `[draw, stop, drop]`
- `target.js`: uses `flatTarget` for pure 2D canvases, without allocating a depth attachment. Manages reusable color and depth attachments for 3D canvases. In single-sample mode, writes directly to the canvas and allocates only a depth attachment. Automatically releases and rebuilds attachments when entering the flat stage or when dimensions change; automatically rolls back any previously created attachments if allocation fails
- Combined node-offscreen and page-unload listeners `onDetach` and `onLeave`; see `detach.js` in [dom](../../../dom/i18n/zh/README.md)

## Geometry and Paths (`geo/`)

- `geo/strip.js`: Assembles triangle strips with degenerate triangles to work around Safari restarting the index and discarding the entire draw call when it encounters `0xffff`
- `geo/svgPath.js`: Exports `strokePath`, `tracePath`, `contourSpans`, and `extrudeRibs` for reuse in 3D wireframe overlays for contour stroking and extrusion rib connections
- `geo/pen.js`: Exports the 16×16 hex pen-stroke path projection and `writingSpan(from, to)` for computing overlap intervals between adjacent strokes

## Drafting and Shader Fragments (`draft/`)

- `draft/_.js`: Uniformly exports shared drafting-duration constants `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, and `draftTrack`; shared extrusion curves (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`); meniscus ripples (`MENISCUS`); subpixel hatch lines (`HATCH`); thin spacer shading (`SPACER`); outlines (`PEN`); analysis segments (`SEGMENT`); crosshair axes (`AXES`); engineering grids (`GRID`); liquid fills (`LIQUID_FILL`); contact shadows (`CONTACT_SHADOW`); and conformal narrow seam fades (`SEAM_FADE`)
- `draft/stack.js`: Exports the pure-computation stacking function `stackPress`, which computes `[lower, upper, cap, impact]` net spacing and damped contact impact in top-to-bottom order, for reuse in 3D badge and text press-fit
- `draft/letter.js`: Unified parameter offsets (`YAW` through `PALETTE`), `paramsMake()`, `wordTheme()`, and `themeApply()` for monogram and 3D text, plus wave, focus, and stagger constants
- `draft/enamel.js`: Exports shared enamel shading, section-line, and lift WGSL snippets, for reuse in [3D Monogram](../../../Word3d/i18n/zh/README.md) and [3D Text](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Exports shared shader snippets `ROTATE` and `BAND`
- Animation progress, radian constants, and follow functions are documented in [ease](../../../ease/i18n/zh/README.md); import them on demand from `../ease/_.js`

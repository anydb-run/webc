# Magaan na WebGPU runtime primitives

Mga primitibo ng WebGPU runtime na magaan para sa aset ng WebC 3D. Purong JS module, walang istilo, walang demo, sumusuporta sa direktang pag-import ayon sa file at tree-shaking optimization. Ang direktoryo ay nahahati sa tatlong antas ayon sa tungkulin: root layer na core runtime, `geo/` para sa heometriya at path, `draft/` para sa drafting, palette at shader snippet.

## Core Runtime (Root Layer)

- `_.js`: lumalabas ang `mount(host, init)` (nangangasiwa sa adapter, device, device loss, asynchronous keep-alive, `onLeave` safety net at idempotent unmount) at `observe(host, onState)` (nag-uunify ng pag-monitor sa viewport visibility, page hidden, scaling at reduce motion effects)
- `scope.js`: LIFO resource scope factory, nagbabalik ng `[own, slot, dispose, guard]`, nangangasiwa nang magkakaisa sa asynchronous initialization failure rollback, mutable single resource slot replacement at release, at immediate disposal ng bagong resource pagkatapos mag-unmount
- `loop.js`: lumalabas ang drive loop at mga konstanteng `READY`, `SKIP`, `STOP`, `NEXT`, nangangasiwa nang magkakaisa sa `requestAnimationFrame`, sleep timer wake-up, reduce motion pause (puwedeng ipatay gamit ang `pause_reduced`) at ready state switching
- `point.js`: lumalabas ang `pointHost`, `pointDoc`, `ndcOf` at `pointNdc`, nakabatay sa `dom/point.js` upang mag-reuse ng global pointer events, pinagsasama per-frame into single layout read at nangangasiwa nang magkakaisa sa loss of focus, leave at viewport change reset
- `gpu.js`: lumalabas ang `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (automatically inihahabol ang texture kapag nag-fail ang upload), `canvasRelease` (pinipinta ang zero sa temporary 2D canvas upang mapagbigyan ang WebKit na mag-reclaim agad), `pixelScale`, `dirtySync`, `canvasSize` at `contextInit`
- `pipeline.js`：inililabas ang `ADDITIVE`, `solidPipeline` (maraming-sample na depth pipeline), `flatPipeline` (walang buffer, isang-sample na flat pipeline) at `quadPipeline` (isang-sample na particle o fullscreen triangle strip pipeline)
- `solid.js`: nagsasama ng single index mesh (pinagsama sa isang `GPUBuffer`) at single uniform block na multi-sample rendering pass, internally ginagamit ang `scope.js` para sa initialization rollback at idempotent disposal, nagbabalik ng `[draw, stop, drop]`
- `target.js`: nangangasiwa sa reusable na multi-sample color/depth attachments, auto-release at rebuild kapag pumasok sa planar stage o nagbago ang size, auto-rollback ng na-build na attachment kapag nag-fail ang allocation
- Node offscreen at page unload combination listener para sa `onDetach`, `onLeave` ay makita sa `detach.js` ng [dom](../../../dom/i18n/zh/README.md)

## Heometriya at Path (`geo/`)

- `geo/strip.js`: pinagkakaisa ng triangle strip gamit ang degenerate triangles, upang maiwasan ang isyu ng Safari na kapag nakita ang `0xffff` restart index ay tinatanggal ang buong draw call
- `geo/svgPath.js`: lumalabas ang `strokePath`, `tracePath`, `contourSpans` at `extrudeRibs`, ginagamit ng 3D wireframe overlay layer para sa reuse ng contour stroke at extrusion connection
- `geo/pen.js`: lumalabas ang 16×16 na hexadecimal stroke order path projection at adjacent stroke overlap interval computation `writingSpan(from, to)`

## Drafting at Shader Snippet (`draft/`)

- `draft/_.js`: nag-uunify ng shared drafting duration `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, shared extrusion curve (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), liquid ripple (`MENISCUS`), subpixel hatching (`HATCH`), thin spacer shading (`SPACER`), stroking (`PEN`), analysis line segment (`SEGMENT`), cross axes (`AXES`), engineering grid (`GRID`), liquid fill (`LIQUID_FILL`), contact shadow (`CONTACT_SHADOW`) at conforming narrow seam fade (`SEAM_FADE`)
- `draft/stack.js`: lumalabas ang pure computation stack press function `stackPress`, komputa ng `[lower, upper, cap, impact]` net spacing at damped contact impact ayon sa top-to-bottom order, ginagamit ng 3D badge at text press fit
- `draft/letter.js`: nag-uunify ng parameter offset para sa wordmark at 3D text (`YAW` hanggang `PALETTE`), `paramsMake()`, `wordTheme()` at `themeApply()`, at mga konstanteng wave, focus at stagger
- `draft/enamel.js`: lumalabas ang shared literal shading, section line at elevation WGSL snippet, ginagamit ng [3D wordmark](../../../Word3d/i18n/zh/README.md) at [3D text](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: lumalabas ang shared shader snippet `ROTATE` at `BAND`
- Tingnan ang [ease](../../../ease/i18n/zh/README.md) para sa animation progress, arc constants, at follow function; i-import mula sa `../ease/_.js` ayon sa kinakailangan

# Magaan na WebGPU runtime primitives

Mga primitibo ng WebGPU runtime na magaan para sa aset ng WebC 3D. Purong JS module, walang istilo, walang demo, sumusuporta sa direktang pag-import ayon sa file at tree-shaking optimization. Ang direktoryo ay nahahati sa tatlong antas ayon sa tungkulin: root layer na core runtime, `geo/` para sa heometriya at path, `draft/` para sa drafting, palette at shader snippet.

## Core Runtime (Root Layer)

- `_.js`: lumalabas ang `mount(host, init)` (nangangasiwa sa adapter, device, device loss, asynchronous keep-alive, `onLeave` safety net at idempotent unmount) at `observe(host, onState)` (nag-uunify ng pag-monitor sa viewport visibility, page hidden, scaling at reduce motion effects)
- `scope.js`: LIFO resource scope factory, nagbabalik ng `[own, slot, dispose, guard]`, nangangasiwa nang magkakaisa sa asynchronous initialization failure rollback, mutable single resource slot replacement at release, at immediate disposal ng bagong resource pagkatapos mag-unmount
- `loop.js`: lumalabas ang drive loop at mga konstanteng `READY`, `SKIP`, `STOP`, `NEXT`, nangangasiwa nang magkakaisa sa `requestAnimationFrame`, sleep timer wake-up, reduce motion pause (puwedeng ipatay gamit ang `pause_reduced`) at ready state switching
- `point.js`: lumalabas ang `pointHost`, `pointDoc`, `ndcOf` at `pointNdc`, nakabatay sa `dom/point.js` upang mag-reuse ng global pointer events, pinagsasama per-frame into single layout read at nangangasiwa nang magkakaisa sa loss of focus, leave at viewport change reset
- `gpu.js`: inilalabas ang `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (naglalaan lamang kapag ipinasa ang bilang ng byte; kapag ipinasa ang data, sabay itong ina-upload), `frameMake` (nagbabahagi ng uniform na naka-bind sa 0 at isang-beses na submission), `attachMake`, `textureMake` (kapag nabigo ang upload, awtomatikong pinapasara ang texture), `canvasRelease` (nagse-zero ng pansamantalang 2D canvas upang mapabilis ang pag-recycle ng WebKit), `pixelScale`, `dirtySync`, `canvasSize`, at `contextInit`
- `pipeline.js`: inilalabas ang `ADDITIVE`, `solidPipeline` (multi-sampling depth pipeline), `flatPipeline` (bufferless single-sampling flat pipeline), at `quadPipeline` (single-sampling particle/fullscreen triangle-strip pipeline, ipasa ang `false` para i-off ang blending kapag opaque ang output)
- `solid.js`: nagsasama ng single index mesh (pinagsama sa isang `GPUBuffer`) at single uniform block na multi-sample rendering pass, internally ginagamit ang `scope.js` para sa initialization rollback at idempotent disposal, nagbabalik ng `[draw, stop, drop]`
- `target.js`: para sa purong 2D canvas, ginagamit ang `flatTarget` at hindi naglalaan ng depth attachment. Pinamamahalaan naman ng 3D canvas ang mga reusable na color at depth attachment; kapag single-sampling, direktang nagsusulat ito sa canvas at naglalaan lamang ng depth attachment. Kapag pumasok sa flat phase o nagbago ang sukat, awtomatikong pinapalayas at muling itinatag. Kapag nabigo ang paglalaan, awtomatikong naibabalik ang mga naibuo na attachment
- Node offscreen at page unload combination listener para sa `onDetach`, `onLeave` ay makita sa `detach.js` ng [dom](../../../dom/i18n/zh/README.md)

## Heometriya at Path (`geo/`)

- `geo/strip.js`: pinagkakaisa ng triangle strip gamit ang degenerate triangles, upang maiwasan ang isyu ng Safari na kapag nakita ang `0xffff` restart index ay tinatanggal ang buong draw call
- `geo/svgPath.js`: lumalabas ang `strokePath`, `tracePath`, `contourSpans` at `extrudeRibs`, ginagamit ng 3D wireframe overlay layer para sa reuse ng contour stroke at extrusion connection
- `geo/pen.js`: lumalabas ang 16×16 na hexadecimal stroke order path projection at adjacent stroke overlap interval computation `writingSpan(from, to)`

## Drafting at Shader Snippet (`draft/`)

- `draft/_.js`: Pinag-iisa ang pag-export ng shared na drafting duration na `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, shared na extrusion curve (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), alon sa ibabaw ng likido (`MENISCUS`), sub-pixel na guhit (`HATCH`), manipis na spacer shading (`SPACER`), outline (`PEN`), segment para sa pagsusuri (`SEGMENT`), cross na axis (`AXES`), engineering grid (`GRID`), pagpuno sa ibabaw ng likido (`LIQUID_FILL`), anino sa pagdikit (`CONTACT_SHADOW`), at makitid na fade sa gilid (`SEAM_FADE`).
- `draft/stack.js`: lumalabas ang pure computation stack press function `stackPress`, komputa ng `[lower, upper, cap, impact]` net spacing at damped contact impact ayon sa top-to-bottom order, ginagamit ng 3D badge at text press fit
- `draft/letter.js`: nag-uunify ng parameter offset para sa wordmark at 3D text (`YAW` hanggang `PALETTE`), `paramsMake()`, `wordTheme()` at `themeApply()`, at mga konstanteng wave, focus at stagger
- `draft/enamel.js`: lumalabas ang shared literal shading, section line at elevation WGSL snippet, ginagamit ng [3D wordmark](../../../Word3d/i18n/zh/README.md) at [3D text](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: lumalabas ang shared shader snippet `ROTATE` at `BAND`
- Tingnan ang [ease](../../../ease/i18n/zh/README.md) para sa animation progress, arc constants, at follow function; i-import mula sa `../ease/_.js` ayon sa kinakailangan

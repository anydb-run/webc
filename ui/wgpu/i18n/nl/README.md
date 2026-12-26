# Lichtgewichtige WebGPU-runtimeprimitieven

Lightweight WebGPU runtime primitives for WebC 3D assets. Pure JS modules, no styles, no demos; supports direct per-file imports and tree-shaking. The directory is organized into three layers by responsibility: root-level core runtime, `geo/` geometry and paths, `draft/` drafting, colour palettes, and shader snippets.

## Core Runtime (Root Level)

- `_.js`: exports `mount(host, init)` (manages adapters, device, device loss, async keep-alive, `onLeave` safety net, and idempotent unmount) and `observe(host, onState)` (uniformly listens for viewport visibility, page hidden state, scaling, and reduced-motion preference)
- `scope.js`: exports a LIFO resource-scope factory returning `[own, slot, dispose, guard]`, uniformly handling rollback on async initialisation failure, replacement/release of a mutable single-resource slot, and immediate destruction of newly acquired resources after unmount
- `loop.js`: exports the driver loop and the `READY`, `SKIP`, `STOP`, `NEXT` constants, centrally managing `requestAnimationFrame`, sleeping-timer wake-up, reduced-motion pause (can be explicitly disabled via `pause_reduced`), and ready-state transitions
- `point.js`: exports `pointHost`, `pointDoc`, `ndcOf`, and `pointNdc`; reuses global pointer events on top of `dom/point.js`, coalesces them into a single layout read per frame, and uniformly handles blur, leave, and viewport-change reset
- `gpu.js`: exports `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (texture is automatically destroyed on upload failure), `canvasRelease` (zeros out the temporary 2-D canvas to prompt timely WebKit reclamation), `pixelScale`, `dirtySync`, `canvasSize`, and `contextInit`
- `pipeline.js`: exporteert `ADDITIVE`, `solidPipeline` (meervoudig bemonsterde dieptepipeline), `flatPipeline` (bufferloze, enkel bemonsterde vlakke pipeline) en `quadPipeline` (enkel bemonsterde deeltjes-/volledig-scherm-driehoeksbandpipeline)
- `solid.js`: encapsulates a single-index mesh (merged into one `GPUBuffer`) and a single uniform block for the multisampled render pass; internally guarantees initialisation rollback and idempotent release via `scope.js`; returns `[draw, stop, drop]`
- `target.js`: manages reusable multisampled colour/depth attachments; automatically releases and rebuilds them on entering the flat phase or on size change; automatically rolls back already-created attachments on allocation failure
- Combined offscreen-node and page-unload listeners `onDetach`, `onLeave` – see `detach.js` in [dom](../../../dom/i18n/zh/README.md)

## Geometry and Paths (`geo/`)

- `geo/strip.js`: stitches triangle strips using degenerate triangles to work around the issue where Safari discards the entire draw call upon encountering a `0xffff` restart index
- `geo/svgPath.js`: exporteert `strokePath`, `tracePath`, `contourSpans` en `extrudeRibs`, voor hergebruik van contourstrok en extrusielijnen in de 3D-wireframe-overlaylaag
- `geo/pen.js`: exporteert de 16×16 hexadecimale schrijfvolgorde-padprojectie en de berekening van overlappingen tussen aangrenzende streken, `writingSpan(from, to)`

## Tekenwerk en shaderfragmenten (`draft/`)

- `draft/_.js`: exporteert centraal: gedeelde tekenwerkstijden (`DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`); gedeelde extrusiekurven (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`); vloeistofoppervlakterimpels (`MENISCUS`); subpixelschuing (`HATCH`); dunne tussenslaagverfing (`SPACER`); strok (`PEN`); analysesegmenten (`SEGMENT`); kruis-coördinaatassen (`AXES`); technisch raster (`GRID`); vloeistofvulling (`LIQUID_FILL`); contactschaduw (`CONTACT_SHADOW`) en smalle aansluitende afwerking (`SEAM_FADE`)
- `draft/stack.js`: exporteert de puur rekenkundige overlapfunctie `stackPress`, die in van boven naar beneden-volgorde de netto-spatie `[lower, upper, cap, impact]` en de gedempte contactimpact berekent, voor hergebruik bij 3D-logo's en tekstverdrukking
- `draft/letter.js`: centrale parameteroffsets voor lettertypes en 3D-tekst (`YAW` t/m `PALETTE`), `paramsMake()`, `wordTheme()` en `themeApply()`, alsook golf-, focus- en stagger-constanten
- `draft/enamel.js`: exporteert gedeelde glansverf-, sectielijn- en verhogings-WGSL-fragmenten, voor hergebruik in [3D-lettertype](../../../Word3d/i18n/zh/README.md) en [3D-tekst](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exporteert gedeelde shaderfragmenten `ROTATE` en `BAND`
- Animatievoortgang, radiale constanten en volgfuncties: zie [ease](../../../ease/i18n/zh/README.md); importeer per behoefte vanuit `../ease/_.js`

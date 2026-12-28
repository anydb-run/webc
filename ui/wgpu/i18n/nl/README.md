# Lichtgewichtige WebGPU-runtimeprimitieven

Lightweight WebGPU runtime primitives for WebC 3D assets. Pure JS modules, no styles, no demos; supports direct per-file imports and tree-shaking. The directory is organized into three layers by responsibility: root-level core runtime, `geo/` geometry and paths, `draft/` drafting, colour palettes, and shader snippets.

## Core Runtime (Root Level)

- `_.js`: exports `mount(host, init)` (manages adapters, device, device loss, async keep-alive, `onLeave` safety net, and idempotent unmount) and `observe(host, onState)` (uniformly listens for viewport visibility, page hidden state, scaling, and reduced-motion preference)
- `scope.js`: exports a LIFO resource-scope factory returning `[own, slot, dispose, guard]`, uniformly handling rollback on async initialisation failure, replacement/release of a mutable single-resource slot, and immediate destruction of newly acquired resources after unmount
- `loop.js`: exports the driver loop and the `READY`, `SKIP`, `STOP`, `NEXT` constants, centrally managing `requestAnimationFrame`, sleeping-timer wake-up, reduced-motion pause (can be explicitly disabled via `pause_reduced`), and ready-state transitions
- `point.js`: exports `pointHost`, `pointDoc`, `ndcOf`, and `pointNdc`; reuses global pointer events on top of `dom/point.js`, coalesces them into a single layout read per frame, and uniformly handles blur, leave, and viewport-change reset
- `gpu.js`: exporteert `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (bij een byteaantal alleen alloceren, bij data tegelijkertijd uploaden), `frameMake` (gedeeld uniform op binding 0 met één submit), `attachMake`, `textureMake` (texture automatisch vernietigen bij uploadmislukking), `canvasRelease` (tijdelijk 2D-canvas op nul zetten om WebKit te bewegen het tijdig op te ruimen), `pixelScale`, `dirtySync`, `canvasSize` en `contextInit`
- `pipeline.js`: exporteert `ADDITIVE`, `solidPipeline` (meervoudig bemonsterde dieptepipeline), `flatPipeline` (bufferloze enkele-bemonstering vlakke pipeline) en `quadPipeline` (enkele-bemonstering deeltjes/volledig-scherm driehoeksstrip-pipeline, bij ondoorzichtige output `false` doorgeven om blending uit te schakelen)
- `solid.js`: encapsulates a single-index mesh (merged into one `GPUBuffer`) and a single uniform block for the multisampled render pass; internally guarantees initialisation rollback and idempotent release via `scope.js`; returns `[draw, stop, drop]`
- voor puur 2D-canvas wordt `flatTarget` gebruikt, geen diepte-attachment gealloceerd. Voor 3D-canvas worden herbruikbare kleur- en diepte-attachments beheerd: bij enkele bemonstering rechtstreeks naar het canvas schrijven, alleen een diepte-attachment alloceren; bij overgang naar de vlakke fase of een afmetingswijziging automatisch vrijgeven en opnieuw aanmaken; bij mislukte allocatie de reeds aangemaakte attachments automatisch terugdraaien
- Combined offscreen-node and page-unload listeners `onDetach`, `onLeave` – see `detach.js` in [dom](../../../dom/i18n/zh/README.md)

## Geometry and Paths (`geo/`)

- `geo/strip.js`: stitches triangle strips using degenerate triangles to work around the issue where Safari discards the entire draw call upon encountering a `0xffff` restart index
- `geo/svgPath.js`: exporteert `strokePath`, `tracePath`, `contourSpans` en `extrudeRibs`, voor hergebruik van contourstrok en extrusielijnen in de 3D-wireframe-overlaylaag
- `geo/pen.js`: exporteert de 16×16 hexadecimale schrijfvolgorde-padprojectie en de berekening van overlappingen tussen aangrenzende streken, `writingSpan(from, to)`

## Tekenwerk en shaderfragmenten (`draft/`)

- `draft/_.js`: exporteert uniform de gedeelde tekeningsduur `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, de gedeelde uitstrijklijnen (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), de meniscusgolf (`MENISCUS`), de subpixelschuine lijnen (`HATCH`), de kleuring van de dunne tussenschot (`SPACER`), de strok (`PEN`), de analysesegmenten (`SEGMENT`), de kruisassen (`AXES`), het technischeraster (`GRID`), de vloeistofvulling (`LIQUID_FILL`), de contactschaduw (`CONTACT_SHADOW`) en de naadvervaging (`SEAM_FADE`)
- `draft/stack.js`: exporteert de puur rekenkundige overlapfunctie `stackPress`, die in van boven naar beneden-volgorde de netto-spatie `[lower, upper, cap, impact]` en de gedempte contactimpact berekent, voor hergebruik bij 3D-logo's en tekstverdrukking
- `draft/letter.js`: centrale parameteroffsets voor lettertypes en 3D-tekst (`YAW` t/m `PALETTE`), `paramsMake()`, `wordTheme()` en `themeApply()`, alsook golf-, focus- en stagger-constanten
- `draft/enamel.js`: exporteert gedeelde glansverf-, sectielijn- en verhogings-WGSL-fragmenten, voor hergebruik in [3D-lettertype](../../../Word3d/i18n/zh/README.md) en [3D-tekst](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exporteert gedeelde shaderfragmenten `ROTATE` en `BAND`
- Animatievoortgang, radiale constanten en volgfuncties: zie [ease](../../../ease/i18n/zh/README.md); importeer per behoefte vanuit `../ease/_.js`

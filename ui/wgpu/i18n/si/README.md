# පිරිමත WebGPU runtime primitives

WebC 3D සහල් සඳහා පහත් බර WebGPU runtime primitives. ශුද්ද JS modules — styles/demos නැත — file අනුව සෘජු import සහ tree-shake optimization සපයයි. Directory වගකීම් අනුව තුන් layers බෙද ඇත: root layer — core runtime, `geo/` — චතුස්තල හා paths, `draft/` — drafting, palettes සහ shader snippets.

## මූලික runtime (root layer)

- `_.js`: `mount(host, init)` (adapter, device, device loss, async keepalive, `onLeave` safety net සහ idempotent unmount කළමනාකරණය) සහ `observe(host, onState)` (viewport visibility, page hidden, zoom, reduced motion effects සඳහා unified monitoring) export කරයි
- `scope.js`: LIFO resource scope factory export කරයි, `[own, slot, dispose, guard]` return කරයි, async init failure rollback, mutable single-resource slot replacement/release සහ unmount පසු නව resource immediate destroy unified handling කරයි
- `loop.js`: driver loop සහ `READY`, `SKIP`, `STOP`, `NEXT` constants export කරයි, `requestAnimationFrame`, sleep timer wakeup, reduced motion pause (`pause_reduced` මගින් explicit disable කළ හැක) සහ ready state switching unified management කරයි
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` සහ `pointNdc` export කරයි, `dom/point.js` මත global pointer events reuse කරයි, frame එකකට layout read එකක් merge කර focus loss, leave සහ viewport change reset unified handling කරයි
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (upload failure විට texture auto destroy), `canvasRelease` (තාවකාලික 2D canvas zero කර WebKit timely reclaim ප්‍රේරණා කරයි), `pixelScale`, `dirtySync`, `canvasSize` සහ `contextInit` export කරයි
- `pipeline.js` මගින් `ADDITIVE`, `solidPipeline` (බහු-සාම්පල ගැඹුරු පයිප්‍ලය), `flatPipeline` (බෑෆර්-රහිත ඒක-සාම්පල තලීය පයිප්‍ලය) සහ `quadPipeline` (ඒක-සාම්පල අංශු/පූර්ණ-හැඳි ත්‍රිකෝණ පට්ටි පයිප්‍ලය) විනිශ්‍යාද කරයි
- `solid.js`: single index mesh (single `GPUBuffer` ලෙස merge) සහ single uniform block multisample render pass encapsulate කරයි, internal `scope.js` මගින් init rollback සහ idempotent release confirm කරයි, `[draw, stop, drop]` return කරයි
- `target.js`: reusable multisample color/depth attachments කළමනාකරණය කරයි, planar stage entry හෝ size change විට auto release/rebuild, allocation failure විට built attachments auto rollback
- Node offscreen සහ page unmount combo listener `onDetach`, `onLeave` — [dom](../../../dom/i18n/zh/README.md) හි `detach.js` බලන්න

## චතුස්තල හා paths (`geo/`)

- `geo/strip.js`: degenerate triangles මගින් triangle strips stitch කරයි, Safari `0xffff` index restart විට drawing එකමුළු discard වීමේ issue මගහැරේ
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` සහ `extrudeRibs` export කරයි, 3D wireframe overlay layer සඳහා contour stroking සහ extrusion ribbing reuse කිරීමට සපයයි
- `geo/pen.js`: 16×16 hex pen stroke order path projection සහ adjacent stroke overlap interval computation `writingSpan(from, to)` export කරයි

## Drafting සහ shader snippets (`draft/`)

- `draft/_.js`: shared drafting duration `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, shared extrusion curves (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), liquid surface ripples (`MENISCUS`), subpixel hatching (`HATCH`), thin spacer shading (`SPACER`), stroking (`PEN`), analysis segments (`SEGMENT`), cross axes (`AXES`), engineering grid (`GRID`), liquid fill (`LIQUID_FILL`), contact shadow (`CONTACT_SHADOW`) සහ fitting narrow edge fade (`SEAM_FADE`) — unified export
- `draft/stack.js`: pure computation stack-press function `stackPress` export කරයි, top-to-bottom අනුක්‍රමයෙන් `[lower, upper, cap, impact]` net spacing සහ damped contact impact calculate කරයි, 3D logo සහ text pressing reuse සඳහා සපයයි
- `draft/letter.js`: letter mark සහ 3D text සඳහා unified parameter offsets (`YAW` හිඟ `PALETTE`), `paramsMake()`, `wordTheme()` සහ `themeApply()`, plus wave, focus සහ staggered constants
- `draft/enamel.js`: shared literal shading, section line සහ elevation WGSL snippets export කරයි, [3D letter mark](../../../Word3d/i18n/zh/README.md) සහ [3D text](../../../Text3d/i18n/zh/README.md) reuse සඳහා සපයයි
- `draft/wgsl.js`: shared shader snippets `ROTATE` සහ `BAND` export කරයි
- චලන ප්‍රගතිය, ඉයන්ත නියත අගයන් සහ අනුගමන ශ්‍රිත සඳහා [ease](../../../ease/i18n/zh/README.md) බලන්න; අවශ්‍ය විට `../ease/_.js` නිතිපිතෙන් ආනයනය කරයි

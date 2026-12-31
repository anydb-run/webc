# පිරිමත WebGPU runtime primitives

WebC 3D සහල් සඳහා පහත් බර WebGPU runtime primitives. ශුද්ද JS modules — styles/demos නැත — file අනුව සෘජු import සහ tree-shake optimization සපයයි. Directory වගකීම් අනුව තුන් layers බෙද ඇත: root layer — core runtime, `geo/` — චතුස්තල හා paths, `draft/` — drafting, palettes සහ shader snippets.

## මූලික runtime (root layer)

- `_.js`: `mount(host, init)` (adapter, device, device loss, async keepalive, `onLeave` safety net සහ idempotent unmount කළමනාකරණය) සහ `observe(host, onState)` (viewport visibility, page hidden, zoom, reduced motion effects සඳහා unified monitoring) export කරයි
- `scope.js`: LIFO resource scope factory export කරයි, `[own, slot, dispose, guard]` return කරයි, async init failure rollback, mutable single-resource slot replacement/release සහ unmount පසු නව resource immediate destroy unified handling කරයි
- `loop.js`: driver loop සහ `READY`, `SKIP`, `STOP`, `NEXT` constants export කරයි, `requestAnimationFrame`, sleep timer wakeup, reduced motion pause (`pause_reduced` මගින් explicit disable කළ හැක) සහ ready state switching unified management කරයි
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` සහ `pointNdc` export කරයි, `dom/point.js` මත global pointer events reuse කරයි, frame එකකට layout read එකක් merge කර focus loss, leave සහ viewport change reset unified handling කරයි
- `gpu.js`：`SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`（බයිට් ගණනක් ලබා දුන් විට අනුදානය පමණක්; දත්ත ලබා දුන් විට ඉවහල් කිරීම ද ඉදිරිපත් කරයි）, `frameMake`（binding 0 හි uniform බෙදාගනීම සහ තනි ඉදිරි ගොස්තුවක්）, `attachMake`, `textureMake`（ඉවහල් කිරීම අසාර්ථක වූ විට තෙක්ස්චරය ස්වයංක්‍රීයව විනාශ කරයි）, `canvasRelease`（WebKit විසින් කාලෝචිතව ආපසු ගැනීමට හැකි වන පරිදි තාවකාලික ද්විමාන කැන්වසය ශුන්‍ය කරයි）, `pixelScale`, `dirtySync`, `canvasSize` සහ `contextInit` අපනයන කරයි
- `pipeline.js`：`ADDITIVE`, `solidPipeline`（බහු-නියැදි ගැඹුරු පයිප්ලයක්）, `flatPipeline`（බෆරයක් නොමැති, එක්-නියැදි තලීය පයිප්ලයක්） සහ `quadPipeline`（එක්-නියැදි කණිකා/පූර්ණ-තිර ත්‍රිකෝණ පටි පයිප්ලයක්; අපාරදෘශ්‍ය ප්‍රතිදානය සඳහා false ලබා දී මිශ්‍රණය අවහිර කරයි） අපනයන කරයි
- `solid.js`: single index mesh (single `GPUBuffer` ලෙස merge) සහ single uniform block multisample render pass encapsulate කරයි, internal `scope.js` මගින් init rollback සහ idempotent release confirm කරයි, `[draw, stop, drop]` return කරයි
- `target.js`：ශුද්ධ ද්විමාන කැන්වස සඳහා `flatTarget` භාවිතා කරයි, ගැඹුරු සම්බන්ධිකයක් වෙන් නොකරයි. ත්‍රිමාන කැන්වසය ප්‍රයෝජනවත් වන පාට සහ ගැඹුරු සම්බන්ධික කළමනාකරණය කරයි; එක්-නියැදි අවස්ථාවකදී කැන්වසයට සෘජුවම ලියයි, ගැඹුරු සම්බන්ධිකය පමණක් වෙන් කරයි; තලීය අවස්ථාවට පිවිසීමේදී හෝ ප්‍රමාණය වෙනස් වීමේදී ස්වයංක්‍රීයව මුදාහැර නැවත ගොඩනඟයි; වෙන් කිරීම අසාර්ථක වූ විට දැනටමත් නිර්මාණය කර ඇති සම්බන්ධික ස්වයංක්‍රීයව ආපසු ගනී
- Node offscreen සහ page unmount combo listener `onDetach`, `onLeave` — [dom](../../../dom/i18n/zh/README.md) හි `detach.js` බලන්න

## චතුස්තල හා paths (`geo/`)

- `geo/strip.js`: degenerate triangles මගින් triangle strips stitch කරයි, Safari `0xffff` index restart විට drawing එකමුළු discard වීමේ issue මගහැරේ
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` සහ `extrudeRibs` export කරයි, 3D wireframe overlay layer සඳහා contour stroking සහ extrusion ribbing reuse කිරීමට සපයයි
- `geo/pen.js`: 16×16 hex pen stroke order path projection සහ adjacent stroke overlap interval computation `writingSpan(from, to)` export කරයි

## Drafting සහ shader snippets (`draft/`)

- `draft/_.js`：බෙදාගන්නා සැලසුම් කාලය `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, බෙදාගන්නා ඉරණ වක්‍ර（`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`）, දියර මතුපිට රළ（`MENISCUS`）, උප-පික්සල් ඓතීන් රේඛා（`HATCH`）, සිහින් අන්තර්පටල වර්ණකරණය（`SPACER`）, පිටත රේඛා（`PEN`）, විශ්ලේෂණ ඛණ්ඩ（`SEGMENT`）, අතීන් අක්ෂ（`AXES`）, ඉංජිනේරු ජාලය（`GRID`）, දියර පිරවීම（`LIQUID_FILL`）, ස්පර්ශ සෙවණැලි（`CONTACT_SHADOW`） සහ සමීප තුඩු කෙළවර සැල（`SEAM_FADE`）එක්කර ආනයනය කරයි
- `draft/stack.js`: pure computation stack-press function `stackPress` export කරයි, top-to-bottom අනුක්‍රමයෙන් `[lower, upper, cap, impact]` net spacing සහ damped contact impact calculate කරයි, 3D logo සහ text pressing reuse සඳහා සපයයි
- `draft/letter.js`: letter mark සහ 3D text සඳහා unified parameter offsets (`YAW` හිඟ `PALETTE`), `paramsMake()`, `wordTheme()` සහ `themeApply()`, plus wave, focus සහ staggered constants
- `draft/enamel.js`: shared literal shading, section line සහ elevation WGSL snippets export කරයි, [3D letter mark](../../../Word3d/i18n/zh/README.md) සහ [3D text](../../../Text3d/i18n/zh/README.md) reuse සඳහා සපයයි
- `draft/wgsl.js`: shared shader snippets `ROTATE` සහ `BAND` export කරයි
- චලන ප්‍රගතිය, ඉයන්ත නියත අගයන් සහ අනුගමන ශ්‍රිත සඳහා [ease](../../../ease/i18n/zh/README.md) බලන්න; අවශ්‍ය විට `../ease/_.js` නිතිපිතෙන් ආනයනය කරයි

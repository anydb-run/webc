# હળવો WebGPU રનટાઇમ પ્રિમિટિવ

WebC 3D એસેટ્સ માટે હલકું WebGPU runtime પ્રમિટિવ્સ. શુદ્ધ JS મોડ્યુલ, કોઈ સ્ટાઈલ કે ડેમો નહીં, ફાઈલ પ્રમાણે સીધું import અને tree-shaking ઓપ્ટિમાઇઝેશન સપોર્ટ. ડાયરેક્ટરી જવાબદારી પ્રમાણે ત્રણ સ્તરોમાં વહેંચાયેલી: root સ્તર core runtime, `geo/` geometry અને path, `draft/` drafting, palette અને shader fragments.

## core runtime (root સ્તર)

- `_.js`: `mount(host, init)` (adapter, device, device-lost, async keepalive, `onLeave` safety net અને idempotent unmount મેનેજ) અને `observe(host, onState)` (viewport visibility, page hidden, zoom અને reduced motion માટે unified listener) export કરે છે
- `scope.js`: LIFO resource scope factory export કરે છે, `[own, slot, dispose, guard]` પરત કરે છે, async init failure rollback, mutable single resource slot replacement/release અને unmount પછી નવી resource તાત્કાલિક destroy એક્રુપ્ત મેનેજ કરે છે
- `loop.js`: driver loop અને `READY`, `SKIP`, `STOP`, `NEXT` constants export કરે છે, `requestAnimationFrame`, sleep timer wakeup, reduced motion pause (`pause_reduced` દ્વારા explicit disable શક્ય) અને ready state switching એક્રુપ્ત મેનેજ કરે છે
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` અને `pointNdc` export કરે છે, `dom/point.js` પર આધારિત global pointer events reuse, દરેક frame માં single layout read માં merge કરે છે અને focus loss, leave અને viewport change reset એક્રુપ્ત handle કરે છે
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (upload failure પર auto texture destroy), `canvasRelease` (temporary 2D canvas zero કરી WebKit ને timely reclaim થાય તે કરે), `pixelScale`, `dirtySync`, `canvasSize` અને `contextInit` export કરે છે
- `pipeline.js` માંથી `ADDITIVE`, `solidPipeline` (બહુ-સેમ્પલિંગ ડિપ્થ પાઇપલાઇન), `flatPipeline` (બફરહીન એક-સેમ્પલિંગ
- `solid.js`: single index mesh (single `GPUBuffer` માં merge) અને single uniform block MSAA render pass encapsulate કરે છે, internally `scope.js` દ્વારા init rollback અને idempotent release ensure, `[draw, stop, drop]` પરત કરે છે
- `target.js`: reusable MSAA color/depth attachments મેનેજ કરે છે, plane stage પ્રવેશ કે size change પર auto release/rebuild, allocation failure પર auto rollback already built attachments
- node offscreen અને page unload combination listener `onDetach`, `onLeave` માટે [dom](../../../dom/i18n/zh/README.md) ની `detach.js` જુઓ

## geometry અને path (`geo/`)

- `geo/strip.js`: degenerate triangles દ્વારા triangle strip join, Safari નું `0xffff` restart index પર entire draw discard issue avoid કરે છે
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` અને `extrudeRibs` export કરે છે, 3D wireframe overlay માટે contour stroke અને extrusion lines reuse માટે
- `geo/pen.js`: 16×16 hex pen stroke path projection અને adjacent stroke overlap interval calculation `writingSpan(from, to)` export કરે છે

## drafting અને shader fragments (`draft/`)

- `draft/_.js`: shared drafting duration `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, shared extrusion curves (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), liquid meniscus (`MENISCUS`), subpixel hatch lines (`HATCH`), thin spacer shading (`SPACER`), stroke (`PEN`), analysis segments (`SEGMENT`), cross axes (`AXES`), engineering grid (`GRID`), liquid fill (`LIQUID_FILL`), contact shadow (`CONTACT_SHADOW`) અને tight narrow seam fade (`SEAM_FADE`) unified export કરે છે
- `draft/stack.js`: pure computation stacking function `stackPress` export કરે છે, top-to-bottom order માં `[lower, upper, cap, impact]` net spacing અને damped contact impact ગણતરી, 3D badge અને text pressing reuse માટે
- `draft/letter.js`: letter mark અને 3D text parameter offsets (`YAW` થી `PALETTE`), `paramsMake()`, `wordTheme()` અને `themeApply()`, તેમજ wave, focus અને stagger constants unified export કરે છે
- `draft/enamel.js`: shared letter shading, section lines અને elevation WGSL fragments export કરે છે, [3D લેટર માર્ક](../../../Word3d/i18n/zh/README.md) અને [3D ટેક્સ્ટ](../../../Text3d/i18n/zh/README.md) reuse માટે
- `draft/wgsl.js`: shared shader fragments `ROTATE` અને `BAND` export કરે છે
- એનિમેશન પ્રોગ્રેસ, રેડિયન કોન્સ્ટન્ટ્સ અને ફોલોઈંગ ફંક્શન [ease](../../../ease/i18n/zh/README.md) માં છે, `../ease/_.js` માંથી પ્રয়োજ્યાંશુ ઇમપોર્ટ કરો

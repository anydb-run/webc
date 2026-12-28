# હળવો WebGPU રનટાઇમ પ્રિમિટિવ

WebC 3D એસેટ્સ માટે હલકું WebGPU runtime પ્રમિટિવ્સ. શુદ્ધ JS મોડ્યુલ, કોઈ સ્ટાઈલ કે ડેમો નહીં, ફાઈલ પ્રમાણે સીધું import અને tree-shaking ઓપ્ટિમાઇઝેશન સપોર્ટ. ડાયરેક્ટરી જવાબદારી પ્રમાણે ત્રણ સ્તરોમાં વહેંચાયેલી: root સ્તર core runtime, `geo/` geometry અને path, `draft/` drafting, palette અને shader fragments.

## core runtime (root સ્તર)

- `_.js`: `mount(host, init)` (adapter, device, device-lost, async keepalive, `onLeave` safety net અને idempotent unmount મેનેજ) અને `observe(host, onState)` (viewport visibility, page hidden, zoom અને reduced motion માટે unified listener) export કરે છે
- `scope.js`: LIFO resource scope factory export કરે છે, `[own, slot, dispose, guard]` પરત કરે છે, async init failure rollback, mutable single resource slot replacement/release અને unmount પછી નવી resource તાત્કાલિક destroy એક્રુપ્ત મેનેજ કરે છે
- `loop.js`: driver loop અને `READY`, `SKIP`, `STOP`, `NEXT` constants export કરે છે, `requestAnimationFrame`, sleep timer wakeup, reduced motion pause (`pause_reduced` દ્વારા explicit disable શક્ય) અને ready state switching એક્રુપ્ત મેનેજ કરે છે
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` અને `pointNdc` export કરે છે, `dom/point.js` પર આધારિત global pointer events reuse, દરેક frame માં single layout read માં merge કરે છે અને focus loss, leave અને viewport change reset એક્રુપ્ત handle કરે છે
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (બાઇટ સંખ્યા પાસ કરવામાં આવે તો માત્ર આલોકન કરે, ડેટા પાસ કરવામાં આવે તો આલોકન સાથે અપલોડ પણ કરે), `frameMake` (બાઇન્ડિંગ 0 ના uniform શેર કરીને એક જ વખત સબમિટ કરે), `attachMake`, `textureMake` (અપલોડ નિષ્ફળ થાય તો ટેક્સચર સ્વયં નષ્ટ કરે), `canvasRelease` (WebKit ને સમયમતે રિસાયકલ કરવા પ્રેરિત કરવા માટે અસ્થાયી દ્વિ-પરિમાણીય કેન્વસને શૂન્ય કરે), `pixelScale`, `dirtySync`, `canvasSize` અને `contextInit` એક્સપોર્ટ કરે છે
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (મલ્ટિ-સેમ્પલ ડેપ્થ પાઇપલાઇન), `flatPipeline` (બફર વિનાની સિંગલ-સેમ્પલ પ્લેન પાઇપલાઇન) અને `quadPipeline` (સિંગલ-સેમ્પલ પાર્ટિકલ/ફુલ-સ્ક્રીન ટ્રાયેંગલ-સ્ટ્રિપ પાઇપલાઇન; અપારદર્શક આઉટપુટ માટે મિક્સિંગ બંધ કરવા false પાસ કરો) એક્સપોર્ટ કરે છે
- `solid.js`: single index mesh (single `GPUBuffer` માં merge) અને single uniform block MSAA render pass encapsulate કરે છે, internally `scope.js` દ્વારા init rollback અને idempotent release ensure, `[draw, stop, drop]` પરત કરે છે
- `target.js`: શુદ્ધ દ્વિ-પરિમાણીય કેન્વસ માટે `flatTarget` વાપરે છે, ડેપ્થ એટેચમેન્ટ આલોકિત કરતું નથી. ત્રિ-પરિમાણીય કેન્વસ પુનઃપ્રયોજનીય રંગ અને ડેપ્થ એટેચમેન્ટનું સંચાલન કરે છે; સિંગલ-સેમ્પલ સમયે સીધું કેન્વસમાં લખે છે અને માત્ર ડેપ્થ એટેચમેન્ટ આલોકિત કરે છે. પ્લેન તબક્કોમાં પ્રવેશતાં કે કદ બદલાતાં સ્વયં રિલીઝ અને પુનઃનિર્માણ કરે છે; આલોકન નિષ્ફળ થાય તો પહેલાંથી બનેલા એટેચમેન્ટ સ્વયં રોલબેક કરે છે
- node offscreen અને page unload combination listener `onDetach`, `onLeave` માટે [dom](../../../dom/i18n/zh/README.md) ની `detach.js` જુઓ

## geometry અને path (`geo/`)

- `geo/strip.js`: degenerate triangles દ્વારા triangle strip join, Safari નું `0xffff` restart index પર entire draw discard issue avoid કરે છે
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` અને `extrudeRibs` export કરે છે, 3D wireframe overlay માટે contour stroke અને extrusion lines reuse માટે
- `geo/pen.js`: 16×16 hex pen stroke path projection અને adjacent stroke overlap interval calculation `writingSpan(from, to)` export કરે છે

## drafting અને shader fragments (`draft/`)

- `draft/_.js` : શેર્ડ ડ્રોઇંગ ડ્યરેશન `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, શેર્ડ એક્સ્ટ્રુઝન કર્વ્સ (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), મેનિસ્કસ રિપલ્સ (`MENISCUS`), સબ-પિક્સેલ હેચ લાઈન્સ (`HATCH`), થિન સ્પેસર શેડિંગ (`SPACER`), પેન ઓઉટલાઈન (`PEN`), એનાલિટિકલ સેગમેન્ટ્સ (`SEGMENT`), ક્રૂશ કોઓર્ડિનેટ એક્સિસ (`AXES`), એન્જિનિયરિંગ ગ્રિડ (`GRID`), લિક્વિડ ફિલ (`LIQUID_FILL`), કંટેક્ટ શાડો (`CONTACT_SHADOW`) અને સીમ ફેડ નેરો સ્ટોપ (`SEAM_FADE`) નું એકીકૃત એક્સપોર્ટ કરે છે
- `draft/stack.js`: pure computation stacking function `stackPress` export કરે છે, top-to-bottom order માં `[lower, upper, cap, impact]` net spacing અને damped contact impact ગણતરી, 3D badge અને text pressing reuse માટે
- `draft/letter.js`: letter mark અને 3D text parameter offsets (`YAW` થી `PALETTE`), `paramsMake()`, `wordTheme()` અને `themeApply()`, તેમજ wave, focus અને stagger constants unified export કરે છે
- `draft/enamel.js`: shared letter shading, section lines અને elevation WGSL fragments export કરે છે, [3D લેટર માર્ક](../../../Word3d/i18n/zh/README.md) અને [3D ટેક્સ્ટ](../../../Text3d/i18n/zh/README.md) reuse માટે
- `draft/wgsl.js`: shared shader fragments `ROTATE` અને `BAND` export કરે છે
- એનિમેશન પ્રોગ્રેસ, રેડિયન કોન્સ્ટન્ટ્સ અને ફોલોઈંગ ફંક્શન [ease](../../../ease/i18n/zh/README.md) માં છે, `../ease/_.js` માંથી પ્રয়োજ્યાંશુ ઇમપોર્ટ કરો

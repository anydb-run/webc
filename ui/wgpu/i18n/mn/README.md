# Хөнгөн WebGPU ажиллагааны анхдагч функцууд

WebC 3D asset-уудад зориулсан хөнгөн WebGPU runtime-ийн үндсэн элемент. Цэвэр JS модуль, стиллгүй, тайлбаргүй, файлээр шууд импортолох болон tree-shaking ололцоог дэмждэг. Каталог нь хариуцлагаар гурван давхарт хуваагдана: үндсэн давхрын гол runtime, `geo/` геометр ба зам, `draft/` зураглал, өнгөний самбар ба шадэр фрагмент.

## Гол runtime (үндсэн давхар)

- `_.js`: `mount(host, init)` (адаптер, төхөрмөж, төхөрмөж алдагдах, async alive, `onLeave` аюулгүйтэй барьц ба идемпөнт салгааг удирдана) ба `observe(host, onState)` (viewport харагдах, хуудас нуугдах, масштаб ба хөдөлгөөн багасгах зэрэгт нэгдэн сонсох) экспортолдог
- `scope.js`: Stack resource scope factory (эцэст нээх) экспортолдог, `[own, slot, dispose, guard]` буцааж, async инициал эсэргүй буцаах, өөрчлөх нэг resource slot сольж салгах, салгасны дараах шинэ resource шууд устгах зэрэгт нэгдэн удирдана
- `loop.js`: Drive loop ба `READY`, `SKIP`, `STOP`, `NEXT` тогтмолуудыг экспортолдог, `requestAnimationFrame`, сүүтэл таймер нэгэж хөдөх, хөдөлгөөн багасгах зогсолт (`pause_reduced`-ээр тайлбарлан унтрааж болно) ба бэлэн төлөв хөрөх зэрэгт нэгдэн удирдана
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` ба `pointNdc`-ийг экспортолдог, `dom/point.js` дээр үндэслэн глобал pointer үйл явдлыг дахин ашиглаж, бүрэн frame-т нэг layout уншилт болгон нэгтгэн фокус алдах, гацах ба viewport өөрчлөлтөд дахин тохируулалтыг нэгдэн удирдана
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (upload эсэргүйтэй texture автомат устгах), `canvasRelease` (тэмп 2D canvas-ийг тэсрүүлэхээр WebKit-ийг түргэн буцааж авах), `pixelScale`, `dirtySync`, `canvasSize` ба `contextInit`-ийг экспортолдог
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (олон үзэглэлт гүний пайплайн), `flatPipeline` (буфергүй, нэг үзэглэлт хавтгай пайплайн) болон `quadPipeline` (нэг үзэглэлт, босоо/бүх дэлгэцийн гурвалжин бүлэг пайплайн)-ий экспорт
- `solid.js`: Нэг index mesh (нэг `GPUBuffer`-д нэгтгэсэн) ба нэг uniform блок MSAA render channel-ыг хуучилна, дотоод нь `scope.js`-ээр инициал эсэргүй буцаах ба идемпөнт салгааг хангаж, `[draw, stop, drop]` буцаана
- `target.js`: Дахин ашиглах MSAA өнгө/гүнзгий attachment-үүдийг удирдаж, plane үе эсвэл хэмжээ өөрчлөгдөхөд автомат салгаж дахин барь, allocation эсэргүйтэй барьсан attachment-үүдийг автомат буцааж хаях
- Нөөц off-screen ба хуудас салгаа нэгтгэсэн сонсогч `onDetach`, `onLeave` [dom](../../../dom/i18n/zh/README.md)-ийн `detach.js`-д үзэх

## Геометр ба зам (`geo/`)

- `geo/strip.js`: Деград triangle-ээр triangle strip нэгтгэн, Safari-ийн `0xffff` restart index-ийн дараа бүрэн draw-ийг хаях байдлыг дайран туулна
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` ба `extrudeRibs`-ийг экспортолдог; гурван хавтгааны wireframe overlay-д контур stroke болон extrude rib-ийг дахин ашиглахад зориулав
- `geo/pen.js`: 16×16 hex pen-order path projection болон хажуудын stroke overlap span бодох `writingSpan(from, to)`-ийг экспортолдог

## Drafting ба shader fragment (`draft/`)

- `draft/_.js`: Shared drafting duration `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, shared extrusion curve (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), meniscus ripple (`MENISCUS`), subpixel hatch (`HATCH`), thin spacer shading (`SPACER`), stroke (`PEN`), analysis segment (`SEGMENT`), cross axes (`AXES`), engineering grid (`GRID`), liquid fill (`LIQUID_FILL`), contact shadow (`CONTACT_SHADOW`) болон narrow seam fade (`SEAM_FADE`) нэгтгэн экспортолдог
- `draft/stack.js`: Цэвэр computation stacking function `stackPress`-ийг экспортолдог; дээдээс доош дарааллаар `[lower, upper, cap, impact]` net spacing болон damping contact impact бодно, гурван хавтгааны badge ба text press-together дахин ашиглахад зориулав
- `draft/letter.js`: Бичвэр тэмдэг болон 3D бичвэрийн параметр шилжилт (`YAW`-аас `PALETTE` хүртэл), `paramsMake()`, `wordTheme()` болон `themeApply()`, мөн долгион, фокус, хазайлтын тогтмолуудыг нэгтгэн экспортолдог
- `draft/enamel.js`: Shared text shading, cross-section line болон elevation WGSL fragment-ийг экспортолдог; [3D badge](../../../Word3d/i18n/zh/README.md) ба [3D text](../../../Text3d/i18n/zh/README.md) дахин ашиглахад зориулав
- `draft/wgsl.js`: Shared shader fragment `ROTATE` болон `BAND`-ийг экспортолдог
- Анимацийн явц, радианы тогтмолууд болон дараалалын функцүүдийг [ease](../../../ease/i18n/zh/README.md)-д үзнэ, `../ease/_.js`-оос шаардлага ёсныг нь импортлоно

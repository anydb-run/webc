# Хөнгөн WebGPU ажиллагааны анхдагч функцууд

WebC 3D asset-уудад зориулсан хөнгөн WebGPU runtime-ийн үндсэн элемент. Цэвэр JS модуль, стиллгүй, тайлбаргүй, файлээр шууд импортолох болон tree-shaking ололцоог дэмждэг. Каталог нь хариуцлагаар гурван давхарт хуваагдана: үндсэн давхрын гол runtime, `geo/` геометр ба зам, `draft/` зураглал, өнгөний самбар ба шадэр фрагмент.

## Гол runtime (үндсэн давхар)

- `_.js`: `mount(host, init)` (адаптер, төхөрмөж, төхөрмөж алдагдах, async alive, `onLeave` аюулгүйтэй барьц ба идемпөнт салгааг удирдана) ба `observe(host, onState)` (viewport харагдах, хуудас нуугдах, масштаб ба хөдөлгөөн багасгах зэрэгт нэгдэн сонсох) экспортолдог
- `scope.js`: Stack resource scope factory (эцэст нээх) экспортолдог, `[own, slot, dispose, guard]` буцааж, async инициал эсэргүй буцаах, өөрчлөх нэг resource slot сольж салгах, салгасны дараах шинэ resource шууд устгах зэрэгт нэгдэн удирдана
- `loop.js`: Drive loop ба `READY`, `SKIP`, `STOP`, `NEXT` тогтмолуудыг экспортолдог, `requestAnimationFrame`, сүүтэл таймер нэгэж хөдөх, хөдөлгөөн багасгах зогсолт (`pause_reduced`-ээр тайлбарлан унтрааж болно) ба бэлэн төлөв хөрөх зэрэгт нэгдэн удирдана
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` ба `pointNdc`-ийг экспортолдог, `dom/point.js` дээр үндэслэн глобал pointer үйл явдлыг дахин ашиглаж, бүрэн frame-т нэг layout уншилт болгон нэгтгэн фокус алдах, гацах ба viewport өөрчлөлтөд дахин тохируулалтыг нэгдэн удирдана
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (байт тоо өгвөл зөвхөн хуваарилж, өгөгдөл өгвөл зэрэгцүүлэн ачилт хийнэ), `frameMake` (0-р биндтэй uniform-ыг хуваалцаж, нэг удаагийн илгээлт хийнэ), `attachMake`, `textureMake` (ачилт бүтэлгүйтвэл текстүрийг автоматаар устгана), `canvasRelease` (WebKit-ийн цаг тухайд нь нөхөн авахыг дэмжихээр түр зуурын хоёр хэмжээст канвасыг тэг рүү буулгана), `pixelScale`, `dirtySync`, `canvasSize` болон `contextInit`-ийг экспортлоно
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (олон түүвэртэй гүнтийн pipeline), `flatPipeline` (буфергүй, нэг түүвэртэй хавтгай pipeline) болон `quadPipeline` (нэг түүвэртэй частик/дэлгэц дүүргэх гурвалжин зурвасын pipeline; тунгалаг бус гаралт бол холилтыг унтраахын тулд false өгнө)-ийг экспортлоно
- `solid.js`: Нэг index mesh (нэг `GPUBuffer`-д нэгтгэсэн) ба нэг uniform блок MSAA render channel-ыг хуучилна, дотоод нь `scope.js`-ээр инициал эсэргүй буцаах ба идемпөнт салгааг хангаж, `[draw, stop, drop]` буцаана
- `target.js`: цэвэр хоёр хэмжээст канваст `flatTarget`-ыг ашиглаж, гүнтийн хавсралт хуваарилахгүй. Гурван хэмжээст канвас нь дахин ашиглах боломжтой өнгө болон гүнтийн хавсралтуудыг удирдана; нэг түүвэртэй үед канвас руу шууд бичиж, зөвхөн гүнтийн хавсралтыг хуваарилна; хавтгай үе шатанд орох эсвэл хэмжээ өөрчлөгдөхөд автоматаар суллан дахин бүтээж, хуваарилалт бүтэлгүйтвэл аль хэдийн бүтээсэн хавсралтуудыг автоматаар буцаан сулна
- Нөөц off-screen ба хуудас салгаа нэгтгэсэн сонсогч `onDetach`, `onLeave` [dom](../../../dom/i18n/zh/README.md)-ийн `detach.js`-д үзэх

## Геометр ба зам (`geo/`)

- `geo/strip.js`: Деград triangle-ээр triangle strip нэгтгэн, Safari-ийн `0xffff` restart index-ийн дараа бүрэн draw-ийг хаях байдлыг дайран туулна
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` ба `extrudeRibs`-ийг экспортолдог; гурван хавтгааны wireframe overlay-д контур stroke болон extrude rib-ийг дахин ашиглахад зориулав
- `geo/pen.js`: 16×16 hex pen-order path projection болон хажуудын stroke overlap span бодох `writingSpan(from, to)`-ийг экспортолдог

## Drafting ба shader fragment (`draft/`)

- `draft/_.js`: хуваалцах зураглалын хугацаа `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, хуваалцах шахах муруйнууд (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), шингэний гадаргуугийн долгион (`MENISCUS`), пикселийн дорх налуу зураас (`HATCH`), нимгэн зайлагчийн будалт (`SPACER`), хүрээ зурах (`PEN`), шинжилгээний шугамын хэсэг (`SEGMENT`), огтлолцсон координатын тэнхлэг (`AXES`), инженерийн тор (`GRID`), шингэний гадаргууг дүүргэх (`LIQUID_FILL`), хүрэлцэх сүүдэр (`CONTACT_SHADOW`) болон наалдсан нарийн ирмэг (`SEAM_FADE`) зэргийг нэгдмэл экспорт хийх
- `draft/stack.js`: Цэвэр computation stacking function `stackPress`-ийг экспортолдог; дээдээс доош дарааллаар `[lower, upper, cap, impact]` net spacing болон damping contact impact бодно, гурван хавтгааны badge ба text press-together дахин ашиглахад зориулав
- `draft/letter.js`: Бичвэр тэмдэг болон 3D бичвэрийн параметр шилжилт (`YAW`-аас `PALETTE` хүртэл), `paramsMake()`, `wordTheme()` болон `themeApply()`, мөн долгион, фокус, хазайлтын тогтмолуудыг нэгтгэн экспортолдог
- `draft/enamel.js`: Shared text shading, cross-section line болон elevation WGSL fragment-ийг экспортолдог; [3D badge](../../../Word3d/i18n/zh/README.md) ба [3D text](../../../Text3d/i18n/zh/README.md) дахин ашиглахад зориулав
- `draft/wgsl.js`: Shared shader fragment `ROTATE` болон `BAND`-ийг экспортолдог
- Анимацийн явц, радианы тогтмолууд болон дараалалын функцүүдийг [ease](../../../ease/i18n/zh/README.md)-д үзнэ, `../ease/_.js`-оос шаардлага ёсныг нь импортлоно

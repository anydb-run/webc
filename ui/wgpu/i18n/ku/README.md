# Hêmanên bingehîn ên sivik ên runtime-a WebGPU

Prîmîvanên karanîna WebGPU ya sivik ji bo malzemeyên WebC 3D. Modûlên JS yên xas, bê şêwe û bê nîşanandin, piştgirî dide birîna rasterast li gorî pelan û optimizekirina darê. Peywendî li gorî berpirsiyarîyê di sê qatan de dabeş bûye: qata kokî ya karanîna bingehîn, `geo/` geometrî û rê, `draft/` xêzkirîn, palet û parçeyên şîyerê.

## Karanîna bingehîn (qata kokî)

- `_.js`: `mount(host, init)` derdikeve (adminîstrasyona adaptora, amezê, windakirina amezê, zindîbûna asîngor, tora ewlehiya `onLeave` û derketina îdempotent) û `observe(host, onState)` (guhgiriya yekgirtî ya dîtbariya peywendî, veşarkirina rûpel, mezinkirin û kêmkirina bandora dinamik)
- `scope.js`: faktekera qada çavkaniyê ya pişta-pêş derdikeve, `[own, slot, dispose, guard]` vedigerîne, yekgirtî birêvebirina betalkirina şikestina destpêka asîngor, guhertina sererastkirina xweçalak a cihê tenê-çavkaniyê û tunekirina çavkaniya nû piştî derketinê
- `loop.js`: çerxê destpêkê û sabîtên `READY`, `SKIP`, `STOP`, `NEXT` derdikeve, yekgirtî `requestAnimationFrame`, radarkirina timerê xewê, ewlehiya kêmkirina dinamik (bi `pause_reduced` ve bi awayekî îsma kirin) û veguherandina rewşa amadebûnê
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` û `pointNdc` derdikeve, li ser bingeha `dom/point.js` bi bûyerên nîşankerê yên gogel ve dîsa bikarîne, her çarçeveyek bi xwendina layouta tenê carekê ve tevr bike û bêserbûn, derketin û guhertina peywendî biser bike
- `gpu.js`：`SAMPLES`、`DEPTH`、`INDEX_FORMAT`、`STRIDE`、`OVER`、`bufferMake`（dema hejmarê byteyan tê şandin tenê veqetîne, dema daneyan tê şandin hem veqetîne hem bar bike）、`frameMake`（uniformên bind 0 parve bike û tenê carekê bişîne）、`attachMake`、`textureMake`（dema barandin têk biçe tekstûrê bixweber tune bike）、`canvasRelease`（kanvaseke du-rehendî ya demkî sifir bike da ku WebKit wê zû vegerîne）、`pixelScale`、`dirtySync`、`canvasSize` û `contextInit` derxîne
- `pipeline.js`：`ADDITIVE`、`solidPipeline`（pipelineya kûrahiyê ya gelek-nimûneyî）、`flatPipeline`（pipelineya dîmeya yek-nimûneyî bê buffer） û `quadPipeline`（pipelineya partîkulan/triangoletên seranserê ekranê ya yek-nimûneyî, ji bo derxistina ne-veşartî false bişîne da ku tevlihevkirinê bigire） derxîne
- `solid.js`: kanalê renderkirina multi-sample ya tora yek-indexkî (hevwekirî bo `GPUBuffer` yekane) û bloka uniforma yekane veqetîne, navxweyî bi `scope.js` ve amadebûn û tunekirina îdempotent misoger dike, `[draw, stop, drop]` vedigerîne
- `target.js`：ji bo kanvaseke tenê du-rehendî `flatTarget` bi kar bîne û tu pêvekî kûrahiyê veqetîne neke. Kanvaseke sê-rehendî pêvekên reng û kûrahiyê yên bikaranîna dubare rêve dibê; dema tenê yek-nimûneyî be rasterast li kanvasekê binivîse, tenê pêveka kûrahiyê veqetîne; dema bigihîje qonaxa dîmeya an mezinahî biguhere bixweber berde û ji nû ve ava bike; dema veqetandin têk biçe bixweber pêvekên avakirî vegerîne
- Guhgerîna yekgirtî ya derveyî rûpelê û derketina rûpelê `onDetach`, `onLeave` li [dom](../../../dom/i18n/zh/README.md) de `detach.js`

## Geometrî û rê (`geo/`)

- `geo/strip.js`: sêguya qutkirî bi sêguya xirabbûyî ve girê dide, pirsgirêka Safari ya ku dema `0xffff` de indexa serlêdanê hemû xêzkirinê dixwîne derbas dibe
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` û `extrudeRibs` derdikeve, ji bo qata owerlaya çerxa sê-alemî bi xêzkirina kontur û rêyên xûrkirinê dîsa bikarîne
- `geo/pen.js`: projeksiyona rêya rêzeya stûrûnî ya 16×16 hezadekî û hesabkirina navbera zêdebûna stûrûnên nêzîk `writingSpan(from, to)` derdikeve

## Xêzkirîn û parçeyên şîyerê (`draft/`)

- `draft/_.js`：Bi awayekî yekgirtî derdixe: dema hevpar a xêzkirinê `DRAFT_DURATION`、`SPACER_RATIO`、`ASSEMBLY_TILT`、`ASSEMBLY_YAW`、`obliqueOffset`、`draftTrack`、kivşên hevpar ên derxistinê（`EXTRUDE_START`、`EXTRUDE_END`、`EXTRUSION`）、lêdana rûyê şilavê（`MENISCUS`）、xetên aliyê bin-pikselê（`HATCH`）、rengkirina qatên zirav ên veqetîner（`SPACER`）、xêzkirina derveyî（`PEN`）、xetên analîzê（`SEGMENT`）、koordinatên xaçî（`AXES`）、toriya endezyarî（`GRID`）、pêçana rûyê şilavê（`LIQUID_FILL`）、siya têkiliyê（`CONTACT_SHADOW`） û kêlekên teng ên nêzîk（`SEAM_FADE`）
- `draft/stack.js`: fonksiyona hesaba paqista `stackPress` derdikeve, li gorî rêza jor ber bi jêr ve `[lower, upper, cap, impact]` navbera paqist û lêdana têkiliya dampsîkî hesab dike, ji bo nîşana sê-alemî û texmînê nivîsandinê dîsa bikarîne
- `draft/letter.js`: guhertina parametran ya nîşana xat û nivîsa firên (`YAW` heta `PALETTE`), `paramsMake()`, `wordTheme()` û `themeApply()` derdikeve, wek jî sabîtên pêl, nîşe û cuda-kirinê
- `draft/enamel.js`: parçeya WGSL ya şînandina xatê wekhev, xêla peyîn û bilindkirinê derdikeve, ji bo [Nîşana Fîr](../../../Word3d/i18n/zh/README.md) û [Nivîsa Fîr](../../../Text3d/i18n/zh/README.md) dîsa bikarîne
- `draft/wgsl.js`: parçeya şîyerê wekhev `ROTATE` û `BAND` derdikeve
- Pêşveçûna animasyonê, constantên radîyan û feliya şopandinê di [ease](../../../ease/i18n/zh/README.md) de ne, ji `../ease/_.js` goreyî hewceberî tê girtin

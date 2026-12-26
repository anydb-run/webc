# Hêmanên bingehîn ên sivik ên runtime-a WebGPU

Prîmîvanên karanîna WebGPU ya sivik ji bo malzemeyên WebC 3D. Modûlên JS yên xas, bê şêwe û bê nîşanandin, piştgirî dide birîna rasterast li gorî pelan û optimizekirina darê. Peywendî li gorî berpirsiyarîyê di sê qatan de dabeş bûye: qata kokî ya karanîna bingehîn, `geo/` geometrî û rê, `draft/` xêzkirîn, palet û parçeyên şîyerê.

## Karanîna bingehîn (qata kokî)

- `_.js`: `mount(host, init)` derdikeve (adminîstrasyona adaptora, amezê, windakirina amezê, zindîbûna asîngor, tora ewlehiya `onLeave` û derketina îdempotent) û `observe(host, onState)` (guhgiriya yekgirtî ya dîtbariya peywendî, veşarkirina rûpel, mezinkirin û kêmkirina bandora dinamik)
- `scope.js`: faktekera qada çavkaniyê ya pişta-pêş derdikeve, `[own, slot, dispose, guard]` vedigerîne, yekgirtî birêvebirina betalkirina şikestina destpêka asîngor, guhertina sererastkirina xweçalak a cihê tenê-çavkaniyê û tunekirina çavkaniya nû piştî derketinê
- `loop.js`: çerxê destpêkê û sabîtên `READY`, `SKIP`, `STOP`, `NEXT` derdikeve, yekgirtî `requestAnimationFrame`, radarkirina timerê xewê, ewlehiya kêmkirina dinamik (bi `pause_reduced` ve bi awayekî îsma kirin) û veguherandina rewşa amadebûnê
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` û `pointNdc` derdikeve, li ser bingeha `dom/point.js` bi bûyerên nîşankerê yên gogel ve dîsa bikarîne, her çarçeveyek bi xwendina layouta tenê carekê ve tevr bike û bêserbûn, derketin û guhertina peywendî biser bike
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (windakirina barkirinê bi xweber tuneyî texure), `canvasRelease` (canvasa du-alemî ya demkî li sifirê deyne ku WebKit zû vegerîne), `pixelScale`, `dirtySync`, `canvasSize` û `contextInit` derdikeve
- `pipeline.js`：Derxistina `ADDITIVE`, `solidPipeline` (pipeline-a kûrahiyê ya caran-nimûne), `flatPipeline` (pipeline-a rûyê yek-nimûne bê tamponê) û `quadPipeline` (pipeline-a banta sêgoyî ya yek-nimûne ji bo parçeyan/tevahîekranê)
- `solid.js`: kanalê renderkirina multi-sample ya tora yek-indexkî (hevwekirî bo `GPUBuffer` yekane) û bloka uniforma yekane veqetîne, navxweyî bi `scope.js` ve amadebûn û tunekirina îdempotent misoger dike, `[draw, stop, drop]` vedigerîne
- `target.js`: berpirsiyarê lipejkên multi-sample yên reng/pejûr ve, dema bûna qatê asayî an guhertina mezinahî de bi xweber têk dike û nû veavakirina, dema windakirina veqetandinê bi xweber lipejkên sazkirî betal dike
- Guhgerîna yekgirtî ya derveyî rûpelê û derketina rûpelê `onDetach`, `onLeave` li [dom](../../../dom/i18n/zh/README.md) de `detach.js`

## Geometrî û rê (`geo/`)

- `geo/strip.js`: sêguya qutkirî bi sêguya xirabbûyî ve girê dide, pirsgirêka Safari ya ku dema `0xffff` de indexa serlêdanê hemû xêzkirinê dixwîne derbas dibe
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` û `extrudeRibs` derdikeve, ji bo qata owerlaya çerxa sê-alemî bi xêzkirina kontur û rêyên xûrkirinê dîsa bikarîne
- `geo/pen.js`: projeksiyona rêya rêzeya stûrûnî ya 16×16 hezadekî û hesabkirina navbera zêdebûna stûrûnên nêzîk `writingSpan(from, to)` derdikeve

## Xêzkirîn û parçeyên şîyerê (`draft/`)

- `draft/_.js`: derketina yekgirtî ya dema xêzkirina wekhev `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, xêza xûrkirina wekhev (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), pêlîna avê (`MENISCUS`), xêlên jê-pîksela kûr (`HATCH`), şînandina qata fîst (`SPACER`), xêzkirin (`PEN`), xêlên analîzê (`SEGMENT`), eksên çarçuxa (`AXES`), tora endestî (`GRID`), pilinga avê (`LIQUID_FILL`), sîlê têkiliyê (`CONTACT_SHADOW`) û berxwekirina teng a lihevhatinê (`SEAM_FADE`)
- `draft/stack.js`: fonksiyona hesaba paqista `stackPress` derdikeve, li gorî rêza jor ber bi jêr ve `[lower, upper, cap, impact]` navbera paqist û lêdana têkiliya dampsîkî hesab dike, ji bo nîşana sê-alemî û texmînê nivîsandinê dîsa bikarîne
- `draft/letter.js`: guhertina parametran ya nîşana xat û nivîsa firên (`YAW` heta `PALETTE`), `paramsMake()`, `wordTheme()` û `themeApply()` derdikeve, wek jî sabîtên pêl, nîşe û cuda-kirinê
- `draft/enamel.js`: parçeya WGSL ya şînandina xatê wekhev, xêla peyîn û bilindkirinê derdikeve, ji bo [Nîşana Fîr](../../../Word3d/i18n/zh/README.md) û [Nivîsa Fîr](../../../Text3d/i18n/zh/README.md) dîsa bikarîne
- `draft/wgsl.js`: parçeya şîyerê wekhev `ROTATE` û `BAND` derdikeve
- Pêşveçûna animasyonê, constantên radîyan û feliya şopandinê di [ease](../../../ease/i18n/zh/README.md) de ne, ji `../ease/_.js` goreyî hewceberî tê girtin

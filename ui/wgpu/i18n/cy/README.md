# Prymitïau ysgafn amser rhedeg WebGPU

Prifegau runtime WebGPU ysgafn ar gyfer asedau 3D WebC. Modiwlau JS pur, dim style na demo, cefnoga rhagweithredu ffeiliau uniongyrchol a optimeiddio sgyldu coeden. Rhannir y ffolder yn dri haen yn ôl cyfrifoldeb: haen wraig runtime craidd, `geo/` geometreg a llwybrau, `draft/` darlunio, palettau a snips shader.

## Runtime craidd (haen wraig)

- `_.js`: allanforio `mount(host, init)` (rheoli addaseddwyr, dyfeisiau, colli dyfeisiau, cadw ansync, rhwydwaith ddiogel `onLeave` a dadddosoddi pwerus) a `observe(host, onState)` (golygu gwelededd porthllun, cuddio tudalen, sgalmgu a lleihau effeithiau dynamic yn unol)
- `scope.js`: allanforio ffatri sgopegau adnoddau LIFO, yn dychwyn `[own, slot, dispose, guard]`, yn trin yn unol gwrthdroi gollwng ansync, amnewid a rhyddhau slot adnoddau amnewidd sengl a dinistrio adnoddau newydd ar unwaith ar ôl dadddosoddi
- `loop.js`: allanforio cylch cyrru a chynhwysion `READY`, `SKIP`, `STOP`, `NEXT`, yn rheoli `requestAnimationFrame`, deffro cyfrifnydd mewn gwastat, oedi pan leihir effeithiau dynamic (gellir cau'n gyflawn trwy `pause_reduced`) a newid cyflwr parhad
- `point.js`: allanforio `pointHost`, `pointDoc`, `ndcOf` a `pointNdc`, wedi'u seilio ar `dom/point.js` yn ail-ddefnyddio digwyddiadau pwyntwr cyffredinol, yn cyfuno darlleniad layout sengl bob ffram a trin gollyng, gadael a ailosod newid porthllun yn unol
- `gpu.js`: allforw `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (panir cyfrif byciau, dim ond neilltuo; panir data, ei uwchlwytho hefyd), `frameMake` (rhannu'r uniformau wedi'u bandio i 0 a chyflwyno unwaith), `attachMake`, `textureMake` (difetha'r testwr yn awtomatig os methu uwchlwytho), `canvasRelease` (sero'r canvas 2D dros dro i hybu i WebKit ei ailgylchu'n brydlon), `pixelScale`, `dirtySync`, `canvasSize` a `contextInit`
- `pipeline.js`: allforw `ADDITIVE`, `solidPipeline` (llwybr dwfain samplu aml), `flatPipeline` (llwybr plân samplu unig heb fwffer) a `quadPipeline` (llwybr samplu unig ar gyfer gronynnau/band triawg sgrin lawn; paswch `false` i anialtu cymysgu ar gyfer allbwn antrawsnewidiol)
- `solid.js`: wrappio sengl grid arholu (cyfuno i un `GPUBuffer`) a llwybr renderio aml-samplu gydag un bloc uniform, yn defnyddio `scope.js` mewnol i sicrhau gwrthdroi pennu a rhyddhau pwerus, yn dychwyn `[draw, stop, drop]`
- `target.js`: defnyddiwch `flatTarget` ar gyfer canvas 2D pur, heb neilltuo atodiad dwfain. Mae canvas 3D yn rheoli atodiadau lliw a dwfain y gellir eu hailddefnyddio, pan fo samplu unig ysgrifennwch yn uniongyrchol i'r canvas a neilltuo'r atodiad dwfain yn unig, rhyddhewch a hailgreu yn awtomatig pryd yn myned i'r cam plân neu pryd y mae'r maint yn newid, os methu neilltuo dychwelwch yn awtomatig yr atodiadau a grëwyd eisoes
- Gwrthyrru cyfunol nodi all-sgrin a chadw tudalen `onDetach`, `onLeave` gwelwch [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Geometreg a llwybrau (`geo/`)

- `geo/strip.js`: yn defnyddio trionglau diraddio i rhwymod strip trionglaidd, gan osgor problemau Safari o chadw arholad cyfan wrth gael arholu `0xffff` ailgyrchu
- `geo/svgPath.js`: allanforio `strokePath`, `tracePath`, `contourSpans` a `extrudeRibs`, yn darparu i gysurdd wireframe 3D ail-ddefnyddio llinellu contour a chysylltiadau estyn
- `geo/pen.js`: allanforio proesiad llwybr trefn pennod 16×16 hecsadeg a chyfrifo cyfwngan gorgyffwrdd pennodau cyfannol `writingSpan(from, to)`

## Darlunio a snips shader (`draft/`)

- `draft/_.js`: Argraffu'n unffurf yr amser argraffu a rennir `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, y cromliniau estyniad a rennir (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), tonnau arwyneb hylif (`MENISCUS`), llinellau hatch is-bixsel (`HATCH`), lliwio haenau gwahanydd tenau (`SPACER`), amlainelliadau (`PEN`), segmentau dadansoddi (`SEGMENT`), echelinau croes (`AXES`), grid peirianneg (`GRID`), llenwi hylif (`LIQUID_FILL`), cysgod cyswllt (`CONTACT_SHADOW`) a goleuo ymylon cul ffitiedig (`SEAM_FADE`)
- `draft/stack.js`: allanforio ffwythiant pasio cyfrifiannol pur `stackPress`, yn cyfrifo `[lower, upper, cap, impact]` gyfran glân a thrawst cysyllt diffrwdio mewn trefn o'r brig i'r gwaelod, yn darparu i ardal 3D a phasio testun ail-ddefnyddio
- `draft/letter.js`: unffurfio gwydro parametri arwydd a thestun 3D (`YAW` hyd at `PALETTE`), `paramsMake()`, `wordTheme()` a `themeApply()`, a chynhwysion ton, focws a hamgylchu amser
- `draft/enamel.js`: allanforio lliwio arwydd cyffredin, llinellau profil a chodi snips WGSL, yn darparu i [Ardal 3D](../../../Word3d/i18n/zh/README.md) a [Testun 3D](../../../Text3d/i18n/zh/README.md) ail-ddefnyddio
- `draft/wgsl.js`: allanforio snips shader cyffredin `ROTATE` a `BAND`
- Gweler [ease](../../../ease/i18n/zh/README.md) ar gyfer cynnydd anifeidig, cysonion cyrff ac ffwythiannau dilyn, mynegi o `../ease/_.js` wrth orddiwedd

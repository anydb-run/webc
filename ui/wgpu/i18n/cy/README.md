# Prymitïau ysgafn amser rhedeg WebGPU

Prifegau runtime WebGPU ysgafn ar gyfer asedau 3D WebC. Modiwlau JS pur, dim style na demo, cefnoga rhagweithredu ffeiliau uniongyrchol a optimeiddio sgyldu coeden. Rhannir y ffolder yn dri haen yn ôl cyfrifoldeb: haen wraig runtime craidd, `geo/` geometreg a llwybrau, `draft/` darlunio, palettau a snips shader.

## Runtime craidd (haen wraig)

- `_.js`: allanforio `mount(host, init)` (rheoli addaseddwyr, dyfeisiau, colli dyfeisiau, cadw ansync, rhwydwaith ddiogel `onLeave` a dadddosoddi pwerus) a `observe(host, onState)` (golygu gwelededd porthllun, cuddio tudalen, sgalmgu a lleihau effeithiau dynamic yn unol)
- `scope.js`: allanforio ffatri sgopegau adnoddau LIFO, yn dychwyn `[own, slot, dispose, guard]`, yn trin yn unol gwrthdroi gollwng ansync, amnewid a rhyddhau slot adnoddau amnewidd sengl a dinistrio adnoddau newydd ar unwaith ar ôl dadddosoddi
- `loop.js`: allanforio cylch cyrru a chynhwysion `READY`, `SKIP`, `STOP`, `NEXT`, yn rheoli `requestAnimationFrame`, deffro cyfrifnydd mewn gwastat, oedi pan leihir effeithiau dynamic (gellir cau'n gyflawn trwy `pause_reduced`) a newid cyflwr parhad
- `point.js`: allanforio `pointHost`, `pointDoc`, `ndcOf` a `pointNdc`, wedi'u seilio ar `dom/point.js` yn ail-ddefnyddio digwyddiadau pwyntwr cyffredinol, yn cyfuno darlleniad layout sengl bob ffram a trin gollyng, gadael a ailosod newid porthllun yn unol
- `gpu.js`: allanforio `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (dinistrio texture yn awtomatig ar fethu llwytho i fyny), `canvasRelease` (tyro canvas 2D tymor i sero er mwyn i WebKit ailgymru'n bryderus), `pixelScale`, `dirtySync`, `canvasSize` a `contextInit`
- `pipeline.js`: allanrhoddi `ADDITIVE`, `solidPipeline` (llwyfan doedd amlder lluosog), `flatPipeline` (llwyfan plaen sampl unig heb gwbwst) a `quadPipeline` (llwyfan band triangl gronynnau/llawn-sgrin sampl unig)
- `solid.js`: wrappio sengl grid arholu (cyfuno i un `GPUBuffer`) a llwybr renderio aml-samplu gydag un bloc uniform, yn defnyddio `scope.js` mewnol i sicrhau gwrthdroi pennu a rhyddhau pwerus, yn dychwyn `[draw, stop, drop]`
- `target.js`: rheoli atodion lliw/dyfnder aml-samplu gellir eu hail-ddefnyddio, rhyddhau a ailgreu'n awtomatig wrth gyrraedd cam llawr neu pan newidia maint, gwrthdroi atodion adeiladwydd ar fethu dosbarthu
- Gwrthyrru cyfunol nodi all-sgrin a chadw tudalen `onDetach`, `onLeave` gwelwch [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Geometreg a llwybrau (`geo/`)

- `geo/strip.js`: yn defnyddio trionglau diraddio i rhwymod strip trionglaidd, gan osgor problemau Safari o chadw arholad cyfan wrth gael arholu `0xffff` ailgyrchu
- `geo/svgPath.js`: allanforio `strokePath`, `tracePath`, `contourSpans` a `extrudeRibs`, yn darparu i gysurdd wireframe 3D ail-ddefnyddio llinellu contour a chysylltiadau estyn
- `geo/pen.js`: allanforio proesiad llwybr trefn pennod 16×16 hecsadeg a chyfrifo cyfwngan gorgyffwrdd pennodau cyfannol `writingSpan(from, to)`

## Darlunio a snips shader (`draft/`)

- `draft/_.js`: allanforio hyder darlunio cyffredin `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, gromlin estyn cyffredin (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), don liw hylif (`MENISCUS`), llinellau sgosgl ar-gyfer-picsel (`HATCH`), lliwio haen denau (`SPACER`), llinellu (`PEN`), segmentau dadansoddi (`SEGMENT`), echelinau croes (`AXES`), gridd egwyl (`GRID`), llenwi liw hylif (`LIQUID_FILL`), cysgol cysyllt (`CONTACT_SHADOW`) a gorffennau cul cydlynu (`SEAM_FADE`)
- `draft/stack.js`: allanforio ffwythiant pasio cyfrifiannol pur `stackPress`, yn cyfrifo `[lower, upper, cap, impact]` gyfran glân a thrawst cysyllt diffrwdio mewn trefn o'r brig i'r gwaelod, yn darparu i ardal 3D a phasio testun ail-ddefnyddio
- `draft/letter.js`: unffurfio gwydro parametri arwydd a thestun 3D (`YAW` hyd at `PALETTE`), `paramsMake()`, `wordTheme()` a `themeApply()`, a chynhwysion ton, focws a hamgylchu amser
- `draft/enamel.js`: allanforio lliwio arwydd cyffredin, llinellau profil a chodi snips WGSL, yn darparu i [Ardal 3D](../../../Word3d/i18n/zh/README.md) a [Testun 3D](../../../Text3d/i18n/zh/README.md) ail-ddefnyddio
- `draft/wgsl.js`: allanforio snips shader cyffredin `ROTATE` a `BAND`
- Gweler [ease](../../../ease/i18n/zh/README.md) ar gyfer cynnydd anifeidig, cysonion cyrff ac ffwythiannau dilyn, mynegi o `../ease/_.js` wrth orddiwedd

# Prìomh-ghnìomhan saoil rùintìm WebGPU

Rudan bunaiteach ruathaire WebGPU aotrom airson stuth 3D WebC. Modulan JS glan, gun stoidhle gun taisbeanadh, a' toirt taic do tharraing dhìreach a rèit faidhle agus àrdachadh crathaidh crann. Air a roinn gu seirbhiseach ann an trì ìrean: cridhe ruathaire ann an ìre freumha, `geo/` geoimeatraidh is slighean, `draft/` dealbhachd, clàr dath is snàithlichean shadair.

## Cridhe ruathaire (ìre freumha)

- `_.js`: a' toirt a-mach `mount(host, init)` (a' riaghladh adapteran, innealan, call innealan, glèidheadh beòis asynch, lìon sàbhailteachd `onLeave` agus dì-ghruthadh idempotent) agus `observe(host, onState)` (a' sgrùdadh aon-ghnìomhachd faicsinneachd seallaidh, falaichte duilleig, sgàladh is èifeachdan dinimigeach laigheadh)
- `scope.js`: factarail raon gineis LIFO, a' toirt air ais `[own, slot, dispose, guard]`, a' làimhseachadh aon-ghnìomhachd sgaradh tuiteam àiteachaidh asynch, ath-chur slot gin singoileach atharrachaidh is smàradh sa bhad gin ùr às deidh dì-ghruthadh
- `loop.js`: a' toirt a-mach cearcall tairbheach is stalan `READY`, `SKIP`, `STOP`, `NEXT`, a' riaghladh aon-ghnìomhachd `requestAnimationFrame`, àicheadh tairniseachd, seacadh èifeachdan dinimigeach (faodar a dhùnadh gu soilleir le `pause_reduced`) agus atharrachadh staid deiseil
- `point.js`: a' toirt a-mach `pointHost`, `pointDoc`, `ndcOf` is `pointNdc`, stèidhichte air `dom/point.js` a' toirt a-steach tachairtean comharraich iomlan, gach frèam a' cur ri chèile mar aon leughadh còmhdhail is a' làimhseachadh aon-ghnìomhachd call fòcas, falbh is ath-shuidheachadh atharrachaidh seallaidh
- `gpu.js`: a' toirt a-mach `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (a' smàradh teacsa gu fèin-ghnìomhach nuair a thuiteas sgiobadh), `canvasRelease` (a' cur nul air cànabhas 2D eadar-ama gus WebKit a dhreanadh sa bhad), `pixelScale`, `dirtySync`, `canvasSize` is `contextInit`
- `pipeline.js`: a' cur a-mach `ADDITIVE`, `solidPipeline` (pìob-làin domhainn iomada-shampla), `flatPipeline` (pìob-làin fhaide gun bhuafar singilte-shampla) agus `quadPipeline` (pìob-làin phàirteagan/slàn-ghruaidh strìop triantain singilte-shampla)
- `solid.js`: a' còmhdach còd sengl-inns (a' cur ri chèile mar aon `GPUBuffer`) is cuanal chraolaidh samplachadh ioma airson bloc aon uniform, a' dèanamh cinnteach gu bheil sgaradh tuiteam àiteachaidh is dì-ghruthadh idempotent a' gabhail `scope.js` sa bhruth, a' toirt air ais `[draw, stop, drop]`
- `target.js`: a' riaghladh ceanglachan dath/doimhneachd samplachadh ioma a ghabhas ath-arrangadh, a' toirt air falbh agus ath-thogail gu fèin-ghnìomhach nuair a thèid a-steach don ìre phlana no atharrachadh meud, a' sgaradh ceanglachan air an togail gu fèin-ghnìomhach nuair a thuiteas sgaradh
- Airson sgrùdadh cuingilte airson nodan air falbh bhon sgrìn is falbh duilleig, `onDetach` is `onLeave`, faic `detach.js` ann an [dom](../../../dom/i18n/zh/README.md)

## Geoimeatraidh is slighean (`geo/`)

- `geo/strip.js`: a' ceangal bannan triantanach le triantain a dhì-cheanglaidh, a' seachnadh dhuilgheadas Safari far a bheil `0xffff` a' toirt air inns ath-thòiseachadh an t-seusan gu lèir a chall
- `geo/svgPath.js`: a' toirt a-mach `strokePath`, `tracePath`, `contourSpans` is `extrudeRibs`, airson ath-arrangadh stoidhle crìochnaich is ceanglaichean bualaidh ann an cruth 3D
- `geo/pen.js`: a' toirt a-mach pròiseact slighe òrdugh pheann deicheach-deicheach 16×16 is àireamhachadh eadar-ama sgaraidh sruthan ri taobh a chèile `writingSpan(from, to)`

## Dealbhachd is snàithlichean shadair (`draft/`)

- `draft/_.js`: a' toirt a-mach aon-ghnìomhachd: ùine draoidhearachd co-roinnte `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, lùb bualaidh co-roinnte (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), tonnachadh uisge (`MENISCUS`), loidhnichean teallaig fo phicseil (`HATCH`), dathadh ceàrn tana (`SPACER`), stoidhle (`PEN`), loidhnichean sgrùdaidh (`SEGMENT`), cruthaichean X (`AXES`), grèidh inneachail (`GRID`), lìonadh uisge (`LIQUID_FILL`), sàmhchair teansa (`CONTACT_SHADOW`) is call tana ceàrn (`SEAM_FADE`)
- `draft/stack.js`: a' toirt a-mach gnìomh àireamhachaidh glan `stackPress`, a' àireamhachadh spàs glan `[lower, upper, cap, impact]` is buaidh teansa damhaichte aon-ghnìomhachd, airson ath-arrangadh embleam 3D is teacsa
- `draft/letter.js`: a' aonachadh sgaoileadh paramadair airson embleam is teacsa 3D (bho `YAW` gu `PALETTE`), `paramsMake()`, `wordTheme()` is `themeApply()`, is stalan tonnachaidh, fòcais is staid seachd
- `draft/enamel.js`: a' toirt a-mach snàithlichean WGSL co-roinnte airson dathadh loidhne, loidhne gearraidh is togail, airson ath-arrangadh le [Embleam 3D](../../../Word3d/i18n/zh/README.md) is [Teacsa 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: a' toirt a-mach snàithlichean shadair co-roinnte `ROTATE` is `BAND`
- Prògras animation, seasmhachan aig an arc agus fhuinsichean a tha a' leantainn, faic [ease](../../../ease/i18n/zh/README.md), faodar a tharraing bhon `../ease/_.js` mar a tha feum air

# Lette WebGPU-runtime-primitivar

Lette WebGPU-runtimeprimitivar for WebC 3D-asset. Rene JS-modular, utan stilar eller demo, med støtte for direkte import per fil og tree-shake-optimering. Kataloga er delt i tre lag etter ansvar: rotlaget med kjerneruntime, `geo/` for geometri og stiar, `draft/` for teikning, fargepalett og shaderfragment.

## Kjerne runtime (rotlaget)

- `_.js`: Eksporterer `mount(host, init)` (handterer adapter, utstyr, utstyrs tap, asynkron livshalding, `onLeave`-tryggnets og idempotent frakopling) og `observe(host, onState)` (einig overvaking av visningsvindaugets visibilitet, skjult side, skalering og redusert bevegelse)
- `scope.js`: Eksporterer LIFO-ressursområde-fabrikk, returnerer `[own, slot, dispose, guard]`, handterer einig initialiseringsfeil tilbakgang, utskifting og fraplassing av variabelt enkeltressurs-slott og umiddelbar øydeleggjing av nye ressursar etter frakopling
- `loop.js`: Eksporterer drivløkke og konstantane `READY`, `SKIP`, `STOP`, `NEXT`, einig handtering av `requestAnimationFrame`, vakking av kviletidsarmer, pause ved redusert bevegelse (kan slåast av eksplisitt med `pause_reduced`) og klarstatusskifte
- `point.js`: Eksporterer `pointHost`, `pointDoc`, `ndcOf` og `pointNdc`, byggd på `dom/point.js` med gjenbruk av globale peikarhendingar, samanslått til éin layoutlesing per ramme med einig handtering av fokus tap, forlating og tilbakestilling ved visningsvindauge-endring
- `gpu.js`: eksporterer `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (berre allokering ved byteantal, samstundes opplasting ved data), `frameMake` (delte uniformar knytte til binding 0 og éin samla sending), `attachMake`, `textureMake` (automatisk øydelegging av teksturen ved opplastingsfeil), `canvasRelease` (nullstiller mellombels todimensjonalt lerret for å få WebKit til å frigi i tide), `pixelScale`, `dirtySync`, `canvasSize` og `contextInit`
- `pipeline.js`: eksporterer `ADDITIVE`, `solidPipeline` (djupne-pipeline med fleirfaldig oppsampling), `flatPipeline` (flatt pipeline med éin oppsampling utan buffer) og `quadPipeline` (pipeline med éin oppsampling for partiklar/fullskjerm-triangelfelt; ikkje-gjennomsiktig utdata: send `false` for å slå av blending)
- `solid.js`: Kapslar eit enkeltindeks-nett (samanbyrja i éin `GPUBuffer`) og fleirutsamplingsrenderkanal med éin uniform-blokk, indre garanti for initialiserings tilbakgang og idempotent fraplassing via `scope.js`, returnerer `[draw, stop, drop]`
- `target.js`: reine todimensjonale lerret brukar `flatTarget` og allokerer ikkje djupne-tillegg. Tredimensjonale lerret handterer gjenbrukbare farge- og djupne-tillegg; ved éin oppsampling skriv det direkte til lerret og allokerer berre djupne-tillegget. Frigjer og byggjer om automatisk ved overgang til flat fase eller storleiksendring. Ved allokeringsfeil rullar det automatisk tilbake allereie oppretta tillegg.
- Samansett lyttering for nodostrakk frå skjerm og sidedekopling: `onDetach`, `onLeave` – sjå `detach.js` i [dom](../../../dom/i18n/zh/README.md)

## Geometri og stiar (`geo/`)

- `geo/strip.js`: Set saman trekantstripar med degenererte trekanter for å unngå at Safari kastar heile teikninga når han møter `0xffff`-gjenvinningsindeks
- `geo/svgPath.js`: Eksporterer `strokePath`, `tracePath`, `contourSpans` og `extrudeRibs`, for gjenbruk i 3D wireframe-overlegg med konturskiss og utvidingskonneksjon
- `geo/pen.js`: Eksporterer 16×16 heksadesimal penselrørselssti-projeksjon og beregning av overlappande intervall for nabostreg `writingSpan(from, to)`

## Teikning og shaderfragment (`draft/`)

- `draft/_.js`: Eksporterer samla dei delte drafteringstidene `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset` og `draftTrack`, dei delte ekstruderingskurvene (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), væskemeniskus (`MENISCUS`), subpikselsrålinjer (`HATCH`), farging av tynne mellomrom (`SPACER`), konturar (`PEN`), analytiske linjestykke (`SEGMENT`), kryssakser (`AXES`), teknisk rutenett (`GRID`), væskefylling (`LIQUID_FILL`), kontaktskugge (`CONTACT_SHADOW`) og tette smale kantavsluttningar (`SEAM_FADE`).
- `draft/stack.js`: Eksporterer rein berekingsfunksjon for stapeltrykk `stackPress`, berekner `[lower, upper, cap, impact]` nettoprom og dempa kontaktstøyt i topp-til-botn-rekkjefølgje, for gjenbruk i 3D-emblem og tekst-press
- `draft/letter.js`: Einig handtering av parameterforskyving for emblem og 3D-tegn (frå `YAW` til `PALETTE`), `paramsMake()`, `wordTheme()` og `themeApply()`, samt bølging, fokus og forskytingskonstanter
- `draft/enamel.js`: Eksporterer delte literalfarging, snittlinjer og heving WGSL-fragment for gjenbruk i [3D-emblem](../../../Word3d/i18n/zh/README.md) og [3D-tegn](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Eksporterer delte shaderfragment `ROTATE` og `BAND`
- Animasjonsframdrift, radiankonstantar og følgjefunksjonar finst i [ease](../../../ease/i18n/zh/README.md), importerast etter behov frå `../ease/_.js`

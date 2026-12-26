# Letvægtige WebGPU-runtimeprimitiver

Lette WebGPU-runtimeprimitiver til WebC 3D-ressourcer. Rene JS-moduler uden styles eller demos, understøtter direkte import pr. fil og tree-shake-optimering. Mappen er inddelt i tre niveauer efter ansvarsområde: kerne-runtime i roden, `geo/` geometri og stier, `draft/` tegning, farvepaletter og shader-fragmenter.

## Kerne-runtime (rod-niveau)

- `_.js`: Udfører `mount(host, init)` (styrer adapter, enhed, enhedstab, asynkron keep-alive, `onLeave`-faldgrube og idempotent afmontage) og `observe(host, onState)` (faster overvågning af visningsvinduets synlighed, side skjult, zoom og reduceret bevægelse)
- `scope.js`: Udfører stakbaseret (LIFO) ressource-scope-fabriksfunktion, returnerer `[own, slot, dispose, guard]`, håndterer rollback ved asynkron initieringsfejl, udskiftning af mutabel enkeltressource-slot med frigivelse og øjeblikkelig destruering af nye ressourcer efter afmontering
- `loop.js`: Udfører drivloop og konstanter `READY`, `SKIP`, `STOP`, `NEXT`, samlet styring af `requestAnimationFrame`, slumretimers vågning, pause for reduceret bevægelse (kan slåes fra eksplicit med `pause_reduced`) og klarhedstilstandsskift
- `point.js`: Udfører `pointHost`, `pointDoc`, `ndcOf` og `pointNdc`, baseret på `dom/point.js` genbruges globale pegeventer, hvert frame samles til én enkelt layoutlæsning, og fokus-tab, forladelse samt visningsvinduændring reset behandles samlet
- `gpu.js`: Udfører `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (automatisk destruering af tekstur ved upload-fejl), `canvasRelease` (nulstiller midlertidigt 2D-canvas for at fremme WebKit-tidlig genoptagelse), `pixelScale`, `dirtySync`, `canvasSize` og `contextInit`
- `pipeline.js`: Eksporterer `ADDITIVE`, `solidPipeline` (multisamplede dybdepipeline), `flatPipeline` (bufferløs ensample-plan pipeline) og `quadPipeline` (ensample partikel/fullscreen triangelbåndspipeline)
- `solid.js`: Kapsler enkeltindex-mesh (sammenfletet til én `GPUBuffer`) og multisample rendering-kanal med enkelt uniform-blok, sikrer intern initieringsrollback og idempotent frigivelse via `scope.js`, returnerer `[draw, stop, drop]`
- `target.js`: Styrer genbrugbare multisample farve/dybde-attachments, frigiver og opretter automatisk ved indtræden i planfase eller størrelsesændring, ruller automatisk tilbage eksisterende attachments ved allokationsfejl
- Kombineret lytning af node offscreen og sides afmontering `onDetach`, `onLeave` – se `detach.js` i [dom](../../../dom/i18n/zh/README.md)

## Geometri og stier (`geo/`)

- `geo/strip.js`: Samler trekantstrimler via degenererede trekanter, undgår Safaris problem med `0xffff`-genstartsindeks der forårsager bortkastning af hele tegningen
- `geo/svgPath.js`: Eksporterer `strokePath`, `tracePath`, `contourSpans` og `extrudeRibs` til genbrug af konturstroking og ekstrusionslinjer i 3D-wireframe-overlay'et
- `geo/pen.js`: Eksporterer 16×16-hexadecimale skriftfølge-baneprojektioner og beregning af overlæsningsintervaller for nabostroger `writingSpan(from, to)`

## Tegning og shader-fragmenter (`draft/`)

- `draft/_.js`: Samlet eksport af fælles tegningstid `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, fælles ekstrusionskurver (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), fladebølger (`MENISCUS`), subpixel-skråstreg (`HATCH`), tyndt sandwich-lag shading (`SPACER`), stroking (`PEN`), analysesegmenter (`SEGMENT`), kors-koordinataksler (`AXES`), teknisk raster (`GRID`), fladefylde (`LIQUID_FILL`), kontaktskygge (`CONTACT_SHADOW`) og tæt indsnævret kant (`SEAM_FADE`)
- `draft/stack.js`: Eksporterer ren beregningsfunktion for lagpressen `stackPress`, der i top-til-bund-rækkefølge beregner `[lower, upper, cap, impact]` nettoafstand og dempet kontaktstød til genbrug i 3D-emblemer og teksttrykning
- `draft/letter.js`: Samler parameterforskydninger for logotyper og 3D-tekst (`YAW` til `PALETTE`), `paramsMake()`, `wordTheme()` og `themeApply()` samt konstanter for bølger, fokus og faseforskydning
- `draft/enamel.js`: Eksporterer fælles glaseret shading, profillinjer og løft-WGSL-fragmenter til genbrug i [3D-logotyper](../../../Word3d/i18n/zh/README.md) og [3D-tekst](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Eksporterer fælles shader-fragmenter `ROTATE` og `BAND`
- Animationens fremgang, radiankonstanter og følg-funktioner findes i [ease](../../../ease/i18n/zh/README.md), importeres efter behov fra `../ease/_.js`

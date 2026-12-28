# Letvægtige WebGPU-runtimeprimitiver

Lette WebGPU-runtimeprimitiver til WebC 3D-ressourcer. Rene JS-moduler uden styles eller demos, understøtter direkte import pr. fil og tree-shake-optimering. Mappen er inddelt i tre niveauer efter ansvarsområde: kerne-runtime i roden, `geo/` geometri og stier, `draft/` tegning, farvepaletter og shader-fragmenter.

## Kerne-runtime (rod-niveau)

- `_.js`: Udfører `mount(host, init)` (styrer adapter, enhed, enhedstab, asynkron keep-alive, `onLeave`-faldgrube og idempotent afmontage) og `observe(host, onState)` (faster overvågning af visningsvinduets synlighed, side skjult, zoom og reduceret bevægelse)
- `scope.js`: Udfører stakbaseret (LIFO) ressource-scope-fabriksfunktion, returnerer `[own, slot, dispose, guard]`, håndterer rollback ved asynkron initieringsfejl, udskiftning af mutabel enkeltressource-slot med frigivelse og øjeblikkelig destruering af nye ressourcer efter afmontering
- `loop.js`: Udfører drivloop og konstanter `READY`, `SKIP`, `STOP`, `NEXT`, samlet styring af `requestAnimationFrame`, slumretimers vågning, pause for reduceret bevægelse (kan slåes fra eksplicit med `pause_reduced`) og klarhedstilstandsskift
- `point.js`: Udfører `pointHost`, `pointDoc`, `ndcOf` og `pointNdc`, baseret på `dom/point.js` genbruges globale pegeventer, hvert frame samles til én enkelt layoutlæsning, og fokus-tab, forladelse samt visningsvinduændring reset behandles samlet
- `gpu.js`: Eksporterer `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (tildeler kun, når byteantal angives; uploader samtidig, når data angives), `frameMake` (deler uniform bundet til 0 og en enkelt submission), `attachMake`, `textureMake` (destruerer automatisk tekstur ved uploadfejl), `canvasRelease` (nulstiller det midlertidige 2D-canvas, så WebKit kan frigøre hukommelsen rettidigt), `pixelScale`, `dirtySync`, `canvasSize` og `contextInit`
- `pipeline.js`: Eksporterer `ADDITIVE`, `solidPipeline` (multisample-dybdepipeline), `flatPipeline` (ubuffret, ensamplet flad pipeline) og `quadPipeline` (ensamplet partikel/fuldskærms triangelbæltepipeline; for ikke-gennemsigtig output angives false for at deaktivere blanding)
- `solid.js`: Kapsler enkeltindex-mesh (sammenfletet til én `GPUBuffer`) og multisample rendering-kanal med enkelt uniform-blok, sikrer intern initieringsrollback og idempotent frigivelse via `scope.js`, returnerer `[draw, stop, drop]`
- `target.js`: For rent 2D-canvas bruges `flatTarget`, hvor der ikke tildes dybdeattachments. 3D-canvas håndterer genanvendelige farve- og dybdeattachments: ved ensampling skrives direkte til canvas, kun dybdeattachment tildes, ved overgang til fladt stadium eller størrelsesændring frigøres og genoprettes de automatisk, og ved tildelingsfejl rulleres de oprettede attachments automatisk tilbage
- Kombineret lytning af node offscreen og sides afmontering `onDetach`, `onLeave` – se `detach.js` i [dom](../../../dom/i18n/zh/README.md)

## Geometri og stier (`geo/`)

- `geo/strip.js`: Samler trekantstrimler via degenererede trekanter, undgår Safaris problem med `0xffff`-genstartsindeks der forårsager bortkastning af hele tegningen
- `geo/svgPath.js`: Eksporterer `strokePath`, `tracePath`, `contourSpans` og `extrudeRibs` til genbrug af konturstroking og ekstrusionslinjer i 3D-wireframe-overlay'et
- `geo/pen.js`: Eksporterer 16×16-hexadecimale skriftfølge-baneprojektioner og beregning af overlæsningsintervaller for nabostroger `writingSpan(from, to)`

## Tegning og shader-fragmenter (`draft/`)

- `draft/_.js`: Eksporterer samlet de delte tegningsvarigheder `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, delte ekstruderingskurver (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), meniskusbølger (`MENISCUS`), subpixellinjer (`HATCH`), tynd sandwich-skygning (`SPACER`), konturstreg (`PEN`), analytisk linjestykke (`SEGMENT`), kryds-koordinataks (`AXES`), teknisk grid (`GRID`), væskespejl-fyld (`LIQUID_FILL`), kontaktskygge (`CONTACT_SHADOW`) og tætsiddende smalt kantforløb (`SEAM_FADE`)
- `draft/stack.js`: Eksporterer ren beregningsfunktion for lagpressen `stackPress`, der i top-til-bund-rækkefølge beregner `[lower, upper, cap, impact]` nettoafstand og dempet kontaktstød til genbrug i 3D-emblemer og teksttrykning
- `draft/letter.js`: Samler parameterforskydninger for logotyper og 3D-tekst (`YAW` til `PALETTE`), `paramsMake()`, `wordTheme()` og `themeApply()` samt konstanter for bølger, fokus og faseforskydning
- `draft/enamel.js`: Eksporterer fælles glaseret shading, profillinjer og løft-WGSL-fragmenter til genbrug i [3D-logotyper](../../../Word3d/i18n/zh/README.md) og [3D-tekst](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Eksporterer fælles shader-fragmenter `ROTATE` og `BAND`
- Animationens fremgang, radiankonstanter og følg-funktioner findes i [ease](../../../ease/i18n/zh/README.md), importeres efter behov fra `../ease/_.js`

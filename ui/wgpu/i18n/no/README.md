# Lettvekts WebGPU-kjøretidsprimitiver

Lette WebGPU-runtimeprimanter for WebC 3D-ressurser. Rens JS-moduler uten stiler eller demoer, med direkte import per fil og tree-shaking. Mappen er delt i tre nivåer etter ansvarsområde: rotlags kjerneruntime, `geo/` geometri og stier, `draft/` tegning, fargepaletter og shader-fragmenter.

## Kjerneruntime (rotnivå)

- `_.js`: Eksporterer `mount(host, init)` (administrerer adapter, enheter, enhetstap, asynkron hold-lev, `onLeave`-trygghetsnett og idempotent avmontering) og `observe(host, onState)` (samlet overvåking av viewport-synlighet, side skjult, zoom og redusert bevegelse)
- `scope.js`: Eksporterer en LIFO-ressursscope-fabrikk som returnerer `[own, slot, dispose, guard]`, og samler håndtering av rollback ved mislykket asynkron initialisering, utskifting og frigjøring av variabelt enkeltressurs-slot og umiddelbar ødeleggelse av nye ressurser etter avmontering
- `loop.js`: Eksporterer drivsyklus og `READY`, `SKIP`, `STOP`, `NEXT`-konstanter, samt samlet administrasjon av `requestAnimationFrame`, vekking av hvilemodus-timer, pause for redusert bevegelse (kan avslås eksplicit via `pause_reduced`) og skifte av klarstatus
- `point.js`: Eksporterer `pointHost`, `pointDoc`, `ndcOf` og `pointNdc`, rebruker globale pekerhendelser via `dom/point.js`, slår sammen til ett layout-les per bilde og samlet håndtering av fokus tap, forlater og viewport endringer for nullstilling
- `gpu.js`: Eksporterer `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (automatisk ødeleggelse av tekstur ved mislykket opplasting), `canvasRelease` (nullstiller midlertidig 2D-kanvas for å fremme rettidig gjenbruk i WebKit), `pixelScale`, `dirtySync`, `canvasSize` og `contextInit`
- `pipeline.js`: Eksporterer `ADDITIVE`, `solidPipeline` (fleresamplings dybde-pipeline), `flatPipeline` (ubuffert en-sample flat pipeline) og `quadPipeline` (en-sample partikkel/fullskjerm triangelstripe-pipeline)
- `solid.js`: Kapsler inn en enkeltindeksert mesh (sammenføyet til én `GPUBuffer`) og en multisample-renderkanal med én uniform-blokk, med initieringsrollback og idempotent frigjøring via `scope.js` internt, returnerer `[draw, stop, drop]`
- `target.js`: Administrerer gjenbrukbare multisample farge/dybde-attachments, automatisk frigjør og bygger på nytt ved overgang til planar fase eller endring av størrelse, og automatisk rollback av opprettede attachments ved mislykket allokering
- Kombinert lytte på `onDetach` og `onLeave` for noder i avskjerming og sideavlasting – se `detach.js` i [dom](../../../dom/i18n/zh/README.md)

## Geometri og stier (`geo/`)

- `geo/strip.js`: Setter sammen trekantskjørt med degenerative trekanter for å unngå at Safari forkylder hele tegningen når den møter `0xffff`-gjenstartindeks
- `geo/svgPath.js`: Eksporterer `strokePath`, `tracePath`, `contourSpans` og `extrudeRibs`, for gjenbruk av konturlinje og ekstrusjonsforbindelser i 3D-wireframe-ovrlegg
- `geo/pen.js`: Eksporterer 16×16-heksadesimal penselsekvens-sti-prosjeksjon og beregning av overlapping intervall mellom nabostrøk `writingSpan(from, to)`

## Tegning og shader-fragmenter (`draft/`)

- `draft/_.js`: Samlet eksport av delt tegningsvarighet `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, delt ekstrusjonskurve (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), meniskbølge (`MENISCUS`), subpixel-diagonalstrek (`HATCH`), tynn mellomromsfargelagning (`SPACER`), strek (`PEN`), analysestrek (`SEGMENT`), korsakser (`AXES`), ingeniørgrid (`GRID`), væskeflatefylling (`LIQUID_FILL`), kontaktskygge (`CONTACT_SHADOW`) og tett innsnevling (`SEAM_FADE`)
- `draft/stack.js`: Eksporterer ren beregningsfunksjon for pålegging `stackPress`, beregner netto mellomrom `[lower, upper, cap, impact]` i topp-til-bunn-rekkefølge og dempet kontaktimpuls, for gjenbruk i 3D-emblemer og teksttrykk
- `draft/letter.js`: Samlet parameteroffset for monogramer og 3D-tekst (`YAW` til `PALETTE`), `paramsMake()`, `wordTheme()` og `themeApply()`, samt bølge-, fokus- og avsmaktkonstanter
- `draft/enamel.js`: Eksporterer felles tekst-fargelagning, profilinje og heving WGSL-fragmenter for gjenbruk i [3D-monogram](../../../Word3d/i18n/zh/README.md) og [3D-tekst](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Eksporterer felles shader-fragmenter `ROTATE` og `BAND`
- Animasjonsprogresjon, radiankonstanter og følgingsfunksjoner – se [ease](../../../ease/i18n/zh/README.md), importer fra `../ease/_.js` etter behov

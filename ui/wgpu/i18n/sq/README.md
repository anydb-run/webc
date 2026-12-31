# Runtime WebGPU i lehtë: primitive

Runtime WebGPU me peshë të lehtë për pasuritë WebC 3D. Modulë të pastër JS, pa stila dhe pa demonstrime, mbështesin importin direkt sipas skedarit dhe optimizimin e tree-shaking. Direktiva ndahet sipas përgjegjësive në tre shtresa: runtime qendror në shtresën e rrënjës, `geo/` gjeometria dhe rrugët, `draft/` hartëzimi, paletat e ngjyrave dhe fragmentet e shader.

## Runtime qendror (shtresa e rrënjës)

- `_.js`: exporton `mount(host, init)` (administron adapterët, pajisjet, humbjen e pajisjes, ruajtjen asinkrone, rrjetin e sigurisë `onLeave` dhe shkarkimin idempotent) dhe `observe(host, onState)` (dëgjon në mënyrë të unifikuar dukshmërinë e pamjes, fshehjen e faqes, zmadhimin dhe efektet dinamike të reduktuara)
- `scope.js`: exporton fabrikën stack të mbivendosjes së burimeve, kthen `[own, slot, dispose, guard]`, trajton në mënyrë të unifikuar kthimin prapa te dështimi i inicializimit asinkron, zëvendësimin dhe çlirimin e vendit të vetëm të mutueshëm të burimit dhe shkatërrimin e menjëhershëm të burimeve të reja pas shkarkimit
- `loop.js`: exporton cikin shtytës dhe konstantet `READY`, `SKIP`, `STOP`, `NEXT`, administron në mënyrë të unifikuar `requestAnimationFrame`, zgjimimin e timerit të gjumit, pauzën e efekteve dinamike të reduktuara (mund të fikset qartë me `pause_reduced`) dhe ndërrimin e gjendjes së gatësisë
- `point.js`: exporton `pointHost`, `pointDoc`, `ndcOf` dhe `pointNdc`, bazuar në `dom/point.js` ripërdor ngjarjet globale të treguesit, i bashkon në një lexim të vetëm layout çdo kornizë dhe trajton në mënyrë të unifikuar humbjen e fokusit, largimin dhe rivendosjen ndaj ndryshimeve të pamjes
- `gpu.js`: eksporton `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (kur kalohet numri i bajteve, vetëm i alokon; kur kalohen të dhënat, ngarkon njëherësh), `frameMake` (uniformat të ndara në lidhjen 0 dhe një dorëzim i vetëm), `attachMake`, `textureMake` (në rast dështimi të ngarkimit, e shkatërron teksturën automatikisht), `canvasRelease` (e zeron kanvasin dy-dimensional të përkohshëm për t'u siguruar që WebKit ta rikthejë menjëherë), `pixelScale`, `dirtySync`, `canvasSize` dhe `contextInit`
- `pipeline.js`: eksporton `ADDITIVE`, `solidPipeline` (pipeline i thellësisë me shumëçirra), `flatPipeline` (pipeline i sipërfaqes me një çirrje pa bufer) dhe `quadPipeline` (pipeline i shiritit të trekëndëshave me një çirrje për grimca/ekran plot; kaloni false për dalje të opake për të çaktivuar përzierjen)
- `solid.js`: inkapsulon një rrjetë me indeks të vetëm (të bashkuar në një `GPUBuffer` të vetëm) dhe një kanal renderimi me shpallje shumëfishe dhe bllok uniform, brezisht përmes `scope.js` garanton kthimin prapa te inicializimi dhe çlirimin idempotent, kthen `[draw, stop, drop]`
- `target.js`: kanvasi dy-dimensional i pastër përdor `flatTarget` dhe nuk i alokon shtesat e thellësisë. Kanvasi tre-dimensional menaxhon shtesa të ripërdorshme ngjyre dhe thellësie; me një çirrje, shkruan drejtpërdrejt në kanvas dhe i alokon vetëm shtesat e thellësisë; kur hyn në fazën e sipërfaqes ose kur ndryshon përmasa, i liro dhe i rikonstruan automatikisht; në rast dështimi të alokimit, i kthen automatikisht shtesat e ndërtuara
- Për dëgjimin e kombinuar të largimit nga ekrani i nyjes dhe shkarkimit të faqes `onDetach`, `onLeave`, shih `detach.js` në [dom](../../../dom/i18n/zh/README.md)

## Gjeometria dhe rrugët (`geo/`)

- `geo/strip.js`: lidh brezat trekëndorë përmes trekëndëshave të degeneruar, shmang problemin e Safari-s ku indeksimi i ri me `0xffff` e hedh tërë rrugimin
- `geo/svgPath.js`: exporton `strokePath`, `tracePath`, `contourSpans` dhe `extrudeRibs`, për ripërdorimin e vizatimit të kontureve dhe lidhjeve të shtrirjes në shtresën e mbivendosur të wireframe 3D
- `geo/pen.js`: exporton projektimin e rrugëve të rendit të shkrimit heksadecimor 16×16 dhe llogaritjen e intervaleve të mbivendosjes së shkrimeve fqinje `writingSpan(from, to)`

## Hartëzimi dhe fragmentet e shader (`draft/`)

- `draft/_.js`: Eksporton në mënyrë të unifikuar kohëzgjatjen e përbashkët të vizatimit (`DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`), kurbe shtrirjeje të përbashkëta (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), valëzime sipërfaqeje lëngji (`MENISCUS`), rrallim diagonal subpikselor (`HATCH`), ngjyrosje shtrese halle ndarëse (`SPACER`), konturim (`PEN`), segmente analize (`SEGMENT`), boshthe kryqi (`AXES`), rrjetë inxhinierike (`GRID`), mbushje sipërfaqeje lëngji (`LIQUID_FILL`), hije kontakti (`CONTACT_SHADOW`) dhe zbehje skajeje ngushtë bashkimi (`SEAM_FADE`)
- `draft/stack.js`: exporton funksionin e pastër llogaritës të mbivendosjes së shtypjes `stackPress`, llogaron sipas rendit nga lart në poshtë `[lower, upper, cap, impact]` distancën e pastër dhe goditjen e dëmtuar të kontaktit, për ripërdorim në shtypjen e logove dhe teksteve 3D
- `draft/letter.js`: zhvendosjet e parametreve të logotipave dhe teksteve me thellësi (`YAW` deri në `PALETTE`), `paramsMake()`, `wordTheme()` dhe `themeApply()`, si dhe konstantet e valës, fokubit dhe zhvendosjes kohore
- `draft/enamel.js`: exporton fragmentet e përbashkëta WGSL të ngjyrosjes së sipërfaqes, vijave të prerjes dhe ngritjes, për ripërdorim në [Logotipet 3D](../../../Word3d/i18n/zh/README.md) dhe [Teksti 3D](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exporton fragmentet e përbashkëta të shader `ROTATE` dhe `BAND`
- Për progresin e animacionit, konstantet e radianëve dhe funksionin ndjekës, shihni [ease](../../../ease/i18n/zh/README.md), importohet sipas nevojës nga `../ease/_.js`

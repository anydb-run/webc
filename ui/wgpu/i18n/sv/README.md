# Lättviktiga WebGPU-kötidprimitiver

Lättviktiga WebGPU-runtimeprimitiver för WebC 3D-assetter. Renskodade JS-moduler utan styling eller demoer, med stöd för direktimport per fil och tree-shaking. Katalogen är uppdelad i tre nivåer efter ansvarsområde: rot-nivåns kärn-runtime, `geo/` geometri och vägar, `draft/` ritning, färgpaletter och shaderfragment.

## Kärn-runtime (rot-nivå)

- `_.js`: Exporterar `mount(host, init)` (hanterar adapter, enhet, enhetstappning, asynkron keep-alive, `onLeave`-säkerhetsnät och idempotent unmounting) samt `observe(host, onState)` (samlad lyssning på viewport-synlighet, sidodold, zoom och reducerade animationer)
- `scope.js`: Exporterar en LIFO-resursscope-fabrik som returnerar `[own, slot, dispose, guard]`, med samlad hantering av rollback vid asynkron initieringsfel, ersättning och frigörelse av muterbara en-resursslotar samt omedelbar skötsel av nya resurser efter unmounting
- `loop.js`: Exporterar drivloop och konstanterna `READY`, `SKIP`, `STOP`, `NEXT`, med samlad hantering av `requestAnimationFrame`, väckning av sovande timer, paus för reducerade animationer (kan explicit stängas av via `pause_reduced`) och växling av redo-status
- `point.js`: Exporterar `pointHost`, `pointDoc`, `ndcOf` och `pointNdc`, återanvänder globala pekarehändelser via `dom/point.js`, varje ram slås samman till en layoutläsning med samlad hantering av fokusförlust, lämnande och reset vid viewport-ändring
- `gpu.js`: Exporterar `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (automatisk skötsel av textur vid uppfelningsfel), `canvasRelease` (nollställer tillfällig 2D-kanvas för att främja WebKit:s minnesåtervinnning), `pixelScale`, `dirtySync`, `canvasSize` och `contextInit`
- `pipeline.js`: Exporterar `ADDITIVE`, `solidPipeline` (multisample-djuppipelinje), `flatPipeline` (obuffert enstake-sampling planpipelinje) och `quadPipeline` (enstake-sampling partikel/fullscreen trianguljänt-pipelinje)
- `solid.js`: Inkapslar en multiplikativrasteringskanal för enstaka indexat mesh (slaget samman till en enda `GPUBuffer`) med enstaka uniform-block, säkerställer internt initieringsrollback och idempotent frigörelse via `scope.js`, returnerar `[draw, stop, drop]`
- `target.js`: Hanterar återanvändbara multiplikativa färg/djup-attachmenter, automatisk frigörelse och ombyggnad vid övergång till planär fas eller storleksändring, automatisk rollback av redan skapade attachmenter vid allokeringssvikt
- Kombinerad lyssning på nod-offscreen och sidoutmountning `onDetach`, `onLeave` – se `detach.js` i [dom](../../../dom/i18n/zh/README.md)

## Geometri och vägar (`geo/`)

- `geo/strip.js`: Sätter ihop trianguljistor med degenererade trianglar, undviker Safari-problem där `0xffff`-restartindex orsakar att hela ritningen kasseras
- `geo/svgPath.js`: Exporterar `strokePath`, `tracePath`, `contourSpans` och `extrudeRibs`, för återanvändning av kontursträckning och utpressningslinjer i 3D-wireframe-överlägg
- `geo/pen.js`: Exporterar 16×16-hexadecimala streckordningsbanprojektioner och beräkning av överlappningsintervall mellan angränsande streck `writingSpan(from, to)`

## Ritning och shaderfragment (`draft/`)

- `draft/_.js`: Samlad exportering av delade ritningstider `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, delade utpressningskurvor (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), vättefältvågor (`MENISCUS`), subpixela diagonala linjer (`HATCH`), tunn lagerfärgning (`SPACER`), sträckning (`PEN`), analytiska linjestycken (`SEGMENT`), korsformade koordinataxlar (`AXES`), tekniskt rutnät (`GRID`), vättefält-fyllning (`LIQUID_FILL`), kontakt-skugga (`CONTACT_SHADOW`) och smal sömfade (`SEAM_FADE`)
- `draft/stack.js`: Exporterar ren beräkningsfunktion för stapeltryck `stackPress`, beräknar i topp-botten-ordning `[lower, upper, cap, impact]` nettoavstånd och dämpad kontaktimpuls, för återanvändning i 3D-logotyper och texttryck
- `draft/letter.js`: Samlade parametråtskifningar för logotyp och 3D-text (`YAW` till `PALETTE`), `paramsMake()`, `wordTheme()` och `themeApply()`, samt konstanter för våg, fokus och fasförskjutning
- `draft/enamel.js`: Exporterar delade WGSL-fragment för teckenytfärgning, tvärsnittslinjer och lyft, för återanvändning i [3D-logotyp](../../../Word3d/i18n/zh/README.md) och [3D-text](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Exporterar delade shaderfragment `ROTATE` och `BAND`
- Animeringsprogress, radiankonstanter och följfunktioner – se [ease](../../../ease/i18n/zh/README.md), importeras efter behov från `../ease/_.js`

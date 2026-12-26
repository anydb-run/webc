# Vieglas WebGPU izpildes vides primitīvas

Vieglieks WebGPU darbības laika primitīvu kopums WebC 3D resursiem. Tīri JS moduļi, bez stiliem un demonstrācijām, ar atbalstu tiešam importa iekļaušanai pēc faila un tree-shaking optimizācijai. Katalogs sadalīts trīs līmeņos pēc atbildības: saknes līmenī — kodarais darbības laiks, `geo/` — ģeometrija un ceļi, `draft/` — zīmēšana, krāsu paletes un fragmenta shaderu kodi.

## Kodarais darbības laiks (saknes līmenis)

- `_.js`: eksportē `mount(host, init)` (pārvalda adapteri, ierīci, ierīces zudumu, asinhrono uzturēšanu, `onLeave` drošības tīklu un idempotentu izkraušanu) un `observe(host, onState)` (vienota skata lauka redzamības, lapas slēpšanas, mērogošanas un samazinātas kustības efektu novērošana)
- `scope.js`: eksportē LIFO resursu darbības aprites fabriku, kas atgriež `[own, slot, dispose, guard]`, vienoti apstrādājot asinhronas inicializācijas kļūdas atcelšanu, maināmās vienas resursa slotu nomaiņas atbrīvošanu un izkraušanas pēc jaunu resursu nekavējoties iznīcināšanu
- `loop.js`: eksportē vadības ciklu un konstantes `READY`, `SKIP`, `STOP`, `NEXT`, vienoti pārvaldot `requestAnimationFrame`, guļoša taimera modināšanu, samazinātas kustības efektu apturēšanu (var eksplicīti izslēgt ar `pause_reduced`) un gatavības stāvokļa pārslēgšanu
- `point.js`: eksportē `pointHost`, `pointDoc`, `ndcOf` un `pointNdc`, balstoties uz `dom/point.js` globālo rādītāja notikumu atkārtotu lietošanu, katrā kadru apvieno vienā izkārtojuma lasīšanā un vienoti apstrādājot fokusa zudumu, aiziešanu un skata lauka maiņas atiestatīšanu
- `gpu.js`: eksportē `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (neveiksmīgas augšupielādes gadījumā tekstūra tiek automātiski iznīcināta), `canvasRelease` (pārejošais 2D kanvas tiek nulleināts, lai veicinātu WebKit savlaicīgu atbrīvošanu), `pixelScale`, `dirtySync`, `canvasSize` un `contextInit`
- `pipeline.js`: eksportē `ADDITIVE`, `solidPipeline` (daudzparaugu dziļuma pipeline), `flatPipeline` (nebūferēta vienkārtas paraugu plakana pipeline) un `quadPipeline` (vienkārta paraugu daļiņu/pilnekrāna trīsstūru joslas pipeline)
- `solid.js`: enkapselē viena indeksa režģa (apvienots vienā `GPUBuffer`) un viena uniforma bloka multisample renderēšanas kanālu, iekšpusē izmantojot `scope.js` inicializācijas atcelšanas un idempotas atbrīvošanas nodrošināšanai, atgriež `[draw, stop, drop]`
- `target.js`: pārvalda atkārtoti izmantojamus multisample krāsu/dziļuma pielikumus, pārejot plakana posmā vai izmēra izmaiņu gadījumā automātiski atbrīvo un atjauno, alokācijas kļūdas gadījumā automātiski atceļ jau izveidotus pielikumus
- Meģa atslēgšana no ekrāna un lapas izkraušanas kombinēta novērošana — `onDetach`, `onLeave` skatīt [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Ģeometrija un ceļi (`geo/`)

- `geo/strip.js`: trīsstūrju joslu savienošanu, izmantojot deģenerētus trīsstūrus, lai izvairītos no Safari problēmas, kurā `0xffff` atstartēto indeksu gadījumā tiek noraidīts viss zīmējums
- `geo/svgPath.js`: eksportē `strokePath`, `tracePath`, `contourSpans` un `extrudeRibs`, lai 3D stieņu pārklājuma slānis varētu atkārtoti izmantot kontūru aplīmēšanu un ekstrūzijas savienojošās līnijas
- `geo/pen.js`: eksportē 16×16 sešpadsmitnieka rakstīšanas secības ceļa projekciju un blakus esošo vilkumu pārklāšanās intervālu aprēķinu `writingSpan(from, to)`

## Zīmēšana un shaderu fragmenti (`draft/`)

- `draft/_.js`: vienoti eksportē kopīgu zīmēšanas ilgumu `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, kopīgu ekstrūzijas loku (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), šķidruma virsmas viļņus (`MENISCUS`), subpiksela šķērsliņijas (`HATCH`), plāna starpslāņa krāsojumu (`SPACER`), aplīmēšanu (`PEN`), analīzes nogabni (`SEGMENT`), krusteniskās koordinātu ass (`AXES`), inženiertehnikas režģi (`GRID`), šķidruma piepildījumu (`LIQUID_FILL`), kontakta ēnu (`CONTACT_SHADOW`) un šauru apdares pāreju (`SEAM_FADE`)
- `draft/stack.js`: eksportē tīras aprēķina pārklopēšanas funkciju `stackPress`, kas augšas uz leju secībā aprēķina `[lower, upper, cap, impact]` tīro starpumu un amortizēto kontakta triecienu, 3D logotipiem un teksta pārklopēšanai
- `draft/letter.js`: vienoti burtzīmju un 3D teksta parametru nobīdes (`YAW` līdz `PALETTE`), `paramsMake()`, `wordTheme()` un `themeApply()`, kā arī viļņu, fokusa un ritma nobīdes konstantes
- `draft/enamel.js`: eksportē kopīgus burtzīmes krāsojuma, šķēluma līniju un paceluma WGSL fragmentus [3D burtzīmei](../../../Word3d/i18n/zh/README.md) un [3D tekstam](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: eksportē kopīgus shaderu fragmentus `ROTATE` un `BAND`
- Animācijas progressa, radiāna konstantes un sekojošās funkcijas skatīt [ease](../../../ease/i18n/zh/README.md), importējot no `../ease/_.js` pēc vajadzības

# Vieglas WebGPU izpildes vides primitīvas

Vieglieks WebGPU darbības laika primitīvu kopums WebC 3D resursiem. Tīri JS moduļi, bez stiliem un demonstrācijām, ar atbalstu tiešam importa iekļaušanai pēc faila un tree-shaking optimizācijai. Katalogs sadalīts trīs līmeņos pēc atbildības: saknes līmenī — kodarais darbības laiks, `geo/` — ģeometrija un ceļi, `draft/` — zīmēšana, krāsu paletes un fragmenta shaderu kodi.

## Kodarais darbības laiks (saknes līmenis)

- `_.js`: eksportē `mount(host, init)` (pārvalda adapteri, ierīci, ierīces zudumu, asinhrono uzturēšanu, `onLeave` drošības tīklu un idempotentu izkraušanu) un `observe(host, onState)` (vienota skata lauka redzamības, lapas slēpšanas, mērogošanas un samazinātas kustības efektu novērošana)
- `scope.js`: eksportē LIFO resursu darbības aprites fabriku, kas atgriež `[own, slot, dispose, guard]`, vienoti apstrādājot asinhronas inicializācijas kļūdas atcelšanu, maināmās vienas resursa slotu nomaiņas atbrīvošanu un izkraušanas pēc jaunu resursu nekavējoties iznīcināšanu
- `loop.js`: eksportē vadības ciklu un konstantes `READY`, `SKIP`, `STOP`, `NEXT`, vienoti pārvaldot `requestAnimationFrame`, guļoša taimera modināšanu, samazinātas kustības efektu apturēšanu (var eksplicīti izslēgt ar `pause_reduced`) un gatavības stāvokļa pārslēgšanu
- `point.js`: eksportē `pointHost`, `pointDoc`, `ndcOf` un `pointNdc`, balstoties uz `dom/point.js` globālo rādītāja notikumu atkārtotu lietošanu, katrā kadru apvieno vienā izkārtojuma lasīšanā un vienoti apstrādājot fokusa zudumu, aiziešanu un skata lauka maiņas atiestatīšanu
- `gpu.js`: eksportē `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (pārskaitot baitu skaitu, tikai piešķir atmiņu; pārskaitot datus, vienlaikus augšupielādē), `frameMake` (koplieto uniformu ar saistījumu 0 un vienu nodošanu), `attachMake`, `textureMake` (augšupielādes neveiksmes gadījumā automātiski iznīcina tekstūru), `canvasRelease` (nullina pagaidu divdimensiju platni, lai WebKit to savlaicīgi atbrīvotu), `pixelScale`, `dirtySync`, `canvasSize` un `contextInit`
- `pipeline.js`: eksportē `ADDITIVE`, `solidPipeline` (vairāku paraugu dziļuma caurlaide), `flatPipeline` (plaknes caurlaide bez bufera ar vienu paraugu) un `quadPipeline` (daļiņu/pilnekrāna trīsstūru joslu caurlaide ar vienu paraugu; pārskaitot false necaurredzamai izvadei, izslēdz maisīšanu)
- `solid.js`: enkapselē viena indeksa režģa (apvienots vienā `GPUBuffer`) un viena uniforma bloka multisample renderēšanas kanālu, iekšpusē izmantojot `scope.js` inicializācijas atcelšanas un idempotas atbrīvošanas nodrošināšanai, atgriež `[draw, stop, drop]`
- `target.js`: tīri divdimensiju platnei izmanto `flatTarget`, nepiešķirot dziļuma pielikumu. Trīsdimensiju platne pārvalda atkārtoti izmantojamus krāsu un dziļuma pielikumus; ar vienu paraugu datus raksta tieši platnē un piešķir tikai dziļuma pielikumu. Pārejot uz plaknes posmu vai mainot izmēru, tie tiek automātiski atbrīvoti un pārbūvēti; piešķiršanas neveiksmes gadījumā jau izveidotie pielikumi tiek automātiski atcelti
- Meģa atslēgšana no ekrāna un lapas izkraušanas kombinēta novērošana — `onDetach`, `onLeave` skatīt [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Ģeometrija un ceļi (`geo/`)

- `geo/strip.js`: trīsstūrju joslu savienošanu, izmantojot deģenerētus trīsstūrus, lai izvairītos no Safari problēmas, kurā `0xffff` atstartēto indeksu gadījumā tiek noraidīts viss zīmējums
- `geo/svgPath.js`: eksportē `strokePath`, `tracePath`, `contourSpans` un `extrudeRibs`, lai 3D stieņu pārklājuma slānis varētu atkārtoti izmantot kontūru aplīmēšanu un ekstrūzijas savienojošās līnijas
- `geo/pen.js`: eksportē 16×16 sešpadsmitnieka rakstīšanas secības ceļa projekciju un blakus esošo vilkumu pārklāšanās intervālu aprēķinu `writingSpan(from, to)`

## Zīmēšana un shaderu fragmenti (`draft/`)

- `draft/_.js`: vienoti eksportē kopīgo zīmēšanas laiku `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, kopīgos izvirzīšanas līknes (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), šķidruma virsmas viļņus (`MENISCUS`), apakšpikseļu slīpētās līnijas (`HATCH`), plāno starpslāņa krāsojumu (`SPACER`), kontūru (`PEN`), analīzes segmentus (`SEGMENT`), krusta koordināšu asis (`AXES`), inženiertehnikas režģi (`GRID`), šķidruma pildījumu (`LIQUID_FILL`), kontaktienes ēnu (`CONTACT_SHADOW`) un šūnas šaurās malas pāreju (`SEAM_FADE`)
- `draft/stack.js`: eksportē tīras aprēķina pārklopēšanas funkciju `stackPress`, kas augšas uz leju secībā aprēķina `[lower, upper, cap, impact]` tīro starpumu un amortizēto kontakta triecienu, 3D logotipiem un teksta pārklopēšanai
- `draft/letter.js`: vienoti burtzīmju un 3D teksta parametru nobīdes (`YAW` līdz `PALETTE`), `paramsMake()`, `wordTheme()` un `themeApply()`, kā arī viļņu, fokusa un ritma nobīdes konstantes
- `draft/enamel.js`: eksportē kopīgus burtzīmes krāsojuma, šķēluma līniju un paceluma WGSL fragmentus [3D burtzīmei](../../../Word3d/i18n/zh/README.md) un [3D tekstam](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: eksportē kopīgus shaderu fragmentus `ROTATE` un `BAND`
- Animācijas progressa, radiāna konstantes un sekojošās funkcijas skatīt [ease](../../../ease/i18n/zh/README.md), importējot no `../ease/_.js` pēc vajadzības

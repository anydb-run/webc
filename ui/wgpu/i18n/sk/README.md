# Ľahké primitívy WebGPU runtime

Lehké prvoznaky WebGPU runtime pre 3D aktíva WebC. Čisté JS moduly, bez štýlov a dema, s podporou priameho importu podľa súboru a tree-shake optimalizácie. Adresár je rozdelený do troch vrstiev podľa zodpovednosti: jadrový runtime kôrovej vrstvy, `geo/` geometria a cesty, `draft/` výkres, palety farieb a fragmenty shaderov.

## Jadrový runtime (kôr)

- `_.js`: exportuje `mount(host, init)` (spravuje adaptér, zariadenie, stratu zariadenia, asynchrónny keep-alive, `onLeave` záchrannú sieť a idempotentné odpojenie) a `observe(host, onState)` (unifikované monitorovanie viditeľnosti viewportu, skrytie stránky, mierky a zmiernenie dynamických efektov)
- `scope.js`: exportuje LIFO továru rozsahu zdrojov, vracia `[own, slot, dispose, guard]`, unifikovane spracúva odvolanie pri zlyhaní asynchrónnej inicializácie, výmenu a uvoľnenie premenlivého jednozdrojového slotu a okamžité zničenie nového zdroja po odpojení
- `loop.js`: exportuje ovládací cyklus a konštanty `READY`, `SKIP`, `STOP`, `NEXT`, unifikovane spravuje `requestAnimationFrame`, prebudenie časovača spánku, pozastavenie pri zmiernených dynamických efektov (dá sa explicitne vypnúť cez `pause_reduced`) a prepínanie stavu pripravenosti
- `point.js`: exportuje `pointHost`, `pointDoc`, `ndcOf` a `pointNdc`, na základe `dom/point.js` znova využíva globálne udalosti ukazovateľa, každú snímku zlúčene do jedného čítania rozloženia a unifikovane spracúva stratu zamerania, opustenie a reset pri zmene viewportu
- `gpu.js`: exportuje `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (pri zlyhaní nahrania sa textúra automaticky zruší), `canvasRelease` (nulovanie dočasného 2D plátna pre urýchlenie uvoľnenia WebKitom), `pixelScale`, `dirtySync`, `canvasSize` a `contextInit`
- `pipeline.js`：vyváža `ADDITIVE`, `solidPipeline` (pipeline s viacnásobným vzorkovaním hĺbky), `flatPipeline` (rovinová pipeline bez buforu s jednovezorkovým režimom) a `quadPipeline` (pipeline s jednovezorkovým režimom pre častice / celoobrazovkový trojuholníkový pás)
- `solid.js`: kóže jedinú indexovanú mriežku (zlúčenú do jedného `GPUBuffer`) a multisamplové vykresľovacie kanály s jedným uniform blokom, vnútri cez `scope.js` zaisťuje odvolanie inicializácie a idempotentné uvoľnenie, vracia `[draw, stop, drop]`
- `target.js`: spravuje opätovne použiteľné multisamplové farbové/hĺbkové prílohy, pri prejdení do plochého štádia alebo zmene rozmerov automaticky uvoľní a prestaví, pri zlyhaní alokácie automaticky odvolá už vytvorené prílohy
- Kombinované monitorovanie odpojenia uzla od obrazovky a odpojenia stránky `onDetach`, `onLeave` viz [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Geometria a cesty (`geo/`)

- `geo/strip.js`: spája trojuholníkové pásy pomocou degenerovaných trojuholníkov, obchádza problém Safari pri stretnutí s `0xffff` reštart indexu a zahodení celého vykreslenia
- `geo/svgPath.js`: exportuje `strokePath`, `tracePath`, `contourSpans` a `extrudeRibs`, pre opätovné použitie obrysového ťahania a extruzných spojov v 3D výkresovej vrstve
- `geo/pen.js`: exportuje projekciu 16×16 šestnástkovej poradia tahov a výpočet prekrývajúcich sa intervalov susedných tahov `writingSpan(from, to)`

## Výkres a fragmenty shaderov (`draft/`)

- `draft/_.js`: unifikovane exportuje zdieľané dĺžky výkresových operácií `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, zdieľané extruzné krivky (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), vlny hladiny (`MENISCUS`), subpixelové šikmky (`HATCH`), farbenie tenkých vrstiev (`SPACER`), ťahanie (`PEN`), analytické úsečky (`SEGMENT`), krížové osi súradníc (`AXES`), technická mriežka (`GRID`), výplň hladiny (`LIQUID_FILL`), kontaktný tieň (`CONTACT_SHADOW`) a úzke doladenie hran (`SEAM_FADE`)
- `draft/stack.js`: exportuje čistú výpočtovú funkciu na prekrývanie `stackPress`, vypočítava v poradí odhora nadol `[lower, upper, cap, impact]` čistú medzeru a tlmený dopad kontaktu, pre opätovné použitie pri prekrývaní 3D loga a textu
- `draft/letter.js`: unifikované parametrické posuny pre logotyp a 3D text (`YAW` až `PALETTE`), `paramsMake()`, `wordTheme()` a `themeApply()`, ako aj konštanty vlny, zaostrenia a časového posunu
- `draft/enamel.js`: exportuje zdieľané WGSL fragmenty smaltového farbenia, zárezovej čiary a zdvihu, pre opätovné použitie v [3D logotyp](../../../Word3d/i18n/zh/README.md) a [3D text](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exportuje zdieľané fragmenty shaderov `ROTATE` a `BAND`
- Priebeh animácie, konštanty oblúkov a funkciu nasledovania nájdete v [ease](../../../ease/i18n/zh/README.md), importujte podľa potreby z `../ease/_.js`

# Ľahké primitívy WebGPU runtime

Lehké prvoznaky WebGPU runtime pre 3D aktíva WebC. Čisté JS moduly, bez štýlov a dema, s podporou priameho importu podľa súboru a tree-shake optimalizácie. Adresár je rozdelený do troch vrstiev podľa zodpovednosti: jadrový runtime kôrovej vrstvy, `geo/` geometria a cesty, `draft/` výkres, palety farieb a fragmenty shaderov.

## Jadrový runtime (kôr)

- `_.js`: exportuje `mount(host, init)` (spravuje adaptér, zariadenie, stratu zariadenia, asynchrónny keep-alive, `onLeave` záchrannú sieť a idempotentné odpojenie) a `observe(host, onState)` (unifikované monitorovanie viditeľnosti viewportu, skrytie stránky, mierky a zmiernenie dynamických efektov)
- `scope.js`: exportuje LIFO továru rozsahu zdrojov, vracia `[own, slot, dispose, guard]`, unifikovane spracúva odvolanie pri zlyhaní asynchrónnej inicializácie, výmenu a uvoľnenie premenlivého jednozdrojového slotu a okamžité zničenie nového zdroja po odpojení
- `loop.js`: exportuje ovládací cyklus a konštanty `READY`, `SKIP`, `STOP`, `NEXT`, unifikovane spravuje `requestAnimationFrame`, prebudenie časovača spánku, pozastavenie pri zmiernených dynamických efektov (dá sa explicitne vypnúť cez `pause_reduced`) a prepínanie stavu pripravenosti
- `point.js`: exportuje `pointHost`, `pointDoc`, `ndcOf` a `pointNdc`, na základe `dom/point.js` znova využíva globálne udalosti ukazovateľa, každú snímku zlúčene do jedného čítania rozloženia a unifikovane spracúva stratu zamerania, opustenie a reset pri zmene viewportu
- `gpu.js`: exportuje `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (ak sa prenesie počet bajtov, iba sa alokuje; ak sa prenesú údaje, zároveň sa nahrajú), `frameMake` (zdieľa uniform viazaný na 0 a jedno odoslanie), `attachMake`, `textureMake` (pri zlyhaní nahrania automaticky zničí textúru), `canvasRelease` (vynuluje dočasné 2D plátno, aby WebKit včas uvoľnil pamäť), `pixelScale`, `dirtySync`, `canvasSize` a `contextInit`
- `pipeline.js`: exportuje `ADDITIVE`, `solidPipeline` (pipeline s viacerým vzorkovaním hĺbky), `flatPipeline` (rovinná pipeline s jedným vzorkovaním a bez vyrovnávacej pamäte) a `quadPipeline` (pipeline s jedným vzorkovaním pre častice / plnoobrazové trojuholníkové pásy; pre neprehľadný výstup sa prenesie `false`, čím sa vypne miešanie)
- `solid.js`: kóže jedinú indexovanú mriežku (zlúčenú do jedného `GPUBuffer`) a multisamplové vykresľovacie kanály s jedným uniform blokom, vnútri cez `scope.js` zaisťuje odvolanie inicializácie a idempotentné uvoľnenie, vracia `[draw, stop, drop]`
- `target.js`: čisto 2D plátno používa `flatTarget` a nealokuje hĺbkový prívesok. 3D plátno spravuje opakovateľne použiteľné farebné a hĺbkové prívesky; pri jednom vzorkovaní zapisuje priamo do plátna a alokuje iba hĺbkový prívesok. Pri prechode do rovinného režimu alebo zmene rozmerov sa automaticky uvoľnia a znova vytvoria; pri zlyhaní alokácie sa automaticky vykoná rollback už vytvorených príveskov.
- Kombinované monitorovanie odpojenia uzla od obrazovky a odpojenia stránky `onDetach`, `onLeave` viz [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Geometria a cesty (`geo/`)

- `geo/strip.js`: spája trojuholníkové pásy pomocou degenerovaných trojuholníkov, obchádza problém Safari pri stretnutí s `0xffff` reštart indexu a zahodení celého vykreslenia
- `geo/svgPath.js`: exportuje `strokePath`, `tracePath`, `contourSpans` a `extrudeRibs`, pre opätovné použitie obrysového ťahania a extruzných spojov v 3D výkresovej vrstve
- `geo/pen.js`: exportuje projekciu 16×16 šestnástkovej poradia tahov a výpočet prekrývajúcich sa intervalov susedných tahov `writingSpan(from, to)`

## Výkres a fragmenty shaderov (`draft/`)

- `draft/_.js`: Jednotne exportuje zdieľané trvanie schémy `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, zdieľané krivky výtlaku (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), vlničky hladiny kvapaliny (`MENISCUS`), podpixelové šrafovanie (`HATCH`), tieňovanie tenkej medzivrstvy (`SPACER`), obrys (`PEN`), analytické úsečky (`SEGMENT`), krížové súradnicové osi (`AXES`), inžinierska mriežka (`GRID`), vyplnenie hladiny kvapaliny (`LIQUID_FILL`), kontaktný tieň (`CONTACT_SHADOW`) a tesný úzky okrajový prechod (`SEAM_FADE`)
- `draft/stack.js`: exportuje čistú výpočtovú funkciu na prekrývanie `stackPress`, vypočítava v poradí odhora nadol `[lower, upper, cap, impact]` čistú medzeru a tlmený dopad kontaktu, pre opätovné použitie pri prekrývaní 3D loga a textu
- `draft/letter.js`: unifikované parametrické posuny pre logotyp a 3D text (`YAW` až `PALETTE`), `paramsMake()`, `wordTheme()` a `themeApply()`, ako aj konštanty vlny, zaostrenia a časového posunu
- `draft/enamel.js`: exportuje zdieľané WGSL fragmenty smaltového farbenia, zárezovej čiary a zdvihu, pre opätovné použitie v [3D logotyp](../../../Word3d/i18n/zh/README.md) a [3D text](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exportuje zdieľané fragmenty shaderov `ROTATE` a `BAND`
- Priebeh animácie, konštanty oblúkov a funkciu nasledovania nájdete v [ease](../../../ease/i18n/zh/README.md), importujte podľa potreby z `../ease/_.js`

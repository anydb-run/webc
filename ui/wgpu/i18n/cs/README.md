# Lehká WebGPU primitiva runtime

Lehká WebGPU runtime primitiva pro WebC 3D assety. Čisté JS moduly bez stylů ani dema, s podporou přímého importu podle souboru a tree-shaking optimalizace. Struktura katalogu je rozdělena podle odpovědnosti do tří vrstev: kořenová vrstva – jádro runtime, `geo/` – geometrie a cesty, `draft/` – kreslení, palety a shader fragmenty.

## Jádro runtime (kořenová vrstva)

- `_.js`: exportuje `mount(host, init)` (správa adaptéru, zařízení, ztráty zařízení, asynchronního keep-alive, bezpečnostní sítě `onLeave` a idempotentního odpojení) a `observe(host, onState)` (unifikované sledování viditelnosti viewportu, skrytí stránky, škálování a redukcí dynamických efektů)
- `scope.js`: LIFO továrna na resource scope, vrací `[own, slot, dispose, guard]`, unifikovaně zpracovává odvolání při selhání asynchronní inicializace, uvolnění při náhradě v měničím slotu jediného zdroje a okamžité zničení nových zdrojů po odpojení
- `loop.js`: exportuje ovládací smyčku a konstanty `READY`, `SKIP`, `STOP`, `NEXT`, unifikovaně spravuje `requestAnimationFrame`, probuzení spícího časovače, pauzu při redukcích dynamických efektů (lze explicitně vypnout přes `pause_reduced`) a přepínání stavu připravenosti
- `point.js`: exportuje `pointHost`, `pointDoc`, `ndcOf` a `pointNdc`, na základě `dom/point.js` využívá globální události ukazatele, každou snímek slučuje do jednoho čtení layoutu a unifikovaně zpracovává ztrátu fokusu, odchod a reset při změně viewportu
- `gpu.js`: exportuje `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (při předání počtu bajtů pouze alokuje, při předání dat zároveň nahrává), `frameMake` (sdílené uniformy vazby 0 a jedno odeslání), `attachMake`, `textureMake` (při neúspěchu nahrávání se textura automaticky zničí), `canvasRelease` (nulování dočasného 2D plátna pro včasné uvolnění paměti ve WebKitu), `pixelScale`, `dirtySync`, `canvasSize` a `contextInit`
- `pipeline.js`: exportuje `ADDITIVE`, `solidPipeline` (pipeline s multisamplingem a hloubkovým bufferem), `flatPipeline` (pipeline bez bufferů s jedním vzorkem) a `quadPipeline` (pipeline s jedním vzorkem pro částečky/plnoobrazovkové trojúhelníkové pásy, pro neprůhledný výstup se předá false pro vypnutí smíšení)
- `solid.js`: inkapsuluje multisample renderovací kanál pro mřížku s jedním indexováním (sloučenou do jediného `GPUBuffer`) a jedním uniform blokem, interně zajišťuje odvolání inicializace a idempotentní uvolnění přes `scope.js`, vrací `[draw, stop, drop]`
- `target.js`: pro čistě 2D plátno se používá `flatTarget`, nealokují se hloubkové přílohy. 3D plátno spravuje znovu použitelné barevné a hloubkové přílohy; při jednom vzorku se píše přímo do plátna a alokuje se pouze hloubková příloha; při přechodu do ploché fáze nebo změně rozměrů se automaticky uvolní a přestaví; při selhání alokace se automaticky vrátí již vytvořené přílohy
- Kombinované sledování `onDetach` a `onLeave` pro odpojení uzlu od obrazovky a odpojení stránky viz `detach.js` v [dom](../../../dom/i18n/zh/README.md)

## Geometrie a cesty (`geo/`)

- `geo/strip.js`: spojuje trojúhelníkové pásy pomocí degenerovaných trojúhelníků, obejde problém Safari, kdy při setkání s restartovacím indexem `0xffff` zahodí celé vykreslení
- `geo/svgPath.js`: exportuje `strokePath`, `tracePath`, `contourSpans` a `extrudeRibs`, slouží k opětovnému použití obrysového obrysu a extrusních spojů v 3D drátěném překryvném vrstvu
- `geo/pen.js`: exportuje projekci 16×16 šestnáctkové pořadí tahů a výpočet překrývajících se úseků sousedních tahů `writingSpan(from, to)`

## Kreslení a shader fragmenty (`draft/`)

- `draft/_.js`: Jednotně exportuje sdílenou dobu krejování `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, sdílené křivky extruze (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), vlnky hladiny (`MENISCUS`), subpixelové diagonální linky (`HATCH`), stínění tenké mezivrstvy (`SPACER`), obrysovou linku (`PEN`), analytické úsečky (`SEGMENT`), křížové souřadnicové osy (`AXES`), technickou mřížku (`GRID`), výplň hladiny (`LIQUID_FILL`), kontaktní stín (`CONTACT_SHADOW`) a úzké přiléhavé dokončení krajů (`SEAM_FADE`).
- `draft/stack.js`: exportuje čistě výpočtovou funkci pro překrytí `stackPress`, v pořadí shora dolů počítá `[lower, upper, cap, impact]` čistý odstup a tlumený kontaktní náraz, slouží k opětovnému použití pro 3D odznaky a textové tlakové spojení
- `draft/letter.js`: unifikované parametrické ofsety loga a reliéfního textu (od `YAW` do `PALETTE`), `paramsMake()`, `wordTheme()` a `themeApply()`, jakož i konstanty pro vlnu, fokus a časové posuny
- `draft/enamel.js`: exportuje sdílené WGSL fragmenty pro zbarvení povrchu, řezové čáry a zvednutí, slouží k opětovnému použití v [reliéfním logu](../../../Word3d/i18n/zh/README.md) a [reliéfním textu](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: exportuje sdílené shader fragmenty `ROTATE` a `BAND`
- Animace průběhu, konstanty radiánů a funkce sledování viz [ease](../../../ease/i18n/zh/README.md), importujte z `../ease/_.js` podle potřeby

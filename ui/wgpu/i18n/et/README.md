# Kerge WebGPU runtimei primitiivid

Kerge WebGPU ajundiprimtiivid WebC 3D-assetide jaoks. Puhtad JS-moodulid, ilma stiilide ja demoeta, toetab failipõhist otseimporti ja tree-shakingu. Kaust on vastavalt vastutuseks jaotatud kolm kihti: juurkihi põhi-ajund, `geo/` geomeetria ja trajektoorid, `draft/` kavandamine, värvipaletid ja shaderi lõigud

## Põhi-ajund (juurkiht)

- `_.js`: Ekspordib `mount(host, init)` (haldab adapterit, seadet, seadme kadu, asünkroonse eluhoidmist, `onLeave` turvavõrgu ja idempotentset lahtivormimist) ning `observe(host, onState)` (unifitseeritud seire vaateakna nähtavuse, lehe varjamise, skala ja vähendatud dünaamika efektide jälgimiseks)
- `scope.js`: Ekspordib LIFO (viimane sisse – esimene välja) resursssuhte tootja, nastab `[own, slot, dispose, guard]`, ühtselt käsitleb asünkroonse initialiseerimise ebaõnnestumisel tagasirolli, muutuva ühe resurssepa vahetamisel vabastamist ja lahtivormimise järgsel uue resursse kohest hävitamist
- `loop.js`: Ekspordib juht-tsükli ja konstandid `READY`, `SKIP`, `STOP`, `NEXT`, ühtselt haldab `requestAnimationFrame`, pausis taimeri ärkajatamist, vähendatud dünaamika efektide pausimist (on võimalik lülitada välja `pause_reduced` abiga) ja valmisoleku oleku lülitamist
- `point.js`: Ekspordib `pointHost`, `pointDoc`, `ndcOf` ja `pointNdc`, `dom/point.js` alusel taaskasutab globaalseid näitajasündmusi, iga raam kokku ühendatult üks paigutuse lugemine ning ühtselt käsitleb fookuse kaotust, lahkumist ja vaateakna muutuse taastumist
- `gpu.js`: eksportib `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (baidi arvu korral ainult eraldab, andmete korral laeb need ka üles), `frameMake` (jagab sideme 0 ühtlasi ühe esitusega), `attachMake`, `textureMake` (laadimise ebaõnnestumisel hävitab automaatselt tekstuurid), `canvasRelease` (nullib ajutise kahemõõtmelise lõuendi, et WebKit saaks selle õigel ajal vabastada), `pixelScale`, `dirtySync`, `canvasSize` ja `contextInit`
- `pipeline.js`: eksportib `ADDITIVE`, `solidPipeline` (mitmikproovimisega sügavusliin), `flatPipeline` (puhvrita üheprooviline tasapinnaliin) ja `quadPipeline` (üheprooviline osakeste/täisekraani kolmnurkriba liin; läbipaistmatu väljundi korral edastage false, et keelata segamine)
- `solid.js`: Pakendab ühe indeksitud võrgu (liidetud üheks `GPUBuffer`) ja ühe uniformi ploki mitmekordse samplevõime renderduskanalit, seesmiselt `scope.js` kaudu tagab initialiseerimise tagasirolli ja idempotse vabastamist, nastab `[draw, stop, drop]`
- `target.js`: puhtalt kahemõõtmelise lõuendi puhul kasutatakse `flatTarget` ega eraldata sügavusmanust. Kolmemõõtmelise lõuendi puhul haldetakse korduskasutatavaid värvus- ja sügavusmanuseid; üheproovilise režiimi korral kirjutatakse otse lõuendile, eraldatakse ainult sügavusmanus. Tasapinnalisele etapile üleminekul või suuruse muutumisel vabastatakse ja taastatakse need automaatselt; eraldamise ebaõnnestumisel tagastatakse juba loodud manused automaatselt.
- Sõlme ekraaniväljasoleku ja lehe lahtivormimise ühendatud seire: `onDetach`, `onLeave` – vt [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Geomeetria ja trajektoorid (`geo/`)

- `geo/strip.js`: Liidab kolmnurga riba degenereerinud kolmnurgate abil, vältides Safari `0xffff` indeksitaaste korral kogu joonistuse kaotuse
- `geo/svgPath.js`: Ekspordib `strokePath`, `tracePath`, `contourSpans` ja `extrudeRibs`, et 3D traatkarkassi kattekiht saaks taaskasutada kontuuri joonistamist ja ekstruusiooni ühendusi
- `geo/pen.js`: Ekspordib 16×16 heksadaandmesüsteemi kava-järjekorra trajektoori projektsiooni ja kõrvuti olevate kopsede kattumise vahemike arvutamise `writingSpan(from, to)`

## Kavandamine ja shaderi lõigud (`draft/`)

- `draft/_.js`: eksportib ühtselt jagatud joonestusaja `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, jagatud väljaulatamiskõverad (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), vedeliku pinna lainetus (`MENISCUS`), alampikslised kaldjooned (`HATCH`), õhukese vahekihi varjestus (`SPACER`), kontuurjooned (`PEN`), analüütilised joonelõigud (`SEGMENT`), ristkoordinaadistikud (`AXES`), tehniline võre (`GRID`), vedeliku täide (`LIQUID_FILL`), kontaktvarjundus (`CONTACT_SHADOW`) ja kitsa serva sulandumine (`SEAM_FADE`)
- `draft/stack.js`: Ekspordib puhtalt arvutusliku ülestükitamise funktsiooni `stackPress`, arvutab ülevalt alla `[lower, upper, cap, impact]` netovahemiku ja demperdatud kontaktlöögise, et 3D märge ja teksti survekokkupandust saaks taaskasutada
- `draft/letter.js`: Ühendatud märge ja 3D teksti parameetri nihked (`YAW` kuni `PALETTE`), `paramsMake()`, `wordTheme()` ja `themeApply()`, samuti lainete, fookuse ja nihke konstandid
- `draft/enamel.js`: Ekspordib ühised märje pinnavärvimise, profiiljooned ja tõstetud WGSL lõigud, et [3D märge](../../../Word3d/i18n/zh/README.md) ja [3D tekst](../../../Text3d/i18n/zh/README.md) saaksid neid taaskasutada
- `draft/wgsl.js`: Ekspordib ühised shaderi lõigud `ROTATE` ja `BAND`
- Animatsiooni edenemine, radiaanikonstandid ja jäljitamisfunktsioonid – vt [ease](../../../ease/i18n/zh/README.md); impordi vajadusel `../ease/_.js`-st

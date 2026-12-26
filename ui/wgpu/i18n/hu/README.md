# Könnyűsúlyú WebGPU futásidejű primitívek

WebC 3D-es kincsekhez készült enyhű WebGPU futtatható keret primitívjei. Tiszta JS-modul, stílus- és demó nélkül, fálonkénti közvetlen importtal és tree-shake támogatással. A könyvtár felelősségi körök szerint három rétegre tagolódik: gyökérben a futtatható keret, `geo/`-ben geometria és útvonalak, `draft/`-ban rajzolás, színpaletták és shader-fragmentumok.

## Futtatható keret (gyökér)

- `_.js`: exportálja a `mount(host, init)`-t (kezelő, eszköz, eszköz elvesztése, aszinkron keep-alive, `onLeave` biztonsági háló és idempotens szétterhelés kezelése) és az `observe(host, onState)`-t (unifikált figyelés a viewport láthatóságára, az oldal rejtett állapotára, a zoomra és a csökkentett dinamikus effektusokra)
- `scope.js`: LIFO erőforrás-tartomány gyáregységet exportál, `[own, slot, dispose, guard]`-t ad vissza, egységesen kezeli az aszinkron inicializációs hiba visszaállítást, a módosítható egyerőforrású slot cseréjénél történő felszabadítást és a leválasztás utáni új erőforrások azonnali megsemmisítését
- `loop.js`: exportálja a vezérlő ciklust és a `READY`, `SKIP`, `STOP`, `NEXT` konstansokat, egységesen kezeli a `requestAnimationFrame`-t, a szunnyaló időzítő ébresztését, a csökkentett dinamikus effektusok szüneteltetését (amelyt a `pause_reduced`-al explicit módon le lehet tiltani) és az előkészült állapotváltást
- `point.js`: exportálja a `pointHost`, `pointDoc`, `ndcOf` és `pointNdc`-t, a `dom/point.js`-en alapuló globális pointer események újrafelhasználásával, keretenként egyetlen layout-olvasásra összefogva, egységesen kezeli az elhomosodást, az elhagyást és a viewport-változás alatti resetet
- `gpu.js`: exportálja a `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (feltöltési hiba esetén automatikusan megsemmisíti a textúrát), `canvasRelease` (zérusra állítja az ideiglenes 2D vásznat, hogy a WebKit időben felszabadítsa), `pixelScale`, `dirtySync`, `canvasSize` és `contextInit`
- A `pipeline.js` exportálja: `ADDITIVE`, `solidPipeline` (többmintás mélység-pipeline), `flatPipeline` (puffermentes, egymintás sík pipeline) és `quadPipeline` (egymintás részecske / teljes képernyős háromszögsáv-pipeline)
- `solid.js`: egyetlen indexelt hálót (egyetlen `GPUBuffer`-be egyesítve) és egyetlen uniform blokkos többsampelos rendercsatornát csomagol, belsőleg a `scope.js`-on keresztül biztosítja az inicializációs visszaállítást és az idempotens felszabadítást, `[draw, stop, drop]`-t ad vissza
- `target.js`: az újrahasznosítható többsampelos szín-/mélység-csatolásokat kezeli, a sík fázisba lépéskor vagy méretváltozáskor automatikusan felszabadítja és újjáépíti őket, allokációs hiba esetén automatikusan visszaállítja a már létesített csatolásokat
- A csomópont képernyő alatti és az oldal szétterhelésének kombinált figyelése, a `onDetach`, `onLeave` – lásd a [dom](../../../dom/i18n/zh/README.md) `detach.js`-ét

## Geometria és útvonalak (`geo/`)

- `geo/strip.js`: degenerált háromszögekkel köti össze a háromszögcsíkot, elkerülve a Safari `0xffff` index-újraindításakor fellépő teljes rajz eldobási problémát
- `geo/svgPath.js`: exportálja a `strokePath`, `tracePath`, `contourSpans` és `extrudeRibs`-t, a 3D keretvonal-réteg kontúrcsatolás és extrúziós vonalak újrafelhasználásához
- `geo/pen.js`: 16×16-os hexadecimális írássori útvonal-projekciót és a szomszédos vonások átfedési intervallumainak számítását exportálja: `writingSpan(from, to)`

## Rajzolás és shader-fragmentumok (`draft/`)

- `draft/_.js`: egységesen exportálja a megosztott rajzolási időtartamot (`DRAFT_DURATION`), a `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`-t, a megosztott extrúziós görbét (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), a folyadékfelszini hullámot (`MENISCUS`), a szubpixeles átlós vonalat (`HATCH`), a vékony töltel árnyékolását (`SPACER`), a vonalat (`PEN`), az elemzési vonast (`SEGMENT`), a kereszt koordinátatengelyeket (`AXES`), a mérnöki rácsot (`GRID`), a folyadék töltetet (`LIQUID_FILL`), a kontaktus árnyékot (`CONTACT_SHADOW`) és a szorosan illeszkedő szél-elhalványítást (`SEAM_FADE`)
- `draft/stack.js`: tiszta számítási torlódási függvényt exportál: `stackPress`, felülről lefelé sorrendben számítja ki a `[lower, upper, cap, impact]` nettó távolságot és a dempferelt érintkezési ütközést, 3D jelvények és szövegek nyomásának újrafelhasználásához
- `draft/letter.js`: egységesíti a monogram és a 3D szöveg paraméter-eltolásait (`YAW`-tól `PALETTE`-ig), a `paramsMake()`, `wordTheme()` és `themeApply()` függvényeket, valamint a hullám-, fókusz- és stagger-konstansokat
- `draft/enamel.js`: megosztott felületi színezést, metszvonalat és emelkedési WGSL-fragmentumokat exportál, a [3D monogram](../../../Word3d/i18n/zh/README.md) és a [3D szöveg](../../../Text3d/i18n/zh/README.md) újrafelhasználásához
- `draft/wgsl.js`: megosztott shader-fragmentumokat exportál: `ROTATE` és `BAND`
- Animációs haladás, radiános konstansok és követési függvények: lásd [ease](../../../ease/i18n/zh/README.md), igény szerint importálható a `../ease/_.js`-ból

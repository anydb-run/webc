# Maldenpeza WebGPU-rulta primumaro

Leta WebGPU-runt-primoj por WebC 3D-aktivoj. Puraj JS-moduloj, sen stilo kaj sen demonstracio, kun apogo de rektaj enporto laŭ dosiero kaj arbo-ŝuado. La katalogo estas dividita laŭ respondeblo en tri nivelojn: raiza nivelo (kerna ruinto), `geo/` (geometrio kaj vojoj), `draft/` (desegnaĵo, kolorpaletoj kaj ŝadilfragmentoj).

## Kerna ruinto (raiza nivelo)

- `_.js`: Ekportas `mount(host, init)` (administras adaptilon, aparaton, aparatperdon, asinĝan vivtenon, `onLeave` sekureton kaj idempotentan forŝovadon) kaj `observe(host, onState)` (kunige aŭskultas vidfenestran videblecon, paĝan kaŝon, zoman ŝanĝon kaj reduktitan dinamikon)
- `scope.js`: Ekportas LIFO resursan akvit-fabrikon, kiu revenas `[own, slot, dispose, guard]`, kunige traktas asinĝan initilan malsukcesan rolon, ŝanĝeblan unu-resursan slot-anstataŭon kaj liberigon, kaj post forŝovado tujan detruon de novaj resursoj
- `loop.js`: Ekportas ruintan cirkion kaj la konstantojn `READY`, `SKIP`, `STOP`, `NEXT`, kunige adminstras `requestAnimationFrame`, dorman tempigilan vekadon, reduktitan dinamikon paŭzon (eblas per `pause_reduced` ekskluzive fermiti) kaj stat-ŝanĝon de pretiĝo
- `point.js`: Ekportas `pointHost`, `pointDoc`, `ndcOf` kaj `pointNdc`, baze sur `dom/point.js` reuzas globalajn pointer-eventojn, ĉiu kadro kombinas al unufoja aranĝa legado kaj kunige traktas malfokuson, foriradon kaj vidfenestran ŝanĝon de reveno
- `gpu.js`: Ekportas `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (supra malsukceso aŭtomate detruas la teksturaton), `canvasRelease` (nuligas provizoran 2D-kanvason por stimuli WebKit tempestan rekuperadon), `pixelScale`, `dirtySync`, `canvasSize` kaj `contextInit`
- `pipeline.js`：eksporti `ADDITIVE`, `solidPipeline` (plurfoja profundeca kanalo), `flatPipeline` (senmemoruja unufoja plata kanalo) kaj `quadPipeline` (unufoja partikula/plenekrana triaŭla zona kanalo)
- `solid.js`: Enkapsulas unuindeksan krabon (kombinitan al unu `GPUBuffer`) kaj unu-uniform-blokan multisamplean renderan kanalon, interne per `scope.js` garantias initilan rolon kaj idempotentan liberigon, revenas `[draw, stop, drop]`
- `target.js`: Administras reuzeblan multisamplean koloran/profundan aldonon, je eniro en planan fazon aŭ dimensio-ŝanĝon aŭtomate liberigas kaj rekonstruas, distribua malsukceso aŭtomate rolinas jam konstruitajn aldonojn
- Kombinatan aŭskultadon de nodoj forirantaj de ekrano kaj paĝa forŝovado per `onDetach`, `onLeave`, vidu `detach.js` en [dom](../../../dom/i18n/zh/README.md)

## Geometrio kaj vojoj (`geo/`)

- `geo/strip.js`: Per degenerajn triangulojn kunigas triangulajn ĉenojn, evitante la problemon kie Safari renkontante `0xffff` rekomencas la indekson kaj forigas la tutan desegnon
- `geo/svgPath.js`: Ekportas `strokePath`, `tracePath`, `contourSpans` kaj `extrudeRibs`, por tri-dimensia kadratura supermetita tavolo reuzi konturajn strikojn kaj ekstrapolajn ligliniojn
- `geo/pen.js`: Ekportas 16×16 sesdekadajn pen-trajn projekcion kaj najbaran traĵojn superpoziciigajn intervalajn kalkulojn `writingSpan(from, to)`

## Desegnaĵo kaj ŝadilfragmentoj (`draft/`)

- `draft/_.js`: Kunige ekportas komunalan desegnaĵan daŭron `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, komunalan ekstrapolan kurbon (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), likvajn ondetojn (`MENISCUS`), subpiksela diklinajn liniojn (`HATCH`), maldikan interŝutan ŝaditon (`SPACER`), strikon (`PEN`), analizajn segmentojn (`SEGMENT`), krucformajn koordinaksajn (`AXES`), teknikajn kradojn (`GRID`), likvan plenan (`LIQUID_FILL`), kontakton ombraĵon (`CONTACT_SHADOW`) kaj tuŝantan maldikan randon-ŝvelon (`SEAM_FADE`)
- `draft/stack.js`: Ekportas pur-komputan superpozicion `stackPress`, laŭ de-supre-al-malsupordo kalkulas `[lower, upper, cap, impact]` netan distancon kaj amortizan kontaktaŝokon, por tri-dimensiaj emblemoj kaj liter-premo reuzi
- `draft/letter.js`: Kunigajn parametr-ŝoviĝojn por emblemoj kaj solidaj literoj (`YAW` ĝis `PALETTE`), `paramsMake()`, `wordTheme()` kaj `themeApply()`, kaj ondajn, fokusaĵajn kaj defazajn konstantojn
- `draft/enamel.js`: Ekportas komunalajn liter-ŝaditajn, sekcilinajn kaj levitajn WGSL-fragmentojn, por [solidaj emblemoj](../../../Word3d/i18n/zh/README.md) kaj [solidaj literoj](../../../Text3d/i18n/zh/README.md) reuzi
- `draft/wgsl.js`: Ekportas komunalajn ŝadilfragmentojn `ROTATE` kaj `BAND`
- Animan progreson, radianajn konstantojn kaj sekvo-funkciojn vidu en [ease](../../../ease/i18n/zh/README.md); importu el `../ease/_.js` laŭ bezono

# Maldenpeza WebGPU-rulta primumaro

Leta WebGPU-runt-primoj por WebC 3D-aktivoj. Puraj JS-moduloj, sen stilo kaj sen demonstracio, kun apogo de rektaj enporto laŭ dosiero kaj arbo-ŝuado. La katalogo estas dividita laŭ respondeblo en tri nivelojn: raiza nivelo (kerna ruinto), `geo/` (geometrio kaj vojoj), `draft/` (desegnaĵo, kolorpaletoj kaj ŝadilfragmentoj).

## Kerna ruinto (raiza nivelo)

- `_.js`: Ekportas `mount(host, init)` (administras adaptilon, aparaton, aparatperdon, asinĝan vivtenon, `onLeave` sekureton kaj idempotentan forŝovadon) kaj `observe(host, onState)` (kunige aŭskultas vidfenestran videblecon, paĝan kaŝon, zoman ŝanĝon kaj reduktitan dinamikon)
- `scope.js`: Ekportas LIFO resursan akvit-fabrikon, kiu revenas `[own, slot, dispose, guard]`, kunige traktas asinĝan initilan malsukcesan rolon, ŝanĝeblan unu-resursan slot-anstataŭon kaj liberigon, kaj post forŝovado tujan detruon de novaj resursoj
- `loop.js`: Ekportas ruintan cirkion kaj la konstantojn `READY`, `SKIP`, `STOP`, `NEXT`, kunige adminstras `requestAnimationFrame`, dorman tempigilan vekadon, reduktitan dinamikon paŭzon (eblas per `pause_reduced` ekskluzive fermiti) kaj stat-ŝanĝon de pretiĝo
- `point.js`: Ekportas `pointHost`, `pointDoc`, `ndcOf` kaj `pointNdc`, baze sur `dom/point.js` reuzas globalajn pointer-eventojn, ĉiu kadro kombinas al unufoja aranĝa legado kaj kunige traktas malfokuson, foriradon kaj vidfenestran ŝanĝon de reveno
- `gpu.js`: eksportas `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (se oni transdonas nombron da bitokoj, nur asignas; se oni transdonas datumojn, samtempe alŝutas), `frameMake` (komunigas la uniformon de bindigo 0 kaj ununuran sendon), `attachMake`, `textureMake` (aŭtomate detruas la teksturon kiam alŝutado malsukcesas), `canvasRelease` (nuligas la provizoran 2D-kanvason por instigi WebKit ĝustatempe reakiri ĝin), `pixelScale`, `dirtySync`, `canvasSize` kaj `contextInit`
- `pipeline.js`: eksportas `ADDITIVE`, `solidPipeline` (plurspecimena profunda dukto), `flatPipeline` (senbufra unuspecimena ebena dukto) kaj `quadPipeline` (unuspecimena partikla/plenekrana triangulstria dukto; por maldiafana eligo pasigu false por malŝalti miksadon)
- `solid.js`: Enkapsulas unuindeksan krabon (kombinitan al unu `GPUBuffer`) kaj unu-uniform-blokan multisamplean renderan kanalon, interne per `scope.js` garantias initilan rolon kaj idempotentan liberigon, revenas `[draw, stop, drop]`
- `target.js`: por pura dudimensia kanvaso uzu `flatTarget`, ne asignas profundan aldonaĵon. Tridimensia kanvaso administras reuzeblajn kolorajn kaj profundajn aldonaĵojn; ĉe unuspecimena ĝi rekte skribas en la kanvason, asignante nur profundan aldonaĵon; enirante la ebenan fazon aŭ kiam la dimensioj ŝanĝiĝas, ĝi aŭtomate liberigas kaj rekonstruas; se asignado malsukcesas, ĝi aŭtomate restarigas la jam kreitajn aldonaĵojn
- Kombinatan aŭskultadon de nodoj forirantaj de ekrano kaj paĝa forŝovado per `onDetach`, `onLeave`, vidu `detach.js` en [dom](../../../dom/i18n/zh/README.md)

## Geometrio kaj vojoj (`geo/`)

- `geo/strip.js`: Per degenerajn triangulojn kunigas triangulajn ĉenojn, evitante la problemon kie Safari renkontante `0xffff` rekomencas la indekson kaj forigas la tutan desegnon
- `geo/svgPath.js`: Ekportas `strokePath`, `tracePath`, `contourSpans` kaj `extrudeRibs`, por tri-dimensia kadratura supermetita tavolo reuzi konturajn strikojn kaj ekstrapolajn ligliniojn
- `geo/pen.js`: Ekportas 16×16 sesdekadajn pen-trajn projekcion kaj najbaran traĵojn superpoziciigajn intervalajn kalkulojn `writingSpan(from, to)`

## Desegnaĵo kaj ŝadilfragmentoj (`draft/`)

- `draft/_.js`：unue eksportu la komunajn desegntempodaŭrojn `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, la komunajn elstirajn kurbojn (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), la ondiĝon de la likva surfaco (`MENISCUS`), la subpikselajn oblikvajn strekojn (`HATCH`), la kolorigon de maldikaj interkalitaj tavoloj (`SPACER`), la konturadon (`PEN`), la analizajn segmentojn (`SEGMENT`), la krucajn koordinataksojn (`AXES`), la inĝenieran reton (`GRID`), la plenigon de la likva surfaco (`LIQUID_FILL`), la kontaktajn ombrojn (`CONTACT_SHADOW`) kaj la adaptiĝan mallarĝan randofadon (`SEAM_FADE`)
- `draft/stack.js`: Ekportas pur-komputan superpozicion `stackPress`, laŭ de-supre-al-malsupordo kalkulas `[lower, upper, cap, impact]` netan distancon kaj amortizan kontaktaŝokon, por tri-dimensiaj emblemoj kaj liter-premo reuzi
- `draft/letter.js`: Kunigajn parametr-ŝoviĝojn por emblemoj kaj solidaj literoj (`YAW` ĝis `PALETTE`), `paramsMake()`, `wordTheme()` kaj `themeApply()`, kaj ondajn, fokusaĵajn kaj defazajn konstantojn
- `draft/enamel.js`: Ekportas komunalajn liter-ŝaditajn, sekcilinajn kaj levitajn WGSL-fragmentojn, por [solidaj emblemoj](../../../Word3d/i18n/zh/README.md) kaj [solidaj literoj](../../../Text3d/i18n/zh/README.md) reuzi
- `draft/wgsl.js`: Ekportas komunalajn ŝadilfragmentojn `ROTATE` kaj `BAND`
- Animan progreson, radianajn konstantojn kaj sekvo-funkciojn vidu en [ease](../../../ease/i18n/zh/README.md); importu el `../ease/_.js` laŭ bezono

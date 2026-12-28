# Kevyet WebGPU-ajonaikaiset primitiivit

Kevyt WebGPU-ajonaikan perusprimiitit WebC:n 3D-assetteihin. Puhtaat JS-moduulit ilman tyylejä tai demoja, tukee tiedostokohtaisia suoria tuontoja ja tree-shake-optimointia. Hakemisto on jaoteltu toimintoihin kolmeen kerrokseen: juurikerroksen ydinajonaika, `geo/` geometria ja polut, `draft/` piirustukset, väripaletit ja shaderkappaleet.

## Ydinajonaika (juurikerros)

- `_.js`: viedään `mount(host, init)` (hallitsee adapterin, laitteen, laitevian, asynkronisen elvytyksen, `onLeave`-turvaverkon ja idempotentin purkamisen) ja `observe(host, onState)` (yhtenäisesti seuraa näkymän näkyvyyttä, sivun piilottamista, zoomausta ja vähennettyjä animaatioita)
- `scope.js`: viedään LIFO-resurssialueen tehdas, palauttaa `[own, slot, dispose, guard]`, käsittelee yhtenäisesti asynkronisen alustuksen epäonnistumisen perumisen, muuttuvien yksiresurssipaikkojen korvauksen ja vapautuksen sekä purkamisen jälkeen uusien resurssien välittömän hävittämisen
- `loop.js`: viedään ajastusympyrä sekä `READY`, `SKIP`, `STOP` ja `NEXT` -vakiot, hallitsee yhtenäisesti `requestAnimationFrame`in, torvuajastimen herättämisen, vähennettyjen animaatioiden tauon (voidaan sulkea näkyvästi parametrilla `pause_reduced`) ja valmiustilan vaihtelua
- `point.js`: viedään `pointHost`, `pointDoc`, `ndcOf` ja `pointNdc`, perustuu `dom/point.js`:n globaaleihin osoitintapahtoihin, yhdistetään jokaisella kehyksellä yhteen layout-lukuun ja käsitellään yhtenäisesti fokuksen menetys, poistuminen ja näkymän muutoksen nollaus
- `gpu.js`: vie ulos `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (jos annetaan tavun määrä, varataan vain; jos annetaan dataa, lähetetään myös), `frameMake` (jaka uniform-sidontaan 0 ja lähettää kerralla), `attachMake`, `textureMake` (jos lähetys epäonnistuu, tuhoaa tekstuuri automaattisesti), `canvasRelease` (nollaa väliaikaisen kaksulotteisen kankaan, jotta WebKit voi vapauttaa muistin ajoissa), `pixelScale`, `dirtySync`, `canvasSize` ja `contextInit`
- `pipeline.js`: vie ulos `ADDITIVE`, `solidPipeline` (moninkertaisen näytteenoton syvyysputkisto), `flatPipeline` (puskureitta yksinkertaisen näytteenoton tasoputkisto) ja `quadPipeline` (yksinkertaisen näytteenoton hiukkas-/kokoruudun kolmiokaistaputkisto; läpinäkymättömälle ulostulolle syötetään false, jotta sekoitus poistetaan)
- `solid.js`: kapsuloittaa yksitäytekohortin (yhdistetty yhdeksi `GPUBuffer`iksi) ja yksitason uniform-luokan monisampelointirenderöintikanava, varmistaa sisäisesti `scope.js`:n kautta alustuksen perumisen ja idempotentin vapautuksen, palauttaa `[draw, stop, drop]`
- `target.js`: pelkkään kaksulotteiseen kankaaseen käytetään `flatTarget`-toimintoja, eikä syvyysliitettä varata. Kolmiulotteinen kangas hallitsee kierrätettäviä väri- ja syvyysliitteitä: yksinkertaisessa näytteenotossa kirjoitetaan suoraan kankaalle ja varataan vain syvyysliite; siirryttäessä tasovaiheeseen tai koon muuttuessa liitteet vapautetaan ja luodaan uudelleen automaattisesti; jos varaus epäonnistuu, jo luodut liitteet kumotaan automaattisesti
- Solmun poistaminen ruudulta ja sivun purkaminen kuuntelevat yhdessä `onDetach`in ja `onLeave`in, ks. `detach.js` [dom](../../../dom/i18n/zh/README.md) -kirjastosta

## Geometria ja polut (`geo/`)

- `geo/strip.js`: kolmioiden nauha kootaan degeneroituneilla kolmionilla, välttämään Safarin ongelma, jossa `0xffff`-uudelleenalkuindeksi hylkäsi koko piirron
- `geo/svgPath.js`: viedään `strokePath`, `tracePath`, `contourSpans` ja `extrudeRibs`, joita 3D-kehysnäkymän ylityökerros voi käyttää reunaviivojen ja puristussuhteiden uudelleenkäytössä
- `geo/pen.js`: viedään 16×16-heksadestaalisen kirjoituskulun polun projektio ja naapuriviivojen päällekkäisen välin laskenta `writingSpan(from, to)`

## Piirustukset ja shaderkappaleet (`draft/`)

- `draft/_.js`: Exporttaa yhtenäisesti jaetut piirtämisen kestot `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset` ja `draftTrack`, jaetut ulostuskaaret (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), nestepinnan aallot (`MENISCUS`), alipikseliviivat (`HATCH`), ohuiden välikerrosten sävytys (`SPACER`), ääriviivat (`PEN`), analyysijaksot (`SEGMENT`), ristikoordinaatisto (`AXES`), tekninen ruudukko (`GRID`), nestepinnan täyttö (`LIQUID_FILL`), kosketusvarjo (`CONTACT_SHADOW`) sekä tiiviin reunan haalistus (`SEAM_FADE`).
- `draft/stack.js`: viedään puhtaasti laskennallinen päällekkäisyysfunktio `stackPress`, joka laskee ylhäältä alaspäin järjestyksessä `[lower, upper, cap, impact]` nettovälit ja vaimennetun kosketusvaikutuksen, käytettävissä 3D-logojen ja tekstien päällekkäisyyden uudelleenkäytössä
- `draft/letter.js`: yhtenäisti logojen ja 3D-tekstien parametrisiirtymät (`YAW`–`PALETTE`), `paramsMake()`, `wordTheme()` ja `themeApply()`, sekä aallon, fokusoituksen ja vaiheeron vakiot
- `draft/enamel.js`: viedään jaetut pinnanväri, eräs- ja nousu-WGSL-kappaleet, käytettävissä [3D-logossa](../../../Word3d/i18n/zh/README.md) ja [3D-tekstissä](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: viedään jaetut shaderkappaleet `ROTATE` ja `BAND`
- Animaation edistyksen, kaarennusvakiot ja seuraustot löytyvät [ease](../../../ease/i18n/zh/README.md):sta; tuodaan `../ease/_.js`:stä tarpeen mukaan

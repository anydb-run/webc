# Léttvæg WebGPU keyrslufrumstærðir

Léttur WebGPU-runtími fyrir WebC 3D-auðir. Hreint JS-modúl, án stíla eða kynningar, styður beina innflytting skrá um skrá og skauðaskerðun. Skjalagerð skipt í þriðja stig eftir ábyrgð: kjarnaruntími í rót-laginu, `geo/` rúmfræði og slóðir, `draft/` teikning, litapálur og shader-sniðhlutar.

## Kjarnaruntími (rót-lag)

- `_.js`: Útflutir `mount(host, init)` (stýrir aðlaga, tækjum, tækjaleysi, ásynkrónri lifun, `onLeave` öryggisnótt og idempótt afhleypu) og `observe(host, onState)` (samið hlustun á sjónarsviðs-sýnileika, skjal-falning, stærðbreyting og minnkun hreyfinga)
- `scope.js`: Útflutir LIFO auðasviðsverksmiðju, skilar `[own, slot, dispose, guard]`, með samhæftri vinnslu á ásynkrónri upphafsetningarfellingu, skipting og losun í breytanlegri einingu og strax-eyðingu nýrra auða eftir afhleypu
- `loop.js`: Útflutir hringrásarstjórn og `READY`, `SKIP`, `STOP`, `NEXT` fasti, með samhæftri stýringu á `requestAnimationFrame`, hvíldartíma-ferlingi, minnkun hreyfinga (lokað með `pause_reduced` þegar nauðsyn krefur) og tilbúinn-stöðubreytingum
- `point.js`: Útflutir `pointHost`, `pointDoc`, `ndcOf` og `pointNdc`, byggir á `dom/point.js` til að endurnýta heildarvísitengdar atburði, sameinur í eina vinnslu á hverri myndblöðu og með samhæftri vinnslu á fókus-tap, útfærslu og sjónarsviðs-endasetningu
- `gpu.js`: Útflutir `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (sjálfvirk eyðing myntar við sendigangi), `canvasRelease` (null-stilling tímabils 2D-munnstykks til að hvetja WebKit til tímabærar endurvinnslu), `pixelScale`, `dirtySync`, `canvasSize` og `contextInit`
- `pipeline.js`: Útfærir `ADDITIVE`, `solidPipeline` (fleirsýnatökunar djúpstreymslaleið), `flatPipeline` (óbuffað ensýta flötstreymslaleið) og `quadPipeline` (ensýta agna/heilsvarnar þríhyrningsstripleið)
- `solid.js`: Hvelur eina index-net (sameitt í eitt `GPUBuffer`) og eina uniform-blokks fjöluppsýna litaferli, innri með `scope.js` tryggir upphafsetningarfellingu og idempóta losun, skilar `[draw, stop, drop]`
- `target.js`: Stýrir endurnýtanlegum fjöluppsýnum lit-/dýpt-auklum, sjálfvirk losun og endurgerð við flatri fas eða stærðbreyting, sjálfvirk felling búins auða við úthlutunarvanda
- Skýrgögn úr vísanum og skjal-afhleypa: samstillt hlustun á `onDetach`, `onLeave` – séð [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Rúmfræði og slóðir (`geo/`)

- `geo/strip.js`: Tengir þríhyrningastrengja með þríhyrningum með núllflatarmál, fyrirbyggir vanda þar sem Safari kastar frá allri teikning við `0xffff` index-endurstart
- `geo/svgPath.js`: Útflutir `strokePath`, `tracePath`, `contourSpans` og `extrudeRibs`, til endurnýtingar umtala og þrýstisamskipta í þrívíðu línuneti
- `geo/pen.js`: Útflutir 16×16 hex-tengslmótsending og útreikning álagssviðs milli nágrannastrika `writingSpan(from, to)`

## Teikning og shader-sniðhlutar (`draft/`)

- `draft/_.js`: Útflutir samtímulega: teikningatími `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, sameiginleg þrýstiglögn (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), flötbylgja (`MENISCUS`), undirpixel skástraður (`HATCH`), þunnur millilagbláskurður (`SPACER`), ytri línuskurður (`PEN`), greiningaráfslaga (`SEGMENT`), kross-ás (`AXES`), verkfræðirása (`GRID`), flötbylgjuþekja (`LIQUID_FILL`), snertiskuggi (`CONTACT_SHADOW`) og þröng samfesta ramma (`SEAM_FADE`)
- `draft/stack.js`: Útflutir hreins útreiknings `stackPress`, reiknar í ofan-í-neðan rað `[lower, upper, cap, impact]` nettúllmáli og dempuðum snertiskalla, til endurnýtingar í þrívíðum merkjum og stafsetningu
- `draft/letter.js`: Sameiginleg stefnu-afvikur fyrir merki og rúmstafsetning (`YAW` til `PALETTE`), `paramsMake()`, `wordTheme()` og `themeApply()`, ásveljar-, fókus- og flækjulögn fasti
- `draft/enamel.js`: Útflutir sameiginleg skriftflötbláskurður, skerðalínur og lyfta WGSL-sniðhluti, til endurnýtingar í [rúmstafir](../../../Word3d/i18n/zh/README.md) og [rúmtexti](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Útflutir sameiginlegir shader-sniðhlutar `ROTATE` og `BAND`
- Hreyfiframgangur, hornfastgildar og eftirleitshorn á í [ease](../../../ease/i18n/zh/README.md), innflutt úr `../ease/_.js` eftir þörf

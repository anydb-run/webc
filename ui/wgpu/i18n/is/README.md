# Léttvæg WebGPU keyrslufrumstærðir

Léttur WebGPU-runtími fyrir WebC 3D-auðir. Hreint JS-modúl, án stíla eða kynningar, styður beina innflytting skrá um skrá og skauðaskerðun. Skjalagerð skipt í þriðja stig eftir ábyrgð: kjarnaruntími í rót-laginu, `geo/` rúmfræði og slóðir, `draft/` teikning, litapálur og shader-sniðhlutar.

## Kjarnaruntími (rót-lag)

- `_.js`: Útflutir `mount(host, init)` (stýrir aðlaga, tækjum, tækjaleysi, ásynkrónri lifun, `onLeave` öryggisnótt og idempótt afhleypu) og `observe(host, onState)` (samið hlustun á sjónarsviðs-sýnileika, skjal-falning, stærðbreyting og minnkun hreyfinga)
- `scope.js`: Útflutir LIFO auðasviðsverksmiðju, skilar `[own, slot, dispose, guard]`, með samhæftri vinnslu á ásynkrónri upphafsetningarfellingu, skipting og losun í breytanlegri einingu og strax-eyðingu nýrra auða eftir afhleypu
- `loop.js`: Útflutir hringrásarstjórn og `READY`, `SKIP`, `STOP`, `NEXT` fasti, með samhæftri stýringu á `requestAnimationFrame`, hvíldartíma-ferlingi, minnkun hreyfinga (lokað með `pause_reduced` þegar nauðsyn krefur) og tilbúinn-stöðubreytingum
- `point.js`: Útflutir `pointHost`, `pointDoc`, `ndcOf` og `pointNdc`, byggir á `dom/point.js` til að endurnýta heildarvísitengdar atburði, sameinur í eina vinnslu á hverri myndblöðu og með samhæftri vinnslu á fókus-tap, útfærslu og sjónarsviðs-endasetningu
- `gpu.js`: útfluttar `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (þegar bætumörk eru gefin er aðeins úthlutað; þegar gögn eru gefin eru þau jafnframt send inn), `frameMake` (deilir uniform í bindingu 0 og sendir inn í einu skrefi), `attachMake`, `textureMake` (eyðir textúru sjálfkrafa ef innsending tekst ekki), `canvasRelease` (stillir tímabundið tvívítt teiknaborð á núll til að örva WebKit til að endurheimta minnið í tíð), `pixelScale`, `dirtySync`, `canvasSize` og `contextInit`
- `pipeline.js`: útfluttar `ADDITIVE`, `solidPipeline` (dýptarlína með fjölsýningu), `flatPipeline` (flatur lína með einu sýni án buffer) og `quadPipeline` (lína með einu sýni fyrir agnir/þríhyrningasteipu yfir allan skjá; slökkva á blöndun með því að senda `false` fyrir ógegnsæ úttak)
- `solid.js`: Hvelur eina index-net (sameitt í eitt `GPUBuffer`) og eina uniform-blokks fjöluppsýna litaferli, innri með `scope.js` tryggir upphafsetningarfellingu og idempóta losun, skilar `[draw, stop, drop]`
- `target.js`: fyrir hrein tvívíð teiknaborð er `flatTarget` notað og dýptarviðauki er ekki úthlutað. Fyrir þrívíð teiknaborð er stjórnað endurnýjanlegum lit- og dýptarviðaukum; við eitt sýni er beint skrifað á teiknaborðið og aðeins dýptarviðauki er úthlutað. Þegar farið er yfir á flata stig eða stærðin breytist eru þeir sjálfkrafa losaðir og endurgerðir; ef úthlutun tekst ekki eru þeir viðaukar sem þegar hafa verið smíðaðir sjálfkrafa fjarlægðir
- Skýrgögn úr vísanum og skjal-afhleypa: samstillt hlustun á `onDetach`, `onLeave` – séð [dom](../../../dom/i18n/zh/README.md) `detach.js`

## Rúmfræði og slóðir (`geo/`)

- `geo/strip.js`: Tengir þríhyrningastrengja með þríhyrningum með núllflatarmál, fyrirbyggir vanda þar sem Safari kastar frá allri teikning við `0xffff` index-endurstart
- `geo/svgPath.js`: Útflutir `strokePath`, `tracePath`, `contourSpans` og `extrudeRibs`, til endurnýtingar umtala og þrýstisamskipta í þrívíðu línuneti
- `geo/pen.js`: Útflutir 16×16 hex-tengslmótsending og útreikning álagssviðs milli nágrannastrika `writingSpan(from, to)`

## Teikning og shader-sniðhlutar (`draft/`)

- `draft/_.js`: Sameinar framleiðslu: deildur teikningatími `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, deildir útsýtingarferlar (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), yfirborðssveifla (`MENISCUS`), undirmynstra skáhallalínur (`HATCH`), þunnar lagslitun (`SPACER`), línuáferð (`PEN`), greiningarlínur (`SEGMENT`), krossstigar (`AXES`), verknet (`GRID`), yfirborðsfylling (`LIQUID_FILL`), snertiskuggi (`CONTACT_SHADOW`) og þrengt lagslæði (`SEAM_FADE`)
- `draft/stack.js`: Útflutir hreins útreiknings `stackPress`, reiknar í ofan-í-neðan rað `[lower, upper, cap, impact]` nettúllmáli og dempuðum snertiskalla, til endurnýtingar í þrívíðum merkjum og stafsetningu
- `draft/letter.js`: Sameiginleg stefnu-afvikur fyrir merki og rúmstafsetning (`YAW` til `PALETTE`), `paramsMake()`, `wordTheme()` og `themeApply()`, ásveljar-, fókus- og flækjulögn fasti
- `draft/enamel.js`: Útflutir sameiginleg skriftflötbláskurður, skerðalínur og lyfta WGSL-sniðhluti, til endurnýtingar í [rúmstafir](../../../Word3d/i18n/zh/README.md) og [rúmtexti](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: Útflutir sameiginlegir shader-sniðhlutar `ROTATE` og `BAND`
- Hreyfiframgangur, hornfastgildar og eftirleitshorn á í [ease](../../../ease/i18n/zh/README.md), innflutt úr `../ease/_.js` eftir þörf

# Vitu vya msingi vya runtime vya WebGPU nyepesi

Mfumo mwepesi wa misingi ya runtime ya WebGPU kwa mali za 3D za WebC. Moduli ya JS safi, bila mtindo wala maonyesho, inaruhusu uingizaji wa faili moja kwa moja na tree-shaking. Diria limegawanywa katika tabaka tatu kulingana na majukumu: tabaka la msingi la runtime ya kiini, `geo/` jiometri na njia, `draft/` kuchora, palette ya rangi na vipande vya shader.

## Runtime ya Kiini (Tabaka la Msingi)

- `_.js`: Hutoa `mount(host, init)` (inaendesha adapter, kifaa, upotevu wa kifaa, uhifadhi wa keep-alive wa async, `onLeave` kama shaba ya usalama na uondoshaji wa idempotent) na `observe(host, onState)` (inaangalia kwa pamoja uonekanifu wa viewport, ufichikisho wa ukurasa, zoom na kupunguza athari za mwendo)
- `scope.js`: Hutoa kituo cha scope ya rasilimali cha LIFO, kinachorudisha `[own, slot, dispose, guard]`, kinasimbia kwa pamoja kurejesha kukosekana kwa uanzisho wa async, kubadilisha na kuachia slot ya rasilimali moja ya kubadilika, na kuoza mara moja rasilimali mpya baada ya kuondoshwa
- `loop.js`: Hutoa mzunguko wa kuteleza na vizuri `READY`, `SKIP`, `STOP`, `NEXT`, kinasimbia kwa pamoja `requestAnimationFrame`, uthawisho wa timer ya kupumzika, kusitisha kwa kupungua athari za mwendo (inaweza kufungwa kwa wazi kupitia `pause_reduced`) na kubadilisha hali ya kuwa tayari
- `point.js`: Hutoa `pointHost`, `pointDoc`, `ndcOf` na `pointNdc`, ikitegemea `dom/point.js` kwa kutumia tena matukio ya pointer ya jumla, kila frame huchanganywa katika kunusura moja ya layout na kusimbia kwa pamoja kupoteza fokus, kuondoka na urejeshaji wa mabadiliko ya viewport
- `gpu.js`: inatoa `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (inapopokea ukipenyo wa baiti huagawa tu nafasi; inapopokea data huipaisha pia), `frameMake` (huagawiana uniform ya kiungo 0 na kutuma kwa mara moja), `attachMake`, `textureMake` (ikiwa upakiaji umeshindwa texture hufutwa kiotomatiki), `canvasRelease` (hurekebisha canvas ya pande mbili ya muda kuwa sifuri ili kuwezesha WebKit kuikuuza kwa wakati), `pixelScale`, `dirtySync`, `canvasSize` na `contextInit`
- `pipeline.js`: inatoa `ADDITIVE`, `solidPipeline` (pipeine ya kina ya sampuli nyingi), `flatPipeline` (pipeine tambarare ya sampuli moja isiyo na buffer) na `quadPipeline` (pipeine ya sampuli moja ya chempe/strip ya pembetatu ya skrini nzima; ipitise false kwa output isiyo ya uvuguvugu ili kuzima mchanganyiko)
- `solid.js`: Inawinda mkusanyiko wa grid ya index moja (imelenganywa kuwa `GPUBuffer` moja) na chaneli ya utoaji wa mizunguko ya sampuli nyingi yenye uniform block moja, ndani kupitia `scope.js` huhakikisha kurejeshwa kwa uanzisho na kuachiliwa kwa idempotent, inarudisha `[draw, stop, drop]`
- `target.js`: canvas ya pande mbili tulivu hutumia `flatTarget`, hauagwi kiambatisho cha kina. Canvas ya pande tatu hushughulikia viambatisho vya rangi na kina vinavyoweza kutumiwa tena; wakati wa sampuli moja huandika moja kwa moja kwenye canvas, huagawa kiambatisho cha kina pekee, inapofikia hatua ya tambarare au ukubwa unapobadilika hunaondoa na kuyajenga upya kiotomatiki, ikiwa ugawaji unashindwa hurejesha kiotomatiki viambatisho vilivyotengenezwa tayari
- Ukitimiliana wa node nje ya skrini na uondoshaji wa ukurasa, angalia `onDetach`, `onLeave` kwenye [dom](../../../dom/i18n/zh/README.md) ya `detach.js`

## Jiometri na Njia (`geo/`)

- `geo/strip.js`: Inaunganisha tigoni za degenerasi ili kufuta tatizo la Safari inapokutana na `0xffff` restart ya index ikawaacha mchoro wote
- `geo/svgPath.js`: Hutoa `strokePath`, `tracePath`, `contourSpans` na `extrudeRibs`, kwa tabaka la overlay la wireframe 3D kutumia tena mchoro wa orali na mifumo ya extrusion
- `geo/pen.js`: Hutoa projeksi ya njia ya mpangilio wa mada ya hex 16×16 na uchambuzi wa maeneo ya kukabiliana ya mishae ya jirani `writingSpan(from, to)`

## Kuchora na Vipande vya Shader (`draft/`)

- `draft/_.js`: Hutoa kwa njia ya kiungo muda wa picha unaoshirikiwa `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, mikunjo ya pamoja ya kutoa (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), mawimbi ya uso wa kimiminika (`MENISCUS`), mistari ya mshazari ya chini ya pikseli (`HATCH`), uchoraji wa tabaka nyembamba za kutenganisha (`SPACER`), mstari wa ukingo (`PEN`), vipande vya mstari vya uchanganuzi (`SEGMENT`), mihimili ya kuratibu (`AXES`), gridi ya uhandisi (`GRID`), ujazo wa uso wa kimiminika (`LIQUID_FILL`), vivuli vya mawasiliano (`CONTACT_SHADOW`) na upunguzaji wa ukingo unaofanana (`SEAM_FADE`)
- `draft/stack.js`: Hutoa chaguo la kushikamana cha kihesabu tu `stackPress`, kinachohesabu `[lower, upper, cap, impact]` nafasi safi na ukinzani wa mkutano kwa mpangilio kutoka juu hadi chini, kwa emblem na herufi za 3D kutumia tena
- `draft/letter.js`: Inalinganisha kwa pamoja mabadiliko ya vigezo vya logo ya herufi na herufi za 3D (`YAW` hadi `PALETTE`), `paramsMake()`, `wordTheme()` na `themeApply()`, pamoja na vizuri vya mawimbi, focusing na stagger
- `draft/enamel.js`: Hutoa vipande vya WGSL vya pamoja vya rangi ya herufi, mistari ya profili na uthamini, kwa [logo ya herufi ya 3D](../../../Word3d/i18n/zh/README.md) na [herufi za 3D](../../../Text3d/i18n/zh/README.md) kutumia tena
- `draft/wgsl.js`: Hutoa vipande vya shader vya pamoja `ROTATE` na `BAND`
- Mwendo wa muundo, vigunzo vya pembe na kazi za kufuatilia ziko katika [ease](../../../ease/i18n/zh/README.md), zikiingizwa kwa hitaji kutoka `../ease/_.js`

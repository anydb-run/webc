# Vitu vya msingi vya runtime vya WebGPU nyepesi

Mfumo mwepesi wa misingi ya runtime ya WebGPU kwa mali za 3D za WebC. Moduli ya JS safi, bila mtindo wala maonyesho, inaruhusu uingizaji wa faili moja kwa moja na tree-shaking. Diria limegawanywa katika tabaka tatu kulingana na majukumu: tabaka la msingi la runtime ya kiini, `geo/` jiometri na njia, `draft/` kuchora, palette ya rangi na vipande vya shader.

## Runtime ya Kiini (Tabaka la Msingi)

- `_.js`: Hutoa `mount(host, init)` (inaendesha adapter, kifaa, upotevu wa kifaa, uhifadhi wa keep-alive wa async, `onLeave` kama shaba ya usalama na uondoshaji wa idempotent) na `observe(host, onState)` (inaangalia kwa pamoja uonekanifu wa viewport, ufichikisho wa ukurasa, zoom na kupunguza athari za mwendo)
- `scope.js`: Hutoa kituo cha scope ya rasilimali cha LIFO, kinachorudisha `[own, slot, dispose, guard]`, kinasimbia kwa pamoja kurejesha kukosekana kwa uanzisho wa async, kubadilisha na kuachia slot ya rasilimali moja ya kubadilika, na kuoza mara moja rasilimali mpya baada ya kuondoshwa
- `loop.js`: Hutoa mzunguko wa kuteleza na vizuri `READY`, `SKIP`, `STOP`, `NEXT`, kinasimbia kwa pamoja `requestAnimationFrame`, uthawisho wa timer ya kupumzika, kusitisha kwa kupungua athari za mwendo (inaweza kufungwa kwa wazi kupitia `pause_reduced`) na kubadilisha hali ya kuwa tayari
- `point.js`: Hutoa `pointHost`, `pointDoc`, `ndcOf` na `pointNdc`, ikitegemea `dom/point.js` kwa kutumia tena matukio ya pointer ya jumla, kila frame huchanganywa katika kunusura moja ya layout na kusimbia kwa pamoja kupoteza fokus, kuondoka na urejeshaji wa mabadiliko ya viewport
- `gpu.js`: Hutoa `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (ikiwa upakaji haufaulu, texture huoza kiotomati), `canvasRelease` (kurejesha canvas ya 2D ya wakati ku-sifuri ili WebKit iwekelezo wakati), `pixelScale`, `dirtySync`, `canvasSize` na `contextInit`
- `pipeline.js`：Inaunda `ADDITIVE`, `solidPipeline` (mfumo wa kina wa sampuli nyingi), `flatPipeline` (mfumo wa bapa bila bufa wa sampuli moja) na `quadPipeline` (mfumo wa upangilio wa pembetatu wa chembechembe/scrini nzima wa sampuli moja)
- `solid.js`: Inawinda mkusanyiko wa grid ya index moja (imelenganywa kuwa `GPUBuffer` moja) na chaneli ya utoaji wa mizunguko ya sampuli nyingi yenye uniform block moja, ndani kupitia `scope.js` huhakikisha kurejeshwa kwa uanzisho na kuachiliwa kwa idempotent, inarudisha `[draw, stop, drop]`
- `target.js`: Inaendesha mifuruko ya rangi/inafsaili ya sampuli nyingi yanayoweza kutumika tena, ingawa inaingia awamu ya flat au ukubwa unabadilika huiachia na kujenga upya kiotomati, ikiwa mgao hushindwa inarejesha mifuruko iliyoundwa
- Ukitimiliana wa node nje ya skrini na uondoshaji wa ukurasa, angalia `onDetach`, `onLeave` kwenye [dom](../../../dom/i18n/zh/README.md) ya `detach.js`

## Jiometri na Njia (`geo/`)

- `geo/strip.js`: Inaunganisha tigoni za degenerasi ili kufuta tatizo la Safari inapokutana na `0xffff` restart ya index ikawaacha mchoro wote
- `geo/svgPath.js`: Hutoa `strokePath`, `tracePath`, `contourSpans` na `extrudeRibs`, kwa tabaka la overlay la wireframe 3D kutumia tena mchoro wa orali na mifumo ya extrusion
- `geo/pen.js`: Hutoa projeksi ya njia ya mpangilio wa mada ya hex 16×16 na uchambuzi wa maeneo ya kukabiliana ya mishae ya jirani `writingSpan(from, to)`

## Kuchora na Vipande vya Shader (`draft/`)

- `draft/_.js`: Inatoa kwa pamoja muda wa kuchora wa pamoja `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, mikanda ya extrusion ya pamoja (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), mawimbi ya uso wa maji (`MENISCUS`), mistari ya chini ya pikseli (`HATCH`), rangi ya tabaka la ncha nyenyezi (`SPACER`), mchoro (`PEN`), mistari ya uchambuzi (`SEGMENT`), miguu ya uwanja wa kati (`AXES`), grid ya kiufundi (`GRID`), kujaza uso wa maji (`LIQUID_FILL`), kivuli cha mkutano (`CONTACT_SHADOW`) na mpenyi wa ncha nyeusi (`SEAM_FADE`)
- `draft/stack.js`: Hutoa chaguo la kushikamana cha kihesabu tu `stackPress`, kinachohesabu `[lower, upper, cap, impact]` nafasi safi na ukinzani wa mkutano kwa mpangilio kutoka juu hadi chini, kwa emblem na herufi za 3D kutumia tena
- `draft/letter.js`: Inalinganisha kwa pamoja mabadiliko ya vigezo vya logo ya herufi na herufi za 3D (`YAW` hadi `PALETTE`), `paramsMake()`, `wordTheme()` na `themeApply()`, pamoja na vizuri vya mawimbi, focusing na stagger
- `draft/enamel.js`: Hutoa vipande vya WGSL vya pamoja vya rangi ya herufi, mistari ya profili na uthamini, kwa [logo ya herufi ya 3D](../../../Word3d/i18n/zh/README.md) na [herufi za 3D](../../../Text3d/i18n/zh/README.md) kutumia tena
- `draft/wgsl.js`: Hutoa vipande vya shader vya pamoja `ROTATE` na `BAND`
- Mwendo wa muundo, vigunzo vya pembe na kazi za kufuatilia ziko katika [ease](../../../ease/i18n/zh/README.md), zikiingizwa kwa hitaji kutoka `../ease/_.js`

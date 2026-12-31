# Primitíviaí Ama-Rith WebGPU Éadóra

Prímí rith-ama WebGPU éadroma do easarráid WebC 3D. Comhghrádaí JS íon, gan stíleanna ná déims, a thacaíonn le huarchur díreach de réir chomhaid agus le hoibrithe cruainn chomhghraí. Roinithear an chomhdhír de réir freagrachta ina dtrí shraith: an rith-am croí sa sraith bhun, `geo/` do gheoimeatrac agus cosáin, `draft/` do dhearadh, paileteanna dath agus bricí slatyóra.

## An Rith-am Croí (sraith bhun)

- `_.js`: eascaíonn `mount(host, init)` (rialtas airíditheora, gléise, caillteanacht gléise, coimhdeas asinchrónach, líon síceála `onLeave` agus díthomhaireacht idempótach) agus `observe(host, onState)` (asclainn aonfhoirmeach do infheictheacht radhairc, foláireacht leathanaigh, scalú agus réimse dinimiciúil laghdaithe)
- `scope.js`: fabraic ardáil acmhainne asclaíonn-ár-thabhairn, ag filleadh `[own, slot, dispose, guard]`, ag láimhseáil aonfhoirmeach athghluaiseadh teip tosaigh asinchróna, scaoileadh agus athchur slot acmhainne amháin in-athraithe, agus scriosadh acmhainne nua láithreach i ndiaidh díthomhaireachta
- `loop.js`: eascaíonn builleach asclaonta agus tairisigh `READY`, `SKIP`, `STOP`, `NEXT`, ag rialú aonfhoirmeach `requestAnimationFrame`, túsú an tíomóra codlata, sos réimse dinimiciúil laghdaithe (is féidir é a dhíchumasú go díreach le `pause_reduced`) agus idirbheartú stáit réidh
- `point.js`: eascaíonn `pointHost`, `pointDoc`, `ndcOf` agus `pointNdc`, bunaithe ar `dom/point.js` ag athúsáid thuartha comhtha gutháin, ag chomhcheangal aon léamh cinn ar gach fráma agus ag láimhseáil aonfhoirmeach caillteanacht fócais, imeacht radhairc agus athchur athruithe radhairc
- `gpu.js`: Aschuir `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (nuair a chuirtear líon bpeitíte, ní dhéanann sé ach aicseáil; nuair a chuirtear sonraí, uaslódann sé freisin), `frameMake` (na uniformí a roinntear ag suíomh ceangail 0 agus seoladh aonair), `attachMake`, `textureMake` (nuair a theipeann ar uaslódú, scriostar an téacsar go huathoibríneach), `canvasRelease` (nialaíonn an chánois séasúrach dhéthoiseach chun go n-athshloinnfidh WebKit go tapa), `pixelScale`, `dirtySync`, `canvasSize` agus `contextInit`
- `pipeline.js`: Aschuir `ADDITIVE`, `solidPipeline` (píblíne ilsampláil doimhneachta), `flatPipeline` (píblíne chothromána tásampláil neamhbhuafaithe) agus `quadPipeline` (píblíne stráice triantáin tásampláil do pháirteach/inlíne iomlán, chuir `false` chun aschuir dhoiléir chun an measctha a dhíchur)
- `solid.js`: cuimsíonn slua gréasáin aon-airímh (chomhcheangaltach ina `GPUBuffer` amháin) agus canáil ghnúthaithe iolra-shamail aon aonaid aonach, ag rátháil athghluaiseadh tosaigh agus scaoileadh idempótach trína `scope.js` istigh, ag filleadh `[draw, stop, drop]`
- `target.js`: i gcás an chánois ghlain dhéthoiseach, úsáidtear `flatTarget` agus ní dhéantar aicseáil ar cheangalt doimhneachta. Baineann an chánois thrisheiceach riail ar cheangalt datha agus doimhneachta athúsáideacha: i gcás tásampláil, scribeadh go díreach ar an gcánois agus ní dhéantar aicseáil ach ar cheangalt doimhneachta; nuair a shroictear pasáiste cothromána nó nuair a athraíonn an méid, scaoil agus athchóraigh go huathoibríneach; nuair a theipeann ar aicseáil, athghrádú na gceangalt a tógadh cheana sin go huathoibríneach
- Cluasáin chomhcheangailte oiffoisgh agus unloading leathanaigh `onDetach`, `onLeave` — féach ar `detach.js` i [dom](../../../dom/i18n/zh/README.md)

## Geoimeatrac agus Cosáin (`geo/`)

- `geo/strip.js`: chomhcheangal baineagra triantán trí thriantáin dhíoghalacha, ag seachaint an fhadhb a bhaineann le Safari nuair a thosaíonn arís ag `0xffff` agus a dhíolann an t-urramh iomlán
- `geo/svgPath.js`: eascaíonn `strokePath`, `tracePath`, `contourSpans` agus `extrudeRibs`, d'athúsáid strócáil imlíne agus línte sceachainne do scéalaíocht aistí sa trí thoise
- `geo/pen.js`: eascaíonn treorramh cosáin eicisiméiteacha 16×16 agus ríomh idirbheart fhorleabhair idirstríoc `writingSpan(from, to)`

## Dearadh agus Bricí Slatyóra (`draft/`)

- `draft/_.js`: Eascraíonn sé go haonfhoirmeach fad draeála comhroinnte `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`, cuar sceite comhroinnte (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), tonnta dromchla leach (`MENISCUS`), línte fiaracha fíorpicsil (`HATCH`), dathú sraitheanna tanaí (`SPACER`), stróic (`PEN`), codanna anailíseacha (`SEGMENT`), aisí croiseacha comhordanáide (`AXES`), gréasán tionsclaíochta (`GRID`), líonadh dromchla leach (`LIQUID_FILL`), cló tacair (`CONTACT_SHADOW`) agus cuimseadh fáinní leathna chuimsithe (`SEAM_FADE`).
- `draft/stack.js`: eascaíonn feidhm bhuilleacha íonríofach `stackPress`, ag ríomh `[lower, upper, cap, impact]` spás glan agus buaite téimhe teagmháil de réir oird uachtar go dtíos, d'athúsáid le haghaidh luascóirí agus téacs buaite sa trí thoise
- `draft/letter.js`: díochomhartaíonn oibreoirí athraithe chomharthaí comhartha agus téacs trídha (`YAW` go `PALETTE`), `paramsMake()`, `wordTheme()` agus `themeApply()`, in aghaidh tairisigh thonnta, dírithe agus idirspéise
- `draft/enamel.js`: eascaíonn bricí WGSL choitinn do dhatú uachair, línte phróifíl agus ardú, d'athúsáid le [Luascóir Trídha](../../../Word3d/i18n/zh/README.md) agus [Téacs Trídha](../../../Text3d/i18n/zh/README.md)
- `draft/wgsl.js`: eascaíonn bricí slatyóra choitinn `ROTATE` agus `BAND`
- Féach ar [ease](../../../ease/i18n/zh/README.md) maidir le dul chun cinn an-animithe, tairisigh radaíon agus feidhmeacha leanúin; importáil ó `../ease/_.js` de réir riachtanais

# WebGPU runtime primitibo arrosak

WebC 3D aktiboetarako WebGPU unibertsio-lehenbizun arinak. JS modulujakinak, estilerik erakustatarik gabe, fitxagoko zuzeko inportazioa eta treeshaking optimizazioa onartzen dituzte. Zuzendaria hiru mailatan banatzen da arduren arabera: erro-mailako unibertsio-nuklea, `geo/` geometria eta bideak, `draft/` marrazketa, kolore-paletak eta shader-zatiak.

## Unibertsio-nuklea (erro-maila)

- `_.js`: `mount(host, init)` esportatzen du (adaptatzaileak, gailuak, gailu-pikua, asinkro bizidun mantentzea, `onLeave` segurtasun-sare eta deskonketa bideagokorra kudeatzen ditu) eta `observe(host, onState)` (ikuspegi-eremuko ikusgarritasuna, orri ezkutatzea, eskaladura eta dinamika-murrizketak zehazki entzuten ditu)
- `scope.js`: LIFO baliabide-esparru factory esportatzen du, `[own, slot, dispose, guard]` itzultzen du, asinkro hasieratzean huts egitean marraztea, aldagarri baliabide-arraila ordezkatzean askatzea eta deskonketaren ondoren baliabide berriak berehala sunitzea kudeatzen ditu
- `loop.js`: ziklo-eragilea eta `READY`, `SKIP`, `STOP`, `NEXT` konstanteak esportatzen ditu, `requestAnimationFrame`, lo-aldiko timer piztea, dinamika-murriztearen geldiaraztea (`pause_reduced` zuzenean itxita daiteke) eta prest-egoera aldatzea kudeatzen ditu
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` eta `pointNdc` esportatzen ditu, `dom/point.js`-n oinarritutako globalko pointer gertakiak erabiltzen ditu, koadro bakoitzean irakurketa bakarrean batu eta fokua galtzea, irteten eta ikuspegi-eremua aldatzean ezartzea kudeatzen ditu
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake` (bit kopurua emanez gero bakarrik esleitzen du; datuak emanez gero, aldi berean igotzen ditu), `frameMake` (0. uniformea partekatzen du eta eskaera bakarrean bidaltzen du), `attachMake`, `textureMake` (igoera huts egin ezean testura automatikoki suntsitzen du), `canvasRelease` (behin-behineko 2D koadroa zerotik bihurtzen du WebKitek berehala aska dezan), `pixelScale`, `dirtySync`, `canvasSize` eta `contextInit` esportatzen ditu
- `pipeline.js`: `ADDITIVE`, `solidPipeline` (multisamplingeko sakonera-pipelinea), `flatPipeline` (bufferik gabeko single-samplingeko plano-pipelinea) eta `quadPipeline` (single-samplingeko partikula/pantaila osoko triangelu-bandaren pipelinea; irteera ez gardenetarako, false eman nahasketa desaktibatzeko) esportatzen ditu
- `solid.js`: indize-berdun baketsuko sarea (`GPUBuffer` bakarrean elkartua) eta uniform bloke baketsuaren multiplex samplio bideak enkapsulatzen ditu, barnean `scope.js` bidez hasieratze-marra eta askatze bideagokorra bermatzen du, `[draw, stop, drop]` itzultzen du
- `target.js`: koadro 2D hutsetarako `flatTarget` erabiltzen du, eta sakonera-eranskailurik ez du esleitzen. Koadro 3D-ak berrerabilgarriak diren kolore- eta sakonera-eranskailuak kudeatzen ditu; single-samplingean zuzenean idazten du koadroan, eta sakonera-eranskailua bakarrik esleitzen du. Plano-fasera sartzean edo tamaina aldatzean automatikoki askatu eta berreraikitzen ditu; esleipena huts egin ezean, dagoeneko sortutako eranskailuak automatikoki atzera egiten ditu
- Nodo-irrisiaren eta orri deskonketaren konbinazio entzule `onDetach`, `onLeave` [dom](../../../dom/i18n/zh/README.md)-en `detach.js` ikusi

## Geometria eta bideak (`geo/`)

- `geo/strip.js`: triangelu degeneratuekin triangelu-erailua konbinatzen du, Safari-k `0xffff` aurkitzean indizea berrabiaraztea eta marrazte osoa baztertzea saihesten du
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` eta `extrudeRibs` esportatzen ditu, 3D wireframe gainazal-geruzak konturu-markak eta extrusio-lerroak berrerasatzeko
- `geo/pen.js`: 16×16 hexadetsu idazketa-lerro bide proiekzioa eta ingurukako marraren gainjari tartea kalkulatzen duen `writingSpan(from, to)` esportatzen du

## Marrazketa eta shader-zatiak (`draft/`)

- `draft/_.js`: Modu bateratuan esportatzen ditu: partekatutako marrazte-denboren balioak (`DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `obliqueOffset`, `draftTrack`), partekatutako kanporatze-kurbak (`EXTRUDE_START`, `EXTRUDE_END`, `EXTRUSION`), menisku-olatuak (`MENISCUS`), azpipiksel lerro oblikoak (`HATCH`), geruza meheko koloreztatzea (`SPACER`), kontur-markak (`PEN`), segmentu analitikoak (`SEGMENT`), koordenatu-ardatzak (`AXES`), ingeniaritza-sarea (`GRID`), likido-beteta (`LIQUID_FILL`), kontaktuko itzalak (`CONTACT_SHADOW`) eta ertz estuaren gainjartze-leuntzea (`SEAM_FADE`)
- `draft/stack.js`: kalkulu puru geruza-funkzioa `stackPress` esportatzen du, goitik beherako ordenan `[lower, upper, cap, impact]` garbitasun-tartea eta amortasun-kontaktu-eraginea kalkulatzen ditu, 3D logotipoen eta testu-prietoetarako berrerasatzeko
- `draft/letter.js`: letrak eta letra-solidoen parametro-murrizketak (`YAW`-tik `PALETTE`-ra), `paramsMake()`, `wordTheme()` eta `themeApply()`, baita uhin, fokalizazio eta tartekako konstanteak ere esportatzen ditu
- `draft/enamel.js`: partekatutako letra-markak, sekzio-lerroak eta igoera WGSL zatiak esportatzen ditu, [letra-solido logotipoak](../../../Word3d/i18n/zh/README.md) eta [letra-solido testuak](../../../Text3d/i18n/zh/README.md) berrerasatzeko
- `draft/wgsl.js`: partekatutako shader-zatiak `ROTATE` eta `BAND` esportatzen ditu
- Animazio-aurrerapenak, arku-konstanteak eta jarraipen-funtzioak [ease](../../../ease/i18n/zh/README.md)-n daude; `../ease/_.js`-tik behar adina inportatu

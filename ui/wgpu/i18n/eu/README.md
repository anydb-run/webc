# WebGPU runtime primitibo arrosak

WebC 3D aktiboetarako WebGPU unibertsio-lehenbizun arinak. JS modulujakinak, estilerik erakustatarik gabe, fitxagoko zuzeko inportazioa eta treeshaking optimizazioa onartzen dituzte. Zuzendaria hiru mailatan banatzen da arduren arabera: erro-mailako unibertsio-nuklea, `geo/` geometria eta bideak, `draft/` marrazketa, kolore-paletak eta shader-zatiak.

## Unibertsio-nuklea (erro-maila)

- `_.js`: `mount(host, init)` esportatzen du (adaptatzaileak, gailuak, gailu-pikua, asinkro bizidun mantentzea, `onLeave` segurtasun-sare eta deskonketa bideagokorra kudeatzen ditu) eta `observe(host, onState)` (ikuspegi-eremuko ikusgarritasuna, orri ezkutatzea, eskaladura eta dinamika-murrizketak zehazki entzuten ditu)
- `scope.js`: LIFO baliabide-esparru factory esportatzen du, `[own, slot, dispose, guard]` itzultzen du, asinkro hasieratzean huts egitean marraztea, aldagarri baliabide-arraila ordezkatzean askatzea eta deskonketaren ondoren baliabide berriak berehala sunitzea kudeatzen ditu
- `loop.js`: ziklo-eragilea eta `READY`, `SKIP`, `STOP`, `NEXT` konstanteak esportatzen ditu, `requestAnimationFrame`, lo-aldiko timer piztea, dinamika-murriztearen geldiaraztea (`pause_reduced` zuzenean itxita daiteke) eta prest-egoera aldatzea kudeatzen ditu
- `point.js`: `pointHost`, `pointDoc`, `ndcOf` eta `pointNdc` esportatzen ditu, `dom/point.js`-n oinarritutako globalko pointer gertakiak erabiltzen ditu, koadro bakoitzean irakurketa bakarrean batu eta fokua galtzea, irteten eta ikuspegi-eremua aldatzean ezartzea kudeatzen ditu
- `gpu.js`: `SAMPLES`, `DEPTH`, `INDEX_FORMAT`, `STRIDE`, `OVER`, `bufferMake`, `attachMake`, `textureMake` (igoera huts egitean texture-a berehala sunitzea), `canvasRelease` (unez uneko 2D canvas-a zero-ra ezartzeko WebKit-ek berehala berreskura dezan), `pixelScale`, `dirtySync`, `canvasSize` eta `contextInit` esportatzen ditu
- `pipeline.js`-k: `ADDITIVE`, `solidPipeline` (multisample sakon-pipeline), `flatPipeline` (bulegatu gabeko laginketa-erdiko planu-pipeline) eta `quadPipeline` (laginketa-erdiko partikula/pantaila-osoko triangelu-tanda pipeline) esportatu
- `solid.js`: indize-berdun baketsuko sarea (`GPUBuffer` bakarrean elkartua) eta uniform bloke baketsuaren multiplex samplio bideak enkapsulatzen ditu, barnean `scope.js` bidez hasieratze-marra eta askatze bideagokorra bermatzen du, `[draw, stop, drop]` itzultzen du
- `target.js`: erabilera anitzeko kolore/argoitasun-irabazi multiplex samplioak kudeatzen ditu, plano-fasean sartzean edo tamaina aldatzean berez askatu eta berreraikiten du, banaketa huts egitean eraiki berriak berez marrazten ditu
- Nodo-irrisiaren eta orri deskonketaren konbinazio entzule `onDetach`, `onLeave` [dom](../../../dom/i18n/zh/README.md)-en `detach.js` ikusi

## Geometria eta bideak (`geo/`)

- `geo/strip.js`: triangelu degeneratuekin triangelu-erailua konbinatzen du, Safari-k `0xffff` aurkitzean indizea berrabiaraztea eta marrazte osoa baztertzea saihesten du
- `geo/svgPath.js`: `strokePath`, `tracePath`, `contourSpans` eta `extrudeRibs` esportatzen ditu, 3D wireframe gainazal-geruzak konturu-markak eta extrusio-lerroak berrerasatzeko
- `geo/pen.js`: 16×16 hexadetsu idazketa-lerro bide proiekzioa eta ingurukako marraren gainjari tartea kalkulatzen duen `writingSpan(from, to)` esportatzen du

## Marrazketa eta shader-zatiak (`draft/`)

- `draft/_.js`: partekatutako marrazketa-irratsen `DRAFT_DURATION`, `SPACER_RATIO`, `ASSEMBLY_TILT`, `ASSEMBLY_YAW`, `TILT_BASE`, `TILT_SPAN`, `TILT_SETTLE`, `TILT_BACK`, `OBLIQUE_ANGLE`, `obliqueOffset`, `draftTrack`, partekatutako extrusio-kurba (`EXTRUDE_START`, `EXTRUDE_END`, `extrusion`, `EXTRUSION`), likido-azaleko uhinak (`MENISCUS`), subpixel marrak (`HATCH`), mehe geruza markak (`SPACER`), markak (`PEN`), analisia-segmentuak (`SEGMENT`), zati-ardatzak (`AXES`), ingeniaritza sareak (`GRID`), likido-azaleko betea (`LIQUID_FILL`), kontaktuko irailak (`CONTACT_SHADOW`) eta estutze txikiak (`SEAM_FADE`) esportatzen ditu
- `draft/stack.js`: kalkulu puru geruza-funkzioa `stackPress` esportatzen du, goitik beherako ordenan `[lower, upper, cap, impact]` garbitasun-tartea eta amortasun-kontaktu-eraginea kalkulatzen ditu, 3D logotipoen eta testu-prietoetarako berrerasatzeko
- `draft/letter.js`: letrak eta letra-solidoen parametro-murrizketak (`YAW`-tik `PALETTE`-ra), `paramsMake()`, `wordTheme()` eta `themeApply()`, baita uhin, fokalizazio eta tartekako konstanteak ere esportatzen ditu
- `draft/enamel.js`: partekatutako letra-markak, sekzio-lerroak eta igoera WGSL zatiak esportatzen ditu, [letra-solido logotipoak](../../../Word3d/i18n/zh/README.md) eta [letra-solido testuak](../../../Text3d/i18n/zh/README.md) berrerasatzeko
- `draft/wgsl.js`: partekatutako shader-zatiak `ROTATE` eta `BAND` esportatzen ditu
- Animazio-aurrerapenak, arku-konstanteak eta jarraipen-funtzioak [ease](../../../ease/i18n/zh/README.md)-n daude; `../ease/_.js`-tik behar adina inportatu

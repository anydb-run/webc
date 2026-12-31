# Leabharlann bhun-ghnìomhan DOM tùsail airson an Lìn, air leth sìmplidh

Seata innealan airson obrachaidhean DOM tùsail ann am brabhsair, ceangal thachartasan agus glanadh idempotent, gun eisimeileachdan treas-phàrtaidh sam bith; tha e a’ gabhail àite còd samplach sgrìobhte le làimh agus co-chòrdail ri deuchainnean DOM gun cheann.

## Prìomh phuingean ceangail

Às dèidh nód a chruthachadh, cleachd `$on` gus gnìomhan dì-cheangail gach tachartais a shàbhaladh. Cleachd `$un(un_li, onDone)` gus an cur còmhla ann an aon ghnìomh dì-cheangail; nuair a thèid a chur an gnìomh, leigidh e seachad iad ann an òrdugh cùl-taice agus an uair sin glaodhaich `onDone`. Ma tha feum agad air sealladh pàirtach a chur an àite, cha ghlan `$unClear(un_li)` ach an liosta làithreach; faodar cumail air a' chruinneachadh às dèidh sin.

## Eisimpleir cleachdaidh

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Dearbhaich')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Eadar-aghaidhean air an às-phortadh

- Cruthachadh nodan: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (a' suidheachadh `type="button"` gu fèin-ghluasadach), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Lèctadh is sgrìobhadh nód: `$txt(el, text)`, `$cls(el, cls)`, `$toggle(el, cls, on)`, `$attr(el, key, val)`, `$get(el, key)`, `$has(el, cls)`, `$one(root, cls)`, `$find(root, cls)`, `$style(el, obj)`
- Obrachaidhean cruth-craoibhe: `$add(parent, ...children)`, `$ins(parent, child, ref)`, `$rm(el)`, `$clear(el)`, `$root()`
- Tachartasan is glanadh: `$on(el, evt, fn, opt)` (le taic do mhapatadh `tap -> click` agus èisteachd sgrolaidh neo-ghnìomhach), `$hub(target, evt, fn)` (stèidhichte air `WeakMap + Set`, a’ co-roinn aon èisteachd tùsail a rèir targaid is tachartais agus ga dì-cheangal gu fèin-obrachail nuair a thèid an cunntas gu neoni), `$esc(fn)`, `un = $un(un_li, onDone)`
- Tha `$unRoot(root, un_li = [])` a' tilleadh gnìomh dì-cheangail a ghabhas glaodhadh a-rithist. Aig a' chiad dhì-cheangal, cuiridh e na gnìomhan glanaidh an sàs ann an òrdugh cùl-taice an toiseach, agus an uair sin toiridh e air falbh an nód-cinnealaich.
- Glèidhidh `$trimChildren(el, count)` a' chiad `count` fo-eileamaidean agus toiridh e air falbh na h-eileamaidean a bharrachd aig an deireadh. Às dèidh liosta ùrachadh, faodar na nódan a bha ann roimhe ath-chleachdadh.
- Nuair a thèid Esc a leigeil ma sgaoil, cuiridh `$onEsc(el, close, enabled?)` stad air spreadhadh an tachartais agus glaodhaich e `close()`; rè sgrìobhadh ann am modh-inntrigidh, cha tèid a làimhseachadh. Ma thèid gnìomh sgrùdaidh a thoirt seachad, cha tèid a làimhseachadh ach ma tha `enabled()` fìor; ann an cùisean eile, leigear leis an t-sreath a-muigh cumail oirre a' freagairt. Tilleas e gnìomh dì-cheangail.
- Thathar a' toirt a-steach `resizeBind` mar àbhaist bho `dom/resize.js`. Bidh `resizeBind(resize, ...el_li)` a' cleachdadh aon `ResizeObserver` gus sùil a chumail air grunn nódan, agus tilleas e gnìomh a bhriseas an sùil.
- Thèid `watchLayout` a thràladh gu ainmichte bho `dom/resize.js`. Bidh `watchLayout(onChange, ...el_li)` a' èisteachd aig an aon àm ri atharrachaiden ann am meud eileamaidean agus ri tachartasan far a bheil luchdadh `document.fonts` air a chrìochnachadh, a' tilleadh gnìomh glanidh idempotent.
- Importail `onDetach` is `onLeave` le ainm bho `dom/detach.js`. Gabhaidh `onDetach(el, onRemove)` a-steach aon uair tro `MutationObserver` laigheadh ùidheil roinnte nuair a bhios nod ceanglaichte a' falbh bhon dhuilleag; gabhaidh `onLeave(el, onRemove)` a-steach aon uair a' measgachadh falbhadh nod is `pagehide` duilleag nach eil BFCache, a' dèanamh cinnteach nach tèid a thrighearrachadh ach aon uair.

## Sgroladh, feitheamh agus dùnadh sreathaichte

- Air `pointOn` a theannadh mar import sa bhad bho `dom/point.js`. Bidh `pointOn(document, fn)` a' sgrìobhadh-sa air gluasad a' phointir air an duilleag gu lèir. Ma chuireas tu element an àite `document`, gheibh thu gluasadan air an element sin agus na nodaichean a-staigh a-mhàin. Tha an aon stòr-innse a' ruith air an duilleag gu lèir. Nuair a tha ùinean phointir choisrigte ann, tha aon aiseirbh ann a-mhàin; ann an àrainneachdan eile bidh an t-sreath choitcheann a' tionndadh bho mhoos gu dotair gu aon-fhoirm aonaichte. Leughaidh an callback an aon cho-chomharran, àireamh phointir, seòrsa, agus element tarsainn. Bidh an fhanntais a tha air a thilleadh ag cur-dheth an sgrìobhaidh-sa, agus nuair a thèid an t-sgrìobhadair mu dheireadh a-mach, thèid an aiseirbh a leigeil.
- Leughaidh `$lang(el)` an comharra-cànan aige fhèin no seanair as fhaisge. Air ais `undefined` nuair nach eil dearbhachadh ann no nuair a tha an comharra-folamh; freagarrach airson a phasadh gu tokenizer.
- A' cleachdadh an ceàrnag tomhasaichte gu dìreach, tilleaidh `$pointX(rect, event, width = 1)` agus `$pointY(rect, event, height = 1)` an co-chomharra cheàrr no inghear gu h-eadar-dhealaichte, gun leughadh an dàn-aghaidh a-rithist.
- Tha `$point(el, event, width = 1, height = 1)` a' tionndadh suidheachadh a' chlàir gu `[x, y]` taobh a-staigh an eileamaid. Mar àbhaist, tilleas e suidheachadh coimeasach; ma thèid leud is àirde an ìomhaigh thùsail a thoirt seachad, gheibhear co-òrdanaidhean na h-ìomhaigh. Glèidhidh e frith-chuibhreannan agus luachan taobh a-muigh na crìche, gus an urrainnear àireamhachadh leantainneach a dhèanamh rè dràgaidh.
- Tha `$motionReduce()` a' tilleadh nì rannsachaidh meadhan a tha a' riochdachadh roghainn an t-siostaim airson "buaidhean gluasadach a lùghdachadh". Leugh `.matches` gus an suidheachadh làithreach fhaighinn, agus èist ri `change` gus freagairt air atharrachaidhean. Ma tha `matchMedia` a dhìth san àrainneachd, tilleas e `undefined`.
- Tha `$reveal(view, item, block = 'nearest')` a' sgroladh dìreach a' chonaltraidh inghearach a chaidh ainmeachadh gus am bi an roghainn làithreach follaiseach. Ma thèid `'center'` a thoirt seachad, cuiridh e an roghainn sa mheadhan. Tha e freagarrach airson clàran-bìdh, toraidhean rannsachaidh agus liostaichean-tuiteam.
- Tha `$busy(el, active)` a' socrachadh no a' toirt air falbh `aria-busy`. A' cleachdadh `$loadBox(host, target?)`, cuiridh e beòthachadh feitheamh [Load](https://webc.site/zh/ui/Load) ris an t-ostair agus tilleas e nód àite-glèidhidh. Mar àbhaist, comharraichidh e an nód àite-glèidhidh mar ghnìomhach; ma thèid `target` a thoirt seachad, comharraichidh e an conaltradh sin an àite. Nuair a thig an luchdachadh gu crìch, thèid an nód àite-glèidhidh a thoirt air falbh agus cleachdar `$busy(target, false)` gus staid a' chonaltraidh a-muigh a ghlanadh.
- Tha `$loadWait(task, signal)` a' taisbeanadh `Load` snìomhach fhad 's a thathar a' feitheamh ri modail pop-up, agus tilleas e toradh a' ghnìomh thùsail. Mus cleachd thu e, toirt a-steach `../Load/_.js`. Thèid a' bheòthachadh a thoirt air falbh nuair a thig an gnìomh gu crìch no nuair a gheibhear comharra-casg. Thèid an tasgadh dinimigeach a chrìochnachadh co-dhiù; mus tèid a chur ris an dreach, nì thu sgrùdadh air `signal.aborted`.
- Thathar a' toirt a-steach `layerBind` mar àbhaist bho `dom/layer.js`. Nuair a thèid sreath snìomhach fhosgladh, glaodhaich `layerBind(mask, close)`; nuair a thèid a dùnadh no a dhì-cheangal, cuir an gnìomh an gnìomh glanaidh a thilleas e. Tha [Box](https://webc.site/zh/ui/Box) agus [Side](https://webc.site/zh/ui/Side) a' co-roinn an aon òrdugh dùnaidh; gach turas a thèid Esc a phutadh, cha tèid ach an sreath as ùire a chaidh fhosgladh a làimhseachadh. Ma thèid `close` fhàgail às, glèidhidh e an sreath sin agus casgaidh e dùnadh troimh-chèile air an t-sreath a bha fodha.

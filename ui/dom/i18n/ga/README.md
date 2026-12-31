# Leabharlann phríomhúil DOM gréasáin nádúrtha fíorshimplí

Sraith uirlisí nádúrtha bhrabhsálaí don oibriú DOM, don nascadh eachtraí agus don ghlanadh idempotent, gan spleáchais tríú páirtí ar bith; cuireann sí isteach ar chóid shamplach lámhscríofa agus tá sé comhoiriúnach le tástálacha DOM gan cheann.

## Príomhphointí nascachta

Tar éis nóid a chruthú, bain úsáid as `$on` chun feidhm dhícheangail gach eachtra a shábháil. Bain úsáid as `$un(un_li, onDone)` chun iad a chomhcheangal ina n-umar dhí-ghaera amháin; nuair a fheidhmítear í, scaoiltear iad in ord inbhéartach agus ansin glaontar `onDone`. Má theastaíonn léargas áitiúil a athrú, ní ghlanann `$unClear(un_li)` ach an liosta reatha, agus is féidir bailiú a leanúint ina dhiaidh sin.

## Sampla úsáide

```js
import { $add, $btn, $div, $on, $txt, $unRoot } from './ui/dom/_.js'

const box = $div('Panel'),
  btn = $btn('Btn Main')

$txt(btn, 'Cinntigh')
$add(box, btn)
$add(dom, box)

const unmount = $unRoot(box, [$on(btn, 'tap', () => {})])
```

## Comhéadain aschuir

- Cruthú nód: `$new(tag, cls)`, `$svg(tag)`, `$div(cls)`, `$b(cls)`, `$btn(cls)` (socrú uathoibríoch `type="button"`), `$span(cls)`, `$a(cls)`, `$img(cls)`, `$scroll(cls)`
- Léamh agus scríobh nóid: `$txt(el, text)`、`$cls(el, cls)`、`$toggle(el, cls, on)`、`$attr(el, key, val)`、`$get(el, key)`、`$has(el, cls)`、`$one(root, cls)`、`$find(root, cls)`、`$style(el, obj)`
- Oibríochtaí crainn: `$add(parent, ...children)`、`$ins(parent, child, ref)`、`$rm(el)`、`$clear(el)`、`$root()`
- Eachtraí agus glanadh: `$on(el, evt, fn, opt)`（tacaíonn sé le mapáil `tap -> click` agus le heisteach scrollaithe pasif）、`$hub(target, evt, fn)`（bunaithe ar `WeakMap + Set`, comhroinneann sé éisteachtaí nádúrtha aonair de réir eachtraí an sprioc agus déanann sé dí-nascadh go huathoibríoch nuair a shroichtear nialas）、`$esc(fn)`、`un = $un(un_li, onDone)`
- Tugann `$unRoot(root, un_li = [])` feidhm dhí-ghaera a ghlaoitear arís arís ar ais. Ag an gcéad dhí-ghaer, feidhmítear na feidhmeanna glantacháin in ord inbhéartach ar dtús, ansin baintear an nod fréamha.
- Coinníonn `$trimChildren(el, count)` na `count` gcinn de na fo-eilimintí tosaigh agus baintear na heilimintí breise ag an deireadh. Tar éis liosta a nuashonrú, is féidir na nóid atá ann cheana a athúsáid.
- Nuair a scaoiltear Esc, cuireann `$onEsc(el, close, enabled?)` bac ar bhabhtáil agus glaonn `close()`. Déantar neamhaird air le linn gruppáil carachtair ag an modh ionchúra. Má thugtar feidhm choinníle, ní láimhseáiltear ach nuair atá `enabled()` fíor; i gcásanna eile, ligear don sraith sheachtrach a fhreagairt a leanúint. Tugtar an fheidhm dhícheangail ar ais.
- Iompáiltear `resizeBind` go réamhshocraithe ó `dom/resize.js`. Leis an `ResizeObserver` céanna, faireann `resizeBind(resize, ...el_li)` ar iliomad nóid, agus tugtar an fheidhm a bhriseann an fhaire ar ais.
- Importaítear `watchLayout` go hainmnithe ó `dom/resize.js`. Éistíonn `watchLayout(onChange, ...el_li)` le hathruithe i méid na n-eilimintí agus le himeacht chríochnaithe athlasa `document.fonts` ag an am céanna, agus a fhilleann feidhm ghlanúcháin idimpóideach.
- Iompráiltear `onDetach` agus `onLeave` mar iompráilteanna ainmnithe ó `dom/detach.js`. Trí `MutationObserver` mall-chomhroinnte, gairtear `onDetach(el, onRemove)` ar ais uileamháin nuair a bhaintear nód ceangailte ón doiciméad; cuartaíonn `onLeave(el, onRemove)` dícheangal nód le `pagehide` leathánach neamh-BFCache, chun a chinntiú nach n-éireoidh ach uair amháin.

## Scrolling, fanacht agus dúnadh sraitheach

- Iompórtáiltear `pointOn` mar iompórtáil bhfoirdheontas ó `dom/point.js`. Cuimsíonn `pointOn(document, fn)` gluaiseachtaí comharthán ar an leathanaigh ar fad. Nuair a chuirtear eilimint in ionad `document`, ní gheofar gluaiseachtaí ach ar an eilimint sin agus ar a nódóin páirteacha. Comhroinneann an leathanaigh ar fad foinse ionchuir amháin. Nuair a thacaítear le nuashonraí comharthán amhach, ausaítear aon uair amháin; i dtimpeallachtaí eile, tionchaíonn an leathán comhroinnte isteach gluaiseachtaí luch agus teagmhála go haonfhoirmeach. Léann an gnáthghearradh comhordanáidí, uimhir chomharthán, cineál agus eilimint sprioc ar an aon chéanna. Cealaíonn an fheidhm a fhadóítear ag an nglaó an cuimsiú, agus nuair a théann an cuimsitheoir deireanach amach, baintear an t-ausálaí.
- In áirit `$lang(el)` clár teanga dó féin nó don seachrán is láimhe. Nuair nach bhfuil aon dhíseartú ann nó go bhfuil an clár folamh, in áirit `undefined` atá oiriúnach le seoladh chuig toncaire.
- Úsáideann `$pointX(rect, event, width = 1)` agus `$pointY(rect, event, height = 1)` go díreach an chearnóg atá tomhaiste, in áirit comhordanáid chreach nó ingearach ar leith, gan an leagan amach a léamh arís.
- Athraíonn `$point(el, event, width = 1, height = 1)` suíomh an phointeora go `[x, y]` laistigh den eilimint. Go réamhshocraithe, tugtar an suíomh coibhneasta ar ais; má thugtar leithead agus airde an íomhá bhunaidh, faightear comhordanáidí na híomhá. Coinnítear na deicheanna agus luachanna lasmuigh den raon chun ríomh leanúnach a dhéanamh le linn drú.
- Tugann `$motionReduce()` réad fiosrúcháin meáin don rogha chórais "laghdú éifeachtaí dinimiciúla" ar ais. Léigh `.matches` chun an socrú reatha a fháil, agus éist le `change` chun freagairt ar athruithe. Mura bhfuil `matchMedia` ar fáil sa timpeallacht, tugtar `undefined` ar ais.
- Ní dhéanann `$reveal(view, item, block = 'nearest')` ach an comhpháirt ingearach ar leith a scrollú chun an rogha reatha a thabhairt isteach sa limistéar infheicthe. Má thugtar `'center'`, lárnófar an rogha. Oiriúnach do chláir, torthaí cuardaigh agus liostaí anuasacha.
- Socraíonn nó baineann `$busy(el, active)` `aria-busy`. Cuirtear an t-anaiméad fanachta [Load](https://webc.site/zh/ui/Load) isteach sa tógáil le `$loadBox(host, target?)` agus tugtar an nod áitchoimeádta ar ais. Go réamhshocraithe, marcáiltear an nod áitchoimeádta mar bheacht; má thugtar `target`, marcáiltear an comhpháirt sin ina áit. Nuair a chríochnaíonn an luchtú, baintear an nod áitchoimeádta agus úsáidtear `$busy(target, false)` chun staid an chomhpháirthe sheachtraigh a ghlanadh.
- Ag fanacht le modúl pop-up, taispeánann `$loadWait(task, signal)` an `Load` snámhach agus tugann sé toradh an tasc bhunaidh ar ais. Iompáil `../Load/_.js` sula n-úsáidfear é. Baintear an t-anaiméad nuair a chríochnaíonn an tasc nó a fhaightear comhartha cealaithe. Déanfar an t-iompá dinimiciúil a chríochnú fós; sula n-ghaerfar é, seiceáil `signal.aborted`.
- Iompáiltear `layerBind` go réamhshocraithe ó `dom/layer.js`. Nuair a osclaítear sraith snámhach, glaontar `layerBind(mask, close)`; nuair a dhúnfar nó a dhíchumhachtófar í, feidhmítear an fheidhm glantacháin a thugtar ar ais. Comhroinneann [Box](https://webc.site/zh/ui/Box) agus [Side](https://webc.site/zh/ui/Side) an t-ord dúntha; le gach brú Esc, ní láimhseáiltear ach an sraith snámhach a osclaíodh den uair dheireanach. Má fhéadfar `close` a fhágáil ar lár, glasáiltear an sraith sin chun cosc a chur ar an sraith faoi a dhúnadh de thaisme.

# NavMenu — clàr-taice ceann-bhàrr freagairteach

Tha an deasg a’ taisbeanadh ceanglaichean seòlaidh glocas-glainne neo-eisimeileach ann an cruth còmhnard (a’ ath-chleachdadh `.BtnP` bho `Btn`, aig an aon àirde agus aig an aon dhathtachd ri `.BtnC` air an taobh dheis; tha an nì làithreach `.A` air a chomharrachadh le sàil a-staigh). Nuair a tha leud an t-sgrìn `<= 700px`, lùbadh e gu putan-bhargair chruinn gu fèin-ghnàthach. Air a’ chiad bhriogadh, luchdaichidh e seòladh-drathair-taobh `ui/Side` a rèir feumalachd, aig an aon àm ’s a tha e a’ gabhail a-steach liosta ceanglaichean HTML `<a>` a chaidh a rensachadh gu stèidhichte le uisgeachadh mean air mhean.

## Prìomh phuingean ceangail

Gairm `NavMenu(dom, pop_dom?, onPick?)` airson a cheangal; tilleadh `[init, setActive, unmount]`. Cleachd `init(items, active?)` gus na ceanglaichean agus an duilleag làithreach a shuidheachadh aig an aon àm; chan fheum gach nì ach `[label, href]`. Faodar seòladh ceangail no innleacs a thòisicheas aig 0 a chur mar an duilleag làithreach; ma thèid a fhàgail às, cumaidh e air a’ roghainn a bha ann roimhe. Cleachd `setActive(key)` airson an duilleag làithreach atharrachadh a-righ.

Tha an seòladh deasg agus an drathair gluasadach ag co-roinn `onPick(href, index, label)` roghnach, gun fheum air luach tilleadh. Ma thèid cùl-fhiosrachadh a thoirt seachad, làimhsichidh an aplacaid an gluasad. Airson seòladh stèidhichte, gairm `navMenuHydrate` gus na ceanglaichean a chaidh a rensachadh ro làimh a cheangal; nuair a thèid a thoirt air falbh, gairm an gnìomh glanaidh a thillear.

## Cleachdadh

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Riendachadh air an neach-cleachdaiche
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Dachaigh', '/zh/'],
  ['Dòcamaidean', '/zh/doc/dev'],
  ['Co-phàirtean', '/zh/ui/']
], '/zh/')

// Hydrateachadh mean air mhean HTML staitigeach SSG (cum na leubailean `<a>` airson SEO)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Feartan

- Air an deasg `.NavList > .NavLink.BtnP` agus ann am bogsa-siùbhlaidh an t-ùrlàir `.NavDrawer > .NavLink` a' roinneadh an aon staid.
- Air an deasg, tha stoidhle nan ceanglaichean a' tighinn gu tur bho `.BtnP`, gun fhrèam a bharrachd; tha an oir chlì aca co-thaobhail ri susbaint na duilleige `.PageW`, chan eil feum air cùl-àirde àicheil airson cothromachadh.
- Tha e a' toirt taic do thoradh ro-riodhte SSG agus riendachadh neach-cleachdaiche Web

## Paramadairean agus às-tharraingean

- Tha às-tharraing bhunaiteach `NavMenu(dom, pop_dom = null, onPick = null)` ann, a’ tilleadh `[init, setActive, unmount]`. Is e `pop_dom` an t-àite-ceangail airson an drathair ghluasaid; ma thèid a fhàgail às, cleachdar prìomh nód a’ mhenu.
- `init(items, active = an roghainn mu dheireadh)` a’ suidheachadh liosta nan ceanglaichean agus an nì làithreach. Tha gach nì na `[label, href]`, agus faodar seòladh ceangail no innleacs a thòisicheas aig neoni a chur mar `active`.
- `setActive(indexOrHref)` a’ ùrachadh an nì làithreach agus a’ dùnadh an drathair ghluasaid. Thèid `onPick(href, index, label)` a thògail air nuair a thèid briogadh air an deasg no san drathair; mus tèid a thògail, chaidh an nì làithreach ùrachadh agus chaidh an gluasad nàdarra a chasg.
- Às-tharraing ainmichte `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: gabh os làimh `.NavMenu` a chaidh a rensachadh ro làimh; is e prìomh nód na duilleige bun-roghainn `pop_dom`, agus tilleadh gnìomh toirt air falbh. Ma tha putan no liosta a dhìth, tilleadh gnìomh neo-ghnìomhach.

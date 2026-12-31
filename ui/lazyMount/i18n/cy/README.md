# Llwythwr gosod modiwl asincron ac ailgeisio

Ar lwytho, dangoswch [Load](../Load/) ar unwaith; os methu, dangoswch botwm ailgeisio. Ar ôl dadlwytho, anwybyddir canlyniadau sy'n cyrraedd yn hwyr.

## Pwyntiau integreiddio

Yr argaeion angenrheidiol yw'r gwestiwr a `loader(signal)`. Mae'r llwythwr yn dychwelyd modiwl, ac mae ffwythiant rhagosodedig y modiwl yn derbyn y gwestiwr ac yn gallu dychwelyd ffwythiant dadlwytho. Ar ôl llwytho'n llwyddiannus neu ar ôl dangos y botwm ailgeisio, cyflawnir `onReady()` ddewisol. Mae `errTextGet()` yn darparu testun ar gyfer ailgeisio. Ar ôl galw'r ffwythiant dadlwytho, ni fydd modiwls sy'n cyrraedd yn hwyr yn cael eu hongian mwyach.

## Enghraifft o ddefnydd

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Methu llwytho, cliciwch i ailgeisio'
)
```

## Paramedrau a gwerth dychwelyd

- `host`: nod cynhwysydd i'w osod
- `loader`: ffwythiant llwytho modiwl sy'n dychwelyd Promise `() => import(...)`, sy'n gofyn am allforio rhagosodedig `(dom) => unmount`
- `onReady`: galwad ôl ddewisol (yn cael ei ysgogi ar ôl gosod llwyddiannus neu ddangos botwm ailgeisio)
- `errTextGet`: ffwythiant darllen testun methiant dewisol `() => string`
- Dychwela ffwythiant glanhau `unmount()`, sy'n canslo llwythi heb eu cwblhau ac yn dadgosod y golwg isod a osodwyd

## Llwytho modiwls a data ar yr un pryd

Mae `lazyView(host, load, render, failed?, onReady?, target?)` yn dangos cyflwr aros mewn cynhwysydd arbennig. Ym mhob ymgais, pasiair `AbortSignal` newydd at `load`. Ar lwyddiannus, gelwir `render(result)`; gall hwn ddychwelyd ffwythiant glanhau. Pan fod angen botwm ailgeisio addasol, pasiwch `failed(button, host)`. Mae `target` yn pennu'r nod sy'n marcio cyflwr brysur.

Yn yr adlewyrchiad darlunio [Box](../Box/), galwch `lazyDialog(card, load, render, failed?)`; bydd hyn yn canolbwyntio ar y deialog ar unwaith ac yn marcio `aria-busy`. Rhowch y ffwythiant glanhau a ddychwelir i'r deialog, fel y gellir canslo'r cais pan fydd yn cau.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

## Gosod ar y cynnwys presennol yn ôl yr angen

`lazyCached(host, un_li, [load, peek], render)` defnyddir gyda [preload](../preload/). Os oes crys eisoes, rhedynnir yn gydamserol; wrth lwytho am y tro cyntaf, dangosir cynnydd mewn nod dros dro. Os yw'r llwytho'n methu, bydd clicio i ailgeisio yn galw'r ffwythiant llwytho eto. Rhowch ffwythiant glanhau'r golwg is yn yr un `un_li`, fel cael eu rhyddhau gyda'i gilydd wrth adael y dudalen. Os nad oes angen darllen y crys yn gydamserol, defnyddiwch `lazySlot(host, un_li, load, render)` yn uniongyrchol.

## Llwytho mewn paralel

`lazyGroup(host, un_li, load_li, render)` yn galw pob ffwythiant llwytho ar yr un pryd, gan rannu un arwydd llwytho. Pan fydd yr holl ganlyniadau'n barod, mae `render` yn derbyn y dreffenyn canlyniadau yn y drefn wreiddiol. Os yw pob ffwythiant llwytho'n dychwelyd yn gydamserol, caiff ei ddangos yn uniongyrchol. Os yw un elfen yn methu, gellir ailgeisio'r grŵp cyfan; gyda [loadCached](../preload/), gellir ailddefnyddio canlyniadau a lwyddodd eisoes. Ar ôl dadlwytho, anwybyddir canlyniadau oediwyr.

Mae'r paramedr dewisol olaf `progress` ar gyfer `lazyCached` a `lazySlot` yn `true` yn ddiofyn. Ar gyfer cynnwys ychwanegol nad yw'n effeithio ar y gweithrediadau craidd, gellir pasio `false` i hepgor yr arwydd llwytho; mae botwm ailgeisio yn parhau i'w ddangos wrth fethiant.

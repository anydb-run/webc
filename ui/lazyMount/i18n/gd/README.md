# Mountadh modalan asioncronach is luchdaiche ath-chosgais

Nuair a thèid a luchdachadh, nochd [Load](../Load/) sa bhad; ma thèid e ceàrr, nochd putan ath-dhèanaimh. Às dèidh aonachadh, thèid toraidhean a thig an dèidh sin a leigeil seachad.

## Prìomh phuingean ceangail

'S e an t-aoigh agus `loader(signal)` na paramadairean riatanach. Thilleas an luchdaiche modail; ghabhaidh gnìomh àbhaisteach a' mhodail an t-aoigh agus faodaidh e gnìomh aonachaidh a thilleadh. An dèidh luchdachadh soirbheachail no an dèidh putan ath-dhèanaimh a nochdadh, thèid `onReady()` roghnach a chur an gnìomh. Bheir `errTextGet()` teacsa airson ath-dhèanamh. Às dèidh gnìomh aonachaidh a ghairm, cha tèid modalan a thig an dèidh sin a chur ris tuilleadh.

## Eisimpleir cleachdaidh

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Dh'fhàillig an luchdachadh, briog airson ath-chosgais'
)
```

## Paramadairean is luachan tilleadh

- `host`: nód conntain airson mountadh
- `loader`: gnìomh luchdachaidh modail a thilleas Promise `() => import(...)`, le `(dom) => unmount` mar àrthar brìogheil
- `onReady`: call-back roghnach airson crìochnachadh (a' tachairt às dèidh mountadh soirbheachail no putan ath-chosgais a thaisbeanadh)
- `errTextGet`: gnìomh roghnach airson teacsa meallachd a leughadh `() => string`
- `unmount()` a thilleas mar ghnìomh glanaidh, a' cur às do luchdachadh nach eil deiseil agus a' dì-mhountadh seallaidhean fo-thaice a chaidh a mhountadh mu thràth

## Luchdaich modalan agus dàta aig an aon àm

Tha `lazyView(host, load, render, failed?, onReady?, target?)` a' nochdadh staid feitheamh ann an coimeasachadh sònraichte. Airson gach oidhirp, thèid `AbortSignal` ùr a thoirt do `load`. Nuair a shoirbhicheas, thèid `render(result)` a ghairm; faodaidh e gnìomh glanaidh a thilleadh. Ma tha putan ath-dhèanaimh sònraichte a dhìth, cuir `failed(button, host)` a-steach. Tha `target` a' comharrachadh an nód a chuireas an staid bhuailteach an cèill.

Gairm `lazyDialog(card, load, render, failed?)` ann an gnìomh aiseir sealltainn [Box](../Box/), cuiridh e fòcas sa bhad air am pasgan pop-up agus comharraichidh e `aria-busy`. Thoir an gnìomh glanaidh a thilleas don phasgan pop-up gus an iarrtas a chur às nuair a thèid a dhùnadh.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

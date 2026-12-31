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

## Ceangail anns an susbaint a th' ann, nuair a tha e ri fhaighinn

Cleachdaidh `lazyCached(host, un_li, [load, peek], render)` còmhla ri [preload](../preload/). Nuair a tha ciallach ann mu thràth, nì e dearbhadh gu sioncronach. Air a' chiad uair a chraothaichteas, seallaidh e adhartas ann am nòd seachdaineach. Ma thèid e agam, bheir e air an fhoirmean a-rithist ma bhrùthaidh tu air ath-dhèanamh. Cuir an cleachdadh glanachaidh airson gach sub-riochd san aon `un_li`, agus leig a-mach gach nì nuair a fhalbhaidh tu bhon phàigh. Ma tha thu a' feuchainn ciallach gu sioncronach, faodaidh tu a' chleachdadh `lazySlot(host, un_li, load, render)` a chleachdadh gu dìreach.

## Luchdadh co-shìnte

`lazyGroup(host, un_li, load_li, render)` a' gairm gach gnìomh luchdaidh aig an aon àm, le aon chomharradh-luchdaidh co-roinnte. Nuair a bhios na toraidhean uile deiseil, gheibh `render` an t-sreath toraidhean san òrdugh tùsail. Ma thilleas na gnìomhan luchdaidh uile gu co-shìnte, thèid an taisbeanadh sa bhad. Ma dh'fhàilligeas aon earrann, faodar an sgioba gu lèir ath-ghairm; còmhla ri [loadCached](../preload/), faodar toraidhean a bha soirbheachail mar-thà ath-chleachdadh. Às dèidh an sguabadh às, thèid toraidhean a thig an dèidh a leigeil seachad.

Airson `lazyCached` is `lazySlot`, 's e `true` an luach àbhaisteach airson a' pharamadair roghnaich mu dheireadh, `progress`. Airson susbaint a bharrachd nach eil a' toirt buaidh air prìomh ghnìomhan, faodar `false` a phasgadh gus an comharradh-luchdaidh a sheachnadh; ma dh'fhàilligeas e, nochdaidh am putan ath-ghairm fhathast.

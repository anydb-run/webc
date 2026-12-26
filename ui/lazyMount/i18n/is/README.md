# Asýnkron uppsetning eininga og endurtilraunahleðslulið

Sýna [Load](../Load/) um leið og hleðslan hefst; sýna endurtilraunartakka við mistök. Eftir afmáun eru seint komin niðurstöður hunsaðar.

## Lykilatriði við að mæta inn

Nauðsynlegir stuðlar eru gestgjafinn og `loader(signal)`. Hleðslutækið skilar einingu; sjálfgefna fall einingarinnar tekur við gestgjafanum og getur skilað afmáunarfalli. Valfrjálsa `onReady()` er keyrt hvort heldur hleðsla takist eða endurtilraunartakki birtist. `errTextGet()` veitir texta fyrir endurtilraun. Eftir að afmáunarfallið er kallað festast seint komin einingar ekki lengur.

## Notkunardæmi

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Hleðsla misheppnaðist, smelltu til að reyna aftur'
)
```

## Stiklar og afturköll

- `host`: uppsetningarnótt (gámhnútur)
- `loader`: hleðslufall einingar sem skilar Promise, `() => import(...)`, þarf að útflýta sjálfgefið `(dom) => unmount`
- `onReady`: valfrjátt lokafall (keyrir eftir vel heppnaðri uppsetningu eða myndun á endurtilraunartakka)
- `errTextGet`: valfrjátt villutextasækiefall `() => string`
- Skilar `unmount()`-hreinsifalli sem afbýtur ókláraða hleðslu og afmálar þegar uppsett undirsýnir

## Hleðsla eininga og gagna samtímis

`lazyView(host, load, render, failed?, onReady?, target?)` sýnir biðstöðu í sérstöku ílátum. Við hverja tilraun er nýr `AbortSignal` sendur í `load`. Við árangur er `render(result)` kallað; það getur skilað hreinsunarfalli. Til að nota sérsniðinn endurtilraunartakka skal senda inn `failed(button, host)`. `target` tilgreinir hnútinn sem merkir áskipstöðu.

Kallaðu `lazyDialog(card, load, render, failed?)` í afritunarfalli [Box](../Box/). Þá er sprettiglugginn einbeittur strax og merkt með `aria-busy`. Gefðu hreinsunarfallið sem skilað er til sprettigluggans svo beiðnin sé hætt þegar hann er lokaður.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

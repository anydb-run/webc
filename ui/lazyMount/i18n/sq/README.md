# Montimi asinkron i moduleve dhe ngarkuesi me ripërpjekje

Gjatë ngarkimit, tregohet menjëherë [Load](../Load/); në rast dështimi, tregohet butoni i ripërpjekjes. Pas çmontimit, rezultatet e vonuara shpërfillen.

## Pikat kryesore të integrimrit

Parametrat e domosdoshëm janë pritësi dhe `loader(signal)`. Ngarkuesi kthen një modul; funksioni parazgjedhur i modulit pranon pritësin dhe mund të kthejë një funksion çmontimi. Pas ngarkimit të suksesshëm ose pas shfaqjes së butonit të ripërpjekjes, ekzekutohet `onReady()` opsionale. `errTextGet()` ofron tekstin e ripërpjekjes. Pas thirrjes së funksionit të çmontimit, moduli i vonuar nuk do të montohet më.

## Shembull përdorimi

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Ngarkimi dështoi, klikoni për ripërpjekje'
)
```

## Parametrat dhe vlerat e kthyera

- `host`: nyja e enës së montimit
- `loader`: funksioni i ngarkimit të modulit që kthen një Promise `() => import(...)`, i cili duhet të eksportojë si default `(dom) => unmount`
- `onReady`: kthim opsional i përfundimit (aktivizohet pas montimit të suksesshëm ose paraqitjes së butonit të ripërpjekjes)
- `errTextGet`: funksion opsional për marrjen e tekstit të dështimit `() => string`
- kthen funksionin e pastrimit `unmount()`, i cili anullon ngarkimet e papërfunduara dhe çmonton pamjet nënë të montuara

## Ngarkimi njëkohësisht i moduleve dhe i të dhënave

`lazyView(host, load, render, failed?, onReady?, target?)` tregon gjendjen e pritjes brenda një kontenieri të posaçëm. Çdo përpjekje i përcjell një `AbortSignal` të ri te `load`. Pas suksesit, thirret `render(result)`, i cili mund të kthejë një funksion pastrimi. Kur kërkohet një buton ripërpjekjeje i personalizuar, përcjell `failed(button, host)`. `target` përcakton nyjen që shënon gjendjen e zënë.

Thirrni `lazyDialog(card, load, render, failed?)` brenda kthimores së renderimit të [Box](../Box/); kjo do ta fokusojë menjëherë dritaren pop-up dhe do të shënojë `aria-busy`. Jepi dritares pop-up funksionin e pastrimit të kthyer, që të anulohet kërkesa kur ajo mbyllet.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

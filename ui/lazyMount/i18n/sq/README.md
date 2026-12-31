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

## Ngarko sipas nevojës brenda përmbajtjes ekzistuese

`lazyCached(host, un_li, [load, peek], render)` përdoret së bashku me [preload](../preload/). Kur ekziston cache, renderimi është sinkron; gjatë ngarkimit të parë, përparimi shfaqet në një nyje të përkohshme. Pas dështimit të ngarkimit, klikimi për ta provuar përsëri thërret sërish funksionin e ngarkimit. Vendosni funksionin e pastrimit të pamjes nënës në të njëjtën `un_li`, që të çlirohet së bashku kur largoheni nga faqja. Kur nuk kërkohet lexim sinkron i cache-it, mund të përdoret drejtpërdrejt `lazySlot(host, un_li, load, render)`.

## Ngarkim paralel

`lazyGroup(host, un_li, load_li, render)` thërret njëkohësisht funksionet e ngarkimit, duke përdorur një tregues ngarkimi të përbashkët. Pasi të gjitha rezultatet të jenë gati, `render` i merr rezultatet sipas rendit fillestar. Kur të gjitha funksionet e ngarkimit kthehen sinkron, paraqitet menjëherë. Nëse njëri element dështon, e gjithë grupi mund të riprovohet; në bashkëpërdorim me [loadCached](../preload/), rezultetet e suksesshme mund të ripërdoren. Pas shkarkimit, rezultatet e vonuara shpërfillen.

Te `lazyCached` dhe `lazySlot`, parametri i fundit opsional `progress` ka vlerën parazgjedhore `true`. Për përmbajtje shtesë që nuk ndikon në veprimet kryesore, mund të kalohet `false` për të mos shfaqur treguesin e ngarkimit; në rast dështimi, butoni i riprovimit shfaqet ende.

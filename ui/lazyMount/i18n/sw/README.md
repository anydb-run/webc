# Ufungaji wa Moduli za Asinkroni na Kifaa cha Kupakia Upya

Unapopakia, onyesha [Load](../Load/) mara moja; ikiwa imeshindikana, onyesha kitufe cha kujaribu tena. Baada ya kutolewa, matokeo yanayofika baadeye yatakipuuzwa.

## Mambo muhimu ya kuunganisha

Vigezo lazima ni mwenyeji na `loader(signal)`. Kipakiahaki hunarudisha moduli; kazi ya chaguo-msingi ya moduli hupokea mwenyeji na inaweza kurudisha kazi ya kutolea. Baada ya kupakia kufanikiwa au kuonyesha kitufe cha kujaribu tena, `onReady()` inayoweza kuchaguliwa hutekelezwa. `errTextGet()` hutoa maandishi ya kitufe cha kujaribu tena. Baada ya kuita kazi ya kutolea, moduli zinazofika baadeye hazitaunganishwa tena.

## Mfano wa Matumizi

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Upakaji umeshindwa, bonyeza kupakia upya'
)
```

## Vigezo na Thamani Zinazorudishwa

- `host`: nodi ya chombo cha kufungia
- `loader`: utendakazi wa kupakia moduli unaorudisha Promise `() => import(...)`; unahitaji kutoa export ya chaguo-msingi `(dom) => unmount`
- `onReady`: utendakazi wa kurejea wa hiari (hufanyika baada ya kufungwa kwa mafanikio au baada ya kuonyeshwa kwa kitufe cha kupakia upya)
- `errTextGet`: utendakazi wa hiari wa kusoma maandishi ya hitilafu `() => string`
- Hurudisha utendakazi wa `unmount()` wa kusafisha; hughairisha upakaji usiokamilika na hufuta maono ya ndani yaliyofungwa

## Kupakia moduli na data kwa wakati mmoja

`lazyView(host, load, render, failed?, onReady?, target?)` huonyesha hali ya kusubiri ndani ya chombo maalumu. Kila jaribio hupitisha `AbortSignal` mpya kwa `load`. Baada ya mafanikio, `render(result)` haitwa, na inaweza kurudisha kazi ya usafishaji. Ikiwa unahitaji kitufe cha kujaribu tena kilichobinafsishwa, pitisha `failed(button, host)`. `target` huamua nodi inayowekwa alama ya hali ya kushughulika.

Ndani ya kazi ya kurudisha ya [Box](../Box/), kuita `lazyDialog(card, load, render, failed?)` kitazingatia dirisha mara moja na kuweka alama ya `aria-busy`. Ipe kazi ya usafishaji inayorudishwa kwa dirisha hilo, ili ombi liweze kughairiwa linapofungwa.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

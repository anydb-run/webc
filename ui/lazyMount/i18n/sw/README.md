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

## Funga kulingana na hitaji ndani ya maudhui yaliyopo

`lazyCached(host, un_li, [load, peek], render)` inatumikanye pamoja na [preload](../preload/). Kuna cache tayari, inarender kwa njia ya sawa; wakati wa kupakia kwa mara ya kwanza, inaonyesha maendeleo kwenye nodi ya muda. Iwapo upakiaji utashindwa, kubonyeza jaribu tena kutaita tena funksi ya kupakia. Weka funksi ya usafishaji wa mtazamo mdogo ndani ya `un_li` ileile, ili iachiliwe pamoja unapotoka kwenye ukurasa. Iwapo hakuna haja ya kusoma cache kwa njia ya sawa, unaweza kutumia moja kwa moja `lazySlot(host, un_li, load, render)`.

## Kupakia kwa sambamba

`lazyGroup(host, un_li, load_li, render)` huita kazi zote za kupakia kwa wakati mmoja, zikishiriki ujio mmoja wa kupakia. Baada ya matokeo yote kuwa tayari, `render` hupokea mfanyano wa matokeo kwa mpangilio wa awali. Kazi zote za kupakia zinaporudisha thamani kwa wakati mmoja, uchoraji hufanyika moja kwa moja. Ikiwa kipengele kimoja kimekosa, kundi lote linaweza kujaribiwa tena; kwa kuunganisha na [loadCached](../preload/), matokeo yaliyofanikiwa yanaweza kutumiwa upya. Baada ya kuondolewa, matokeo yanayofika baadaye hupuuzwa.

Parameta ya mwisho inayoweza kuchaguliwa `progress` ya `lazyCached` na `lazySlot` kwa msingi ni `true`. Kwa maudhui ya ziada yasiyoathiri shughuli kuu, unaweza kutoa `false` ili kuepuka ujio wa kupakia; ikiwa kumekosa, kitufe cha kujaribu tena bado kitakuonekana.

# Ufungaji wa Moduli za Asinkroni na Kifaa cha Kupakia Upya

Zana ya JS tupu ya kuweka sandbox kwa njia ya asynchronous; wakati wa kuweka, inaonyesha kiotomatiki mchoro wa kupakia wa CSS tupu [Load](../Load/), na hudhibiti kughairi kwa mashindano ya `import()` ya kiotomatiki, kuzuia makosa, na kuonyesha kitufe cha kujaribu tena kwa kubofya; wakati wa kuondoa, inafunga kiotomatiki maisha ya moduli ndogo.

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

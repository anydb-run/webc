# Llwythwr gosod modiwl asincron ac ailgeisio

Offerthol asincronaidd JS pur ar gyfer mowntio sandbox; yn ystod y mowntio, mae'n dangos yn awtomatig yr animeiddiad llwytho [Load](../Load/) CSS pur, ac yn trin canslo cystadleuaeth `import()` dynamig, dalgylch camfanteisiadau a rhwystro, ynghyd â rhwystro adnewyddu clic; wrth ddadmowntio, mae'n ailgylchu cylch bywyd y is-fodiwl yn awtomatig.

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

# Mountadh modalan asioncronach is luchdaiche ath-chosgais

Uirlis JS fìor-ghlan airson sandbox a chur suas gu asioncronach; rè a’ chur suas, taisgeas i gu fèin-obrachail beòthachadh luchdachaidh [Load](../Load/) ann an CSS fìor-ghlan, agus làimhsichidh i cancellation rèis, glacadh mearachdan agus taisbeanadh putan ath-chosnaidh airson `import()` dinimigeach; rè an t-sguabadh às, glanaidh i beatha-mhodalan fo-àrd gu fèin-obrachail.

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

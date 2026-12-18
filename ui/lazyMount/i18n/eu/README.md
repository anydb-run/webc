# Modulu asinkronoen muntaketa eta berriro kargatzeko kargagailua

JS hutseko sandbox asinkronoaren muntaketa-tresna; muntaketa-prozesuan, CSS hutsezko [Load](../Load/) kargatze-animazioa automatikoki erakusten du, eta `import()` dinamikoen lehiaketa-baldintzen bertan behera uztea, akatsen detekzioa eta berrsaio-botoiaren errendatzea kudeatzen ditu. Desmuntatzean, azpimoduluen bizitza-zikloa automatikoki askatzen du.

## Erabilera-adibidea

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Kargatzeak huts egin du, egin klik berriro saiatzeko'
)
```

## Parametroak eta itzulketak

- `host`: muntaketa-kontainerraren nodoa
- `loader`: Promise bat itzultzen duen modulua kargatzeko funtzioa `() => import(...)`; beharrezkoa da `(dom) => unmount` esportazio lehenetsia
- `onReady`: aukerako osatze-atzeraeragina (arrakastarekin muntatu edo berriro saiatzeko botoia errendatu ondoren exekutatzen da)
- `errTextGet`: aukerako akats-testua irakurtzeko funtzioa `() => string`
- `unmount()` garbitze-funtzioa itzultzen du; kargatze amaitu gabekoak bertan behera uzten ditu eta dagoeneko muntatutako azpikusadak desmuntatzen ditu

# Modulu asinkronoen muntaketa eta berriro kargatzeko kargagailua

Kargatzean berehala erakutsi [Load](../Load/); huts eginez gero, berriz saiatzeko botoia erakutsi. Desinstalatu ondoren, berandu iritsitako emaitzak baztertu egiten dira.

## Integratzeko puntu nagusiak

Beharrezko parametroak ostalaria eta `loader(signal)` dira. Kargatzaileak modulua itzultzen du; moduluaren lehenetsitako funtzioak ostalaria jasotzen du eta desinstalatzeko funtzioa itzuli dezake. Kargatze arrakastatsua edo berriz saiatzeko botoia erakutsi ondoren, aukerako `onReady()` funtzioa exekutatzen da. `errTextGet()` funtzioak berriz saiatzeko testua eskaintzen du. Desinstalatzeko funtzioa deitu ondoren, berandu iritsitako moduluek ez dute berriro muntatzen.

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

## Modulua eta datuak aldi berean kargatzea

`lazyView(host, load, render, failed?, onReady?, target?)` funtzioak kontainer berezi batean itxaron-egoera erakusten du. Saiakera bakoitzean, `AbortSignal` berria igortzen zaio `load`-i. Arrakasta ostean, `render(result)` deitzen da; funtzio horrek garbitze-funtzio bat itzul dezake. Berriz saiatzeko botoia pertsonalizatu behar bada, eman `failed(button, host)` funtzioa. `target` parametroak lanpetuta dagoen egoera adierazten duen nodoa zehazten du.

[Box](../Box/)-en renderizazio-atzekoladan `lazyDialog(card, load, render, failed?)` deitzean, plexua berehala fokuratzen da eta `aria-busy` markatzen da. Itzulitako garbitze-funtzioa eman plexuari, itxi orduko eskaera bertan behera uzteko.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

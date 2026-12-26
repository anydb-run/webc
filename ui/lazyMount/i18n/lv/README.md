# Asinhrono moduļu piesaiste un atkārtota ielādes ielādētājs

Ielādēšanas laikā nekavējoties parāda [Load](../Load/), neveiksmes gadījumā parāda pārstartēšanas pogu. Pēc atinstalēšanas nokavētie rezultāti tiek ignorēti.

## Integrācijas galvenie punkti

Obligātie parametri ir saimnieks un `loader(signal)`. Ielādētājs atgriež moduli, kura noklusējuma funkcija pieņem saimnieku un var atgriezt atinstalēšanas funkciju. Pēc veiksmīgas ielādes vai pārstartēšanas pogas parādīšanās tiek izpildīta arī opcionālā funkcija `onReady()`. `errTextGet()` nodrošina pārstartēšanas tekstu. Pēc atinstalēšanas funkcijas izsaukšanas nokavētie moduļi vairs netiek piesaistīti.

## Lietošanas piemērs

```js
import lazyMount from './ui/lazyMount/_.js'

const unmount = lazyMount(
  demo_box,
  () => import('./demo.js'),
  () => {},
  () => 'Ielāde neizdevās, noklikšķiniet, lai mēģinātu vēlreiz'
)
```

## Parametri un atgrieztās vērtības

- `host`: piesaistes konteinera mezgls
- `loader`: moduļa ielādes funkcija, kas atgriež Promise `() => import(...)`, tai pēc noklusējuma jāeksportē `(dom) => unmount`
- `onReady`: opcionāla pabeigšanas apstrāde (tiek izsaukta pēc sekmīgas piesaistes vai atkārtota mēģinājuma pogas atveidošanas)
- `errTextGet`: opcionāla kļūdas teksta nolasīšanas funkcija `() => string`
- Atgriež `unmount()` tīrīšanas funkciju, kas pārtrauc nepabeigtu ielādi un atinstalē jau piesaistīto apakšskatu

## Moduļu un datu vienlaicīga ielāde

`lazyView(host, load, render, failed?, onReady?, target?)` īpašā konteinerī parāda gaidīšanas stāvokli. Katrā mēģinājumā funkcijai `load` tiek pārraidīts jauns `AbortSignal`. Pēc veiksmes tiek izsaukta funkcija `render(result)`, kas var atgriezt tīrīšanas funkciju. Ja nepieciešams pielāgot pārstartēšanas pogu, nododiet `failed(button, host)`. `target` norāda mezglu, kurā tiek atzīmēts aizņemtības stāvoklis.

Izsauciet `lazyDialog(card, load, render, failed?)` funkciju [Box](../Box/) atveidošanas atgriezeniskajā saiknē, lai uzreiz fokusētu uznirstošo logu un atzīmētu to ar `aria-busy`. Nododiet atgriezto tīrīšanas funkciju uznirstošajam logam, lai aizveroties tā pieprasījums tiktu pārtraukts.

```js
const close = Box((card) =>
  lazyDialog(
    card,
    (signal) => Promise.all([import('./detail.js'), readDetail(signal)]),
    ([{ default: detail }, data]) => detail(card, data)
  )
)
```

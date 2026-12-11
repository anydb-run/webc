# Griestē piestiprināts matēta stikla sānu navigācijas izvēlne

Neraugāma šķidra stikla griestu un sānu navigācijas panelis (bez ārējām ēnām), kas, izmantojot `var(--nav-top, 68px)`, plūstoši sinhronizējas ar augšējās navigācijas joslas paslēpšanu/unrādīšanu, nosakot pozīciju un ierobežojot redzamās zonas augstumu. Tas ietver virsrakstu nodalošu līniju, vairāku līmeņu iekšējo atkāpi (`.L3`) un pašreizējā stāvokļa zilu indikācijas joslu kreisajā pusē, kā arī atbalsta dinamisko CSR renderēšanu un SSG progresīvo hidratāciju.

## Lietošanas piemērs

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentācija',
  [
    ['Ātrā sākšana', '#start', true],
    ['Saturs struktūra', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progresīvas hidratācijas statiskā renderēšanas DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri un eksporta funkcijas

- Noklusējuma eksports `Menu(dom, title, item_li, onPick)`: vienums ir `[label, href, active, level]`; atgriež `{ setItems, setActive, setTitle, unmount }`
- Nosauktais eksports `menuHydrate(root, onPick)`: tieši pārņem iepriekš renderēto `.Menu` mezglu un atgriež `[setActive, unmount]`

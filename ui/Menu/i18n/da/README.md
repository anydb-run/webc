# Fastsat mat sidepanelmenu

Nahtloses, flüssigglasagtiges Decken- und Seiten-Navigationspanel (ohne äußeren Schatten), das durch `var(--nav-top, 68px)` sanft mit der oberen Navigationsleiste ein- und ausgeblendet wird, die Positionierung steuert und die Höhe des sichtbaren Bereichs begrenzt. Es verfügt über eine integrierte Titel-Trennlinie, mehrstufige Einrückungen (`.L3`) sowie einen blauen linken Indikationsbalken für den aktuellen Zustand und unterstützt dynamisches CSR-Rendering sowie progressive Hydratisierung bei SSG.

## Brugseksempel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentation',
  [
    ['Kom i gang', '#start', true],
    ['Mappestruktur', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progressiv hydrering af statisk gengivet DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametre og eksport

- Standardeksport `Menu(dom, title, item_li, onPick)`: elementer angives som `[label, href, active, level]`, returnerer `{ setItems, setActive, setTitle, unmount }`
- Navngivet eksport `menuHydrate(root, onPick)`: overtager direkte den forudgengivne `.Menu`-node, returnerer `[setActive, unmount]`

# Anhaftendes, matter Seitenleisten-Navigationsmenü

Nahtloses Decken-Seitennavigationspanel aus flüssigem Glas (ohne äußeren Schatten), das sich über `var(--nav-top, 68px)` reibungslos mit der oberen Navigationsleiste ein- und ausblendet, die Positionierung steuert und die Höhe des sichtbaren Bereichs begrenzt. Es verfügt über eine integrierte Titel-Trennlinie, mehrstufige Einrückungen (`.L3`) sowie einen blauen linken Indikationsbalken für den aktuellen Zustand und unterstützt dynamisches CSR-Rendering sowie progressive Hydratation bei SSG.

## Anwendungsbeispiel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentation',
  [
    ['Schnelleinstieg', '#start', true],
    ['Verzeichnisstruktur', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progressives Hydration-Rendering des statischen DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameter und Exporte

- Standardexport `Menu(dom, title, item_li, onPick)`: Einträge im Format `[label, href, active, level]`, gibt `{ setItems, setActive, setTitle, unmount }` zurück
- Benannter Export `menuHydrate(root, onPick)`: Übernimmt direkt den vorgerenderten `.Menu`-Knoten, gibt `[setActive, unmount]` zurück

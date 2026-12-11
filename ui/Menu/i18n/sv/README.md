# Takmonterad matt sidofält-navigeringsmeny

Sömlöst tak- och sidonavigationspanel i flytande glas (utan yttre skugga), som med `var(--nav-top, 68px)` mjukt synkroniseras med den övre navigeringsfältets inkollapsning/visning för att positionera sig och begränsa den synliga höjden. Den har inbyggd titelseparerare, flernivåindragning (`.L3`) samt en blå indikator till vänster för det aktuella läget, och stöder dynamisk CSR-rendering samt progressiv hydrering med SSG.

## Användningsexempel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentation',
  [
    ['Snabbstart', '#start', true],
    ['Innehållsförteckning', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progressivt hydrerad statiskt renderad DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrar och export

- Standardexport `Menu(dom, title, item_li, onPick)`: elementen anges som `[label, href, active, level]` och returnerar `{ setItems, setActive, setTitle, unmount }`
- Namngiven export `menuHydrate(root, onPick)`: tar direkt över den förrenderade `.Menu`-noden och returnerar `[setActive, unmount]`

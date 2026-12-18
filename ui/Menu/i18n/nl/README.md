# Gematteerd vastplafond-zijbalknavigatiemenu

Naadloos zwevend glazen plafond- en zijpaneel voor navigatie (zonder externe schaduw), dat via `var(--nav-top, 68px)` soepel meebeweegt met de bovenste navigatiebalk bij het inklappen/uitklappen, de positie bepaalt en de zichtbare hoogte beperkt. Het bevat een ingebouwde scheidingslijn voor titels, meerlaagse inspringing (`.L3`) en een blauwe indicator aan de linkerkant voor de huidige status. Ondersteunt dynamische CSR-rendering en progressieve hydratatie met SSG.

## Gebruiksvoorbeeld

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Documentatie',
  [
    ['Snel aan de slag', '#start', true],
    ['Mappenstructuur', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progressief gehydrateerde statische DOM-rendering
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameters en exports

- Standaard export `Menu(dom, title, item_li, onPick)`: item verwijst naar `[label, href, active, level]`, retourneert `{ setItems, setActive, setTitle, unmount }`
- Genoemde export `menuHydrate(root, onPick)`: neemt direct de voorgerenderde `.Menu`-node over, retourneert `[setActive, unmount]`

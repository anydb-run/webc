# Menûya navigasyonê ya panela alî ya mat a li serî

Panela navigasyonê ya serjorî û kêlekî ya şûşeya şil a bêkêmasî (bê siya derve), bi `var(--nav-top, 68px)` re bi panela navigasyonê ya jorîn re bi awayekî nerm digunce/dixuye, cihê xwe bi awayekî hevaheng destnîşan dike û bilindahiya herêma dîtinê sînordar dike; xeta veqetandina sernavê, qatên çendastî yên hundurxistî (`.L3`) û şûna nîşander a şîn a çepê ya rewşa heyî tê de hene; renderkirina dînamîk a CSR û hîdrasyona pêşveçûyî ya SSG piştgirî dike.

## Mînaka bikaranînê

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokûmantasyon',
  [
    ['Destpêka bilez', '#start', true],
    ['Avahiya katalogê', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// DOM-a statîk a bi hîdrasyona gav-bi-gav
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametre û derxistin

- Derxistina standard `Menu(dom, title, item_li, onPick)`: hêman wekî `[label, href, active, level]` ne; `{ setItems, setActive, setTitle, unmount }` vedigere.
- Derxistina bi nav `menuHydrate(root, onPick)`: rasterast kontrola girêka `.Menu` ya pêş-renderkirî digire; `[setActive, unmount]` vedigere.

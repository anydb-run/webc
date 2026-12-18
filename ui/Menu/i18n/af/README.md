# Bo-vasgeplakte matglas sypaneel-navigasie

Naatlose vloeibareglas-plafon- en sykant-navigasiepaneel (sonder buitenskaduwee), wat deur `var(--nav-top, 68px)` glad met die boonste navigasiebalk inkrimp/verskyn, sy posisie bepaal en die sigbare gebied se hoogte beperk; dit bevat ingeboude titelskeidingslyne, meervlak-indentasie (`.L3`) en ’n blou linkerwaartse aanduidingsbalk vir die huidige status, met ondersteuning vir CSR-dinamiese uitlevering en SSG-geprogresseerde hidratasie.

## Gebruiksvoorbeeld

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentasie',
  [
    ['Vinnige begin', '#start', true],
    ['Gidsstruktuur', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Geleidelike hidratasie: statiese DOM-uitleg
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parameters en eksport

- Standaard-eksport `Menu(dom, title, item_li, onPick)`: item verwys na `[label, href, active, level]`, gee `{ setItems, setActive, setTitle, unmount }` terug
- Genaamde eksport `menuHydrate(root, onPick)`: neem die vooraf gerenderde `.Menu`-knoop direk oor, gee `[setActive, unmount]` terug

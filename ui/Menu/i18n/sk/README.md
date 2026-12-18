# Stropné matné bočné navigačné menu

Bezšvíkový stropný bočný navigačný panel s tekutým sklom (bez vonkajšieho tieňa), ktorý sa plynulo posúva a prispôsobuje zobrazeniu spolu s horným navigačným panelom na základe `var(--nav-top, 68px)`, pričom zároveň obmedzuje výšku viditeľnej oblasti. Obsahuje deliacu čiaru nadpisov, viacrovňové odsadenie (`.L3`) a modrú indikačnú čiaru vľavo pre aktuálny stav. Podporuje dynamické vykresľovanie CSR a progresívnu hydratáciu SSG.

## Príklad použitia

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentácia',
  [
    ['Rýchly štart', '#start', true],
    ['Štruktúra obsahu', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Progresívna hydratácia staticky vykresleného DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametre a exporty

- Predvolený export `Menu(dom, title, item_li, onPick)`: položka má tvar `[label, href, active, level]`, vráti `{ setItems, setActive, setTitle, unmount }`
- Namenný export `menuHydrate(root, onPick)`: priamo prevezme predvykreslený uzol `.Menu`, vráti `[setActive, unmount]`

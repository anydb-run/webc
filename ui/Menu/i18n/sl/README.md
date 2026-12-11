# Zlepjen matirani stranski navigacijski meni

Brezšivni stropni stranski navigacijski panel iz tekočega stekla (brez zunanjih senc), ki se prek `var(--nav-top, 68px)` gladko poveže z zgornjim navigacijskim vnosom ter se ob njegovem zvišanju ali skritju premika in omejuje njegova vidna višina; vključuje ločilno črto za naslove, večstopenjsko zamikanje (`.L3`) in modro levo kazalno črto za trenutno stanje, podpira pa tudi dinamično upodabljanje CSR ter postopno hidratizacijo SSG.

## Primer uporabe

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumenti',
  [
    ['Hitri začetek', '#start', true],
    ['Struktura vsebine', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// Statično izrisovanje s postopno hidratizacijo DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametri in izvozi

- Privzeti izvoz `Menu(dom, title, item_li, onPick)`: postavka pomeni `[label, href, active, level]`, vrne `{ setItems, setActive, setTitle, unmount }`
- Imenovani izvoz `menuHydrate(root, onPick)`: neposredno prevzame predhodno izrisano vozlišče `.Menu`, vrne `[setActive, unmount]`

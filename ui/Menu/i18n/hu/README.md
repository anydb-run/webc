# Mennyezeti, matt oldalsó navigációs menü

Zökkenőmentes, folyékony üveg hatást keltő, felül és oldalról navigáló panel (külső árnyék nélkül), amely a `var(--nav-top, 68px)` segítségével simán összehúzódik vagy megjelenik a felső navigációs sávval együtt; pontosan pozicionálja magát, miközben korlátozza a látható terület magasságát. Beépített címvonalat, többszintű behúzást (`.L3`), valamint a jelenlegi állapotot balról jelző kék sávot kínál. Támogatja a CSR dinamikus renderelését és az SSG fokozatos hidratálását.

## Használati példa

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { setItems, setActive, setTitle, unmount } = Menu(
  host,
  'Dokumentáció',
  [
    ['Gyors kezdés', '#start', true],
    ['Könyvtárszerkezet', '#tree', false, 3]
  ],
  (href, idx) => {}
)

// A fokozatosan hidratált, statikusan renderelt DOM
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Paraméterek és exportok

- Alapértelmezett export: `Menu(dom, title, item_li, onPick)`. A menüpontok `[label, href, active, level]` formátumúak, a függvény pedig `{ setItems, setActive, setTitle, unmount }` objektumot ad vissza
- Név szerinti export: `menuHydrate(root, onPick)`. Közvetlenül átveszi az előre renderelt `.Menu` csomópontot, és `[setActive, unmount]` tömböt ad vissza

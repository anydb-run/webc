# Urtearen arabera sailkatutako data-txartelen denbora-lerroko nabigazioa

Blog-posten zerrendetarako eta bertsioen egunkarientzako urtearen arabera multzokatutako data-txartelen zerrenda; mahaigainean, goialdean itsatsitako alboko barra da, eta pantaila estuetan (`<= 860px`), orrialdearen zabalera duen zerrenda arrunt bihurtzen da. CSR errendatzea eta SSGko estatiko-hidratazioa onartzen ditu.

## Erabilera-adibidea

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const { setGroups, setActive, setTitle, unmount } = Timeline(
  host,
  'Blogoa',
  [['2026', [['Motorraren kaleratzea', '12-06', '/blog/release', true, '2026-12-06']]]],
  (href) => {}
)

// DOM estatikoaren hidratazio graduala (etiketen deskonprimagarriko iragazkia muntatzeko)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametroak eta esportazioak

- Esportazio lehenetsia: `Timeline(dom, title, group_li, onPick, extraRender)`: `{ setGroups, setActive, setTitle, unmount }` itzultzen du.
- Esportazio izendatua: `timelineHydrate(root)`: SSRk zuzenean sortutako `.TagFilter` deskonprimagarria `ui/TagFilter`-ra hidratatzen du; txartelen `data-tag`-aren arabera, bat ez datozenak eta urte hutsak ezkutatzen ditu, eta desmuntatzeko funtzioa itzultzen du.

# NavMenu Responsivt toppunktnavigationsmenu

På skrivebordet vises glas-kapselnavigationslinks vandret (det aktive element har dobbeltlinjetræk med highlight `.A`). Ved viewport-bredde `<= 700px` foldes den automatisk til en cirkulær hamburger-knap, der åbner en sideudtrækbar navigering i `ui/Side`. Understøtter desuden progressiv hydrering af statisk renderet HTML `<a>`-linkliste.

## Brug

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klientbaseret rendering
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Forside', '/zh/', true],
    ['Dokumentation', '/zh/doc/dev', false],
    ['Komponenter', '/zh/ui/', false]
  ],
  document.body
)

// SSG statisk HTML-progressiv hydrering (bevarer SEO-direkteudskrivning af <a>-tags)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Funktioner

- På skrivebordet bruger `.NavList > .NavLink` og på mobil sideudtrækbar `.NavDrawer > .NavLink` samme tilstand
- Aktiv tilstand `.A` bruger glas-morforisme og `3px double` dobbeltrandskvalitet
- Understøtter SSG-forudrendering med direkteudskrivning og webklientbaseret rendering

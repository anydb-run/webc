# NavMenu Responsivt toppunktnavigationsmenu

På desktop vises uafhængige, glasagtige kapsler med navigationslinks vandret (genbruger `Btn`'s `.BtnP`, med samme højde og tekstur som `.BtnC` til højre; det aktive element `.A` markeres med en indadvendt skygge). Ved en skærmbredde `<= 700px` foldes de automatisk sammen til en rund hamburgerknap, der ved klik åbner sidepanelnavigationen i `ui/Side`. Der understøttes desuden en statisk renderet HTML-liste med `<a>`-links med progressiv hydration.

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

- `.NavList > .NavLink.BtnP` på desktop og `.NavDrawer > .NavLink` i mobilpanelet deler samme tilstand.
- På desktop afledes linkstilen udelukkende af `.BtnP` uden ekstra ramme. Den venstre kant flugter med sidens indhold `.PageW`, så der kræves ingen negativ margin til kompensation.
- Understøtter SSG-forudrendering med direkteudskrivning og webklientbaseret rendering

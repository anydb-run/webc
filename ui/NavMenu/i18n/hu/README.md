# NavMenu reszponzív felső navigációs menü

Asztali nézetben vízszintesen elrendezett, üvegkapszula-stílusú navigációs hivatkozásokat jelenít meg (az aktív elemet dupla vonalas kiemelés jelöli `.A`); `<= 700px` képernyőszélesség esetén automatikusan kör alakú menügombra csukódik, amelyre kattintva megjelenik az `ui/Side` oldalsó fióknavigáció. Emellett támogatja a fokozatos hidratálással működő, statikusan renderelt HTML `<a>` hivatkozások listáját is.

## Használat

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Kliensoldali renderelés
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Főoldal', '/zh/', true],
    ['Dokumentáció', '/zh/doc/dev', false],
    ['Komponensek', '/zh/ui/', false]
  ],
  document.body
)

// SSG statikus HTML-fokozatos hidratálás (megőrzi a közvetlenül kiszolgált, SEO-barát <a> címkéket)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Jellemzők

- Az asztali nézet `.NavList > .NavLink` és a mobilos fiók `.NavDrawer > .NavLink` egységes állapotot használ.
- A `.A` aktív állapot üveghatást és `3px double` dupla szegélyérzetet alkalmaz.
- Támogatja az SSG-előre renderelt közvetlen kiszolgálást és a webes kliensoldali renderelést is.

# NavMenu reszponzív felső navigációs menü

Asztali nézetben vízszintesen, egymástól független, üvegkapszula-szerű navigációs hivatkozások jelennek meg (a `Btn` `.BtnP` osztályát felhasználva, így egyenlő magasságúak és textúrájúak a jobb oldali `.BtnC` elemekkel; az aktuális elemet a `.A` belső árnyéka jelöli). Amikor a nézet szélessége `<= 700px`, automatikusan kör alakú hamburger-gombra zsugorodnak, melyre kattintva az `ui/Side` oldalsó fióknavigáció nyílik meg. Ugyanakkor támogatja a fokozatos hidratációval statikusan renderelt HTML `<a>` hivatkozási listát is.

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

- Az asztali nézet `.NavList > .NavLink.BtnP` elemei és a mobilos fiók `.NavDrawer > .NavLink` elemei ugyanazt az állapotot használják.
- Az asztali hivatkozások stílusa teljes egészében a `.BtnP` osztályból származik; nincs hozzá tartozó keret, bal széle pedig egy vonalba áll az oldal tartalmát határoló `.PageW` elemmel, így nincs szükség negatív margóval történő kompenzálásra.
- Támogatja az SSG-előre renderelt közvetlen kiszolgálást és a webes kliensoldali renderelést is.

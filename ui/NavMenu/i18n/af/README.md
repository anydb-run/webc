# NavMenu responsiewe boonste navigasiemenu

Op die lessenaar word onafhanklike glas-kapsule-navigasieskakels horisontaal vertoon (hergebruik `Btn` se `.BtnP`, met dieselfde hoogte en tekstuur as die regterkant se `.BtnC`; die aktiewe item `.A` word deur 'n ingedrukte skaduwee aangedui). Wanneer die sigbare breedte `<= 700px` is, word dit outomaties saamgevou tot 'n ronde hamburgerknoppie; wanneer daarop geklik word, verskyn die `ui/Side`-sypaneel-navigasie. Dit ondersteun ook 'n HTML-lys van `<a>`-skakels met progressiewe hidrasie en statiese uitlewering.

## Gebruik

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Kliënt-kant oordrag
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Tuisblad', '/zh/', true],
    ['Dokumentasie', '/zh/doc/dev', false],
    ['Komponente', '/zh/ui/', false]
  ],
  document.body
)

// SSG statiese HTML met progressiewe hidrasie (SEO-vriendelike direk uitgelewerde `<a>`-merke behou)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Kenmerke

- Die desktop-`.NavList > .NavLink.BtnP` en die mobiele paneel-`.NavDrawer > .NavLink` deel dieselfde status
- Die skakelstyl op die lessenaar kom volledig uit `.BtnP`, sonder 'n bykomende raam; die linker rand bly op dieselfde lyn as die bladsy-inhoud `.PageW`, sonder dat 'n negatiewe buitelyn nodig is om dit te kompenseer
- Ondersteun SSG-voorafgelewerde inhoud asook webkliënt-ordrag

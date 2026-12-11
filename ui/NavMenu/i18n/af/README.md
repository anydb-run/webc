# NavMenu responsiewe boonste navigasiemenu

Op lessenaar word glaskapsul-navigasieskakelaars horisontaal vertoon (die aktiewe item het 'n dubbellyn-omlyningseffek `.A`); by 'n skermwydte van `<= 700px` klap dit outomaties saam tot 'n ronde hamburgerknoppie, en wanneer daarop geklik word, verskyn die `ui/Side`-sytrek-navigasie. Dit ondersteun ook 'n HTML-`<a>`-skakellyste met progressiewe hidrasie vir statiese oordrag.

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

- Die lessenaar-`.NavList > .NavLink` en die mobiele treklaai se `.NavDrawer > .NavLink` deel dieselfde status
- Die aktiewe toestand `.A` gebruik 'n glasmimiek en 'n `3px double`-dubbelraam-effek
- Ondersteun SSG-voorafgelewerde inhoud asook webkliënt-ordrag

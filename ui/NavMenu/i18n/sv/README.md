# NavMenu Responsivt toppmeny för navigering

På desktop visas fristående glasformade kapsel-navigationslänkar horisontellt (återanvänder `.BtnP` från `Btn`, samma höjd och textur som `.BtnC` till höger, aktiv post `.A` markeras med inre skugga), vid vybredd `<= 700px` fälls de automatiskt ihop till en rund burgerknapp som vid klick öppnar `ui/Side`-sidodrägskåpsnavigering, stödjer samtidigt progressiv hydratisering av statiskt renderade HTML-`<a>`-länkar.

## Användning

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klientrendering
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Hemsida', '/zh/', true],
    ['Dokumentation', '/zh/doc/dev', false],
    ['Komponenter', '/zh/ui/', false]
  ],
  document.body
)

// SSG statisk HTML med progressiv hydrering (behåller SEO-optimerade <a>-taggar direkt i utdatan)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Funktioner

- Desktopens `.NavList > .NavLink.BtnP` och mobildrägskåpets `.NavDrawer > .NavLink` delar samma tillstånd
- Desktoplänkar får sin styling helt från `.BtnP`, utan extra yttre ram, vänsterkant linjerad med sidoinnehållet `.PageW`, ingen negativ utomrums kompensation krävs
- Stöder både förrenderad SSG-utdata och klientrendering via webben

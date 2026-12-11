# NavMenu Responsivt toppmeny för navigering

På skrivbordet visas navigeringslänkar som horisontella glaskapslar (det aktiva elementet har en dubbel konturhighlight `.A`). Vid en skärmvidd `<= 700px` fälls menyn automatiskt ihop till en rund hamburgerknapp. Vid klick öppnas sidodragen `ui/Side`. Stöder även progressiv hydrering av statiskt renderade HTML-listor med `<a>`-länkar.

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

- `.NavList > .NavLink` på skrivbordet och `.NavDrawer > .NavLink` i mobilmenyn delar samma tillstånd
- Det aktiva tillståndet `.A` använder glassmorphism och en `3px double`-dubbelkant
- Stöder både förrenderad SSG-utdata och klientrendering via webben

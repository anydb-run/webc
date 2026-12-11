# NavMenu responsiv toppnavigering

På skrivebordet blir navigeringslenkjer vist sideveis som glasaktige kapslar (det aktive elementet har ein dobbeltlinja opplysing `.A`). Ved ei visningsbreidd på `<= 700px` blir menyen automatisk bretta saman til ein rund hamburgerknapp; ved trykk opnar sidepanelet `ui/Side` seg. Samstundes støttar det ei HTML-`<a>`-lenkjeliste med statisk rendering og gradvis hydrering.

## Bruk

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klientrendering
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Forside', '/zh/', true],
    ['Dokumentasjon', '/zh/doc/dev', false],
    ['Komponentar', '/zh/ui/', false]
  ],
  document.body
)

// SSG statisk HTML med gradvis hydrering (bevarer SEO-venleg direkteutskrift av <a>-taggar)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Eigenskapar

- På skrivebordet deler `.NavList > .NavLink` og i mobilsidepanelet `.NavDrawer > .NavLink` same tilstand
- Den aktive tilstanden `.A` nyttar glasliknande utforming og ein dobbel kant med `3px double`
- Støttar SSG-forrendering med direkteutskrift og klientrendering på nettet

# NavMenu – responsivt toppnavigasjonsmeny

På skrivebord vises navigasjonslenkene horisontalt som glasskapsel-lenker (det aktive elementet har dobbel konturstrekning `.A`). Ved en skjermbredde `<= 700px` foldes menyen automatisk sammen til en rund hamburgerknapp; klikk åpner sidepanelet `ui/Side`. Støtter også gradvis hydrering av statisk renderte HTML-`<a>`-lenkeler.

## Bruk

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klientside-rendering
const [setItems, setActive, unmount] = NavMenu(
  nav_left,
  [
    ['Hjem', '/zh/', true],
    ['Dokumentasjon', '/zh/doc/dev', false],
    ['Komponenter', '/zh/ui/', false]
  ],
  document.body
)

// SSG – statisk HTML med gradvis hydrering (bevarer SEO-vennlige `<a>`-tagger i direkte utskrift)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Egenskaper

- På skrivebord deler `.NavList > .NavLink` og sidepanelet på mobil `.NavDrawer > .NavLink` samme tilstand
- Den aktive `.A`-tilstanden bruker glassmimikk og en tekstur med `3px double`-dobbelkant
- Støtter både SSG-forhåndsrendering og klientside-rendering i nettleseren

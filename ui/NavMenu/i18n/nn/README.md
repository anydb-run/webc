# NavMenu responsiv toppnavigering

På skrivebordet vises uavhengige, glasaktige kapslformde navigasjonslenkjer sidelengs (gjenbrukar `.BtnP` frå `Btn`, med same høgd og same uttrykk som `.BtnC` til høgre; gjeldande element `.A` blir markert med ein innovervendt skugge). Ved ein skjermbredde `<= 700px` blir dei automatisk samla til ein rund hamburgerknapp, og ved trykk opnar sidepanelet `ui/Side` seg. Støttar òg ei HTML-liste med `<a>`-lenkjer med progressiv hydrering ved statisk rendering.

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

- På skrivebordet deler `.NavList > .NavLink.BtnP` same tilstand som `.NavDrawer > .NavLink` i sidepanelet på mobil
- På skrivebordet kjem heile lenkjestilen frå `.BtnP`, utan ekstra ramme. Venstre kant ligg i linje med sidens innhald `.PageW`, og det trengst ingen negativ margin
- Støttar SSG-forrendering med direkteutskrift og klientrendering på nettet

# NavMenu – responsivt toppnavigasjonsmeny

På skrivebordet vises uavhengige glasstkapsler med navigasjonslenker horisontalt (gjenbruk av `Btn`-komponentens `.BtnP`, med samme høyde og uttrykk som `.BtnC` til høyre; den aktive lenken `.A` markeres med innvendig skygge). Ved en viewportbredde `<= 700px` foldes de automatisk sammen til en rund hamburgerknapp. Ved klikk åpnes sidepanelet `ui/Side`, og listen støtter samtidig gradvis hydrering av statisk renderede HTML `<a>`-lenker.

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

- `.NavList > .NavLink.BtnP` på skrivebordet og `.NavDrawer > .NavLink` i mobilpanelet deler samme tilstand
- Lenkestilene på skrivebordet hentes utelukkende fra `.BtnP`, uten ekstra ramme. Venstre kant er i linje med sideinnholdet `.PageW`, og det kreves ingen negativ margin som kompensasjon
- Støtter både SSG-forhåndsrendering og klientside-rendering i nettleseren

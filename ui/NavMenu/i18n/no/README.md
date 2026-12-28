# NavMenu – responsivt toppnavigasjonsmeny

Skriverbordet viser uavhengige, gjennomsiktige kapsler med navigasjonslenker horisontalt (gjenbruker `.BtnP` fra `Btn`, med samme høyde og uttrykk som `.BtnC` til høyre; den aktive lenken `.A` markeres med en innlagt skygge). Ved skjermbredde `<= 700px` foldes de automatisk sammen til en rund hamburgerknapp. Ved første klikk lastes sidepanelet `ui/Side` ved behov, og listen støtter også gradvis hydrering av statisk renderte HTML-`<a>`-lenker.

## Viktige punkter for integrering

Kall `NavMenu(dom, pop_dom?, onPick?)` for å montere. Returnerer `[init, setActive, unmount]`. Bruk `init(items, active?)` for å angi både lenker og aktiv side samtidig. Hvert element krever bare `[label, href]`. Aktiv side kan angis som lenkeadresse eller indeks fra 0; ved utelattelse beholdes forrige valg. Bytt aktiv side alene med `setActive(key)`.

Skriverbordsnavigasjon og mobilpanel deler den valgfrie hendelsen `onPick(href, index, label)`, som ikke krever returrekkeverdi. Når en callback leveres, håndterer applikasjonen navigeringen. For statisk navigering kalles `navMenuHydrate` for å koble til eksisterende lenker; ved avmontering kalles den returnerte oppryddingsfunksjonen.

## Bruk

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klientside-rendering
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Hjem', '/zh/'],
  ['Dokumentasjon', '/zh/doc/dev'],
  ['Komponenter', '/zh/ui/']
], '/zh/')

// SSG – statisk HTML med gradvis hydrering (bevarer SEO-vennlige `<a>`-tagger i direkte utskrift)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Egenskaper

- `.NavList > .NavLink.BtnP` på skrivebordet og `.NavDrawer > .NavLink` i mobilpanelet deler samme tilstand
- Lenkestilene på skrivebordet hentes utelukkende fra `.BtnP`, uten ekstra ramme. Venstre kant er i linje med sideinnholdet `.PageW`, og det kreves ingen negativ margin som kompensasjon
- Støtter både SSG-forhåndsrendering og klientside-rendering i nettleseren

## Parametere og eksport

- Standardeksporten `NavMenu(dom, pop_dom = null, onPick = null)` returnerer `[init, setActive, unmount]`. `pop_dom` er festepunktet for mobilpanelet; ved utelattelse brukes menyens rot.
- `init(items, active = forrige valg)` angir lenkelisten og det aktive elementet. Hvert element er `[label, href]`, og `active` kan være en lenkeadresse eller en indeks fra null.
- `setActive(indexOrHref)` oppdaterer det aktive elementet og lukker mobilpanelet. `onPick(href, index, label)` utløses ved klikk på skriverbordet eller i panelet. Det aktive elementet er allerede oppdatert og standardnavigeringen er blokkert før hendelsen utløses.
- Navngitt eksport `navMenuHydrate(root, pop_dom = $root(), onPick = null)`: overtar forhåndsrendera `.NavMenu`. `pop_dom` er som standard sidens rot; funksjonen returnerer en avmonteringsfunksjon. Hvis knappene eller listen mangler, returneres en tom funksjon.

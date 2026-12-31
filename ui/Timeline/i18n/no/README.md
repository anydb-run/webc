# Tidslinjenavigasjon for årspakket datokort

Datukortliste gruppert etter år, tilpassa blogginnleggslister og versjonsloggar. På skrivebord er dette eit fast sidemiljø, medan på smale skjermar (`<= 860px`) det går over til ei vanleg liste i full sidebreidd. Støttar CSR-rendering og statisk SSG-hydrering.

## Viktige punkter for integrasjon

Tidslinjen bruker en gruppert liste som datakilde. Når `onPick(href, name)` sendes inn, håndterer applikasjonen navigeringen. `init(title, group_li)` oppdaterer tittelen, årsgruppene og totaltallet synkront. `setActive(indexOrHref)` oppdaterer bare det aktuelle elementet. For statiske sider trenger du bare å kalle `timelineHydrate(root)` for å overta filtreringen av merker.

## Bruksempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blogg', [
  ['2026', [['Motorlansering', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Stigvis hydrering av statisk DOM (montering av tagg-nedtrekksfilter)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametere og eksport

- `Timeline(dom, onPick = null, extraRender = null)` returnerer `[init, setActive, unmount]`.
- `init(title, group_li)` oppdaterer tittelen, gruppene og antallet. Hver gruppe er `[år, artikkelliste]`, og hver artikkel er `[tittel, dato, lenke, valgt eller ikke, ISO-dato]`. Lenken er som standard en tom streng, valgt er som standard usant, og når ISO-datoen utelates, brukes den viste datoteksten.
- `setActive(indexOrHref)` oppdaterer det aktuelle elementet etter nullbasert indeks eller lenkeadresse. Når `onPick(href, name)` sendes inn, forhindrer klikk på et kort den innebygde navigeringen og kaller opp callbacken; etter at callbacken returnerer, avgjør applikasjonen navigeringen.
- `extraRender(act)` mottar noden for handlingsområdet ved første montering, kan legge til knapper eller komponenter og returnerer en oppryddingsfunksjon.
- Navngitt eksport `timelineHydrate(root)`: Hydrerer nedtrekksmenyen `.TagFilter` som SSR sender direkte ut, til `ui/TagFilter`, skjuler kort som ikke samsvarer og tomme år basert på kortenes `data-tag`, og returnerer en avmonteringsfunksjon.

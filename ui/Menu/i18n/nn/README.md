# Takmontert navigasjonsmeny med matt sidepanel

Sömlaus inntegert navigasjonspanel i flytande glas for øvst og side (utan ytre skugge), som ved hjelp av `var(--nav-top, 68px)` glatt flyttar posisjon og avgrensar synleg høgd i takt med at den øvste navigasjonslinja blir felta ut/teke inn; innebygde titteladskiljingslinjer, fleirnivåindentering (`.L3`) og ei blå indikatorstolpe til venstre for den aktive tilstanden; støttar dynamisk CSR-avspeling og gradvis hydrering med SSG.

## Viktige integrasjonspunkt

Send inn ei liste med `[label, href, active, level]` for å behalde den opphavlege lenkeoppførselen. Dersom du treng navigasjon innanfor staden, send `onPick(href, index, label)`; den valde posten blir oppdatert først. Eit eksisterande statisk meny kan bindast direkte med `menuHydrate`. Ved avmontering kallast den tilhøyrande ryddefunksjonen.

## Bruksempel

```js
import Menu, { menuHydrate } from './ui/Menu/_.js'

const { init, setActive, unmount } = Menu(host, navigate)
init('Dokument', [
  ['Kom i gang raskt', '#start', true],
  ['Innhaldsfortegning', '#tree', false, 3]
])

// Statisk avspelt DOM med gradvis hydrering
const [syncActive, unHydrate] = menuHydrate(document.querySelector('.Menu'))
```

## Parametrar og eksport

- `Menu(dom, onPick = null, cls = '')` monterer sidelinja og returnerer `{ root, init, setActive, unmount }`. `cls` leggast til rotklassen.
- `init(title, item_li)` oppdaterar tittelen og lenkelista synkront. Kvart element er `[label, href, active?, level?]`. Når `level` er større enn 2, brukast inndragingsklassar som `.L3`. Vart `level` utelaten, handterast elementet som eit nivå-eitt-element. Når tittelen er ein tom streng, vert tittellina skjult.
- `setActive(indexOrHref)` oppdaterer det aktuelle elementet – med nullbasert indeks eller lenkeadresse – og rullar til ein synleg posisjon.
- Når `onPick(href, index, label)` er sendt inn, blir det aktuelle elementet oppdatert før lenka blir klikka, den opphavlege overgangen blokkerast og tilbakemeldingsfunksjonen kallast. Etter at tilbakemeldingsfunksjonen har returnert, avgjer applikasjonen navigasjonen.
- Namngitt eksport `menuHydrate(root, onPick = null)`: tek direkte over den forhandsrendera `.Menu`-noden og returnerer `[setActive, unmount]`. Når noden manglar `.MenuList`, returnerast ein no-op-funksjon.

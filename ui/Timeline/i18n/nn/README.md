# Tidslinjenavigering med årspakka datokort

Ei liste over datokort grupperte etter år for blogginnleggslister og versjonsloggar. På skrivebord er det eit fast sidepanel; på smale skjermar (`<= 860px`) vert det til ei vanleg liste med full sidebreidd. Støttar CSR-rensing og statisk SSG-hydrering.

## Viktige punkt for integrering

Tidslinja bruker ei gruppeliste som datakjelde. Når `onPick(href, name)` blir kalla, handterer applikasjonen vidareføringa. `init(title, group_li)` oppdaterer samstundes tittelen, årsgruppene og totaltalet. `setActive(indexOrHref)` oppdaterer berre det aktive elementet. For statiske sider treng ein berre å kalle `timelineHydrate(root)` for å ta over taggfiltreringa.

## Bruksempel

```js
import Timeline, { timelineHydrate } from './ui/Timeline/_.js'

const [init, setActive, unmount] = Timeline(host, navigate)
init('Blogg', [
  ['2026', [['Motorutgjeving', '12-06', '/blog/release', true, '2026-12-06']]]
])

// Stigvis hydrering av statisk DOM (monterer nedtrekksfilter for taggar)
const unHydrate = timelineHydrate(document.getElementById('BlogSide'))
```

## Parametrar og eksport

- `Timeline(dom, onPick = null, extraRender = null)` returnerer `[init, setActive, unmount]`.
- `init(title, group_li)` oppdaterer tittelen, gruppene og talet. Kvar gruppe er på forma `[år, artikkeliste]`, og kvar artikkel er på forma `[tittel, dato, lenkje, om han er vald, ISO-dato]`. Lenkja er standard tom, valget er standard usant, og dersom ISO-datoen er utelaten, blir den synlege datoteksten brukt.
- `setActive(indexOrHref)` oppdaterer det aktive elementet ut frå eit indeksnummer frå null eller ein lenkjeadresse. Dersom `onPick(href, name)` er oppgjeven, hindrar eit klikk på kortet den opphavlege vidareføringa og kallar tilbake funksjonen. Etter tilbakekallet avgjer applikasjonen om navigeringa skal skje.
- `extraRender(act)` tek imot noden for handteringsområdet ved den første monteringa. Du kan leggje til knappar eller komponentar og returnere ein oppryddingsfunksjon.
- Namngjeve eksportar `timelineHydrate(root)`: Hydrerer den direkte rendera `.TagFilter`-nedtrekksmenyen frå SSR til `ui/TagFilter`, gøymer kort som ikkje samsvarar med taggen og år utan innhald ut frå `data-tag`-attributtet til korta, og returnerer ein avmonteringsfunksjon.

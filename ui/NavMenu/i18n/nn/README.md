# NavMenu responsiv toppnavigering

På skrivebordet vises uavhengige glasformete kapslar med navigeringslenkjer horisontalt (dei gjenbrukar `.BtnP` frå `Btn` og har same høgd og uttrykk som `.BtnC` til høgre; det aktive elementet `.A` blir markert med ei innovervendt skugge). Når vindaugebreidda er `<= 700px`, blir dei automatisk samla i ein rund hamburgerknapp. Ved første klikk blir sidepanelnavigeringa `ui/Side` lasta ved behov. Løysinga støttar òg ei statisk rendra HTML-liste med `<a>`-lenkjer som blir gradvis hydrert.

## Viktige punkt for integrering

Kall `NavMenu(dom, pop_dom?, onPick?)` for å montere komponenten. Han returnerer `[init, setActive, unmount]`. Bruk `init(items, active?)` til å setje både lenkjene og den aktive sida på same tid; kvart element treng berre `[label, href]`. Den aktive sida kan oppgjevast som ei lenkjeadresse eller som eit indeksnummer frå 0; dersom han utelatast, blir det førre valet teke i bruk. Bruk `setActive(key)` til å byte aktiv side separat.

Skrivebordsnavigeringa og sidepanelet for mobil deler den valfrie `onPick(href, index, label)`, som ikkje treng å returnere noko. Dersom ein callback blir oppgjeven, handterer applikasjonen vidareføringa. For statisk navigering brukar ein `navMenuHydrate` til å knyte til dei eksisterande lenkjene, og ved avmontering kallar ein oppryddingsfunksjonen som blir returnert.

## Bruk

```js
import NavMenu, { navMenuHydrate } from '@webc.site/ui/NavMenu.js'

// Klientrendering
const [init, setActive, unmount] = NavMenu(nav_left, document.body)
init([
  ['Forside', '/zh/'],
  ['Dokumentasjon', '/zh/doc/dev'],
  ['Komponentar', '/zh/ui/']
], '/zh/')

// SSG statisk HTML med gradvis hydrering (bevarer SEO-venleg direkteutskrift av <a>-taggar)
const un = navMenuHydrate(document.getElementById('NavMenu'), document.body)
```

## Eigenskapar

- På skrivebordet deler `.NavList > .NavLink.BtnP` same tilstand som `.NavDrawer > .NavLink` i sidepanelet på mobil
- På skrivebordet kjem heile lenkjestilen frå `.BtnP`, utan ekstra ramme. Venstre kant ligg i linje med sidens innhald `.PageW`, og det trengst ingen negativ margin
- Støttar SSG-forrendering med direkteutskrift og klientrendering på nettet

## Parametrar og eksportar

- Den vanlege eksporten er `NavMenu(dom, pop_dom = null, onPick = null)`, som returnerer `[init, setActive, unmount]`. `pop_dom` er containeren der sidepanelet for mobil blir montert; dersom han utelatast, blir rotknuten til menyen brukt.
- `init(items, active = førre val)` set lenkjelistene og det aktive elementet. Kvart element er `[label, href]`, og `active` kan vere ei lenkjeadresse eller eit indeksnummer frå 0.
- `setActive(indexOrHref)` oppdaterer det aktive elementet og fell saman sidepanelet for mobil. `onPick(href, index, label)` blir utløyst ved klikk på skrivebordet eller i sidepanelet. Det aktive elementet er allereie oppdatert før callbacken blir køyrd, og den opphavlege vidareføringa blir hindra.
- Namngjeven eksport `navMenuHydrate(root, pop_dom = $root(), onPick = null)` tek over ein førehandsrendra `.NavMenu`. `pop_dom` er som standard rotknuten til sida, og funksjonen returnerer ein avmonteringsfunksjon. Dersom knappane eller lista manglar, returnerer han ein tom operasjonsfunksjon.

# Klientroutning og sideskift

Initialiser routningen med fire obligatoriske funktioner. Når valgfri adfærd er konfigureret, kaldes `mount(main)` for at binde hovedbeholderen og begynde at interceptere interne links.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Fire obligatoriske funktioner

- `routeParse(pathname, hash)` returnerer `[lang, out, hash, canonicalPath?]`, som henholdsvis er sprog, sideidentifikator, anker og kanonisk sti.
- `pageLoad(lang, out, signal)` henter sidedata og returnerer `[RT_OK, page_li, side_li?]`. Hvis siden ikke findes, returneres `[RT_NOT_FOUND, page_li]`, og ved netværksfejl returneres `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` indlæser visningsmodulet, hvor `is_nf` angiver, om det er en 404-side.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monterer visningen og kan returnere afinstallationsfunktionen for den aktuelle side.

## Valgfri adfærd

- `setKeepScroll(['ui/index'])` angiver en liste over sideidentifikatorer, hvis rulleposition der skal huskes. Når brugeren forlader siden, gemmes positionen ud fra sti og forespørgselsparametre. Ved tilbagevenden via et almindeligt link gendannes den straks efter, at visningen er monteret. Ved links med anker prioriteres positionering til målet, mens browserens frem- og tilbageknapper fortsat gendanner positionen fra det øjeblik, brugeren forlod siden.
- `setSkip(prefix_li)` angiver stiforfælder, der skal springes over. `setHashRoute(true)` bruges til routning af ankre offline. `setCache(false)` og `setPrefetch(false)` deaktiverer henholdsvis sidecaching og forhåndshentning ved musesving.
- `setOnStart(fn)` udfører `fn(url)` før forespørgslen og kan returnere en funktion, der stopper indlæsningsindikatoren. `setInitialCleanup(fn)` angiver afinstallationslogik for den indledende side.
- `setOnSwap(fn)` udfører `fn(page_li, side_li, route_li, is_nf, signal)` før visningen udskiftes. `setOnDone(fn)` udføres efter afslutning med `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` modtager `fn(url, err)`.

## Sidehandlinger

`go(url, force?)` igangsætter navigation. `curState()` læser den aktuelle position, og `cacheClear()` rydder cachen. Når brugeren forlader applikationen, kaldes `unmount()` for at afbryde igangværende forespørgsler, fjerne lyttere og afinstallere den aktuelle side.

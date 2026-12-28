# Klientruting og sideskift

Initialiser routingen med fire obligatoriske funksjoner. Etter at valgfrie atferder er konfigurert, kaller du `mount(main)` for å montere i hovedbeholderen og begynne å avfange interne lenker.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Fire obligatoriske funksjoner

- `routeParse(pathname, hash)` returnerer `[lang, out, hash, canonicalPath?]`, henholdsvis språk, sideidentifikator, anker og kanonisk sti.
- `pageLoad(lang, out, signal)` henter sidedata og returnerer `[RT_OK, page_li, side_li?]`. Hvis siden ikke finnes, returneres `[RT_NOT_FOUND, page_li]`, og ved nettverksfeil returneres `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` laster visningsmodulen, der `is_nf` angir om det er en 404-side.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monterer visningen og kan returnere avmonteringsfunksjonen for denne siden.

## Valgfrie atferder

- `setKeepScroll(['ui/index'])` angir en liste over sideidentifikatorer der rulleposisjonen skal huskes. Når du forlater siden, lagres posisjonen basert på sti og spørringsparametere. Ved tilbakekomst via en vanlig lenke gjenopprettes rulleposisjonen umiddelbart etter at visningen er montert. For lenker med anker prioriteres posisjonering til målet, mens nettleserens tilbake- og fremknapper fortsatt gjenoppretter posisjonen fra da du forlot siden.
- `setSkip(prefix_li)` angir stiforklær som skal hoppes over. `setHashRoute(true)` brukes til ankerbasert ruting i offline-modus. `setCache(false)` og `setPrefetch(false)` deaktiverer henholdsvis sidecaching og forhåndsinnhenting ved muspekning.
- `setOnStart(fn)` utfører `fn(url)` før forespørselen og kan returnere en funksjon som indikerer at lasting skal stanses. `setInitialCleanup(fn)` angir avmonteringslogikk for startsiden.
- `setOnSwap(fn)` utfører `fn(page_li, side_li, route_li, is_nf, signal)` før visningen byttes ut. `setOnDone(fn)` utføres etter at prosessen er fullført, med `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` mottar `fn(url, err)`.

## Sideoperasjoner

`go(url, force?)` starter navigering. `curState()` leser den aktuelle posisjonen, og `cacheClear()` tømmer hurtigbufferen. Når du forlater applikasjonen, kaller du `unmount()` for å avbryte pågående forespørsler, fjerne lyttere og avmontere den aktuelle siden.

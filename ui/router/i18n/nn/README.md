# Klientruting og sideskifte

Initialiser rutinga med fire obligatoriske funksjonar. Etter at valfri åtferd er konfigurert, kall `mount(main)` for å knyte hovudbeholderen og byrje å fange opp lenkjer innanfor nettstaden.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Dei fire obligatoriske funksjonane

- `routeParse(pathname, hash)` returnerer `[lang, out, hash, canonicalPath?]`, som høvesvis er språk, sideidentifikator, anker og kanonisk sti.
- `pageLoad(lang, out, signal)` hentar sidedata og returnerer `[RT_OK, page_li, side_li?]`. Dersom sida ikkje blir funnen, returnerer han `[RT_NOT_FOUND, page_li]`, og ved nettverksfeil returnerer han `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` lastar visningsmodulen, der `is_nf` angir om det er ei 404-side.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monterer visninga og kan returnere avmonteringsfunksjonen for denne sida.

## Valfri åtferd

- `setKeepScroll(['ui/index'])` oppgjev ei liste over sideidentifikatorar som skal ha rulleposisjonen lagra. Når ein forlèt sida, blir posisjonen lagra ut frå sti og spørringsparametrar. Ved tilbakekomst via vanlege lenkjer blir posisjonen gjenoppretta straks visninga er montert. Ved lenkjer med anker blir målet prioritert, medan fram- og tilbakeknappar i nettlesaren framleis gjenopprettar posisjonen frå før ein forlét sida.
- `setSkip(prefix_li)` stiller inn stiforkortarar som skal hoppast over. `setHashRoute(true)` blir brukt til ankerbasert ruting i offline-modus. `setCache(false)` og `setPrefetch(false)` slår av høvesvis sidecaching og førehenting ved muspekering.
- `setOnStart(fn)` køyrer `fn(url)` før førespurnaden og kan returnere ein funksjon som stoggar innlastinga. `setInitialCleanup(fn)` legg til avmonteringslogikk for startsida.
- `setOnSwap(fn)` køyrer `fn(page_li, side_li, route_li, is_nf, signal)` før visninga blir bytt ut. `setOnDone(fn)` køyrer `fn(url, canonicalPath, hash, is_nf)` etter at operasjonen er fullført. `setOnError(fn)` tek imot `fn(url, err)`.

## Sideoperasjonar

`go(url, force?)` startar navigering, `curState()` les den noverande posisjonen, og `cacheClear()` tømmer cachen. Når ein forlèt applikasjonen, kall `unmount()` for å avbryte pågåande førespurnader, fjerne lyttarar og avmontere den noverande sida.

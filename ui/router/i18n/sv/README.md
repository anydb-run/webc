# Klientruttering och sidbyte

Initiera rutteringen med fyra obligatoriska funktioner. När valfritt beteende har konfigurerats, anropa `mount(main)` för att binda huvudcontainern och börja interceptera länkar inom webbplatsen.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Fyra obligatoriska funktioner

- `routeParse(pathname, hash)` returnerar `[lang, out, hash, canonicalPath?]`, i ordningen språk, sididentifierare, ankare och kanonisk sökväg.
- `pageLoad(lang, out, signal)` hämtar siddata och returnerar `[RT_OK, page_li, side_li?]`. Om sidan inte hittas returneras `[RT_NOT_FOUND, page_li]`, och vid nätverksfel returneras `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` laddar vy-modulen. `is_nf` anger om det är en 404-sida.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monterar vyn och kan returnera en avinstalleringsfunktion för sidan.

## Valfritt beteende

- `setKeepScroll(['ui/index'])` anger en lista med sididentifierare vars skrollpositioner ska sparas. Vid lämnande sparas positionen baserat på sökväg och frågeparametrar; vid återkomst via vanliga länkar återställs den omedelbart efter att vyn har monterats. För länkar med ankare prioriteras positionering till målet, medan webbläsarens framåt- och bakåtknappar fortfarande återställer positionen från när man lämnade sidan.
- `setSkip(prefix_li)` ställer in prefix för sökvägar som ska hoppas över. `setHashRoute(true)` används för offline-ruttering av ankare. `setCache(false)` respektive `setPrefetch(false)` inaktiverar sidcache respektive förhandsladdning vid hovring.
- `setOnStart(fn)` kör `fn(url)` före en begäran och kan returnera en funktion som indikerar att laddningen ska stoppas. `setInitialCleanup(fn)` tillhandahåller avinstalleringslogik för startsidan.
- `setOnSwap(fn)` kör `fn(page_li, side_li, route_li, is_nf, signal)` innan vyn byts ut. `setOnDone(fn)` körs efter slutförande med `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` tar emot `fn(url, err)`.

## Sidåtgärder

`go(url, force?)` initierar navigering. `curState()` läser den aktuella positionen, och `cacheClear()` rensar cachen. När man lämnar applikationen anropas `unmount()` för att avbryta pågående begäran, ta bort lyssnare och avinstallera den aktuella sidan.

# Client-side routing en paginaschakeling

Initialiseer de routing met vier verplichte functies. Nadat optioneel gedrag is geconfigureerd, roep je `mount(main)` aan om de hoofdcontainer te koppelen en het onderscheppen van interne links te starten.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Vier verplichte functies

- `routeParse(pathname, hash)` geeft `[lang, out, hash, canonicalPath?]` terug, respectievelijk de taal, paginabeschrijving, anker en canoniek pad.
- `pageLoad(lang, out, signal)` haalt de paginagegevens op en geeft `[RT_OK, page_li, side_li?]` terug. Als de pagina niet wordt gevonden, wordt `[RT_NOT_FOUND, page_li]` teruggegeven; bij een netwerkfout wordt `[RT_NET_ERR, err]` teruggegeven.
- `viewLoad(page_li, is_nf, signal)` laadt de viewmodule, waarbij `is_nf` aangeeft of het een 404-pagina is.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monteert de view en kan de deinitialisatiefunctie voor de huidige pagina teruggeven.

## Optioneel gedrag

- `setKeepScroll(['ui/index'])` specificeert per paginabeschrijving een lijst waarvan de scrollpositie onthouden moet worden. Bij verlaten wordt de positie opgeslagen op basis van pad en queryparameters; bij terugkeer via een gewone link wordt deze direct na het monteren van de view hersteld. Bij links met een anker wordt eerst naar het doel gescrold; bij vooruit- en achteruitnavigatie via de browser wordt de positie van het verlaten moment hersteld.
- `setSkip(prefix_li)` stelt padvoorvoegsels in die worden overgeslagen. `setHashRoute(true)` wordt gebruikt voor offline anker-routing. `setCache(false)` en `setPrefetch(false)` schakelen respectievelijk paginacaching en prefetchen bij muisover uit.
- `setOnStart(fn)` voert `fn(url)` uit vóór het verzoek en kan een functie teruggeven die het laden stopt. `setInitialCleanup(fn)` levert deinitialisatielogica voor de startpagina.
- `setOnSwap(fn)` voert `fn(page_li, side_li, route_li, is_nf, signal)` uit vóór het vervangen van de view. `setOnDone(fn)` voert `fn(url, canonicalPath, hash, is_nf)` uit na voltooiing. `setOnError(fn)` ontvangt `fn(url, err)`.

## Pagina-operaties

`go(url, force?)` start de navigatie. `curState()` leest de huidige positie en `cacheClear()` wist de cache. Roep `unmount()` aan bij het verlaten van de applicatie om lopende verzoeken te annuleren, listeners te verwijderen en de huidige pagina te deinitialiseren.

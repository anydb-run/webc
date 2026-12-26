# Kliënteroutering en bladsy-oorskakeling

Stel die routering met vier verpligte funksies in. Nadat opsionele gedrag gekonfigureer is, roep `mount(main)` aan om die hoofhouer te koppel en begin om skakels binne die webwerf te onderskep.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Vier verpligte funksies

- `routeParse(pathname, hash)` gee `[lang, out, hash, canonicalPath?]` terug, onderskeidelik die taal, bladsyidentifiseerder, anker en kanonieke pad.
- `pageLoad(lang, out, signal)` verkry bladsydata en gee `[RT_OK, page_li, side_li?]` terug. As die bladsy nie gevind kan word nie, gee dit `[RT_NOT_FOUND, page_li]` terug; as die netwerk misluk, gee dit `[RT_NET_ERR, err]` terug.
- `viewLoad(page_li, is_nf, signal)` laai die aansigmodule; `is_nf` dui aan of dit 'n 404-bladsy is.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` koppel die aansig en kan die deïnstallasiefunksie vir die huidige bladsy teruggee.

## Opsionele gedrag

- `setKeepScroll(['ui/index'])` spesifiseer volgens bladsyidentifiseerder die lys waarvoor die skrolposisie onthou moet word. Wanneer die bladsy verlaat word, word die posisie volgens die pad en navraagparameters opgeslaan, en wanneer 'n gewone skakel teruggegaan word, word dit onmiddellik na die aansig se koppeling herstel. Skakels met ankers lokaliseer eers die teiken, en die blaaier se vorentoe- en terugknoppies herstel steeds die posisie soos by vertrek.
- `setSkip(prefix_li)` stel voorafse in vir paaie wat oorslaan word. `setHashRoute(true)` word vir offline-anker-routering gebruik. `setCache(false)` en `setPrefetch(false)` skakel onderskeidelik bladsybuffering en vooraflaai by muisoorhang af.
- `setOnStart(fn)` voer `fn(url)` voor die versoek uit en kan 'n funksie teruggee wat die laai-aanduiding staak. `setInitialCleanup(fn)` verskaf die deïnstallasie-logika vir die aanvanklike bladsy.
- `setOnSwap(fn)` voer `fn(page_li, side_li, route_li, is_nf, signal)` uit voordat die aansig vervang word. `setOnDone(fn)` voer `fn(url, canonicalPath, hash, is_nf)` uit nadat dit voltooi is. `setOnError(fn)` ontvang `fn(url, err)`.

## Bladsybedrywighede

`go(url, force?)` begin navigasie; `curState()` lees die huidige posisie; `cacheClear()` maak die buffer leeg. Wanneer die toepassing verlaat word, roep `unmount()` aan om lopende versoeke te kanselleer, luisteraars te verwyder en die huidige bladsy te deïnstalleer.

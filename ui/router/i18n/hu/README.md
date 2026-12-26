# Kliensoldali útvonalazás és oldalváltás

Az útvonalazás inicializálásához négy kötelező függvény szükséges. Az opcionális viselkedések beállítása után a `mount(main)` meghívásával csatoljuk a fő tartályt, és elkezdjük a webhely belső hivatkozásainak elfogását.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## A négy kötelező függvény

- A `routeParse(pathname, hash)` egy `[lang, out, hash, canonicalPath?]` tömböt ad vissza, sorrendben: nyelv, oldall azonosító, horgony és szabványosított elérési út.
- A `pageLoad(lang, out, signal)` lekéri az oldal adatait, és `[RT_OK, page_li, side_li?]` értéket ad vissza. Ha az oldal nem található, `[RT_NOT_FOUND, page_li]` értéket, hálózati hiba esetén pedig `[RT_NET_ERR, err]` értéket ad vissza.
- A `viewLoad(page_li, is_nf, signal)` betölti a nézetmodult, ahol az `is_nf` jelzi, hogy 404-es oldalról van-e szó.
- A `viewSwap(main, view, page_li, side_li, route_li, is_nf)` csatolja a nézetet, és visszaadhatja az adott oldal eltávolítási függvényét.

## Opcionális viselkedések

- A `setKeepScroll(['ui/index'])` oldall azonosítók alapján megadja a görgetési helyzetet megőrzendő oldalak listáját. Kilépéskor az elérési út és a lekérdezési paraméterek alapján menti el a helyzetet; normál hivatkozáson történő visszatérésnél a nézet csatolását követően azonnal visszaállítja. Horgonyos hivatkozás esetén először a célpontra ugor, a böngésző Előre és Vissza gombjai pedig továbbra is a kilépéskori helyzetet állítják vissza.
- A `setSkip(prefix_li)` megadja a kihagyandó elérési útelőtagokat. A `setHashRoute(true)` az offline horgonyalapú útvonalazáshoz szolgál. A `setCache(false)` és a `setPrefetch(false)` rendre kikapcsolja az oldaltárolást és a hover-előbetöltést.
- A `setOnStart(fn)` a kérés előtt hajtja végre a `fn(url)` függvényt, amely visszaadhat egy függvényt a betöltési jelzés megállításához. A `setInitialCleanup(fn)` az első oldal eltávolítási logikáját biztosítja.
- A `setOnSwap(fn)` a nézetcsere előtt hajtja végre a `fn(page_li, side_li, route_li, is_nf, signal)` függvényt. A `setOnDone(fn)` befejezéskor hajtja végre a `fn(url, canonicalPath, hash, is_nf)` függvényt. A `setOnError(fn)` a `fn(url, err)` függvényt fogadja.

## Oldalműveletek

A `go(url, force?)` navigációt indít. A `curState()` lekéri az aktuális helyzetet, a `cacheClear()` pedig törli a gyorsítótárat. Az alkalmazás elhagyásakor hívja meg az `unmount()` függvényt a folyamatban lévő kérések megszakításához, a figyelők eltávolításához és az aktuális oldal eltávolításához.

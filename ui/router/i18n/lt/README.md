# Kliento maršrutizavimas ir puslapių perjungimas

Pradėkite maršrutizavimą su keturiais būtinais funkcijomis. Konfigūravę pasirinktinį elgesį, iškvieskite `mount(main)`, kad susietumėte pagrindinį konteinerį ir pradėtumėte perimti svetainės nuorodas.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Keturios būtinos funkcijos

- `routeParse(pathname, hash)` grąžina `[lang, out, hash, canonicalPath?]` – atitinkamai kalbą, puslapio identifikatorių, inkarą ir kanoninį kelią.
- `pageLoad(lang, out, signal)` gauna puslapio duomenis ir grąžina `[RT_OK, page_li, side_li?]`. Jei puslapio nerandama, grąžinama `[RT_NOT_FOUND, page_li]`, o dėl tinklo klaidos – `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` įkelia vaizdo modulį; `is_nf` nurodo, ar tai 404 puslapis.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` prijungia vaizdą ir gali grąžinti šio puslapio atjungimo funkciją.

## Pasirinktinis elgesys

- `setKeepScroll(['ui/index'])` pagal puslapio identifikatorius nurodo sąrašą, kurio slinkimo padėtis turi būti išsaugoma. Išeinant padėtis išsaugoma pagal kelią ir užklausos parametrus, o grįžtant per paprastą nuorodą atkuriama iškart po vaizdo prijungimo. Nuorodos su inkaru pirmiausia nukreipia į tikslą, tačiau naršyklės „atgal“ ir „į priekį“ veiksmai vis tiek atkuria išeinant buvusią padėtį.
- `setSkip(prefix_li)` nustato praleistinų kelių prefiksus. `setHashRoute(true)` naudojamas maršrutizavimui pagal inkarus neprisijungus. `setCache(false)` ir `setPrefetch(false)` atitinkamai išjungia puslapių talpyklą ir išankstinį įkėlimą užvedus žymeklį.
- `setOnStart(fn)` prieš užklausą vykdo `fn(url)` ir gali grąžinti funkciją, nurodančią nutraukti įkėlimą. `setInitialCleanup(fn)` pateikia pradinio puslapio atjungimo logiką.
- `setOnSwap(fn)` prieš pakeičiant vaizdą vykdo `fn(page_li, side_li, route_li, is_nf, signal)`. `setOnDone(fn)` po sėkmės vykdo `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` priima `fn(url, err)`.

## Puslapio veiksmai

`go(url, force?)` inicijuoja navigaciją; `curState()` nuskaito dabartinę padėtį, o `cacheClear()` išvalo talpyklą. Išeinant iš programos iškvieskite `unmount()`, kad nutrauktumėte vykdomas užklausas, pašalintumėte stebėtojus ir atjungtumėte dabartinį puslapį.

# Klientské smerovanie a prepínanie stránok

Inicializujte smerovanie pomocou štyroch povinných funkcií. Po nakonfigurovaní voliteľného správania zavolajte `mount(main)` na pripojenie hlavného kontajnera a začnite zachytávať interné odkazy.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Štyri povinné funkcie

- `routeParse(pathname, hash)` vráti `[lang, out, hash, canonicalPath?]`, teda postupne jazyk, identifikátor stránky, kotvu a kanonickú cestu.
- `pageLoad(lang, out, signal)` načíta údaje stránky a vráti `[RT_OK, page_li, side_li?]`. Ak stránku nemožno nájsť, vráti `[RT_NOT_FOUND, page_li]`, pri zlyhaní siete `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` načíta modul zobrazenia, pričom `is_nf` označuje, či ide o stránku 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` namontuje zobrazenie a môže vrátiť funkciu na odmontovanie aktuálnej stránky.

## Voliteľné správanie

- `setKeepScroll(['ui/index'])` podľa identifikátora stránky určuje zoznam, ktorého polohu posunu treba zapamätať. Pri odchode sa poloha uloží podľa cesty a dotazových parametrov; pri návrate cez bežný odkaz sa obnoví ihneď po namontovaní zobrazenia. Pri odkaze s kotvou sa uprednostní presunutie na cieľ, zatiaľ čo pri posúvaní vpred a späť v prehliadači sa naďalej obnovuje poloha z okamihu odchodu.
- `setSkip(prefix_li)` nastaví prefixy ciest, ktoré sa majú preskočiť. `setHashRoute(true)` slúži na smerovanie kotiev offline. `setCache(false)` a `setPrefetch(false)` vypnú stránkovú vyrovnávaciu pamäť, respektíve vopred načítavanie pri najazdení kurzorom.
- `setOnStart(fn)` spustí pred požiadavkou `fn(url)` a môže vrátiť funkciu, ktorá zastaví načítavanie. `setInitialCleanup(fn)` poskytuje logiku odmontovania počiatočnej stránky.
- `setOnSwap(fn)` spustí pred výmenou zobrazenia `fn(page_li, side_li, route_li, is_nf, signal)`. `setOnDone(fn)` spustí po dokončení `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` prijme `fn(url, err)`.

## Operácie so stránkami

`go(url, force?)` iniciova navigáciu. `curState()` načíta aktuálnu polohu a `cacheClear()` vymaže vyrovnávaciu pamäť. Pri odchode z aplikácie zavolajte `unmount()`, čím sa prerušia čakajúce požiadavky, odstránia odpočúvače a odmontuje aktuálna stránka.

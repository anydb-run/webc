# Usmerjanje odjemalca in preklop strani

Za inicializacijo usmerjanja uporabite štiri obvezne funkcije. Po nastavitvi neobveznega vedenja pokličite `mount(main)`, da povežete glavno vsebnik in začnete prestrezati notranje povezave.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Štiri obvezne funkcije

- `routeParse(pathname, hash)` vrne `[lang, out, hash, canonicalPath?]`, in sicer zaporedoma jezik, oznako strani, sidro in kanonično pot.
- `pageLoad(lang, out, signal)` pridobi podatke o strani in vrne `[RT_OK, page_li, side_li?]`. Če strani ni mogoče najti, vrne `[RT_NOT_FOUND, page_li]`, ob omrežni napaki pa `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` naloži modul pogleda, pri čemer `is_nf` označuje, ali gre za stran 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` namesti pogled in lahko vrne funkcijo za razstavljanje trenutne strani.

## Neobvezno vedenje

- `setKeepScroll(['ui/index'])` po oznakah strani določi seznam, pri katerem je treba zapomniti položaj pomika. Ob odhodu se položaj shrani glede na pot in poizvedbene parametre; pri vrnitvi prek običajne povezave se obnovi takoj po namestitvi pogleda. Pri povezavah s sidrom se najprej usmeri na cilj, medtem ko se ob napredovanju in vračanju v brskalniku še vedno obnovi položaj ob odhodu.
- `setSkip(prefix_li)` nastavi predpone poti, ki jih je treba preskočiti. `setHashRoute(true)` se uporablja za usmerjanje s sidri v načinu brez povezave. `setCache(false)` in `setPrefetch(false)` izklopita oziroma predpomnjenje strani in vnaprejšnje pridobivanje ob preletu.
- `setOnStart(fn)` pred zahtevkom izvede `fn(url)` in lahko vrne funkcijo za preklic nalaganja. `setInitialCleanup(fn)` zagotovi logiko za razstavljanje začetne strani.
- `setOnSwap(fn)` pred zamenjavo pogleda izvede `fn(page_li, side_li, route_li, is_nf, signal)`. `setOnDone(fn)` po koncu izvede `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` sprejme `fn(url, err)`.

## Operacije s stranmi

`go(url, force?)` začne navigacijo; `curState()` prebere trenutni položaj, `cacheClear()` pa počisti predpomnilnik. Ob zapustitvi aplikacije pokličite `unmount()`, da prekličete tekoče zahtevke, odstranite poslušalce in razstavite trenutno stran.

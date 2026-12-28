# Klijentski usmjerivač i prebacivanje stranica

Inicijalizirajte usmjerivač pomoću četiri nužne funkcije. Nakon konfiguriranja opcionih ponašanja pozovite `mount(main)` kako biste povezali glavni kontejner i započeli presretanje internih poveznica.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Četiri nužne funkcije

- `routeParse(pathname, hash)` vraća `[lang, out, hash, canonicalPath?]`, odnosno jezik, identifikator stranice, sidro i standardnu stazu.
- `pageLoad(lang, out, signal)` preuzima podatke o stranici i vraća `[RT_OK, page_li, side_li?]`. Ako stranica nije pronađena, vraća `[RT_NOT_FOUND, page_li]`, a u slučaju mrežne pogreške `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` učitava modul prikaza, pri čemu `is_nf` označava je li riječ o stranici 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` montira prikaz i može vratiti funkciju za deinstalaciju trenutne stranice.

## Opcionalna ponašanja

- `setKeepScroll(['ui/index'])` prema identifikatoru stranice određuje popis položaja pomaka koje treba zapamtiti. Pri napuštanju stranice sprema položaj prema stazi i upitnim parametrima, a pri povratku običnom poveznicom odmah ga obnavlja nakon montiranja prikaza. Poveznice sa sidrom prvenstveno usmjeravaju na ciljani položaj, dok pri naprijed i nazad u pregledniku i dalje vraća položaj koji je bio zabilježen pri napuštanju.
- `setSkip(prefix_li)` postavlja prefikse staza koje treba preskočiti. `setHashRoute(true)` služi za usmjeravanje sidara u izvanmrežnom načinu. `setCache(false)` i `setPrefetch(false)` isključuju spremanje stranica u predmemoriju odnosno predmemoriranje pri navođenju.
- `setOnStart(fn)` prije zahtjeva izvršava `fn(url)` i može vratiti funkciju koja označava zaustavljanje učitavanja. `setInitialCleanup(fn)` zadaje logiku deinstalacije početne stranice.
- `setOnSwap(fn)` prije zamjene prikaza izvršava `fn(page_li, side_li, route_li, is_nf, signal)`. `setOnDone(fn)` nakon dovršetka izvršava `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` prima `fn(url, err)`.

## Radnje s stranicama

`go(url, force?)` pokreće navigaciju. `curState()` čita trenutačni položaj, a `cacheClear()` briše predmemoriju. Pri napuštanju aplikacije pozovite `unmount()` kako biste prekinuli zahtjeve u tijeku, uklonili slušatelje i deinstalirali trenutačnu stranicu.

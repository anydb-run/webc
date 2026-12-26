# Směrování klienta a přepínání stránek

Inicializujte směrování pomocí čtyř povinných funkcí. Po nakonfigurování volitelného chování zavolejte `mount(main)` k připojení hlavního kontejneru a zahájení zachycování interních odkazů.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Čtyři povinné funkce

- `routeParse(pathname, hash)` vrací `[lang, out, hash, canonicalPath?]`, tedy postupně jazyk, identifikátor stránky, kotvu a kanonickou cestu.
- `pageLoad(lang, out, signal)` načte data stránky a vrací `[RT_OK, page_li, side_li?]`. Pokud stránku nelze najít, vrací `[RT_NOT_FOUND, page_li]`, při selhání sítě `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` načte modul zobrazení; `is_nf` označuje, zda jde o stránku 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` namontuje zobrazení a může vrátit funkci pro odmontování této stránky.

## Volitelné chování

- `setKeepScroll(['ui/index'])` určí podle identifikátoru stránky seznam, pro který se má zapamatovat pozice scrolování. Při odchodu se pozice uloží podle cesty a dotazových parametrů; při návratu přes běžný odkaz se obnoví bezprostředně po namontování zobrazení. U odkazů s kotvou se priorituálně přejde k cíli; posun vpřed a vzad v prohlížeči vždy obnoví pozici z okamžiku odchodu.
- `setSkip(prefix_li)` nastaví předpony cest, které se mají přeskakovat. `setHashRoute(true)` slouží pro offline směrování podle kotvy. `setCache(false)` a `setPrefetch(false)` vypnou mezipaměť stránek a přednačítání při najetí kurzorem.
- `setOnStart(fn)` spustí před požadavkem `fn(url)` a může vrátit funkci indikující zastavení načítání. `setInitialCleanup(fn)` poskytuje logiku pro odmontování úvodní stránky.
- `setOnSwap(fn)` spustí před výměnou zobrazení `fn(page_li, side_li, route_li, is_nf, signal)`. `setOnDone(fn)` spustí po dokončení `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` přijímá `fn(url, err)`.

## Operace se stránkami

`go(url, force?)` zahájí navigaci; `curState()` přečte aktuální pozici; `cacheClear()` vymaže mezipaměť. Při odchodu z aplikace zavolejte `unmount()`, aby se zrušily probíhající požadavky, odstranily posluchače a odmontovala aktuální stránka.

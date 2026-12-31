# Uendelevu wa mteja na kubadilisha ukurasa

Anzisha uendelevu kwa kutumia vitendaji vinne vinavyohitajika. Baada ya kusanidi tabia za hiari, ita `mount(main)` ili kuunganisha chombo kikuu na kuanza kuzuia viungo vya ndani ya tovuti.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Vitendaji vinne vinavyohitajika

- `routeParse(pathname, hash)` hurudisha `[lang, out, hash, canonicalPath?]`, kwa mpangilio lugha, utambulisho wa ukurasa, kiashiria na njia rasmi.
- `pageLoad(lang, out, signal)` hupata data za ukurasa na kurudisha `[RT_OK, page_li, side_li?]`. Ikiwa ukurasa hautapatikana, hurudisha `[RT_NOT_FOUND, page_li]`; ikiwa mtandao umeshindwa, hurudisha `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` hapakia moduli ya maonyesho, huku `is_nf` ikionyesha ikiwa ni ukurasa wa 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` huingiza maonyesho; inaweza kurudisha utendaji wa kuondoa ukurasa huu.

## Tabia za hiari

- `setKeepScroll(['ui/index'])` hutoa orodha ya vitambulisho vya kurasa ambapo mahali pa scrolling inapaswa kukumbukwa. Unapotoka, mahali huhifadhiwa kulingana na njia na vigezo vya uchunguzi; unaporudi kupitia kiungo cha kawaida, mahali hurudishwa mara baada ya maonyesho kuingizwa. Kwa viungo vyenye kiashiria, kwanza hupelekwa kwenye lengo; kwa vitufe vya mbele na nyuma vya kivinjari, mahali pa kutoka bado hurudishwa.
- `setSkip(prefix_li)` husanidi viambishi vya njia vya kupuuzwa. `setHashRoute(true)` hutumiwa kwa uendelevu wa vishikio hata bila mtandao. `setCache(false)` na `setPrefetch(false)` huzima hifadhi ya kurasa na kupakua mapema kwa kielelezo, mtawalia.
- `setOnStart(fn)` hutekeleza `fn(url)` kabla ya ombi; inaweza kurudisha utendaji unaonyesha kusitisha upakuaji. `setInitialCleanup(fn)` hutoa mantiki ya kuondoa ukurasa wa awali.
- `setOnSwap(fn)` hutekeleza `fn(page_li, side_li, route_li, is_nf, signal)` kabla ya kubadilishwa kwa maonyesho. `setOnDone(fn)` hutekeleza `fn(url, canonicalPath, hash, is_nf)` baada ya kukamilika. `setOnError(fn)` hupokea `fn(url, err)`.

## Matendo ya kurasa

`go(url, force?)` huanzisha uhamisho; `curState()` haisoma mahali ulipo sasa, na `cacheClear()` hufuta hifadhi. Unapotoka kwenye programu, ita `unmount()` ili kusitisha maombi yanayoendelea, kuondoa wasikilizaji na kuondoa ukurasa uliopo.

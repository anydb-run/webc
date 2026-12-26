# Rùthadh taobh-cliaint agus sùbhadh duilleagan

Dèan an rùthadair le ceithir gnìomhan riatanach. Mu dheidhinn a' cur nan cùisean roghainneach, còrr `mount(main)` gus an t-àiteachd bhuinn a cheangal, agus tòisich a' gabhail nan ceanglaichean taobh a-staigh an làraich.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Na ceithir gnìomhan riatanach

- `routeParse(pathname, hash)` a' toirt air ais `[lang, out, hash, canonicalPath?]` — cànan, comharra duilleige, ancaire agus slighe àbhaisteach, ann an òrdugh.
- `pageLoad(lang, out, signal)` a' faighinn dàta duilleige, a' toirt air ais `[RT_OK, page_li, side_li?]`. Nuair nach eil an duilleag ri lorg, thillear `[RT_NOT_FOUND, page_li]`; nuair a dh'fhaileas an lìonra, thillear `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` a' luchdachadh a' mhòdul seallaidh; `is_nf` a' sealltainn a bheil e duilleag 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` a' ceangal an seallaidh, faodaidh e gnìomh sgairte an duilleig seo a thilleadh.

## Cùisean roghainneach

- `setKeepScroll(['ui/index'])` a' toirt seachad liosta chomharran duilleig airson a bheil suidheachadh sgrola air a chomharrachadh. Air a dhol air falbh, cumaidh e an suidheachadh le slighe agus paramaidean dearbhaidh; air a dtilleadh le ceangal àbhaisteach, thèid a chur air ais dìreach nuair a cheanglaichear an sealladh. Bidh ceanglaichean le ancairean a' toirt bràth air an t-àm gu na seallaidhean, agus bidh a' bhrabhsair a' dol air adhart no air ais a' tilleadh an suidheachaidh a bha e nuair a dh'fhalbhas.
- `setSkip(prefix_li)` a' cur ro-raghannan slighe a thèid an seachnadh. `setHashRoute(true)` airson rùthadh ancairean oiflineach. `setCache(false)` agus `setPrefetch(false)` a' dùnadh a' chache duilleige agus an ro-luchdadh caitrinn, ann an òrdugh.
- `setOnStart(fn)` a' còrr `fn(url)` mus tèid an iarrtas, faodaidh e gnìomh a' cur às do luchdadh a thilleadh. `setInitialCleanup(fn)` a' toirt seachad loidsig sgairte an duilleig toisich.
- `setOnSwap(fn)` a' còrr `fn(page_li, side_li, route_li, is_nf, signal)` mus tèid an sealladh a chur an àite. `setOnDone(fn)` a' còrr `fn(url, canonicalPath, hash, is_nf)` nuair a dh'fhaodas e. `setOnError(fn)` a' gabhail `fn(url, err)`.

## Obraichean duilleige

`go(url, force?)` a' tòiseachadh seòlaidh, `curState()` a' leughadh an suidheachaidh làithich, `cacheClear()` a' falamhachadh a' chache. Nuair a dh'fhalbhas bhon aplacaideag, còrr `unmount()` gus iarrtasan a chur air falbh air an slighe, faicheadairean a thoirt air falbh, agus an duilleag làithich a sgairt.

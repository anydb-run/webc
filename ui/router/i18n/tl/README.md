# Mga Ruta at Paglipat ng Pahina sa Kliyente

Gamitin ang apat na kinakailangang function upang i-initialize ang routing. Matapos i-configure ang mga opsyonal na gawain, tumawag ng `mount(main)` upang i-bind ang pangunahing container at magsimulang i-intercept ang mga panloob na link.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Apat na Kinakailangang Function

- Ang `routeParse(pathname, hash)` ay nagbabalik ng `[lang, out, hash, canonicalPath?]`, na ayon sa pagkakasunod: wika, identifier ng pahina, anchor, at canonical path.
- Ang `pageLoad(lang, out, signal)` ay nakukuhang data ng pahina at nagbabalik ng `[RT_OK, page_li, side_li?]`. Kung hindi nahanap ang pahina, nagbabalik ng `[RT_NOT_FOUND, page_li]`; kung nabigo ang network, nagbabalik ng `[RT_NET_ERR, err]`.
- Ang `viewLoad(page_li, is_nf, signal)` ay naglo-load ng module ng view; ang `is_nf` ay nagpapahiwatig kung 404 page ito.
- Ang `viewSwap(main, view, page_li, side_li, route_li, is_nf)` ay nag-mount ng view at maaaring magbalik ng unmount function para sa pahinang ito.

## Mga Opsyonal na Gawain

- Ang `setKeepScroll(['ui/index'])` ay naglalaman ng listahan ng mga identifier ng pahina na dapat tandaan ang scroll position. Sa pag-alis, naie-save ang posisyon base sa path at query parameters; sa pagbalik gamit ang karaniwang link, agad na naibalik ang posisyon pagkatapos ma-mount ang view. Ang mga link na may anchor ay may priority na pumunta sa target; ang forward at back ng browser ay patuloy na naibalik ang posisyon noong nag-iwan.
- Ang `setSkip(prefix_li)` ay nagtatakda ng mga path prefix na lalampagin. Ang `setHashRoute(true)` ay para sa offline anchor routing. Ang `setCache(false)` at `setPrefetch(false)` ay ayon sa pagkakasunod ang pinapara sa page caching at hover prefetch.
- Ang `setOnStart(fn)` ay nagpapatupad ng `fn(url)` bago ang request at maaaring magbalik ng function na nagpapahiwatig ng pag-stop ng pag-load. Ang `setInitialCleanup(fn)` ay nagbibigay ng unmount logic para sa unang pahina.
- Ang `setOnSwap(fn)` ay nagpapatupad ng `fn(page_li, side_li, route_li, is_nf, signal)` bago ang pagpalit ng view. Ang `setOnDone(fn)` ay nagpapatupad ng `fn(url, canonicalPath, hash, is_nf)` pagkatapos ng pagkakumpleto. Ang `setOnError(fn)` ay tumatanggap ng `fn(url, err)`.

## Mga Operasyon sa Pahina

Ang `go(url, force?)` ay nagpapatupad ng navigation, ang `curState()` ay nagbabasa ng kasalukuyang posisyon, ang `cacheClear()` ay naglilinis ng cache. Sa pag-alis sa app, tumawag ng `unmount()` upang i-abort ang mga nasa-daang request, alisin ang mga listener, at i-unmount ang kasalukuyang pahina.

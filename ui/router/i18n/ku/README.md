# Rêçêkirina klijantê û guherandina rûpelan

Bi çar fonksiyonên pêwîst rêçêkirinê destpêkekirin. Piştî mîhengkirina tevgerên bijarte, `mount(main)` bang bikin da ku konteynera sereke were girêdan û pêlên nav malperê bên rawestandin.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Çar fonksiyonên pêwîst

- `routeParse(pathname, hash)` `[lang, out, hash, canonicalPath?]` vedigere, bi rêzê: ziman, nîşana rûpelê, ankor û rêya standard.
- `pageLoad(lang, out, signal)` daneyên rûpelê distîne û `[RT_OK, page_li, side_li?]` vedigere. Heke rûpel neyê dîtin, `[RT_NOT_FOUND, page_li]` vedigere; heke têkçûna torê hebe, `[RT_NET_ERR, err]` vedigere.
- `viewLoad(page_li, is_nf, signal)` modûla dîtinê bar dike; `is_nf` nîşan dide ka rûpela 404 e an na.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` dîtinê saz dike û dikare fonksiyona rakirina vê rûpelê vegerîne.

## Tevgerên bijarte

- `setKeepScroll(['ui/index'])` li gorî nîşana rûpelê lîsteya cihên ku divê werin bîranîn diyar dike. Dema derketinê, cih li gorî rê û parametreyên pirsînê tê tomarkirin; di vegera pêlên asayî de, piştî sazkirina dîtinê cih vedigere. Pêlên bi ankorê pêşî ber bi hedefê ve didin; bi pêşveçûn û paşveçûna gerokê jî cihê dema derketinê vedigere.
- `setSkip(prefix_li)` pêşgirê rêyên ku tên derbaskirin mîheng dike. `setHashRoute(true)` ji bo rêçêkirina ankorayên derveyî torê tê bikaranîn. `setCache(false)` û `setPrefetch(false)` bi rêzê depokirina rûpelan û pêşxwendina dema hoverê vala dikin.
- `setOnStart(fn)` berî daxwazê `fn(url)` pêk tîne; dikare fonksiyonek vegerîne ku nîşana rawestandina barandinê nîşan dide. `setInitialCleanup(fn)` lojîka rakirina rûpela destpêkê peyda dike.
- `setOnSwap(fn)` berî guherandina dîtinê `fn(page_li, side_li, route_li, is_nf, signal)` pêk tîne. `setOnDone(fn)` piştî temamkirinê `fn(url, canonicalPath, hash, is_nf)` pêk tîne. `setOnError(fn)` `fn(url, err)` werdigire.

## Kirinên rûpelan

`go(url, force?)` navigasyonê dest pê dike; `curState()` cihê heyî dixwîne; `cacheClear()` depoyê vala dike. Dema ji sepanê derketin, `unmount()` bang bikin da ku daxwazên di rê de bên rawestandin, guhdarîyan bên rakirin û rûpela heyî ji holê were rakirin.

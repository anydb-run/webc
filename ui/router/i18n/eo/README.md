# Klienta rutado kaj paĝŝanĝado

Iniciatu la rutadon per kvar nepre bezonataj funkcioj. Post agordo de la opcionaj kondutoj, vokiu `mount(main)` por ligi la ĉefan ujon kaj komenci interkapti ligilojn ene de la retejo.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Kvar nepre bezonataj funkcioj

- `routeParse(pathname, hash)` redonas `[lang, out, hash, canonicalPath?]`, respektive la lingvon, paĝidentigilon, ankron kaj normvojon.
- `pageLoad(lang, out, signal)` akiras la paĝajn datumojn kaj redonas `[RT_OK, page_li, side_li?]`. Se la paĝo ne troviĝas, redoniĝas `[RT_NOT_FOUND, page_li]`; se la reto malsukcesas, redoniĝas `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` ŝargas la vidmodulon; `is_nf` indikas, ĉu temas pri 404-paĝo.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` montas la vidon kaj povas redoni la malŝargofunkcion de ĉi tiu paĝo.

## Opcionaj kondutoj

- `setKeepScroll(['ui/index'])` specifas per paĝidentigiloj la liston de paĝoj, kies rulumaj pozicioj konserviĝu. Kiam oni forlasas ilin, la pozicioj konserviĝas laŭ la vojo kaj serĉparametroj; ĉe reveno per ordinara ligilo ili restarigiĝas tuj post la montado de la vido. Ĉe ligiloj kun ankro, oni unue iras al la celita pozicio, dum la antaŭen- kaj malantaŭenbutonoj de la retumilo ankoraŭ restarigas la pozicion de la foriro.
- `setSkip(prefix_li)` agordas la antaŭmetaĵojn de vojoj, kiujn oni preterlasu. `setHashRoute(true)` estas uzata por senreta ankra rutado. `setCache(false)` kaj `setPrefetch(false)` respektive malŝaltas la paĝan kason kaj la antaŭŝargon ĉe supermeto.
- `setOnStart(fn)` plenumas `fn(url)` antaŭ la peto; ĝi povas redoni funkcion, kiu haltigas la ŝargon. `setInitialCleanup(fn)` provizas la malŝargan logikon por la komenca paĝo.
- `setOnSwap(fn)` plenumas `fn(page_li, side_li, route_li, is_nf, signal)` antaŭ la anstataŭigo de la vido. `setOnDone(fn)` plenumas `fn(url, canonicalPath, hash, is_nf)` post la fino. `setOnError(fn)` ricevas `fn(url, err)`.

## Paĝaj operacioj

`go(url, force?)` iniciatas navigadon; `curState()` legas la nunan pozicion; `cacheClear()` malplenigas la kason. Kiam oni forlasas la aplikaĵon, vokiu `unmount()` por ĉesigi laendantajn petojn, forigi la aŭskultantojn kaj malŝargi la nunan paĝon.

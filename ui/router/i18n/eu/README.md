# Bezeroaren bideratzea eta orrialdeen arteko trukea

Hasieratu bideratzea beharrezko lau funtzioekin. Portaera aukeratsuak konfiguratu ondoren, deitu `mount(main)`-ri kontainer nagusia lotzeko eta webguneko estekak blokeatzen hasteko.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Beharrezko lau funtzioak

- `routeParse(pathname, hash)` funtzioak `[lang, out, hash, canonicalPath?]` itzultzen du, hurrenez hurren: hizkuntza, orrialde-identifikatzailea, ankra eta bide kanonikoa.
- `pageLoad(lang, out, signal)` funtzioak orrialdeko datuak eskuratzen ditu eta `[RT_OK, page_li, side_li?]` itzultzen du. Orrialderik ez badu, `[RT_NOT_FOUND, page_li]` itzultzen du; sareko akatsa gertatzen bada, berriz, `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` funtzioak ikusmen-modulua kargatzen du; `is_nf` parametroak adierazten du 404 orrialdea den ala ez.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` funtzioak ikusmena muntatzen du, eta orrialde honetarako desmuntatze-funtzioa itzul dezake.

## Portaera aukeratsuak

- `setKeepScroll(['ui/index'])` funtzioak, orrialde-identifikatzailearen arabera, eskuorriaren posizioa gogoratu beharreko orrialdeen zerrenda zehazten du. Ortzaldian, posizioa bidearen eta kontsulta-parametroen arabera gordetzen da; esteka arrunt baten bidez itzultzean, ikusmena muntatu bezain laster lehengoratzen da. Ankra duten estekak lehentasunez jartzen dira helburuan; nabigatzailearen aurrera- eta atzera-botoiek, hala ere, alde egiteko uneko posizioa lehengoratzen dute.
- `setSkip(prefix_li)` funtzioak saltatuko diren bideen aurrizkiak ezartzen ditu. `setHashRoute(true)` funtzioa linean gabeko ankra-bideratzeko erabiltzen da. `setCache(false)` eta `setPrefetch(false)` funtzioek, hurrenez hurren, orrialdeen ezperra eta hover bidezko aurrekargatzea desgaitzen dituzte.
- `setOnStart(fn)` funtzioak `fn(url)` exekutatzen du eskaera egin aurretik; kargatzea geldiarazteko adierazpena ematen duen funtzio bat itzul dezake. `setInitialCleanup(fn)` funtzioak hasierako orrialdearen desmuntatze-logika eskaintzen du.
- `setOnSwap(fn)` funtzioak `fn(page_li, side_li, route_li, is_nf, signal)` exekutatzen du ikusmena ordezkatu aurretik. `setOnDone(fn)` funtzioak `fn(url, canonicalPath, hash, is_nf)` exekutatzen du amaitu ondoren. `setOnError(fn)` funtzioak `fn(url, err)` jasotzen du.

## Orrialdeen eragiketak

`go(url, force?)` funtzioak nabigazioa abiarazten du; `curState()` funtzioak uneko posizioa irakurtzen du, eta `cacheClear()` funtzioak ezperra garbitzen du. Aplikaziotik irtetean, deitu `unmount()`-ri martxan dauden eskaerak bertan behera uzteko, entzuleak kentzeko eta uneko orrialdea desmuntatzeko.

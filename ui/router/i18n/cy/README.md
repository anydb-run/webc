# Llywio'r cleient a newid tudalennau

Dechreuwch y llywio â phedwar ffwythiant hanfodol. Ar ôl cyflwyno ymddygiadau dewisol, galwch `mount(main)` i gysylltu'r prif gynhwysydd a dechrau atal dolenni mewnol.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Pedwar ffwythiant hanfodol

- `routeParse(pathname, hash)` yn dychwelyd `[lang, out, hash, canonicalPath?]`, sef iaith, dynodwr tudalen, anker a phrifddolen safonol yn y drefn honno.
- `pageLoad(lang, out, signal)` yn cael data'r dudalen ac yn dychwelyd `[RT_OK, page_li, side_li?]`. Os na ellir dod o hyd i'r dudalen, dychwelir `[RT_NOT_FOUND, page_li]`; os methir y rhwydwaith, dychwelir `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` yn llwytho'r modiwl golwg, lle mae `is_nf` yn nodi a yw'n dudalen 404 ai peidio.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` yn hongian y golwg ac yn gallu dychwelyd ffwythiant dad-hongian y dudalen hon.

## Ymddygiadau dewisol

- `setKeepScroll(['ui/index'])` yn pennu rhestr o ddynodwyr tudalennau y dylid cofio eu safle sgrolio. Wrth adael, cadwir y safle yn ôl y prifddolen a'r paramedrau ymholiad; wrth ddychwelyd drwy ddolennau arferol, adferir y safle ar unwaith ar ôl hongian y golwg. Mewn dolenni ag ankerau, caiff y targed ei leoli yn flaenllaw, tra bod y porwr yn dal i adfer y safle a oedd yn bodoli pan adawyd y dudalen wrth fynd ymlaen ac yn ôl.
- `setSkip(prefix_li)` yn gosod rhagflaenoriau prifddolen i'w hepgor. Defnyddir `setHashRoute(true)` ar gyfer llywio ankerau ar-lein. Mae `setCache(false)` a `setPrefetch(false)` yn cau cachio tudalennau a rhaglawthio wrth orffwys y llygoden, yn y drefn honno.
- `setOnStart(fn)` yn gweithredu `fn(url)` cyn y cais, a gall ddychwelyd ffwythiant sy'n nodi stopio'r llwytho. Mae `setInitialCleanup(fn)` yn darparu rhesymeg dad-hongian ar gyfer y dudalen gychwynnol.
- `setOnSwap(fn)` yn gweithredu `fn(page_li, side_li, route_li, is_nf, signal)` cyn disodli'r golwg. Mae `setOnDone(fn)` yn gweithredu `fn(url, canonicalPath, hash, is_nf)` ar ôl cwblhau. Mae `setOnError(fn)` yn derbyn `fn(url, err)`.

## Gweithrediadau tudalen

`go(url, force?)` yn dechrau llywio; defnyddir `curState()` i ddarllen y safle presennol, a `cacheClear()` i lanhau'r cach. Wrth adael yr ap, galwch `unmount()` i atal ceisiadau sydd ar y ffordd, dileu gwranyddion a dad-hongian y dudalen gyfredol.

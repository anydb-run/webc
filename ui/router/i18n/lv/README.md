# Klienta maršrutēšana un lapu pārslēgšana

Inicējiet maršrutēšanu ar četrām obligātām funkcijām. Pēc izvēles darbību konfigurēšanas izsauciet `mount(main)`, lai piesaistītu galveno konteineru un sāktu pārtvert vietnes iekšējās saites.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Četras obligātās funkcijas

- `routeParse(pathname, hash)` atgriež `[lang, out, hash, canonicalPath?]` — attiecīgi valodu, lapas identifikatoru, enkuru un kanonisko ceļu.
- `pageLoad(lang, out, signal)` iegūst lapas datus un atgriež `[RT_OK, page_li, side_li?]`. Ja lapa nav atrodamas, atgriež `[RT_NOT_FOUND, page_li]`; ja notiek tīkla kļūda, atgriež `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` ielādē skata moduli; `is_nf` norāda, vai tā ir 404 lapa.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` piesaista skatu un var atgriezt šīs lapas atinstalēšanas funkciju.

## Izvēles darbība

- `setKeepScroll(['ui/index'])` norāda sarakstu pēc lapas identifikatora, kuram jāatceras ritināšanas pozīcija. Aiziešanas laikā pozīcija tiek saglabāta, pamatojoties uz ceļu un vaicājuma parametriem; atgriežoties ar parastu saiti, tā tiek atjaunota tūlīt pēc skata piesaistes. Saitei ar enkuru vispirms tiek sasniegts mērķis, bet pārlūka pogas «Atpakaļ» un «Uz priekšu» joprojām atjauno pozīciju, kāda tā bija aiziešanas brīdī.
- `setSkip(prefix_li)` nosaka ceļu prefiksus, kurus jāizlaiž. `setHashRoute(true)` tiek izmantots maršrutēšanai pēc enkuriem bezsaistē. `setCache(false)` un `setPrefetch(false)` attiecīgi atspējo lapu kešatmiņu un resursu iepriekšēju iegūšanu pie kursora pārvietošanas.
- `setOnStart(fn)` pirms pieprasījuma izpilda `fn(url)` un var atgriezt funkciju, kas norāda pārtraukt ielādi. `setInitialCleanup(fn)` nodrošina sākumlapas atinstalēšanas loģiku.
- `setOnSwap(fn)` pirms skata nomaiņas izpilda `fn(page_li, side_li, route_li, is_nf, signal)`. `setOnDone(fn)` pēc pabeigšanas izpilda `fn(url, canonicalPath, hash, is_nf)`. `setOnError(fn)` saņem `fn(url, err)`.

## Lapas darbības

`go(url, force?)` sāk navigāciju; `curState()` lasa pašreizējo pozīciju, bet `cacheClear()` iztīra kešatmiņu. Pirms iziešanas no lietotnes izsauciet `unmount()`, lai pārtrauktu gaidošos pieprasījumus, noņemtu klausītājus un atinstalētu pašreizējo lapu.

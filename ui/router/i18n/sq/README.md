# Rutimi i klientit dhe ndërrimi i faqeve

Inicioni rutimin me katër funksione të domosdoshme. Pasi të konfiguroni sjelljet opsionale, thirrni `mount(main)` për të lidhur kontejnerin kryesor dhe për të filluar bllokimin e lidhjeve brenda faqes.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Katër funksionet e domosdoshme

- `routeParse(pathname, hash)` kthen `[lang, out, hash, canonicalPath?]`, përkatësisht gjuhën, identifikuesin e faqes, ankorimin dhe rrugën kanonike.
- `pageLoad(lang, out, signal)` merr të dhënat e faqes dhe kthen `[RT_OK, page_li, side_li?]`. Nëse faqja nuk gjendet, kthen `[RT_NOT_FOUND, page_li]`; nëse dështon rrjeti, kthen `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` ngarkon modulin e pamjes; `is_nf` tregon nëse është faqja 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` monton pamjen dhe mund të kthejë funksionin e çmontimit për këtë faqe.

## Sjelljet opsionale

- `setKeepScroll(['ui/index'])` përcakton, sipas identifikuesit të faqes, listën e pozicioneve të shkrimit që duhen mbajtur mend. Kur largoheni, pozicioni ruhet sipas rrugës dhe parametrave të kërkimit; kur ktheheni përmes një lidhjeje të zakonshme, pozicioni rivendoset menjëherë pas montimit të pamjes. Lidhjet me ankorim i japin përparësi vendosjes te objektivi; me lëvizjet përpara dhe prapa të shfletuesit, pozicioni kur u larguat vazhdon të rivendoset.
- `setSkip(prefix_li)` përcakton parafjalët e rrugëve që duhen anashkaluar. `setHashRoute(true)` përdoret për rutimin me ankorime jashtë rrjetit. `setCache(false)` dhe `setPrefetch(false)` çaktivizojnë, përkatësisht, mbajtjen në arkiv të faqeve dhe marrjen paraprake gjatë mbajtjes së treguesit mbi lidhje.
- `setOnStart(fn)` ekzekuton `fn(url)` para kërkesës dhe mund të kthejë një funksion që tregon ndalimin e ngarkimit. `setInitialCleanup(fn)` siguron logjikën e çmontimit për faqen fillestare.
- `setOnSwap(fn)` ekzekuton `fn(page_li, side_li, route_li, is_nf, signal)` përpara zëvendësimit të pamjes. `setOnDone(fn)` ekzekuton `fn(url, canonicalPath, hash, is_nf)` pas përfundimit. `setOnError(fn)` merr `fn(url, err)`.

## Veprimet mbi faqen

`go(url, force?)` nis lundrimin; `curState()` lexon pozicionin aktual, ndërsa `cacheClear()` fshin arkivin. Kur largoheni nga aplikacioni, thirrni `unmount()` për të ndërprerë kërkesat në proces, për të hequr dëgjuesit dhe për të çmontuar faqen aktuale.

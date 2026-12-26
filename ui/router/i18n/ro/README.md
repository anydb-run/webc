# Rutarea clientului și comutarea paginilor

Inițializați rutarea cu patru funcții obligatorii. După configurarea comportamentelor opționale, apelați `mount(main)` pentru a lega containerul principal și a începe interceptarea linkurilor interne.

```js
import { init } from './ui/router/_.js'

const router = init(routeParse, pageLoad, viewLoad, viewSwap)
  .setPrefetch(false)
  .setOnError((url, err) => console.error(url, err)),
  main = document.querySelector('main.SiteMain'),
  [go, curState, cacheClear, unmount] = router.mount(main)
```

## Cele patru funcții obligatorii

- `routeParse(pathname, hash)` returnează `[lang, out, hash, canonicalPath?]`, respectiv limba, identificatorul paginii, ancora și calea canonică.
- `pageLoad(lang, out, signal)` obține datele paginii și returnează `[RT_OK, page_li, side_li?]`. Dacă pagina nu este găsită, returnează `[RT_NOT_FOUND, page_li]`; în caz de eșec de rețea, returnează `[RT_NET_ERR, err]`.
- `viewLoad(page_li, is_nf, signal)` încarcă modulul de vizualizare; `is_nf` indică dacă este o pagină 404.
- `viewSwap(main, view, page_li, side_li, route_li, is_nf)` montează vizualizarea și poate returna funcția de dezinstalare pentru pagina curentă.

## Comportamente opționale

- `setKeepScroll(['ui/index'])` specifică, prin identificatorul paginii, lista paginilor ale căror poziții de derulare trebuie memorate. La părăsire, poziția este salvată pe baza căii și a parametrilor de interogare; la revenirea printr-un link obișnuit, poziția este restabilită imediat după montarea vizualizării. Pentru linkurile cu ancoră se prioritizează localizarea țintei, iar navigarea înainte și înapoi în browser restabilește poziția de la plecare.
- `setSkip(prefix_li)` setează prefixele de cale care se omit. `setHashRoute(true)` este utilizat pentru rutarea ancorelor în modul offline. `setCache(false)` și `setPrefetch(false)` dezactivează, respectiv, memoria cache a paginilor și preîncărcarea la trecerea cu mouse-ul.
- `setOnStart(fn)` execută `fn(url)` înainte de solicitare și poate returna o funcție care indică oprirea încărcării. `setInitialCleanup(fn)` furnizează logica de dezinstalare pentru pagina inițială.
- `setOnSwap(fn)` execută `fn(page_li, side_li, route_li, is_nf, signal)` înainte de înlocuirea vizualizării. `setOnDone(fn)` execută `fn(url, canonicalPath, hash, is_nf)` după finalizare. `setOnError(fn)` primește `fn(url, err)`.

## Operațiuni asupra paginilor

`go(url, force?)` inițiază navigarea, `curState()` citește poziția curentă, iar `cacheClear()` golește memoria cache. La părăsirea aplicației, apelați `unmount()` pentru a anula solicitările în curs, a elimina ascultătorii și a dezinstala pagina curentă.

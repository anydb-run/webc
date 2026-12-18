# Router JSON incremental pentru client, bazat pe un protocol pur de tip tablou

Interceptează linkurile interne din același domeniu și realizează comutarea paginilor fără reîncărcare prin încărcarea datelor sub formă de tablou pur. Suportă anulare concurentă, cache în memorie, preîncărcare la trecerea mouse-ului, memorarea poziției de derulare, comutare pe loc la eroare 404 și hook-uri pentru progresul încărcării.

## Exemplu de utilizare

```js
const [go, curState, cacheClear, unmount] = routeInit(
  (pathname, hash) => ['zh', pathname.slice(1) || 'index', hash],
  async (lang, out, signal) => {
    const res = await fetch('/d/' + lang + '/' + out + '.json', { signal })
    if (res.status === 404) return [RT_NOT_FOUND, [5]]
    return [RT_OK, await res.json()]
  },
  async (page_li) => viewLoad(page_li[0]),
  (main_el, [tpl, mount], page_li) => mount(main_el, page_li),
  { main: 'main.SiteMain', prefetch: false }
)
```

## Parametri și exporturi

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inițializează routerul și returnează `[go, curState, cacheClear, unmount]`
- Configurații opționale: `main` (containerul principal sau selectorul, implicit `main.SiteMain`), `skip_li` (omite prefixul), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Coduri de stare: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indici în tupla de rutare: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indici în tupla returnată: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)

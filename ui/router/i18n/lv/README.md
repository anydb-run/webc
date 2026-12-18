# Klienta JSON inkrementālais maršrutētājs ar tīra masīva protokolu

Intercepē šī domēna iekšējās saites un, ielādējot datus tīrā masīva formātā, nodrošina lapas pārslēgšanu bez atsvaidzināšanas; atbalsta paralēlo atcelšanu, atmiņas kešatmiņu, aiztures priekšielādi, ritināšanas pozīcijas atmiņu, 404 vietējo pārslēgšanu un ielādes progresa piesaistes punktus.

## Lietošanas piemērs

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

## Parametri un eksportētie elementi

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicializē maršrutētāju un atgriež `[go, curState, cacheClear, unmount]`
- Izvēles konfigurācija: `main` (galvenais konteiners vai selektors, noklusēji `main.SiteMain`), `skip_li` (izlaiž prefiksu), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Statusa kodi: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Maršruta kārbiņas indeksi: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Atgrieztās kārbiņas indeksi: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)

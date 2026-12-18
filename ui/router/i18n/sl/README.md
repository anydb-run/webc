# JSON-incrementalni odjemalski usmerjevalnik na podlagi protokola čistih polj

Zasega povezave znotraj iste domene in omogoča preklop strani brez osveževanja z nalaganjem podatkov v obliki čistih polj. Podpira sočasno preklicovanje, pomnilniško predpomnjenje, prednaloževanje ob prehodu s kazalko, zapomnitev položaja pomika, preklop ob napaki 404 na mestu ter vpenjalne točke za napredek nalaganja.

## Primer uporabe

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

## Parametri in izvozi

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: inicializira usmerjevalnik in vrne `[go, curState, cacheClear, unmount]`
- Neobvezne nastavitve: `main` (glavni vsebnik ali selektor, privzeto `main.SiteMain`), `skip_li` (preskoči predpone), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Kodi stanj: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indeksi tupleja usmerjanja: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indeksi vrnjenega tupleja: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)

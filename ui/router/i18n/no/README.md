# Klient-JSON-incrementalruter basert på ren array-protokoll

Intercepter interne linker i samme domene og realiserer sidebytte uten oppdatering ved å laste inn rene array-data. Støtter samtidige avbrytelser, minnekasj, sveip-forhåndsinnhenting, rulleposisjonshukommelse, 404-omskifting på stedet og lastingsfremskrittshooks.

## Brukseksempel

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

## Parametrer og eksport

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Initialiserer ruteren og returnerer `[go, curState, cacheClear, unmount]`
- Valgfrie konfigurasjoner: `main` (hovedbeholder eller selektor, standard `main.SiteMain`), `skip_li` (hopp over prefiks), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Statuskoder: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Rutetupel-indekser: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Returtupel-indekser: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)

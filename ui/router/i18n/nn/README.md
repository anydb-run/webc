# Klientrutere for JSON-incremental basert på rein array-protokoll

Fanger opp indre lenkjer med same opphav og skiftar side utan oppdatering ved å laste rein array-data. Støttar samtidig avlysing, minnebuffer, førelasting ved hovudstøyt, husking av rulleposisjon, 404-byting på staden og hooks for lastingsframdrift.

## Bruksempel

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

## Parametrar og eksport

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: initialiserer ruteren og returnerer `[go, curState, cacheClear, unmount]`
- Valfrie konfigurasjonar: `main` (hovudkontainer eller selektor, standard `main.SiteMain`), `skip_li` (hopp over prefiks), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Tilstandskodar: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indeksar for rutetuplar: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indeksar for returnerte tuplar: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)

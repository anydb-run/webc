# JSON-incremental router för klienter baserad på ett rent arrayprotokoll

Avlyssnar interna länkar inom samma domän och möjliggör sidbyte utan uppdatering genom att ladda rena arraydata. Stöder samtidig avbrytning, minnescachning, förhandsladdning vid hovring, minnesning av rullningsposition, 404-byte på plats samt hooks för laddningsframsteg.

## Användningsexempel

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

## Parametrar och export

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Initierar routern och returnerar `[go, curState, cacheClear, unmount]`
- Valfria konfigurationer: `main` (huvudcontainer eller selektor, standard `main.SiteMain`), `skip_li` (hoppa över prefix), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Statuskoder: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Index för routningstupler: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Index för returnerade tupler: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)

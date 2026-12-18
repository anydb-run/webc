# Client-JSON-incrementelerouter op basis van een puur arrayprotocol

Intercepteert interne links binnen dezelfde oorsprong en realiseert paginawisselingen zonder verversing door puur arraygegevens te laden. Ondersteunt gelijktijdige annulering, geheugencache, prefetch bij hover, onthouding van scrollpositie, 404-wissel op dezelfde locatie en laadvoortgangshooks.

## Gebruiksvoorbeeld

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

## Parameters en exports

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: initialiseert de router en retourneert `[go, curState, cacheClear, unmount]`
- Optionele configuratie: `main` (hoofdelement of selector, standaard `main.SiteMain`), `skip_li` (prefix overslaan), `cache`, `prefetch`, `onSwap`, `onDone`, `onErr`, `initUn`, `onStart`
- Statuscodes: `RT_OK` (`0`), `RT_NOT_FOUND` (`1`), `RT_NET_ERR` (`2`)
- Indexen van de routetupel: `R_LANG` (`0`), `R_OUT` (`1`), `R_HASH` (`2`), `R_CANON` (`3`)
- Indexen van de geretourneerde tupel: `RT_GO` (`0`), `RT_CUR` (`1`), `RT_CLEAR` (`2`), `RT_UNMOUNT` (`3`)

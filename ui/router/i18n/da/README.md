# Klientside JSON-incremental router baseret på ren array-protokol

Intercerer interne links inden for samme oprindelse og realiserer sideudskiftning uden genindlæsning ved indlæsning af rene arraydata. Understøtter parallel annullering, hukommelsescache, forhåndsindlæsning ved hover, rullepositionshukommelse, 404-udskiftning på stedet samt indlæsningsfremskridts-hooks.

## Brugseksempel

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

## Parametre og eksport

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：Initialiserer routeren og returnerer `[go, curState, cacheClear, unmount]`
- Valgfri konfiguration：`main`（hovedbeholder eller selektor，standard `main.SiteMain`）、`skip_li`（spring præfikser over）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Statuskoder：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Indeksnumre for routing-tuplen：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Indeksnumre for returneret tuple：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）

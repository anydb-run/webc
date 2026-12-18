# Isang client-side JSON incremental router na nakabase sa purong array protocol

Intercept ang mga link sa loob ng parehong domain, at isagawa ang paglipat ng pahina nang walang refresh sa pamamagitan ng pag-load ng purong array data. Sinusuportahan nito ang sabay-sabay na pagkansela, memory cache, prefetch sa hover, pagmememorya ng posisyon ng scroll, 404 na paglipat sa mismong pahina, at mga hook para sa progreso ng pag-load.

## Halimbawa ng paggamit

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

## Mga parameter at export

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：Inilalunsad ang router at nagbabalik ng `[go, curState, cacheClear, unmount]`
- Mga opsyonal na configuration：`main`（pangunahing container o selector，default ay `main.SiteMain`）、`skip_li`（laktawan ang prefix）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Mga status code：`RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Mga index ng route tuple：`R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Mga index ng ibinalik na tuple：`RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）

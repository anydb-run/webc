# Klienta JSON-incrementa routilo bazita sur pura arara protokolo

Interceptas samdomajn ligilojn ene de la retejo, efektivigas senrefreŝan paĝŝanĝon per ŝargado de puraj araraj datumoj; subtenas samtempan nuligon, memoran kaŝmemoron, antaŭŝargadon ĉe supermeto, memoron de rulumpozicio, lokan ŝanĝon ĉe 404 kaj hokojn de ŝargoprogreso.

## Ekzemplo de uzo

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

## Parametroj kaj eksportoj

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`：Inicias la routilon kaj redonas `[go, curState, cacheClear, unmount]`
- Elekteblaj agordoj: `main`（ĉefa ujo aŭ selektanto, defaŭlte `main.SiteMain`）、`skip_li`（preterlasu prefiksojn）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Statuskodoj: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Subindicoj de la rutaj tuploj: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Subindicoj de la redonitaj tuploj: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）

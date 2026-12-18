# Rùtaire meudach JSON air an taobh chliant stèidhichte air pròtacal eararrannan glan

Gabhaidh e seachad ceanglaichean a-staigh aig an aon thùs, agus nì e eadar-ghluasad duilleag gun ùrachadh tro luchdadh dàta eararrannan glan. Tha e a' toirt taic do chancal co-shìnte, tasgadan cuimhne, ro-luchdadh suathaidh, cuimhne suidheachaidh sgrolaidh, eadar-ghluasad 404 air an àite, agus geugan adhartais luchdachaidh.

## Eisimpleir cleachdaidh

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

## Paramadairean agus às-tharraingean

- `routeInit(routeParse, pageLoad, viewLoad, viewSwap, opt = {})`: Tòisichidh e an rùtaire agus tillidh e `[go, curState, cacheClear, unmount]`
- Rùintean roghnach: `main`（prìomh chonaltradh no taghadair, `main.SiteMain` mar àbhaist）、`skip_li`（seachain ro-ràdh）、`cache`、`prefetch`、`onSwap`、`onDone`、`onErr`、`initUn`、`onStart`
- Còdan-staid: `RT_OK`（`0`）、`RT_NOT_FOUND`（`1`）、`RT_NET_ERR`（`2`）
- Suidsean tùs-rùtaire: `R_LANG`（`0`）、`R_OUT`（`1`）、`R_HASH`（`2`）、`R_CANON`（`3`）
- Suidsean tilleadh: `RT_GO`（`0`）、`RT_CUR`（`1`）、`RT_CLEAR`（`2`）、`RT_UNMOUNT`（`3`）
